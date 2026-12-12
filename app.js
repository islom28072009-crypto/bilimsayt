const skipIntroOnReturnKey = "bilim-skip-site-intro-on-return";

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");
  if (!link) return;

  const destination = new URL(link.href, window.location.href).pathname.split("/").pop();
  if (destination !== "quiz.html" && destination !== "book-reader.html") return;

  try {
    window.sessionStorage.setItem(skipIntroOnReturnKey, "1");
  } catch {
    // Keep normal navigation if this browser blocks session storage.
  }
}, true);

const taskStorageKey = "bilim-daily-tasks";
const defaultTasks = [
  { title: "Algebra: tenglamalar", detail: "Matematika · 25 daqiqa", time: "09:00", done: false },
  { title: "10 ta yangi so‘z", detail: "Ingliz tili · 15 daqiqa", time: "11:30", done: false },
  { title: "Fotosintez mavzusini o‘qish", detail: "Tabiiy fanlar · 20 daqiqa", time: "16:00", done: false }
];

const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#plan-count");
const taskForm = document.querySelector("#add-task-form");
const taskInput = document.querySelector("#new-task");
const readingProgressKey = "bilim-reading-progress";
const searchInput = document.querySelector("#search-input");
const searchResults = document.querySelector("#search-results");
const emptySearch = document.querySelector("#empty-search");
const studyTimeValue = document.querySelector("#study-time-value");
const studyTimeCaption = document.querySelector("#study-time-caption");
const learnedTopicsValue = document.querySelector("#learned-topics-value");
const streakCard = document.querySelector(".streak-card");
const streakValue = document.querySelector("#streak-value");
const streakCaption = document.querySelector("#streak-caption");
const weeklyGoalValue = document.querySelector("#weekly-goal-value");
const weeklyGoalProgress = document.querySelector("#weekly-goal-progress");
const weeklyGoalTrack = document.querySelector(".progress-track");
const weeklyGoalCaption = document.querySelector("#weekly-goal-caption");
const sidebar = document.querySelector("#sidebar");
const menuToggle = document.querySelector("#menu-toggle");
const sidebarBackdrop = document.querySelector("#sidebar-backdrop");
const profileStorageKey = "bilim-user-profile";
const profilesStorageKey = "bilim-user-profiles";
const activeProfileStorageKey = "bilim-active-user-profile";
const profileDialog = document.querySelector("#profile-dialog");
const profileForm = document.querySelector("#profile-form");
const profileFirstName = document.querySelector("#profile-first-name");
const profileLastName = document.querySelector("#profile-last-name");
const profileBirthDate = document.querySelector("#profile-birth-date");
const profileAge = document.querySelector("#profile-age");
const profilePhotoInput = document.querySelector("#profile-photo");
const profilePhotoPreview = document.querySelector("#profile-photo-preview");
const profilePhotoInitial = document.querySelector("#profile-photo-initial");
const profileError = document.querySelector("#profile-error");
const profileLogout = document.querySelector("#profile-logout");
const profileTitle = document.querySelector("#profile-title");
const profileSubmit = document.querySelector(".profile-submit");
const profileAccountPanel = document.querySelector("#profile-account-panel");
const profileAccountSummary = document.querySelector("#profile-account-summary");
const profileEditFields = document.querySelector("#profile-edit-fields");
const savedProfileEntry = document.querySelector("#saved-profile-entry");
const savedProfileSelect = document.querySelector("#saved-profile-select");
const savedProfileLogin = document.querySelector("#saved-profile-login");
const cloudSignIn = document.querySelector("#cloud-sign-in");
const cloudSyncStatus = document.querySelector("#cloud-sync-status");
let profilePhotoData = null;
let cloudUser = null;
let cloudDataReady = false;
let cloudSaveTimer = null;
let cloudLastSavedAt = 0;
let cloudSaveDirty = false;
let cloudSaveInProgress = false;
let cloudUnsubscribe = null;
let cloudLoadingUid = null;

const audienceNames = {
  school: "Maktab o‘quvchisi",
  student: "Talaba",
  applicant: "Abituriyent"
};
let selectedSubjectAudience = "all";
let selectedSkillAudience = "all";
let selectedBookAudience = "all";

function audienceMatches(audiences, selectedAudience) {
  return selectedAudience === "all" || (Array.isArray(audiences) && audiences.includes(selectedAudience));
}

function bindAudienceFilter(filter, onChange) {
  if (!filter) return;
  filter.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-audience]");
    if (!button || !filter.contains(button)) return;
    filter.querySelectorAll("button[data-audience]").forEach((option) => {
      option.setAttribute("aria-pressed", String(option === button));
    });
    onChange(button.dataset.audience);
  });
}

const subjectGrid = document.querySelector("#subject-grid");
const subjectAudienceFilter = document.querySelector("#subject-audience-filter");
const subjectIcons = {
  math: "∑",
  english: "Aa",
  science: "❋",
  history: "◷",
  geography: "◎",
  physics: "ϟ",
  chemistry: "⚗",
  biology: "✿",
  language: "A",
  computer: "</>",
  literature: "Aa",
  russian: "Я",
  law: "§",
  astronomy: "✦"
};

Object.entries(window.quizBank).forEach(([id, subject]) => {
  const card = document.createElement("article");
  card.className = `subject-card subject-${subject.style}`;
  card.dataset.subjectId = id;
  card.dataset.audiences = (subject.audiences || []).join(" ");
  card.dataset.search = `${subject.title} ${subject.description}`;

  const top = document.createElement("div");
  top.className = "subject-top";
  const icon = document.createElement("span");
  icon.className = "subject-icon";
  icon.textContent = subjectIcons[id];
  const level = document.createElement("span");
  level.className = "subject-level";
  level.textContent = "FAN";
  top.append(icon, level);

  const title = document.createElement("h3");
  title.textContent = subject.title;
  const description = document.createElement("p");
  description.textContent = subject.description;

  const bottom = document.createElement("div");
  bottom.className = "subject-bottom";
  const count = document.createElement("span");
  count.textContent = `${subject.topics} ta mavzu`;
  const button = document.createElement("a");
  button.className = "subject-quiz-button";
  button.href = `quiz.html?subject=${encodeURIComponent(id)}`;
  button.append(document.createTextNode("Mavzu bo‘yicha test "));
  const arrow = document.createElement("span");
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  button.append(arrow);
  bottom.append(count, button);
  card.append(top, title, description, bottom);
  subjectGrid.append(card);
});

const subjectCards = [...document.querySelectorAll(".subject-card")];
bindAudienceFilter(subjectAudienceFilter, (audience) => {
  selectedSubjectAudience = audience;
  allSubjectsVisible = false;
  contentGrid.classList.remove("has-all-subjects");
  renderSubjectCards();
});
const subjectsById = Object.entries(window.quizBank);
const subjectsToggle = document.querySelector("#subjects-toggle");
const contentGrid = document.querySelector(".content-grid");
const initiallyVisibleSubjects = 4;
let allSubjectsVisible = false;
let activeSearchResult = -1;

const bookGrid = document.querySelector("#book-grid");
const bookSearch = document.querySelector("#library-search");
const bookGenresList = document.querySelector("#library-genres");
const bookCount = document.querySelector("#library-count");
const emptyBooks = document.querySelector("#empty-books");
const booksToggle = document.querySelector("#books-toggle");
const bookAudienceFilter = document.querySelector("#book-audience-filter");
const initiallyVisibleBooks = 4;
let allBooksVisible = false;
const bookGenres = [...new Set(window.readingBooks.map((book) => book.genre))];
let selectedBookGenre = "all";

const textbookGradeFilter = document.querySelector("#textbook-grade-filter");
const textbookCount = document.querySelector("#textbook-count");
const textbookCards = [...document.querySelectorAll(".textbook-card")];

function filterTextbooks(grade = "all") {
  let visibleCount = 0;
  textbookCards.forEach((card) => {
    const isVisible = grade === "all" || card.dataset.grade === grade;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });
  textbookCount.textContent = `${visibleCount} ta PDF`;
}

textbookGradeFilter.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-textbook-grade]");
  if (!button) return;

  textbookGradeFilter.querySelectorAll("button[data-textbook-grade]").forEach((option) => {
    option.setAttribute("aria-pressed", String(option === button));
  });
  filterTextbooks(button.dataset.textbookGrade);
});
filterTextbooks();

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
    return {};
  }
}

let savedReadingProgress = readReadingProgress();

function renderBookGenres() {
  const genreCounts = new Map(
    bookGenres.map((genre) => [
      genre,
      window.readingBooks.filter((book) =>
        book.genre === genre && audienceMatches(book.audiences, selectedBookAudience)
      ).length,
    ]),
  );
  const audienceBooks = window.readingBooks.filter((book) => audienceMatches(book.audiences, selectedBookAudience));
  const genres = [
    { value: "all", label: "Barcha janrlar", count: audienceBooks.length },
    ...bookGenres.map((genre) => ({ value: genre, label: genre, count: genreCounts.get(genre) })),
  ];

  bookGenresList.replaceChildren();
  genres.forEach(({ value, label, count }) => {
    const button = document.createElement("button");
    button.className = "library-genre-button";
    button.type = "button";
    button.setAttribute("aria-pressed", String(selectedBookGenre === value));
    button.setAttribute("aria-label", `${label}, ${count} ta asar`);
    button.addEventListener("click", () => {
      selectedBookGenre = value;
      renderBookGenres();
      renderBooks();
    });

    const name = document.createElement("span");
    name.className = "library-genre-name";
    name.textContent = label;
    const amount = document.createElement("span");
    amount.className = "library-genre-count";
    amount.textContent = count.toString();
    button.append(name, amount);
    bookGenresList.append(button);
  });
}

