(function () {
  const status = document.querySelector("#page-cloud-status");
  let syncUid = null;
  let dataReady = false;
  let saveTimer = null;
  let lastSavedAt = 0;
  let saveDirty = false;
  let saveInProgress = false;
  let unsubscribe = null;
  let loadingUid = null;

  function setStatus(message, state = "idle") {
    if (!status) return;
    status.textContent = message;
    status.dataset.state = state;
  }

  function getProfile(uid) {
    try {
      const saved = localStorage.getItem("bilim-user-profiles");
      if (!saved) return null;
      const profiles = JSON.parse(saved);
      return Array.isArray(profiles) ? profiles.find((profile) => profile.id === uid) || null : null;
    } catch (error) {
      console.error("Bulutga yuboriladigan profilni o‘qib bo‘lmadi:", error);
      throw error;
    }
  }

  async function save() {
    if (!syncUid || !dataReady || saveInProgress) return;
    saveDirty = false;
    saveInProgress = true;
    lastSavedAt = Date.now();
    setStatus("Ma’lumotlar bulutga saqlanmoqda…");
    try {
      await window.BilimCloud.saveUserData(
        syncUid,
        getProfile(syncUid),
        window.BilimProfileData.exportCloudData(syncUid)
      );
      setStatus("Google hisobiga sinxronlandi.", "success");
    } catch (error) {
      console.error("Ma’lumotlarni bulutga saqlab bo‘lmadi:", error);
      setStatus(`Sinxronlash amalga oshmadi: ${error.message}`, "error");
    } finally {
      saveInProgress = false;
      if (saveDirty) scheduleSave();
    }
  }

  function scheduleSave() {
    if (!syncUid || !dataReady) return;
    saveDirty = true;
    if (saveTimer || saveInProgress) return;
    const delay = Math.max(0, 10000 - (Date.now() - lastSavedAt));
    saveTimer = window.setTimeout(() => {
      saveTimer = null;
      save();
    }, delay);
  }

  window.BilimCloud.onAuthStateChanged(async (user, error) => {
    if (error) {
      setStatus(`Google hisobi holatini tekshirib bo‘lmadi: ${error.message}`, "error");
      return;
    }
    if (!user) {
      if (unsubscribe) unsubscribe();
      unsubscribe = null;
      syncUid = null;
      dataReady = false;
      loadingUid = null;
      saveDirty = false;
      window.clearTimeout(saveTimer);
      setStatus("Google hisobi ulanmagan. Mahalliy saqlash ishlayapti.");
      return;
    }

    try {
      if (syncUid === user.uid && (dataReady || loadingUid === user.uid)) return;
      const activeProfileId = window.BilimProfileData.getActiveProfileId();
      if (activeProfileId !== user.uid) {
        if (unsubscribe) unsubscribe();
        unsubscribe = null;
        syncUid = null;
        dataReady = false;
        loadingUid = null;
        saveDirty = false;
        window.clearTimeout(saveTimer);
        setStatus("Sinxronlashni yoqish uchun bosh sahifada Google hisobingizni ulang.", "error");
        return;
      }
      if (unsubscribe) unsubscribe();
      unsubscribe = null;
      syncUid = user.uid;
      dataReady = false;
      loadingUid = user.uid;
      saveDirty = false;
      lastSavedAt = 0;
      setStatus("Bulutdagi ma’lumotlar yuklanmoqda…");
      const remote = await window.BilimCloud.loadUserData(user.uid);
      if (syncUid !== user.uid) return;
      if (remote !== null) {
        if (!remote || typeof remote !== "object" || !remote.data ||
            typeof remote.data !== "object" || Array.isArray(remote.data)) {
          throw new Error("Bulutdagi profil ma’lumotlari formati noto‘g‘ri.");
        }
        window.BilimProfileData.importCloudData(user.uid, remote.data);
      } else {
        await window.BilimCloud.saveUserData(
          user.uid,
          getProfile(user.uid),
          window.BilimProfileData.exportCloudData(user.uid)
        );
        lastSavedAt = Date.now();
      }
      dataReady = true;
      loadingUid = null;
      setStatus("Google hisobiga sinxronlandi.", "success");
      unsubscribe = window.BilimCloud.watchUserData(
        user.uid,
        (updated) => {
          if (!updated || syncUid !== user.uid || !dataReady) return;
          try {
            if (!updated.data || typeof updated.data !== "object" || Array.isArray(updated.data)) {
              throw new Error("Bulutdagi profil ma’lumotlari formati noto‘g‘ri.");
            }
            const currentData = window.BilimProfileData.exportCloudData(user.uid);
            if (JSON.stringify(currentData) === JSON.stringify(updated.data)) return;
            window.BilimProfileData.importCloudData(user.uid, updated.data);
            setStatus("Boshqa qurilmadagi o‘zgarishlar sinxronlandi.", "success");
            window.dispatchEvent(new CustomEvent("bilim-cloud-data-loaded"));
          } catch (watchError) {
            console.error("Boshqa qurilmadan kelgan ma’lumotlarni qo‘llab bo‘lmadi:", watchError);
            setStatus(`Sinxronlash amalga oshmadi: ${watchError.message}`, "error");
          }
        },
        (watchError) => {
          console.error("Bulutdagi o‘zgarishlarni kuzatib bo‘lmadi:", watchError);
          setStatus(`Bulutdagi o‘zgarishlarni kuzatib bo‘lmadi: ${watchError.message}`, "error");
        }
      );
      window.dispatchEvent(new CustomEvent("bilim-cloud-data-loaded"));
    } catch (loadError) {
      console.error("Bulutdagi ma’lumotlarni yuklab bo‘lmadi:", loadError);
      dataReady = false;
      loadingUid = null;
      setStatus(`Sinxronlash amalga oshmadi: ${loadError.message}`, "error");
    }
  });

  window.addEventListener("bilim-profile-data-change", scheduleSave);
  window.addEventListener("storage", (event) => {
    if (event.key === "bilim-active-user-profile") {
      scheduleSave();
    } else if (event.key && event.key.startsWith("bilim-")) {
      scheduleSave();
    }
  });
})();
