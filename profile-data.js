(function () {
  const activeProfileStorageKey = "bilim-active-user-profile";
  const profileStorageKeys = [
    "bilim-study-stats",
    "bilim-daily-tasks",
    "bilim-reading-progress",
    "bilim-reading-tools"
  ];
  const cloudStorageKeys = [...profileStorageKeys];

  function getScopeKey(key, profileId = getActiveProfileId()) {
    const scope = profileId ? `profile-${encodeURIComponent(profileId)}` : "guest";
    return `${key}::${scope}`;
  }

  function getActiveProfileId() {
    try {
      return localStorage.getItem(activeProfileStorageKey);
    } catch (error) {
      console.error("Faol profilni aniqlab bo‘lmadi:", error);
      throw error;
    }
  }

  function getItem(key) {
    try {
      const scopedKey = getScopeKey(key);
      const saved = localStorage.getItem(scopedKey);
      if (saved !== null) return saved;

      const legacy = localStorage.getItem(key);
      if (legacy === null) return null;
      localStorage.setItem(scopedKey, legacy);
      localStorage.removeItem(key);
      return legacy;
    } catch (error) {
      console.error("Profil ma’lumotlarini o‘qib bo‘lmadi:", error);
      throw error;
    }
  }

  function setItem(key, value) {
    try {
      localStorage.setItem(getScopeKey(key), value);
      window.dispatchEvent(new CustomEvent("bilim-profile-data-change", { detail: { key } }));
    } catch (error) {
      console.error("Profil ma’lumotlarini saqlab bo‘lmadi:", error);
      throw error;
    }
  }

  function removeItem(key) {
    try {
      localStorage.removeItem(getScopeKey(key));
    } catch (error) {
      console.error("Profil ma’lumotlarini o‘chirib bo‘lmadi:", error);
      throw error;
    }
  }

  function exportCloudData(profileId = getActiveProfileId()) {
    try {
      return cloudStorageKeys.reduce((data, key) => {
        const value = localStorage.getItem(getScopeKey(key, profileId));
        if (value !== null) data[key] = value;
        return data;
      }, {});
    } catch (error) {
      console.error("Bulutga yuboriladigan ma’lumotlarni o‘qib bo‘lmadi:", error);
      throw error;
    }
  }

  function importCloudData(profileId, data) {
    if (typeof profileId !== "string" || !profileId || !data || typeof data !== "object" || Array.isArray(data)) {
      throw new TypeError("Bulutdan olingan profil ma’lumotlari noto‘g‘ri.");
    }
    try {
      cloudStorageKeys.forEach((key) => {
        const value = data[key];
        if (value === undefined) {
          localStorage.removeItem(getScopeKey(key, profileId));
        } else if (typeof value === "string") {
          localStorage.setItem(getScopeKey(key, profileId), value);
        } else {
          throw new TypeError(`Bulutdagi ${key} ma’lumoti noto‘g‘ri.`);
        }
      });
    } catch (error) {
      console.error("Bulut ma’lumotlarini qurilmaga saqlab bo‘lmadi:", error);
      throw error;
    }
  }

  function copyCloudData(fromProfileId, toProfileId) {
    if (typeof toProfileId !== "string" || !toProfileId) {
      throw new TypeError("Yangi profil identifikatori noto‘g‘ri.");
    }
    const data = exportCloudData(fromProfileId);
    importCloudData(toProfileId, data);
  }

  function setActiveProfile(profileId, adoptGuestData = false) {
    try {
      if (adoptGuestData && profileId) {
        profileStorageKeys.forEach((key) => {
          const guestKey = getScopeKey(key, null);
          const profileKey = getScopeKey(key, profileId);
          if (localStorage.getItem(profileKey) === null) {
            const guestData = localStorage.getItem(guestKey);
            if (guestData !== null) {
              localStorage.setItem(profileKey, guestData);
              localStorage.removeItem(guestKey);
            }
          }
        });
      }

      if (profileId) {
        localStorage.setItem(activeProfileStorageKey, profileId);
      }
      else {
        profileStorageKeys.forEach((key) => localStorage.removeItem(getScopeKey(key, null)));
        localStorage.removeItem(activeProfileStorageKey);
      }
    } catch (error) {
      console.error("Faol profilni almashtirib bo‘lmadi:", error);
      throw error;
    }
  }

  window.BilimProfileData = {
    copyCloudData,
    exportCloudData,
    getActiveProfileId,
    getItem,
    importCloudData,
    removeItem,
    setActiveProfile,
    setItem
  };
})();