function renderBooks() {
  const query = bookSearch.value.trim().toLocaleLowerCase("uz");
  const genre = selectedBookGenre;
  const isSearchOrGenreFiltering = Boolean(query) || genre !== "all";
  const filteredBooks = window.readingBooks.filter((book) => {
    const searchableText = `${book.title} ${book.author} ${book.genre} ${book.language}`.toLocaleLowerCase("uz");
    return audienceMatches(book.audiences, selectedBookAudience) && searchableText.includes(query) &&
      (genre === "all" || book.genre === genre);
  });
  if (selectedBookAudience !== "all") {
    filteredBooks.sort((first, second) => {
      const firstSpecific = first.audiences?.length === 1 && first.audiences[0] === selectedBookAudience;
      const secondSpecific = second.audiences?.length === 1 && second.audiences[0] === selectedBookAudience;
      return Number(secondSpecific) - Number(firstSpecific);
    });
  }

  bookGrid.replaceChildren();
  filteredBooks.forEach((book) => {
    const card = document.createElement("article");
    card.className = "book-card";
    card.hidden = !isSearchOrGenreFiltering && !allBooksVisible && bookGrid.children.length >= initiallyVisibleBooks;

    const top = document.createElement("div");
    top.className = "book-card-top";
    const cover = document.createElement("span");
    cover.className = `book-cover-wrap book-cover-${book.color}`;
    const fallback = document.createElement("span");
    fallback.className = "book-cover-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.textContent = book.cover;
    const coverImage = document.createElement("img");
    coverImage.className = "book-cover-image";
    coverImage.src = book.coverUrl;
    coverImage.alt = `${book.title} kitobining muqovasi`;
    coverImage.loading = "lazy";
    coverImage.decoding = "async";
    coverImage.referrerPolicy = "no-referrer";
    coverImage.addEventListener("error", () => {
      coverImage.hidden = true;
      fallback.hidden = false;
    }, { once: true });
    cover.append(fallback, coverImage);
    const genre = document.createElement("span");
    genre.className = "book-genre";
    genre.textContent = book.genre;
    top.append(cover, genre);

    const title = document.createElement("h3");
    title.textContent = book.title;
    const author = document.createElement("p");
    author.className = "book-author";
    author.textContent = book.author;
    const description = document.createElement("p");
    description.className = "book-description";
    description.textContent = book.description;
    const audienceTags = document.createElement("p");
    audienceTags.className = "book-audience-tags";
    audienceTags.textContent = (book.audiences || []).map((audience) => audienceNames[audience]).filter(Boolean).join(" · ");
    card.append(top, title, author, description, audienceTags);
    const progress = savedReadingProgress[book.id]?.progress || 0;
    if (progress > 0) {
      const progressLabel = document.createElement("span");
      progressLabel.className = "book-progress-label";
      progressLabel.textContent = progress === 100 ? "O‘qib tugatildi" : `O‘qildi: ${progress}%`;
      const progressTrack = document.createElement("span");
      progressTrack.className = "book-progress-track";
      progressTrack.setAttribute("role", "progressbar");
      progressTrack.setAttribute("aria-label", `${book.title}: ${progress}% o‘qildi`);
      progressTrack.setAttribute("aria-valuemin", "0");
      progressTrack.setAttribute("aria-valuemax", "100");
      progressTrack.setAttribute("aria-valuenow", progress.toString());
      const progressValue = document.createElement("span");
      progressValue.style.width = `${progress}%`;
      progressTrack.append(progressValue);
      card.append(progressLabel, progressTrack);
    }
    const footer = document.createElement("div");
    footer.className = "book-card-footer";
    const meta = document.createElement(book.sourceUrl ? "a" : "span");
    if (book.sourceUrl) {
      meta.href = book.sourceUrl;
      meta.target = "_blank";
      meta.rel = "noopener noreferrer";
      meta.className = "book-source-link";
    }
    meta.textContent = `${book.language} · ${book.source}`;
    const link = document.createElement("a");
    link.className = "book-read-link";
    link.href = progress === 100 ? `${book.url}&restart=1` : book.url;
    link.append(document.createTextNode(progress === 100 ? "Qayta o‘qish " : progress > 0 ? "Davom ettirish " : "O‘qishni boshlash "));
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    link.append(arrow);

    footer.append(meta, link);
    card.append(footer);
    bookGrid.append(card);
  });

  bookCount.textContent = `${filteredBooks.length} ta asar`;
  emptyBooks.hidden = filteredBooks.length > 0;
  booksToggle.hidden = isSearchOrGenreFiltering || filteredBooks.length <= initiallyVisibleBooks;
  booksToggle.setAttribute("aria-expanded", String(allBooksVisible));
  booksToggle.innerHTML = allBooksVisible
    ? 'Kamroq asar <span aria-hidden="true">↑</span>'
    : 'Barcha asarlar <span aria-hidden="true">→</span>';
}

bindAudienceFilter(bookAudienceFilter, (audience) => {
  selectedBookAudience = audience;
  selectedBookGenre = "all";
  allBooksVisible = false;
  renderBookGenres();
  renderBooks();
});

booksToggle.addEventListener("click", () => {
  allBooksVisible = !allBooksVisible;
  renderBooks();
});
bookSearch.addEventListener("input", renderBooks);
window.addEventListener("storage", (event) => {
  if (event.key === readingProgressKey) {
    savedReadingProgress = readReadingProgress();
    renderBooks();
  }
});
window.addEventListener("pageshow", () => {
  savedReadingProgress = readReadingProgress();
  renderBooks();
});
renderBookGenres();
renderBooks();

function formatStudyTime(seconds) {
  if (seconds > 0 && seconds < 60) {
    return { value: seconds.toString(), unit: "soniya" };
  }
  const totalMinutes = Math.floor(seconds / 60);
  if (totalMinutes < 60) return { value: totalMinutes.toString(), unit: "daq" };
  const hours = totalMinutes / 60;
  return { value: Number.isInteger(hours) ? hours.toString() : hours.toFixed(1), unit: "soat" };
}

function renderStudyStats() {
  const { current, previous, goalSeconds } = window.BilimStats.getWeeklyStats();
  const studyStreak = window.BilimStats.getStudyStreak();
  streakValue.textContent = `${studyStreak} kun`;
  streakCaption.textContent = studyStreak ? "ketma-ket o‘qiding" : "bugun o‘qishni boshlang";
  streakCard.setAttribute("aria-label", `O‘qish ketma-ketligi: ${studyStreak} kun`);

  const currentTime = formatStudyTime(current.studySeconds);
  studyTimeValue.replaceChildren();
  const timeValue = document.createTextNode(`${currentTime.value} `);
  const timeUnit = document.createElement("small");
  timeUnit.textContent = currentTime.unit;
  studyTimeValue.append(timeValue, timeUnit);
  if (previous.studySeconds === 0) {
    studyTimeCaption.textContent = "Bu hafta · o‘tgan haftada o‘qish vaqti yo‘q";
  } else {
    const change = Math.round(((current.studySeconds - previous.studySeconds) / previous.studySeconds) * 100);
    studyTimeCaption.textContent = `O‘tgan haftaga nisbatan ${change > 0 ? "+" : ""}${change}%`;
    studyTimeCaption.classList.toggle("positive", change >= 0);
  }

  learnedTopicsValue.firstChild.textContent = `${current.completedSubjects} `;
  const goalPercent = Math.floor((current.studySeconds / goalSeconds) * 100);
  weeklyGoalValue.firstChild.textContent = goalPercent.toString();
  weeklyGoalProgress.style.width = `${Math.min(goalPercent, 100)}%`;
  weeklyGoalTrack.setAttribute("aria-valuenow", Math.min(goalPercent, 100).toString());
  weeklyGoalCaption.textContent = `${formatStudyTime(current.studySeconds).value} ${formatStudyTime(current.studySeconds).unit} / 5 soat`;
}

renderStudyStats();
window.addEventListener("focus", renderStudyStats);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) renderStudyStats();
});
window.addEventListener("storage", (event) => {
  if (event.key === "bilim-study-stats" || event.key?.startsWith("bilim-study-stats::")) {
    renderStudyStats();
  }
});

