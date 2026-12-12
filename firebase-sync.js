(function () {
  const listeners = new Set();
  let auth = null;
  let database = null;
  let initializationError = null;
  let authStateReady = false;

  try {
    if (!window.firebase || !window.BilimFirebaseConfig) {
      throw new Error("Firebase SDK yuklanmadi. Internet aloqasini tekshirib, sahifani qayta oching.");
    }
    if (!window.firebase.apps.length) {
      window.firebase.initializeApp(window.BilimFirebaseConfig);
    }
    auth = window.firebase.auth();
    database = window.firebase.firestore();
    auth.setPersistence(window.firebase.auth.Auth.Persistence.LOCAL).catch((error) => {
      console.error("Firebase kirish holatini saqlab bo‘lmadi:", error);
    });
    auth.onAuthStateChanged((user) => {
      authStateReady = true;
      listeners.forEach((listener) => listener(user, null));
    }, (error) => {
      authStateReady = true;
      console.error("Google hisobi holatini tekshirib bo‘lmadi:", error);
      listeners.forEach((listener) => listener(null, error));
    });
  } catch (error) {
    initializationError = error;
    if (window.firebase && window.BilimFirebaseConfig) {
      console.warn("Firebase bulut sinxronizatsiyasi hozircha ishlamayapti:", error);
    }
  }

  function requireServices() {
    if (initializationError) throw initializationError;
    if (!auth || !database) throw new Error("Firebase xizmatlari hozircha mavjud emas.");
  }

  async function signIn() {
    requireServices();
    const provider = new window.firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });
    const result = await auth.signInWithPopup(provider);
    return result.user;
  }

  async function signOut() {
    requireServices();
    await auth.signOut();
  }

  async function loadUserData(uid) {
    requireServices();
    if (!uid || auth.currentUser?.uid !== uid) throw new Error("Faol Google hisobi o‘zgargan.");
    const snapshot = await database.collection("users").doc(uid).get();
    return snapshot.exists ? snapshot.data() : null;
  }

  async function saveUserData(uid, profile, data) {
    requireServices();
    if (!uid || auth.currentUser?.uid !== uid) throw new Error("Faol Google hisobi o‘zgargan.");
    const payload = JSON.stringify({ profile, data });
    if (payload.length > 800000) {
      throw new Error("Sinxronlanadigan ma’lumot hajmi juda katta. Profil rasmini kichraytiring yoki qaydlarni qisqartiring.");
    }
    await database.collection("users").doc(uid).set({
      profile: profile || null,
      data,
      updatedAt: window.firebase.firestore.FieldValue.serverTimestamp()
    });
  }

  async function sendChatMessage(text) {
    requireServices();
    const user = auth.currentUser;
    if (!user) throw new Error("Chatdan foydalanish uchun Google hisobiga kiring.");
    const cleanText = String(text || "").trim();
    if (!cleanText) throw new Error("Xabar bo‘sh bo‘lmasligi kerak.");
    if (cleanText.length > 300) throw new Error("Xabar 300 belgidan oshmasligi kerak.");

    await database.collection("chatRooms").doc("general").collection("messages").add({
      text: cleanText,
      uid: user.uid,
      name: user.displayName || "Foydalanuvchi",
      photoURL: user.photoURL || null,
      createdAt: window.firebase.firestore.FieldValue.serverTimestamp()
    });
  }

  function watchChatMessages(onChange, onError) {
    requireServices();
    if (typeof onChange !== "function" || typeof onError !== "function") {
      throw new TypeError("Chat xabarlarini kuzatish uchun ikkita funksiya kerak.");
    }
    return database
      .collection("chatRooms")
      .doc("general")
      .collection("messages")
      .orderBy("createdAt", "asc")
      .limitToLast(100)
      .onSnapshot((snapshot) => {
        const messages = snapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            text: data.text,
            uid: data.uid,
            name: data.name || "Foydalanuvchi",
            photoURL: data.photoURL || null,
            createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : null
          };
        });
        onChange(messages);
      }, onError);
  }

  function watchUserData(uid, onChange, onError) {
    requireServices();
    if (!uid || auth.currentUser?.uid !== uid) throw new Error("Faol Google hisobi o‘zgargan.");
    if (typeof onChange !== "function" || typeof onError !== "function") {
      throw new TypeError("Bulut ma’lumotlarini kuzatish uchun ikkita funksiya kerak.");
    }
    return database.collection("users").doc(uid).onSnapshot((snapshot) => {
      if (auth.currentUser?.uid === uid) onChange(snapshot.exists ? snapshot.data() : null);
    }, onError);
  }

  window.BilimCloud = {
    isAvailable: () => Boolean(auth && database),
    isAuthStateReady: () => authStateReady || Boolean(initializationError),
    onAuthStateChanged(listener) {
      if (typeof listener !== "function") throw new TypeError("Kirish holati uchun funksiya kerak.");
      listeners.add(listener);
      if (authStateReady) listener(auth.currentUser, null);
      else if (initializationError) listener(null, initializationError);
      return () => listeners.delete(listener);
    },
    signIn,
    signOut,
    loadUserData,
    saveUserData,
    watchUserData,
    sendChatMessage,
    watchChatMessages
  };
})();
