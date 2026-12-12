const bookId = new URLSearchParams(location.search).get("book");
const book = window.readingBooks.find((item) => item.id === bookId);
const readerTitle = document.querySelector("#book-reader-title");
const readerAuthor = document.querySelector("#book-reader-author");
const readerSource = document.querySelector("#book-reader-source");
const readerCover = document.querySelector("#book-reader-cover");
const readerText = document.querySelector("#book-reader-text");
const readerError = document.querySelector("#book-reader-error");
const readerProgress = document.querySelector("#book-reader-progress");
const readerProgressValue = document.querySelector("#book-reader-progress-value");
const readerProgressLabel = document.querySelector("#book-reader-progress-label");
const readerRestart = document.querySelector("#book-reader-restart");
const readerToolsSection = document.querySelector(".book-reader-tools");
const bookmarkAdd = document.querySelector("#bookmark-add");
const bookmarkList = document.querySelector("#bookmark-list");
const bookmarkEmpty = document.querySelector("#bookmark-empty");
const readerNotesForm = document.querySelector("#reader-notes-form");
const readerNotes = document.querySelector("#reader-notes");
const readerNotesStatus = document.querySelector("#reader-notes-status");
const readingProgressKey = "bilim-reading-progress";
const readingToolsKey = "bilim-reading-tools";
let readingProgress = {};
let readingTools = {};
let bookTools = { bookmarks: [], notes: "" };
let progressSaveFrame = null;
let readingTimer = null;
let hasSavedProgress = false;
let readerFontSize = 18;

function showReaderError(message) {
  readerError.textContent = message;
  readerError.hidden = false;
}

function readReadingProgress() {
  try {
    const savedProgress = window.BilimProfileData.getItem(readingProgressKey);
    if (!savedProgress) return {};
    const progress = JSON.parse(savedProgress);
    if (!progress || typeof progress !== "object" || Array.isArray(progress) ||
      !Object.values(progress).every((entry) =>
        entry && Number.isInteger(entry.progress) && entry.progress >= 0 && entry.progress <= 100
      )) {
      throw new Error("Kitob o‘qish jarayoni formati noto‘g‘ri.");
    }
    return progress;
  } catch (error) {
    console.error("Kitob o‘qish jarayonini o‘qib bo‘lmadi:", error);
    showReaderError("Saqlangan o‘qish joyini yuklab bo‘lmadi. O‘qishni davom ettirsangiz, yangi joy saqlanadi.");
    return {};
  }
}

function saveReadingProgress(progress) {
  if (!book) return;
  readingProgress[book.id] = { progress };
  try {
    window.BilimProfileData.setItem(readingProgressKey, JSON.stringify(readingProgress));
  } catch (error) {
    console.error("Kitobdagi o‘qish joyini saqlab bo‘lmadi:", error);
    showReaderError("O‘qish joyini saqlab bo‘lmadi. Brauzer xotirasi to‘la yoki bloklangan bo‘lishi mumkin.");
  }
}

function updateReadingProgress(save = true) {
  const progress = getCurrentProgress();
  readerProgressValue.style.width = `${progress}%`;
  readerProgress.setAttribute("aria-valuenow", progress.toString());
  readerProgressLabel.textContent = `O‘qish jarayoni: ${progress}%`;
  if (progress === 100) {
    try {
      window.sessionStorage.setItem("bilim-skip-site-intro-on-return", "1");
    } catch {
      // Keep normal navigation if this browser blocks session storage.
    }
  }
  if (progress > 0) hasSavedProgress = true;
  readerRestart.hidden = !hasSavedProgress;
  if (save && book) saveReadingProgress(progress);
}

function getCurrentProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  return maxScroll <= 0 ? 0 : Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100)));
}