function renderSubjectCards() {
  const query = searchInput.value.trim().toLocaleLowerCase("uz");
  let visibleCount = 0;
  let matchingIndex = 0;
  const isAudienceFiltering = selectedSubjectAudience !== "all";
  subjectCards.forEach((card) => {
    const searchableText = `${card.dataset.search} ${card.textContent}`.toLocaleLowerCase("uz");
    const matches = searchableText.includes(query) && audienceMatches(card.dataset.audiences.split(/\s+/), selectedSubjectAudience);
    card.hidden = !matches || (!query && !allSubjectsVisible && matchingIndex >= initiallyVisibleSubjects);
    if (matches) {
      visibleCount += 1;
      matchingIndex += 1;
    }
  });
  const isFiltering = Boolean(query) || isAudienceFiltering;
  emptySearch.hidden = !isFiltering || visibleCount !== 0;
  emptySearch.textContent = isAudienceFiltering && !query
    ? "Bu guruh uchun fan topilmadi. Boshqa toifani tanlab ko‘ring."
    : "Bu qidiruvga mos fan topilmadi. Boshqa so‘z bilan urinib ko‘r.";
  subjectsToggle.hidden = Boolean(query) || visibleCount <= initiallyVisibleSubjects;
  subjectsToggle.setAttribute("aria-expanded", String(allSubjectsVisible));
  subjectsToggle.innerHTML = allSubjectsVisible
    ? 'Kamroq fanlar <span aria-hidden="true">↑</span>'
    : 'Barcha fanlar <span aria-hidden="true">→</span>';
}

function closeSearchResults() {
  searchResults.hidden = true;
  searchResults.replaceChildren();
  searchInput.setAttribute("aria-expanded", "false");
  searchInput.removeAttribute("aria-activedescendant");
  activeSearchResult = -1;
}

function renderSearchResults() {
  const query = searchInput.value.trim().toLocaleLowerCase("uz");
  searchResults.replaceChildren();
  activeSearchResult = -1;

  if (!query) {
    closeSearchResults();
    return;
  }

  const matches = subjectsById.filter(([, subject]) =>
    audienceMatches(subject.audiences, selectedSubjectAudience) &&
    `${subject.title} ${subject.description}`.toLocaleLowerCase("uz").includes(query)
  );
  if (matches.length === 0) {
    const emptyResult = document.createElement("p");
    emptyResult.className = "search-result-empty";
    emptyResult.textContent = "Mos fan topilmadi";
    searchResults.append(emptyResult);
  } else {
    matches.forEach(([id, subject], index) => {
      const option = document.createElement("button");
      option.type = "button";
      option.id = `search-result-${id}`;
      option.className = "search-result-option";
      option.setAttribute("role", "option");
      option.setAttribute("aria-selected", "false");
      option.dataset.subjectId = id;
      const title = document.createElement("strong");
      title.textContent = subject.title;
      const description = document.createElement("span");
      description.textContent = subject.description;
      option.append(title, description);
      option.addEventListener("mousedown", (event) => event.preventDefault());
      option.addEventListener("click", () => selectSearchResult(id));
      searchResults.append(option);
      option.dataset.resultIndex = index.toString();
    });
  }

  searchResults.hidden = false;
  searchInput.setAttribute("aria-expanded", "true");
}

function selectSearchResult(subjectId) {
  const subject = window.quizBank[subjectId];
  if (!subject) return;
  searchInput.value = subject.title;
  renderSubjectCards();
  closeSearchResults();
  const card = subjectCards.find((item) => item.dataset.subjectId === subjectId);
  card?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function setActiveSearchResult(index) {
  const options = [...searchResults.querySelectorAll(".search-result-option")];
  if (!options.length) return;
  activeSearchResult = (index + options.length) % options.length;
  options.forEach((option, optionIndex) => {
    const isActive = optionIndex === activeSearchResult;
    option.setAttribute("aria-selected", String(isActive));
    option.classList.toggle("is-active", isActive);
  });
  searchInput.setAttribute("aria-activedescendant", options[activeSearchResult].id);
}

searchInput.addEventListener("input", () => {
  renderSubjectCards();
  renderSearchResults();
});
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeSearchResults();
  } else if (event.key === "ArrowDown" && !searchResults.hidden) {
    event.preventDefault();
    setActiveSearchResult(activeSearchResult + 1);
  } else if (event.key === "ArrowUp" && !searchResults.hidden) {
    event.preventDefault();
    setActiveSearchResult(activeSearchResult < 0
      ? searchResults.querySelectorAll(".search-result-option").length - 1
      : activeSearchResult - 1);
  } else if (event.key === "Enter" && activeSearchResult >= 0) {
    const option = searchResults.querySelectorAll(".search-result-option")[activeSearchResult];
    if (option) {
      event.preventDefault();
      selectSearchResult(option.dataset.subjectId);
    }
  }
});
document.addEventListener("click", (event) => {
  if (!event.target.closest(".search-container")) closeSearchResults();
});

subjectsToggle.addEventListener("click", () => {
  allSubjectsVisible = !allSubjectsVisible;
  contentGrid.classList.toggle("has-all-subjects", allSubjectsVisible);
  renderSubjectCards();
});

const skillTestCards = [...document.querySelectorAll(".skill-test-card")];
const skillTestGrid = document.querySelector("#skill-test-grid");
const skillTestAudienceFilter = document.querySelector("#skill-test-audience-filter");
const emptySkillTests = document.querySelector("#empty-skill-tests");
const skillTestsToggle = document.querySelector("#skill-tests-toggle");
const initiallyVisibleSkillTests = 3;
let allSkillTestsVisible = false;

function renderSkillTestCards() {
  const orderedCards = selectedSkillAudience === "all"
    ? skillTestCards
    : [...skillTestCards].sort((first, second) => {
      const firstSpecific = first.dataset.audiences?.split(/\s+/).length === 1 &&
        audienceMatches(first.dataset.audiences.split(/\s+/), selectedSkillAudience);
      const secondSpecific = second.dataset.audiences?.split(/\s+/).length === 1 &&
        audienceMatches(second.dataset.audiences.split(/\s+/), selectedSkillAudience);
      return Number(secondSpecific) - Number(firstSpecific);
    });
  let matchingCount = 0;
  orderedCards.forEach((card) => {
    const matches = audienceMatches(card.dataset.audiences?.split(/\s+/) || [], selectedSkillAudience);
    card.hidden = !matches || (!allSkillTestsVisible && matchingCount >= initiallyVisibleSkillTests);
    if (matches) matchingCount += 1;
    skillTestGrid.append(card);
  });
  emptySkillTests.hidden = matchingCount > 0;
  skillTestsToggle.hidden = matchingCount <= initiallyVisibleSkillTests;
  skillTestsToggle.setAttribute("aria-expanded", String(allSkillTestsVisible));
  skillTestsToggle.innerHTML = allSkillTestsVisible
    ? 'Kamroq test <span aria-hidden="true">↑</span>'
    : 'Barcha testlar <span aria-hidden="true">→</span>';
}

bindAudienceFilter(skillTestAudienceFilter, (audience) => {
  selectedSkillAudience = audience;
  allSkillTestsVisible = false;
  renderSkillTestCards();
});
skillTestsToggle.addEventListener("click", () => {
  allSkillTestsVisible = !allSkillTestsVisible;
  renderSkillTestCards();
});
renderSkillTestCards();

function setSidebarOpen(isOpen, restoreFocus = false) {
  sidebar.classList.toggle("is-open", isOpen);
  sidebar.inert = !isOpen;
  sidebar.setAttribute("aria-hidden", String(!isOpen));
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Menyuni yopish" : "Menyuni ochish");
  sidebarBackdrop.hidden = !isOpen;
  if (isOpen) {
    sidebar.querySelector(".nav-link").focus();
  } else if (restoreFocus) {
    menuToggle.focus();
  }
}

menuToggle.addEventListener("click", () => {
  setSidebarOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});
sidebarBackdrop.addEventListener("click", () => setSidebarOpen(false, true));
const navigationLinks = [...document.querySelectorAll(".sidebar .nav-link, .desktop-nav .nav-link")];
navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigationLinks.forEach((navLink) => {
      navLink.classList.toggle("active", navLink.getAttribute("href") === link.getAttribute("href"));
    });
    if (sidebar.contains(link)) setSidebarOpen(false);
  });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setSidebarOpen(false, true);
  }
});

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

profileBirthDate.max = localDateString(new Date());

function isValidBirthDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return year >= 1900 && date.getFullYear() === year && date.getMonth() === month - 1 &&
    date.getDate() === day && value <= localDateString(new Date());
}

function getAge(birthDate, today = new Date()) {
  if (!isValidBirthDate(birthDate)) return null;
  const [year, month, day] = birthDate.split("-").map(Number);
  let age = today.getFullYear() - year;
  if (today.getMonth() + 1 < month || (today.getMonth() + 1 === month && today.getDate() < day)) {
    age -= 1;
  }
  return age;
}

function updateProfileAge() {
  const age = getAge(profileBirthDate.value);
  profileAge.textContent = age === null
    ? "Tug‘ilgan sanani tanlang — yoshingiz shu yerda ko‘rinadi."
    : `Yoshingiz: ${age} yosh`;
}

function isValidProfile(profile, requireId = true) {
  return Boolean(profile && (!requireId || typeof profile.id === "string") &&
    typeof profile.firstName === "string" && typeof profile.lastName === "string" &&
    (isValidBirthDate(profile.birthDate) ||
      (!profile.birthDate && Number.isInteger(profile.birthYear) && profile.birthYear >= 1900 &&
        profile.birthYear <= new Date().getFullYear())) && (profile.photo == null ||
      (typeof profile.photo === "string" && /^data:image\/(?:png|jpeg|webp);base64,/.test(profile.photo))));
}

