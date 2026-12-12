(function () {
  const storageKey = "bilim-study-stats";
  const weeklyGoalSeconds = 5 * 60 * 60;

  function localDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function readStats() {
    try {
      const saved = window.BilimProfileData.getItem(storageKey);
      if (!saved) return {};
      const stats = JSON.parse(saved);
      if (!stats || typeof stats !== "object" || Array.isArray(stats) ||
        !Object.entries(stats).every(([date, entry]) =>
          /^\d{4}-\d{2}-\d{2}$/.test(date) &&
          entry && Number.isInteger(entry.studySeconds) && entry.studySeconds >= 0 &&
          Array.isArray(entry.completedSubjects) &&
          entry.completedSubjects.every((subject) => typeof subject === "string")
        )) {
        throw new Error("O‘qish statistikasi formati noto‘g‘ri.");
      }
      return stats;
    } catch (error) {
      console.error("O‘qish statistikasini o‘qib bo‘lmadi:", error);
      return {};
    }
  }

  function writeStats(stats) {
    try {
      window.BilimProfileData.setItem(storageKey, JSON.stringify(stats));
      return true;
    } catch (error) {
      console.error("O‘qish statistikasini saqlab bo‘lmadi:", error);
      return false;
    }
  }

  function updateToday(update) {
    const stats = readStats();
    const today = localDateKey(new Date());
    const entry = stats[today] || { studySeconds: 0, completedSubjects: [] };
    update(entry);
    stats[today] = entry;
    writeStats(stats);
  }

  function weekStart(date) {
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    return start;
  }

  function weekKey(date) {
    return localDateKey(weekStart(date));
  }

  function collectWeek(stats, start) {
    let studySeconds = 0;
    const completedSubjects = new Set();
    for (let offset = 0; offset < 7; offset += 1) {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + offset);
      const entry = stats[localDateKey(date)];
      if (!entry) continue;
      studySeconds += entry.studySeconds;
      entry.completedSubjects.forEach((subject) => completedSubjects.add(subject));
    }
    return { studySeconds, completedSubjects: completedSubjects.size };
  }

  function getWeeklyStats() {
    const stats = readStats();
    const currentWeek = weekStart(new Date());
    const previousWeek = new Date(currentWeek);
    previousWeek.setDate(previousWeek.getDate() - 7);
    return {
      current: collectWeek(stats, currentWeek),
      previous: collectWeek(stats, previousWeek),
      goalSeconds: weeklyGoalSeconds
    };
  }

  function getStudyStreak() {
    const stats = readStats();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const hasStudied = (date) => {
      const entry = stats[localDateKey(date)];
      return Boolean(entry && (entry.studySeconds > 0 || entry.completedSubjects.length > 0));
    };

    if (!hasStudied(today)) today.setDate(today.getDate() - 1);

    let streak = 0;
    while (hasStudied(today)) {
      streak += 1;
      today.setDate(today.getDate() - 1);
    }
    return streak;
  }

  function addStudySeconds(seconds) {
    if (!Number.isInteger(seconds) || seconds <= 0) {
      throw new TypeError("O‘qish vaqti musbat butun son bo‘lishi kerak.");
    }
    updateToday((entry) => {
      entry.studySeconds += seconds;
    });
  }

  function recordCompletedQuiz(subjectId) {
    if (typeof subjectId !== "string" || !subjectId) {
      throw new TypeError("Test fani ko‘rsatilmagan.");
    }
    updateToday((entry) => {
      if (!entry.completedSubjects.includes(subjectId)) {
        entry.completedSubjects.push(subjectId);
      }
    });
  }

  window.BilimStats = { addStudySeconds, getStudyStreak, getWeeklyStats, recordCompletedQuiz };
})();