function readReadingTools() {
  try {
    const savedTools = window.BilimProfileData.getItem(readingToolsKey);
    if (!savedTools) return {};
    const tools = JSON.parse(savedTools);
    if (!tools || typeof tools !== "object" || Array.isArray(tools) ||
      !Object.values(tools).every((entry) =>
        entry && typeof entry.notes === "string" && entry.notes.length <= 3000 &&
        Array.isArray(entry.bookmarks) && entry.bookmarks.length <= 50 &&
        entry.bookmarks.every((bookmark) =>
          bookmark && Number.isInteger(bookmark.progress) && bookmark.progress >= 0 && bookmark.progress <= 100 &&
          typeof bookmark.label === "string" && bookmark.label.length <= 80
        )
      )) {
      throw new Error("Mutolaa qaydlari formati noto‘g‘ri.");
    }
    return tools;
  } catch (error) {
    console.error("Mutolaa qaydlarini o‘qib bo‘lmadi:", error);
    showReaderError("Saqlangan qaydlarni yuklab bo‘lmadi. Yangi qayd saqlash mavjud ma’lumotlarni yangilaydi.");
    return {};
  }
}

function saveReadingTools() {
  if (!book) return false;
  readingTools[book.id] = bookTools;
  try {
    window.BilimProfileData.setItem(readingToolsKey, JSON.stringify(readingTools));
    return true;
  } catch (error) {
    console.error("Mutolaa qaydlarini saqlab bo‘lmadi:", error);
    showReaderError("Qaydni saqlab bo‘lmadi. Brauzer xotirasi to‘la yoki bloklangan bo‘lishi mumkin.");
    return false;
  }
}

function renderBookmarks() {
  bookmarkList.replaceChildren();
  bookTools.bookmarks.forEach((bookmark, index) => {
    const item = document.createElement("li");
    const jump = document.createElement("button");
    jump.type = "button";
    jump.className = "reader-bookmark-jump";
    jump.textContent = bookmark.label;
    jump.addEventListener("click", () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo(0, Math.round(maxScroll * bookmark.progress / 100));
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "reader-bookmark-remove";
    remove.textContent = "O‘chirish";
    remove.setAttribute("aria-label", `${bookmark.label} xatcho‘pini o‘chirish`);
    remove.addEventListener("click", () => {
      bookTools.bookmarks.splice(index, 1);
      if (saveReadingTools()) renderBookmarks();
    });

    item.append(jump, remove);
    bookmarkList.append(item);
  });
  bookmarkEmpty.hidden = bookTools.bookmarks.length > 0;
}

function scheduleProgressSave() {
  if (progressSaveFrame !== null) return;
  progressSaveFrame = window.requestAnimationFrame(() => {
    progressSaveFrame = null;
    updateReadingProgress();
  });
}

function startReadingTimer() {
  if (readingTimer || document.hidden) return;
  readingTimer = window.setInterval(() => {
    window.BilimStats.addStudySeconds(1);
  }, 1000);
}

function stopReadingTimer() {
  if (!readingTimer) return;
  window.clearInterval(readingTimer);
  readingTimer = null;
}

function renderParagraphs(text) {
  const paragraphs = text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.split("\n").map((line) => line.trim()).filter(Boolean).join(" "))
    .filter(Boolean);

  readerText.replaceChildren();

  return new Promise((resolve) => {
    let index = 0;
    const batchSize = 80;

    function appendBatch() {
      const fragment = document.createDocumentFragment();
      const batchEnd = Math.min(index + batchSize, paragraphs.length);
      for (; index < batchEnd; index += 1) {
        const element = document.createElement("p");
        element.textContent = paragraphs[index];
        fragment.append(element);
      }
      readerText.append(fragment);

      if (index < paragraphs.length) window.setTimeout(appendBatch, 0);
      else resolve();
    }

    appendBatch();
  });
}