function readProfiles() {
  try {
    const savedProfiles = localStorage.getItem(profilesStorageKey);
    if (savedProfiles !== null) {
      const profiles = JSON.parse(savedProfiles);
      if (!Array.isArray(profiles) || !profiles.every((savedProfile) => isValidProfile(savedProfile))) {
        throw new Error("Saqlangan profillar formati noto‘g‘ri.");
      }
      return profiles;
    }

    const savedProfile = localStorage.getItem(profileStorageKey);
    if (!savedProfile) return [];
    const legacyProfile = JSON.parse(savedProfile);
    if (!isValidProfile(legacyProfile, false)) {
      throw new Error("Saqlangan profil formati noto‘g‘ri.");
    }
    const migratedProfiles = [{ ...legacyProfile, id: "legacy-profile" }];
    localStorage.setItem(profilesStorageKey, JSON.stringify(migratedProfiles));
    localStorage.setItem(activeProfileStorageKey, "legacy-profile");
    localStorage.removeItem(profileStorageKey);
    return migratedProfiles;
  } catch (error) {
    console.error("Saqlangan profillarni o‘qib bo‘lmadi:", error);
    return [];
  }
}

let profiles = readProfiles();
let activeProfileId = null;
try {
  activeProfileId = localStorage.getItem(activeProfileStorageKey);
} catch (error) {
  console.error("Faol profilni o‘qib bo‘lmadi:", error);
}
let profile = profiles.find((savedProfile) => savedProfile.id === activeProfileId) || null;

// Shaxsiy ma’lumotlar oynasi sahifa yuklanishida hech qachon avtomatik ochilmasin.
if (profileDialog.open) profileDialog.close();
window.addEventListener("pageshow", () => {
  if (profileDialog.open) profileDialog.close();
});

function setProfilePhoto() {
  profilePhotoPreview.src = profilePhotoData || "";
  profilePhotoPreview.hidden = !profilePhotoData;
  profilePhotoInitial.hidden = Boolean(profilePhotoData);
}

function renderProfile() {
  const fullName = profile ? `${profile.firstName} ${profile.lastName}` : "O‘quvchi";
  const initials = profile ? `${profile.firstName[0]}${profile.lastName[0]}`.toLocaleUpperCase("uz") : "O";
  profileLogout.hidden = !profile;
  document.querySelectorAll(".profile-name").forEach((element) => {
    element.textContent = fullName;
  });
  document.querySelectorAll(".profile-caption").forEach((element) => {
    if (!profile) {
      element.textContent = "Bilim izlovchi";
      return;
    }
    const age = getAge(profile.birthDate);
    element.textContent = age === null ? `Tug‘ilgan yili: ${profile.birthYear}` : `Yosh: ${age}`;
  });
  document.querySelectorAll(".profile-trigger").forEach((button) => {
    button.setAttribute("aria-label", profile ? `Profil sozlamalari: ${fullName}` : "Profilni ro‘yxatdan o‘tkazish");
  });
  document.querySelectorAll(".avatar").forEach((avatar) => {
    const image = avatar.querySelector(".profile-avatar-image");
    const initial = avatar.querySelector(".avatar-initial");
    if (image && initial) {
      image.src = profile?.photo || "";
      image.hidden = !profile?.photo;
      initial.hidden = Boolean(profile?.photo);
      initial.textContent = initials;
    }
  });
  profilePhotoInitial.textContent = initials;
  const welcomeHeading = document.querySelector(".welcome-row h1");
  welcomeHeading.firstChild.textContent = `Salom, ${profile ? profile.firstName : "bilim izlovchi"}! `;
}

function renderSavedProfiles() {
  savedProfileSelect.replaceChildren();
  profiles.forEach((savedProfile) => {
    const option = document.createElement("option");
    option.value = savedProfile.id;
    const age = getAge(savedProfile.birthDate);
    const detail = age === null ? `${savedProfile.birthYear}-yil` : `${age} yosh`;
    option.textContent = `${savedProfile.firstName} ${savedProfile.lastName} · ${detail}`;
    savedProfileSelect.append(option);
  });
  savedProfileEntry.hidden = profiles.length === 0;
}

function openProfileDialog() {
  if (profileDialog.open) return;
  profileFirstName.value = profile?.firstName || "";
  profileLastName.value = profile?.lastName || "";
  profileBirthDate.value = profile?.birthDate || "";
  updateProfileAge();
  profilePhotoInput.value = "";
  profilePhotoData = profile?.photo || null;
  profileError.hidden = true;
  setProfilePhoto();
  renderSavedProfiles();
  profileAccountPanel.hidden = !profile;
  profileEditFields.hidden = Boolean(profile);
  profileTitle.textContent = profile ? "Profil sozlamalari" : "Ro‘yxatdan o‘tish";
  profileSubmit.textContent = profile ? "Saqlash" : "Ro‘yxatdan o‘tish";
  if (profile) {
    const age = getAge(profile.birthDate);
    profileAccountSummary.textContent = `${profile.firstName} ${profile.lastName}${age === null ? "" : ` · ${age} yosh`}`;
  }
  profileDialog.showModal();
  if (profile) document.querySelector("#profile-edit-open").focus();
  else profileFirstName.focus();
}

function showProfileError(message) {
  profileError.textContent = message;
  profileError.hidden = false;
}

function setCloudStatus(message, state = "idle") {
  cloudSyncStatus.textContent = message;
  cloudSyncStatus.dataset.state = state;
}

function persistCloudProfile(nextProfile) {
  const nextProfiles = profiles.some((savedProfile) => savedProfile.id === nextProfile.id)
    ? profiles.map((savedProfile) => savedProfile.id === nextProfile.id ? nextProfile : savedProfile)
    : [...profiles, nextProfile];
  localStorage.setItem(profilesStorageKey, JSON.stringify(nextProfiles));
  profiles = nextProfiles;
  activeProfileId = nextProfile.id;
  profile = nextProfile;
  renderSavedProfiles();
  renderProfile();
}

async function saveCloudSnapshot() {
  if (!cloudUser || !cloudDataReady || cloudSaveInProgress) return;
  cloudSaveDirty = false;
  cloudSaveInProgress = true;
  cloudLastSavedAt = Date.now();
  setCloudStatus("Ma’lumotlar bulutga saqlanmoqda…");
  try {
    const data = window.BilimProfileData.exportCloudData(cloudUser.uid);
    await window.BilimCloud.saveUserData(cloudUser.uid, profile, data);
    setCloudStatus("Google hisobiga sinxronlandi.", "success");
  } catch (error) {
    console.error("Ma’lumotlarni bulutga saqlab bo‘lmadi:", error);
    setCloudStatus(`Sinxronlash amalga oshmadi: ${error.message}`, "error");
  } finally {
    cloudSaveInProgress = false;
    if (cloudSaveDirty) scheduleCloudSave();
  }
}

function scheduleCloudSave() {
  if (!cloudUser || !cloudDataReady) return;
  cloudSaveDirty = true;
  if (cloudSaveTimer || cloudSaveInProgress) return;
  const delay = Math.max(0, 10000 - (Date.now() - cloudLastSavedAt));
  cloudSaveTimer = window.setTimeout(() => {
    cloudSaveTimer = null;
    saveCloudSnapshot();
  }, delay);
}

function applyRemoteCloudData(remote, uid) {
  if (!cloudDataReady || cloudUser?.uid !== uid || !remote) return;
  try {
    if (!remote.data || typeof remote.data !== "object" || Array.isArray(remote.data) ||
        (remote.profile !== null && !isValidProfile(remote.profile))) {
      throw new Error("Bulutdagi profil ma’lumotlari formati noto‘g‘ri.");
    }
    const restoredProfile = remote.profile ? { ...remote.profile, id: uid } : null;
    const currentData = window.BilimProfileData.exportCloudData(uid);
    if (JSON.stringify(currentData) === JSON.stringify(remote.data) &&
        JSON.stringify(profile) === JSON.stringify(restoredProfile)) return;
    window.BilimProfileData.importCloudData(uid, remote.data);
    if (restoredProfile) persistCloudProfile(restoredProfile);
    else {
      profile = null;
      activeProfileId = uid;
      renderProfile();
    }
    refreshProfileData();
    setCloudStatus("Boshqa qurilmadagi o‘zgarishlar sinxronlandi.", "success");
  } catch (error) {
    console.error("Boshqa qurilmadan kelgan ma’lumotlarni qo‘llab bo‘lmadi:", error);
    setCloudStatus(`Sinxronlash amalga oshmadi: ${error.message}`, "error");
  }
}

function fillProfileFromGoogleAccount(user) {
  const nameParts = typeof user.displayName === "string"
    ? user.displayName.trim().split(/\s+/).filter(Boolean)
    : [];
  if (!profileFirstName.value.trim() && nameParts.length) {
    profileFirstName.value = nameParts.shift();
  }
  if (!profileLastName.value.trim() && nameParts.length) {
    profileLastName.value = nameParts.join(" ");
  }
}

async function loadCloudAccount(user) {
  cloudLoadingUid = user.uid;
  if (cloudUnsubscribe) cloudUnsubscribe();
  cloudUser = user;
  cloudDataReady = false;
  cloudSaveDirty = false;
  cloudLastSavedAt = 0;
  cloudSignIn.textContent = "Google hisobini uzish";
  setCloudStatus("Bulutdagi ma’lumotlar yuklanmoqda…");
  try {
    const previousProfileId = window.BilimProfileData.getActiveProfileId();
    const localData = window.BilimProfileData.exportCloudData(previousProfileId);
    const localProfile = profile;
    const remote = await window.BilimCloud.loadUserData(user.uid);
    if (cloudUser?.uid !== user.uid) return;

    if (remote !== null) {
      if (!remote || typeof remote !== "object" || !remote.data ||
          typeof remote.data !== "object" || Array.isArray(remote.data) ||
          (remote.profile !== null && !isValidProfile(remote.profile))) {
        throw new Error("Bulutdagi profil ma’lumotlari formati noto‘g‘ri.");
      }
      window.BilimProfileData.setActiveProfile(user.uid);
      window.BilimProfileData.importCloudData(user.uid, remote.data);
      const restoredProfile = remote.profile
        ? { ...remote.profile, id: user.uid }
        : localProfile ? { ...localProfile, id: user.uid } : null;
      if (restoredProfile) persistCloudProfile(restoredProfile);
      else {
        profile = null;
        activeProfileId = user.uid;
        renderProfile();
      }
      refreshProfileData();
    } else {
      window.BilimProfileData.setActiveProfile(user.uid);
      window.BilimProfileData.importCloudData(user.uid, localData);
      if (localProfile) persistCloudProfile({ ...localProfile, id: user.uid });
      else {
        profile = null;
        activeProfileId = user.uid;
        renderProfile();
      }
      refreshProfileData();
      await window.BilimCloud.saveUserData(
        user.uid,
        profile,
        window.BilimProfileData.exportCloudData(user.uid)
      );
      cloudLastSavedAt = Date.now();
    }

    if (!profile) fillProfileFromGoogleAccount(user);
    cloudDataReady = true;
    setCloudStatus("Google hisobiga sinxronlandi.", "success");
    cloudUnsubscribe = window.BilimCloud.watchUserData(
      user.uid,
      (remote) => applyRemoteCloudData(remote, user.uid),
      (error) => {
        console.error("Bulutdagi o‘zgarishlarni kuzatib bo‘lmadi:", error);
        setCloudStatus(`Bulutdagi o‘zgarishlarni kuzatib bo‘lmadi: ${error.message}`, "error");
      }
    );
    cloudLoadingUid = null;
    if (remote?.profile == null && profile) scheduleCloudSave();
  } catch (error) {
    console.error("Bulutdagi ma’lumotlarni yuklab bo‘lmadi:", error);
    cloudDataReady = false;
    cloudLoadingUid = null;
    setCloudStatus(`Sinxronlash amalga oshmadi: ${error.message}`, "error");
  }
}

cloudSignIn.addEventListener("click", async () => {
  cloudSignIn.disabled = true;
  try {
    if (cloudUser) await window.BilimCloud.signOut();
    else {
      if (window.location.protocol === "file:") {
        throw new Error("Google bilan kirish uchun saytni localhost orqali oching; faylni bevosita ochganda kirish ishlamaydi.");
      }
      await window.BilimCloud.signIn();
    }
  } catch (error) {
    console.error("Google hisobi bilan ulanish amalga oshmadi:", error);
    const domainHelp = error.code === "auth/unauthorized-domain"
      ? " Firebase Authentication → Settings → Authorized domains bo‘limiga sayt manzilini qo‘shing."
      : "";
    setCloudStatus(`Google bilan ulanish amalga oshmadi: ${error.message}${domainHelp}`, "error");
  } finally {
    cloudSignIn.disabled = false;
  }
});

window.BilimCloud.onAuthStateChanged((user, error) => {
  if (error) {
    cloudDataReady = false;
    setCloudStatus(`Google hisobi holatini tekshirib bo‘lmadi: ${error.message}`, "error");
    return;
  }
  if (user) {
    if (cloudUser?.uid !== user.uid || (!cloudDataReady && cloudLoadingUid !== user.uid)) {
      loadCloudAccount(user);
    }
    return;
  }
  if (cloudUser) {
    if (cloudUnsubscribe) cloudUnsubscribe();
    cloudUnsubscribe = null;
    cloudUser = null;
    cloudDataReady = false;
    window.clearTimeout(cloudSaveTimer);
    cloudSaveDirty = false;
    cloudSignIn.textContent = "Google bilan sinxronlashni yoqish";
    setCloudStatus("Google hisobi uzildi. Bu qurilmadagi profil saqlanib qoldi.");
  }
});

window.addEventListener("bilim-profile-data-change", scheduleCloudSave);

function loadProfilePhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Rasmni o‘qib bo‘lmadi."));
        return;
      }
      const image = new Image();
      image.addEventListener("load", () => {
        const scale = Math.min(1, 512 / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("Rasmni kichraytirish uchun canvas ochilmadi."));
          return;
        }
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      });
      image.addEventListener("error", () => reject(new Error("Tanlangan rasmni ochib bo‘lmadi.")));
      image.src = reader.result;
    });
    reader.addEventListener("error", () => reject(new Error("Rasmni o‘qib bo‘lmadi.")));
    reader.readAsDataURL(file);
  });
}

document.querySelectorAll(".profile-trigger").forEach((button) => {
  button.addEventListener("click", openProfileDialog);
});

document.querySelector("#profile-close").addEventListener("click", () => profileDialog.close());

document.querySelector("#profile-edit-open").addEventListener("click", () => {
  profileAccountPanel.hidden = true;
  profileEditFields.hidden = false;
  profileTitle.textContent = "Profilni tahrirlash";
  profileFirstName.focus();
});

document.querySelector("#profile-account-logout").addEventListener("click", () => profileLogout.click());

savedProfileLogin.addEventListener("click", () => {
  const selectedProfile = profiles.find((savedProfile) => savedProfile.id === savedProfileSelect.value);
  if (!selectedProfile) {
    showProfileError("Saqlangan profilni tanlang.");
    return;
  }
  if (cloudUser && selectedProfile.id !== cloudUser.uid) {
    showProfileError("Boshqa profilga o‘tishdan oldin Google hisobini uzing.");
    return;
  }
  try {
    window.BilimProfileData.setActiveProfile(selectedProfile.id);
  } catch (error) {
    console.error("Profilga kirib bo‘lmadi:", error);
    showProfileError("Profilga kirib bo‘lmadi. Qayta urinib ko‘ring.");
    return;
  }
  activeProfileId = selectedProfile.id;
  profile = selectedProfile;
  renderProfile();
  refreshProfileData();
  scheduleCloudSave();
  profileDialog.close();
});

profileLogout.addEventListener("click", () => {
  try {
    window.BilimProfileData.setActiveProfile(null);
  } catch (error) {
    console.error("Profildan chiqib bo‘lmadi:", error);
    showProfileError("Profildan chiqib bo‘lmadi. Qayta urinib ko‘ring.");
    return;
  }

  activeProfileId = null;
  profile = null;
  profilePhotoData = null;
  profileFirstName.value = "";
  profileLastName.value = "";
  profileBirthDate.value = "";
  updateProfileAge();
  profilePhotoInput.value = "";
  profileError.hidden = true;
  profileTitle.textContent = "Ro‘yxatdan o‘tish";
  profileSubmit.textContent = "Ro‘yxatdan o‘tish";
  profileAccountPanel.hidden = true;
  profileEditFields.hidden = false;
  renderSavedProfiles();
  renderProfile();
  refreshProfileData();
  if (cloudUser) {
    if (cloudUnsubscribe) cloudUnsubscribe();
    cloudUnsubscribe = null;
    cloudUser = null;
    cloudDataReady = false;
    window.clearTimeout(cloudSaveTimer);
    cloudSaveDirty = false;
    cloudSignIn.textContent = "Google bilan sinxronlashni yoqish";
    setCloudStatus("Google hisobidan chiqilmoqda…");
    window.BilimCloud.signOut().then(() => {
      setCloudStatus("Google hisobi uzildi. Bu qurilmadagi profil saqlanib qoldi.");
    }).catch((error) => {
      console.error("Google hisobidan chiqib bo‘lmadi:", error);
      setCloudStatus(`Google hisobidan chiqib bo‘lmadi: ${error.message}`, "error");
    });
  }
  profileFirstName.focus();
});

profileBirthDate.addEventListener("input", updateProfileAge);