if (!book) {
  readerTitle.textContent = "Kitob topilmadi";
  readerToolsSection.hidden = true;
  showReaderError("Kitoblar ro‘yxatiga qaytib, boshqa kitobni tanlang.");
} else {
  readingProgress = readReadingProgress();
  readingTools = readReadingTools();
  bookTools = readingTools[book.id] || { bookmarks: [], notes: "" };
  readerNotes.value = bookTools.notes;
  renderBookmarks();
  document.title = `${book.title} — Bilim`;
  readerTitle.textContent = book.title;
  readerAuthor.textContent = `${book.author} · ${book.language}`;
  if (book.sourceUrl) {
    readerSource.href = book.sourceUrl;
    readerSource.hidden = false;
  }
  readerCover.src = book.coverUrl;
  readerCover.alt = `${book.title} kitobining muqovasi`;
  readerCover.hidden = false;

  const textScript = document.createElement("script");
  textScript.src = book.textFile;
  textScript.addEventListener("load", () => {
    if (typeof window.bookTextContent !== "string" || window.bookTextContent.length === 0) {
      showReaderError("Kitob matni bo‘sh yoki noto‘g‘ri formatda.");
      return;
    }
    const bookText = window.bookTextContent;
    window.bookTextContent = null;
    renderParagraphs(bookText).then(() => {
      const shouldRestart = new URLSearchParams(location.search).get("restart") === "1";
      const savedPercent = shouldRestart ? 0 : readingProgress[book.id]?.progress || 0;
      hasSavedProgress = savedPercent > 0;
      if (shouldRestart) saveReadingProgress(0);
      window.requestAnimationFrame(() => {
        if (savedPercent > 0) {
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          window.scrollTo(0, Math.round(maxScroll * savedPercent / 100));
        }
        updateReadingProgress(false);
        startReadingTimer();
      });
    });
  });
  textScript.addEventListener("error", () => {
    showReaderError("Kitob matnini yuklab bo‘lmadi. Sahifani yangilab ko‘ring.");
  });
  document.head.append(textScript);
}

bookmarkAdd.addEventListener("click", () => {
  if (bookTools.bookmarks.length >= 50) {
    readerNotesStatus.textContent = "50 ta xatcho‘p limiti to‘ldi.";
    return;
  }
  const progress = getCurrentProgress();
  bookTools.bookmarks.push({ progress, label: `${progress}% — xatcho‘p` });
  if (saveReadingTools()) {
    renderBookmarks();
    readerNotesStatus.textContent = "Xatcho‘p saqlandi.";
  }
});

readerNotesForm.addEventListener("submit", (event) => {
  event.preventDefault();
  bookTools.notes = readerNotes.value;
  if (saveReadingTools()) readerNotesStatus.textContent = "Qayd saqlandi.";
});

readerRestart.addEventListener("click", () => {
  window.scrollTo(0, 0);
  saveReadingProgress(0);
  hasSavedProgress = false;
  updateReadingProgress(false);
});

window.addEventListener("scroll", scheduleProgressSave, { passive: true });
window.addEventListener("resize", scheduleProgressSave);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopReadingTimer();
    updateReadingProgress();
  } else {
    startReadingTimer();
  }
});
window.addEventListener("pagehide", () => {
  stopReadingTimer();
  updateReadingProgress();
});

function reloadSavedReaderData(restorePosition) {
  if (!book) return;
  readingProgress = readReadingProgress();
  readingTools = readReadingTools();
  bookTools = readingTools[book.id] || { bookmarks: [], notes: "" };
  readerNotes.value = bookTools.notes;
  renderBookmarks();
  const savedPercent = readingProgress[book.id]?.progress || 0;
  hasSavedProgress = savedPercent > 0;
  if (restorePosition && readerText.childElementCount > 0) {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo(0, Math.round(maxScroll * savedPercent / 100));
  }
  updateReadingProgress(false);
}

window.addEventListener("bilim-cloud-data-loaded", () => reloadSavedReaderData(true));
window.addEventListener("storage", (event) => {
  if (event.key !== "bilim-active-user-profile" || !book) return;
  reloadSavedReaderData(true);
});

function updateReaderFontSize(change) {
  readerFontSize = Math.max(14, Math.min(26, readerFontSize + change));
  readerText.style.setProperty("--reader-font-size", `${readerFontSize}px`);
}

document.querySelector("#font-decrease").addEventListener("click", () => updateReaderFontSize(-2));
document.querySelector("#font-increase").addEventListener("click", () => updateReaderFontSize(2));