profilePhotoInput.addEventListener("change", async () => {
  const [file] = profilePhotoInput.files;
  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    showProfileError("PNG, JPG yoki WebP formatidagi rasmni tanlang.");
    profilePhotoInput.value = "";
    return;
  }
  if (file.size > 1.5 * 1024 * 1024) {
    showProfileError("Rasm hajmi 1,5 MB dan oshmasligi kerak.");
    profilePhotoInput.value = "";
    return;
  }
  try {
    profilePhotoData = await loadProfilePhoto(file);
    setProfilePhoto();
    profileError.hidden = true;
  } catch (error) {
    console.error("Profil rasmini yuklab bo‘lmadi:", error);
    showProfileError("Rasmni yuklab bo‘lmadi. Boshqa rasmni tanlab ko‘ring.");
  }
});

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const firstName = profileFirstName.value.trim();
  const lastName = profileLastName.value.trim();
  const birthDate = profileBirthDate.value;
  if (!firstName || !lastName) {
    showProfileError("Ism va familiyangizni kiriting.");
    return;
  }
  if (!isValidBirthDate(birthDate)) {
    showProfileError("Tug‘ilgan sanani to‘g‘ri kiriting.");
    return;
  }
  const nextProfile = {
    id: cloudUser?.uid || profile?.id || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    firstName,
    lastName,
    birthDate,
    photo: profilePhotoData
  };
  const nextProfiles = profile
    ? profiles.map((savedProfile) => savedProfile.id === profile.id ? nextProfile : savedProfile)
    : [...profiles, nextProfile];
  const adoptGuestData = profiles.length === 0;
  try {
    localStorage.setItem(profilesStorageKey, JSON.stringify(nextProfiles));
    window.BilimProfileData.setActiveProfile(nextProfile.id, adoptGuestData);
  } catch (error) {
    console.error("Profilni saqlab bo‘lmadi:", error);
    showProfileError("Profilni saqlab bo‘lmadi. Rasm hajmini kichraytirib qayta urinib ko‘ring.");
    return;
  }
  profiles = nextProfiles;
  activeProfileId = nextProfile.id;
  profile = nextProfile;
  renderSavedProfiles();
  renderProfile();
  refreshProfileData();
  profileDialog.close();
});

renderProfile();
savedReadingProgress = readReadingProgress();
renderBooks();
renderStudyStats();

function readTasks() {
  try {
    const savedTasks = window.BilimProfileData.getItem(taskStorageKey);
    if (!savedTasks) return [...defaultTasks];
    const parsedTasks = JSON.parse(savedTasks);
    if (!Array.isArray(parsedTasks) || !parsedTasks.every((task) =>
      task && typeof task.title === "string" && typeof task.done === "boolean"
    )) {
      throw new Error("Saqlangan vazifalar formati noto‘g‘ri.");
    }
    return parsedTasks;
  } catch (error) {
    console.error("Vazifalarni o‘qib bo‘lmadi:", error);
    return [...defaultTasks];
  }
}

let tasks = readTasks();

function saveTasks() {
  try {
    window.BilimProfileData.setItem(taskStorageKey, JSON.stringify(tasks));
  } catch (error) {
    console.error("Vazifalarni saqlab bo‘lmadi:", error);
  }
}

function renderTasks() {
  taskList.replaceChildren();
  tasks.forEach((task, index) => {
    const label = document.createElement("label");
    label.className = `task-item${task.done ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `${task.title} vazifasini bajarildi deb belgilash`);
    checkbox.addEventListener("change", () => {
      tasks[index].done = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    const customCheck = document.createElement("span");
    customCheck.className = "custom-check";
    customCheck.setAttribute("aria-hidden", "true");

    const text = document.createElement("span");
    text.className = "task-text";
    const title = document.createElement("strong");
    title.textContent = task.title;
    const detail = document.createElement("small");
    detail.textContent = task.detail || "Shaxsiy vazifa";
    text.append(title, detail);

    const time = document.createElement("span");
    time.className = "task-time";
    time.textContent = task.time || "";
    label.append(checkbox, customCheck, text, time);
    taskList.append(label);
  });

  const completedTasks = tasks.filter((task) => task.done).length;
  taskCount.textContent = `${completedTasks} / ${tasks.length}`;
}

function refreshProfileData() {
  savedReadingProgress = readReadingProgress();
  renderBooks();
  renderStudyStats();
  tasks = readTasks();
  renderTasks();
}

window.addEventListener("storage", (event) => {
  if (event.key === activeProfileStorageKey) {
    activeProfileId = window.BilimProfileData.getActiveProfileId();
    profile = profiles.find((savedProfile) => savedProfile.id === activeProfileId) || null;
    renderProfile();
    refreshProfileData();
  } else if ([
    "bilim-reading-progress",
    "bilim-daily-tasks"
  ].some((key) => event.key === key || event.key?.startsWith(`${key}::`))) {
    refreshProfileData();
    scheduleCloudSave();
  }
});

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = taskInput.value.trim();
  if (!title) {
    taskInput.focus();
    return;
  }
  tasks.push({ title, detail: "Shaxsiy vazifa", time: "", done: false });
  saveTasks();
  renderTasks();
  taskForm.reset();
  taskInput.focus();
});

renderSubjectCards();

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    searchInput.focus();
  }
});

const currentDate = new Date();
const weekdays = ["yakshanba", "dushanba", "seshanba", "chorshanba", "payshanba", "juma", "shanba"];
const months = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const dateLabel = `${currentDate.getDate()}-${months[currentDate.getMonth()]}`;
document.querySelector("#today-date").textContent = `${dateLabel} ${currentDate.getFullYear()}`;
document.querySelector(".welcome-row .eyebrow").innerHTML =
  `${weekdays[currentDate.getDay()].toLocaleUpperCase("uz")}, ${dateLabel.toLocaleUpperCase("uz")} <span class="eyebrow-star">✳</span>`;

const quizzes = {
  math: {
    title: "Matematika",
    levels: {
      easy: {
        label: "Oson",
        source: "https://www.khanacademy.org/math/arithmetic",
        questions: [
          { text: "7 + 5 nechaga teng?", options: ["10", "11", "12", "13"], answer: 2, explanation: "7 ga 5 ni qo‘shsak, 12 bo‘ladi." },
          { text: "9 × 3 nechaga teng?", options: ["18", "27", "21", "36"], answer: 1, explanation: "9 ni uch marta olamiz: 9 + 9 + 9 = 27." },
          { text: "20 ning yarmi nechaga teng?", options: ["5", "10", "15", "20"], answer: 1, explanation: "20 ni 2 ga bo‘lsak, 10 chiqadi." },
          { text: "Qaysi son juft?", options: ["7", "11", "14", "19"], answer: 2, explanation: "14 ikkiga qoldiqsiz bo‘linadi, demak u juft son." }
        ]
      },
      medium: {
        label: "O‘rta",
        source: "https://www.khanacademy.org/math/algebra/one-variable-linear-equations",
        questions: [
          { text: "3x + 7 = 22 bo‘lsa, x nechaga teng?", options: ["3", "5", "7", "9"], answer: 1, explanation: "7 ni ayirib, 3 ga bo‘lamiz: x = 5." },
          { text: "240 ning 25 foizi qancha?", options: ["40", "50", "60", "80"], answer: 2, explanation: "25% — to‘rtdan bir, 240 ÷ 4 = 60." },
          { text: "3/4 + 1/8 yig‘indisini toping.", options: ["4/12", "5/8", "7/8", "1"], answer: 2, explanation: "3/4 = 6/8, demak 6/8 + 1/8 = 7/8." },
          { text: "Bo‘yi 8 sm, eni 5 sm bo‘lgan to‘g‘ri to‘rtburchak perimetri qancha?", options: ["13 sm", "26 sm", "40 sm", "80 sm"], answer: 1, explanation: "Perimetr 2 × (8 + 5) = 26 sm." }
        ]
      },
      hard: {
        label: "Qiyin",
        source: "https://www.khanacademy.org/math/algebra",
        questions: [
          { text: "x + y = 11 va x − y = 3. x nechaga teng?", options: ["4", "7", "8", "14"], answer: 1, explanation: "Tenglamalarni qo‘shsak 2x = 14, shuning uchun x = 7." },
          { text: "x² − 5x + 6 = 0 tenglamaning ildizlari qaysi?", options: ["1 va 6", "−2 va −3", "2 va 3", "−1 va −6"], answer: 2, explanation: "(x − 2)(x − 3) = 0, demak ildizlar 2 va 3." },
          { text: "Nisbat 3:5, jami 64. Kichik ulush nechaga teng?", options: ["16", "24", "32", "40"], answer: 1, explanation: "Jami 8 ulush; 64 ÷ 8 × 3 = 24." },
          { text: "Ikki kubik tashlanganda yig‘indi 7 chiqish ehtimoli qancha?", options: ["1/12", "1/6", "1/4", "1/3"], answer: 1, explanation: "36 teng imkoniyatdan 6 tasida yig‘indi 7: 6/36 = 1/6." }
        ]
      }
    }
  },
  english: {
    title: "Ingliz tili",
    levels: {
      easy: {
        label: "Oson",
        source: "https://learnenglish.britishcouncil.org/grammar/a1-a2-grammar",
        questions: [
          { text: "“Olma” so‘zining inglizchasi qaysi?", options: ["Apple", "Table", "Water", "Window"], answer: 0, explanation: "“Olma” ingliz tilida apple deyiladi." },
          { text: "“I ___ a student.” Gapni to‘ldiring.", options: ["am", "is", "are", "be"], answer: 0, explanation: "I bilan am ishlatiladi: I am a student." },
          { text: "“Kitoblar” so‘zining to‘g‘ri tarjimasi qaysi?", options: ["Book", "Books", "A book", "Booking"], answer: 1, explanation: "Ko‘plikdagi “kitoblar” — books." },
          { text: "“Good morning” qachon aytiladi?", options: ["Ertalab", "Xayrlashganda", "Kechasi", "Minnatdorchilikda"], answer: 0, explanation: "Good morning — ertalab aytiladigan salomlashuv." }
        ]
      },
      medium: {
        label: "O‘rta",
        source: "https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar",
        questions: [
          { text: "If it ___ tomorrow, we will stay at home.", options: ["rains", "will rain", "rained", "would rain"], answer: 0, explanation: "Birinchi shart gapida if-qismida hozirgi oddiy zamon ishlatiladi." },
          { text: "She ___ in London since 2020.", options: ["lives", "lived", "has lived", "is living"], answer: 2, explanation: "Since bilan hozirgacha davom etayotgan holat uchun Present Perfect ishlatiladi." },
          { text: "By the time we arrived, the film ___.", options: ["starts", "has started", "had started", "will start"], answer: 2, explanation: "Boshqa o‘tgan voqeadan oldin sodir bo‘lgan ish Past Perfect bilan ifodalanadi." },
          { text: "This is the book ___ I told you about.", options: ["who", "where", "that", "whose"], answer: 2, explanation: "Book — narsa; aniqlovchi ergash gapda that ishlatilishi mumkin." }
        ]
      },
      hard: {
        label: "Qiyin",
        source: "https://learnenglish.britishcouncil.org/grammar/b1-b2-grammar",
        questions: [
          { text: "If I ___ you, I would apologize.", options: ["am", "was", "were", "will be"], answer: 2, explanation: "Maslahat beruvchi ikkinchi shart gapida odatda “If I were you” deyiladi." },
          { text: "“Not until the lights went out ___ how dark the room was.”", options: ["I realized", "did I realize", "I had realized", "realized I"], answer: 1, explanation: "Not until gap boshida kelganda bosh gapda yordamchi fe’l bilan inversiya qilinadi." },
          { text: "The report ___ by Friday.", options: ["must complete", "must be completed", "must have completing", "must completed"], answer: 1, explanation: "Majhul nisbatda modal fe’ldan keyin be + past participle keladi." },
          { text: "Despite ___ tired, she continued working.", options: ["be", "was", "being", "been"], answer: 2, explanation: "Despite predlogidan keyin fe’lning -ing shakli ishlatiladi." }
        ]
      }
    }
  },
  science: {
    title: "Tabiiy fanlar",
    levels: {
      easy: {
        label: "Oson",
        source: "https://education.nationalgeographic.org/resource/photosynthesis/",
        questions: [
          { text: "O‘simliklar quyosh nuri yordamida nima hosil qiladi?", options: ["Oziqa", "Tosh", "Tuproq", "Qum"], answer: 0, explanation: "Fotosintezda o‘simliklar quyosh energiyasidan foydalanib oziqa hosil qiladi." },
          { text: "O‘simlik suvni asosan qaysi qismi bilan shimadi?", options: ["Guli", "Ildizi", "Mevasi", "Bargi"], answer: 1, explanation: "Ildizlar tuproqdan suv va mineral moddalarni shimadi." },
          { text: "Suv odatdagi sharoitda necha °C da muzlaydi?", options: ["0 °C", "10 °C", "50 °C", "100 °C"], answer: 0, explanation: "Suv odatdagi atmosfera bosimida 0 °C da muzlaydi." },
          { text: "Quyoshga eng yaqin sayyora qaysi?", options: ["Yer", "Mars", "Merkuriy", "Yupiter"], answer: 2, explanation: "Quyosh tizimidagi unga eng yaqin sayyora — Merkuriy." }
        ]
      },
      medium: {
        label: "O‘rta",
        source: "https://education.nationalgeographic.org/resource/photosynthesis/",
        questions: [
          { text: "Fotosintezning yorug‘likka bog‘liq bosqichi xloroplastning qayerida kechadi?", options: ["Stromada", "Tilakoid membranasida", "Yadroda", "Hujayra devorida"], answer: 1, explanation: "Yorug‘likka bog‘liq reaksiyalar tilakoid membranasida sodir bo‘ladi." },
          { text: "Fotosintezda o‘simliklar havodan qaysi gazni oladi?", options: ["Kislorod", "Azot", "Karbonat angidrid", "Vodorod"], answer: 2, explanation: "O‘simlik karbonat angidrid va suvdan foydalanib glyukoza hosil qiladi." },
          { text: "Xlorofill qaysi rangdagi yorug‘likni ko‘proq qaytaradi?", options: ["Yashil", "Qizil", "Ko‘k", "Binafsha"], answer: 0, explanation: "Xlorofill yashil yorug‘likni qaytaradi; shu sabab o‘simlik yashil ko‘rinadi." },
          { text: "Fotosintezda yorug‘lik energiyasi avval qaysi molekulalarda kimyoviy energiya sifatida saqlanadi?", options: ["ATP va NADPH", "DNK va RNK", "Kislorod va azot", "Kraxmal va sellyuloza"], answer: 0, explanation: "Yorug‘lik reaksiyalarida energiya ATP va NADPH shakliga o‘tkaziladi." }
        ]
      },
      hard: {
        label: "Qiyin",
        source: "https://education.nationalgeographic.org/resource/photosynthesis/",
        questions: [
          { text: "Kalvin sikli xloroplastning qaysi qismida kechadi?", options: ["Tilakoid bo‘shlig‘ida", "Stromada", "Mitoxondriyada", "Hujayra membranasida"], answer: 1, explanation: "Yorug‘likka bog‘liq bo‘lmagan bosqich — Kalvin sikli stromada kechadi." },
          { text: "Fotosintezda oksidlanib elektron yo‘qotadigan modda qaysi?", options: ["Suv", "Karbonat angidrid", "Glyukoza", "Xlorofill"], answer: 0, explanation: "Suv oksidlanib elektron yo‘qotadi; karbonat angidrid esa qaytariladi." },
          { text: "C4 fotosintezidagi dastlabki barqaror birikma necha uglerod atomiga ega?", options: ["2", "3", "4", "6"], answer: 2, explanation: "C4 yo‘lida to‘rt uglerodli oraliq birikma hosil bo‘ladi." },
          { text: "C4 fotosintezining muhim afzalligi nimada?", options: ["Kam yorug‘lik yoki suvli muhitda yaxshi o‘sishga yordam beradi", "O‘simlikka tuproqsiz yashash imkonini beradi", "Kislorod hosil bo‘lishini to‘xtatadi", "Quyosh nuriga ehtiyojni butunlay yo‘qotadi"], answer: 0, explanation: "C4 yo‘li suv yoki yorug‘lik cheklangan sharoitlarda o‘simlikka ustunlik beradi." }
        ]
      }
    }
  },
  history: {
    title: "Tarix",
    levels: {
      easy: {
        label: "Oson",
        source: "https://www.khanacademy.org/humanities/world-history",
        questions: [
          { text: "Qadimgi Misr qaysi daryo bo‘yida rivojlangan?", options: ["Nil", "Amudaryo", "Volga", "Amazonka"], answer: 0, explanation: "Nil daryosi qadimgi Misr dehqonchiligi va hayotida muhim bo‘lgan." },
          { text: "Qadimgi Misr hukmdorlari qanday atalgan?", options: ["Fir’avn", "Ritsar", "Konsul", "Amir"], answer: 0, explanation: "Qadimgi Misr hukmdorlari fir’avn deb atalgan." },
          { text: "Tarixni o‘rganishda qadimiy yozuvlar nimaga yordam beradi?", options: ["O‘tmish haqida bilishga", "Ob-havoni o‘zgartirishga", "Kelajakni aniq aytishga", "Vaqtni to‘xtatishga"], answer: 0, explanation: "Yozma manbalar o‘tmishdagi odamlar va voqealar haqida ma’lumot beradi." },
          { text: "Arxeologlar qadimgi hayotni o‘rganishda nimalarni tekshiradi?", options: ["Qadimiy buyum va yodgorliklarni", "Faqat yulduzlarni", "Faqat bulutlarni", "Kelajak xaritalarini"], answer: 0, explanation: "Arxeologlar topilgan buyumlar va yodgorliklarni o‘rganib, qadimgi hayot haqida xulosa qiladi." }
        ]
      },
      medium: {
        label: "O‘rta",
        source: "https://www.khanacademy.org/humanities/world-history",
        questions: [
          { text: "Buyuk Ipak yo‘li asosan qaysi hududlarni bog‘lagan?", options: ["Sharqiy Osiyo va Yevropani", "Faqat Afrikaning shimoli va janubini", "Amerika va Avstraliyani", "Faqat Hindiston va Yaponiyani"], answer: 0, explanation: "Ipak yo‘li Osiyo, Yaqin Sharq va Yevropani bog‘lagan savdo yo‘llari tarmog‘i edi." },
          { text: "Sanoat inqilobi dastlab qaysi mamlakatda boshlandi?", options: ["Fransiya", "Buyuk Britaniya", "Ispaniya", "Rossiya"], answer: 1, explanation: "Sanoat inqilobi XVIII asrda dastlab Buyuk Britaniyada boshlandi." },
          { text: "Fransuz inqilobi qaysi yilda boshlandi?", options: ["1776", "1789", "1815", "1848"], answer: 1, explanation: "Fransuz inqilobi 1789-yilda boshlandi." },
          { text: "O‘rta asrlardagi feodal tuzumda yer evaziga xizmat va sadoqat ko‘rsatgan jangchi tabaqa kimlar edi?", options: ["Ritsarlar", "Savdogarlar", "Hunarmandlar", "Dehqonlar"], answer: 0, explanation: "Feodal munosabatlarda ritsarlar yer yoki homiylik evaziga harbiy xizmat qilgan." }
        ]
      },
      hard: {
        label: "Qiyin",
        source: "https://www.khanacademy.org/humanities/world-history",
        questions: [
          { text: "“Pax Mongolica” atamasi nimani anglatadi?", options: ["Mo‘g‘ullar hukmronligi ostida savdo va aloqalar nisbatan xavfsizlashgan davrni", "Rim imperiyasining parchalanishini", "Ipak ishlab chiqarish usulini", "Xitoydagi dehqonlar qo‘zg‘olonini"], answer: 0, explanation: "Mo‘g‘ullar imperiyasi davridagi nisbiy barqarorlik Yevrosiyo bo‘ylab savdo va aloqalarga yordam bergan." },
          { text: "Qora o‘lat (Black Death) Yevropada eng og‘ir qaysi davrda tarqaldi?", options: ["XI asrda", "XIII asrda", "XIV asrda", "XVI asrda"], answer: 2, explanation: "Pandemiyaning Yevropadagi eng yirik to‘lqini 1347–1351-yillarda, XIV asrda yuz bergan." },
          { text: "Uyg‘onish davri gumanizmi nimaga alohida urg‘u berdi?", options: ["Inson salohiyati va klassik merosni o‘rganishga", "Faqat harbiy yurishlarga", "Feodal soliqlarni ko‘paytirishga", "Sanoat mashinalarini yaratishga"], answer: 0, explanation: "Uyg‘onish gumanizmi inson, uning qobiliyatlari va qadimgi yunon-rim merosiga qiziqishni kuchaytirdi." },
          { text: "Sovuq urushning asosiy geosiyosiy raqiblari kimlar edi?", options: ["AQSh va Sovet Ittifoqi", "Rim va Karfagen", "Xitoy va Yaponiya", "Fransiya va Ispaniya"], answer: 0, explanation: "Sovuq urush asosan AQSh va Sovet Ittifoqi boshchiligidagi bloklar o‘rtasidagi raqobat edi." }
        ]
      }
    }
  }
};

const quizPanel = document.querySelector("#quiz-panel");
const quizTitle = document.querySelector("#quiz-title");
const quizContent = document.querySelector("#quiz-content");
let activeQuiz = null;
let currentQuiz = null;
let currentLevel = null;
let quizIndex = 0;
let quizScore = 0;
let answered = false;

function createQuizSourceLink(quiz) {
  const link = document.createElement("a");
  link.className = "quiz-source";
  link.href = quiz.source;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Savollar manbasi ↗";
  return link;
}

function renderQuizResult() {
  const result = document.createElement("div");
  result.className = "quiz-result";
  const heading = document.createElement("h4");
  heading.textContent = quizScore === currentQuiz.questions.length ? "Ajoyib natija!" : "Test yakunlandi!";
  const summary = document.createElement("p");
  summary.textContent = `${currentQuiz.questions.length} ta savoldan ${quizScore} tasiga to‘g‘ri javob berding. Xohlasang, yana urinib ko‘r.`;
  const scorePercent = document.createElement("p");
  scorePercent.className = "quiz-result-percent";
  scorePercent.textContent = `Natija: ${Math.round((quizScore / currentQuiz.questions.length) * 100)}%`;
  const footer = document.createElement("div");
  footer.className = "quiz-footer";
  const restart = document.createElement("button");
  restart.className = "quiz-restart";
  restart.type = "button";
  restart.textContent = "Qayta ishlash";
  restart.addEventListener("click", startQuiz);
  footer.append(restart, createQuizSourceLink(currentQuiz));
  result.append(heading, summary, scorePercent, footer);
  quizContent.replaceChildren(result);
}

function renderQuizQuestion() {
  const question = currentQuiz.questions[quizIndex];
  const progress = document.createElement("p");
  progress.className = "quiz-progress";
  progress.textContent = `Savol ${quizIndex + 1} / ${currentQuiz.questions.length}`;
  const questionText = document.createElement("p");
  questionText.className = "quiz-question";
  questionText.textContent = question.text;
  const options = document.createElement("div");
  options.className = "quiz-options";
  options.setAttribute("role", "group");
  options.setAttribute("aria-label", "Javob variantlari");
  const feedback = document.createElement("p");
  feedback.className = "quiz-feedback";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "quiz-option";
    button.type = "button";
    button.textContent = option;
    button.addEventListener("click", () => {
      if (answered) return;
      answered = true;
      const isCorrect = index === question.answer;
      if (isCorrect) quizScore += 1;
      options.querySelectorAll("button").forEach((choice, choiceIndex) => {
        choice.disabled = true;
        if (choiceIndex === question.answer) choice.classList.add("correct");
        else if (choiceIndex === index) choice.classList.add("incorrect");
      });
      feedback.className = `quiz-feedback ${isCorrect ? "is-correct" : "is-incorrect"}`;
      feedback.textContent = `${isCorrect ? "To‘g‘ri!" : "Hali emas."} ${question.explanation}`;
      next.disabled = false;
    });
    options.append(button);
  });

  const footer = document.createElement("div");
  footer.className = "quiz-footer";
  const next = document.createElement("button");
  next.className = "quiz-next";
  next.type = "button";
  next.disabled = true;
  next.textContent = quizIndex === currentQuiz.questions.length - 1 ? "Natijani ko‘rish" : "Keyingi savol →";
  next.addEventListener("click", () => {
    if (!answered) return;
    quizIndex += 1;
    if (quizIndex === currentQuiz.questions.length) {
      renderQuizResult();
      return;
    }
    answered = false;
    renderQuizQuestion();
  });
  footer.append(next, createQuizSourceLink(currentQuiz));
  quizContent.replaceChildren(progress, questionText, options, feedback, footer);
}

function startQuiz() {
  quizIndex = 0;
  quizScore = 0;
  answered = false;
  renderQuizQuestion();
}

function showQuizLevels(quiz) {
  const picker = document.createElement("div");
  picker.className = "quiz-level-picker";
  const description = document.createElement("p");
  description.textContent = "Bilimingga mos darajani tanla:";
  const buttons = document.createElement("div");
  buttons.className = "quiz-level-options";
  Object.entries(quiz.levels).forEach(([level, levelQuiz]) => {
    const button = document.createElement("button");
    button.className = "quiz-level-button";
    button.type = "button";
    button.textContent = levelQuiz.label;
    button.addEventListener("click", () => {
      currentLevel = level;
      currentQuiz = levelQuiz;
      quizTitle.textContent = `${quiz.title} — ${levelQuiz.label.toLocaleLowerCase("uz")} test`;
      startQuiz();
      quizTitle.focus({ preventScroll: true });
    });
    buttons.append(button);
  });
  picker.append(description, buttons);
  quizContent.replaceChildren(picker);
}

document.querySelector("#quiz-close").addEventListener("click", () => {
  quizPanel.hidden = true;
  activeQuiz = null;
});

const timerDisplay = document.querySelector("#timer-display");
const timerStart = document.querySelector("#timer-start");
const timerReset = document.querySelector("#timer-reset");
const initialSeconds = 25 * 60;
let remainingSeconds = initialSeconds;
let timerInterval = null;

function renderTimer() {
  const minutes = Math.floor(remainingSeconds / 60).toString().padStart(2, "0");
  const seconds = (remainingSeconds % 60).toString().padStart(2, "0");
  timerDisplay.textContent = `${minutes}:${seconds}`;
}

timerStart.addEventListener("click", () => {
  if (timerInterval) {
    window.clearInterval(timerInterval);
    timerInterval = null;
    timerStart.innerHTML = 'Davom etish <span aria-hidden="true">→</span>';
    return;
  }
  if (remainingSeconds === 0) remainingSeconds = initialSeconds;
  timerStart.innerHTML = 'To‘xtatish <span aria-hidden="true">Ⅱ</span>';
  timerInterval = window.setInterval(() => {
    remainingSeconds -= 1;
    window.BilimStats.addStudySeconds(1);
    renderStudyStats();
    renderTimer();
    if (remainingSeconds === 0) {
      window.clearInterval(timerInterval);
      timerInterval = null;
      timerStart.innerHTML = 'Yana boshlash <span aria-hidden="true">→</span>';
    }
  }, 1000);
});

timerReset.addEventListener("click", () => {
  if (timerInterval) window.clearInterval(timerInterval);
  timerInterval = null;
  remainingSeconds = initialSeconds;
  renderTimer();
  timerStart.innerHTML = 'Boshlash <span aria-hidden="true">→</span>';
});

renderTasks();
renderTimer();
