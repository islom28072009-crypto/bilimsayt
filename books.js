function escapeCoverText(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&apos;"
  })[character]);
}

function createBookCover(title, author, color, index) {
  const palettes = {
    lavender: ["#484063", "#d9c8a4"],
    peach: ["#8b4e38", "#f0c98e"],
    blue: ["#274b5b", "#d4bd86"],
    mint: ["#315847", "#e0c989"]
  };
  const [background, accent] = palettes[color];
  const words = title.split(/\s+/);
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > 16 && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });
  if (line) lines.push(line);
  const titleStart = 205 - ((Math.min(lines.length, 4) - 1) * 17);
  const titleLines = lines.slice(0, 4).map((text, lineIndex) =>
    `<text x="28" y="${titleStart + lineIndex * 35}" fill="#fffaf0" font-family="Georgia,serif" font-size="27" font-weight="700">${escapeCoverText(text)}</text>`
  ).join("");
  const ornament = index % 2 === 0
    ? '<circle cx="250" cy="112" r="52" fill="none" stroke="#fffaf0" stroke-opacity=".3" stroke-width="2"/><circle cx="250" cy="112" r="39" fill="none" stroke="#fffaf0" stroke-opacity=".2"/>'
    : '<path d="M215 68h70v90h-70zM225 78h50v70h-50z" fill="none" stroke="#fffaf0" stroke-opacity=".28" stroke-width="2"/>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 440"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="${background}"/><stop offset="1" stop-color="#172a27"/></linearGradient></defs><rect width="320" height="440" fill="url(#g)"/><path d="M18 18h284v404H18z" fill="none" stroke="${accent}" stroke-opacity=".75" stroke-width="2"/><path d="M29 29h262v382H29z" fill="none" stroke="#fffaf0" stroke-opacity=".2"/>${ornament}<text x="30" y="58" fill="${accent}" font-family="Arial,sans-serif" font-size="12" font-weight="700" letter-spacing="2">O‘ZBEK ADABIYOTI</text>${titleLines}<path d="M30 345h100" stroke="${accent}" stroke-width="3"/><text x="30" y="378" fill="#fffaf0" font-family="Arial,sans-serif" font-size="15">${escapeCoverText(author)}</text><text x="30" y="400" fill="${accent}" font-family="Arial,sans-serif" font-size="10" letter-spacing="1">BILIM · MUTOLAA</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

window.readingBooks = [
  {
    id: "uz-otkan-kunlar",
    textFile: "book-texts/uz-otkan-kunlar.js",
    title: "O‘tkan kunlar",
    author: "Abdulla Qodiriy",
    genre: "Roman",
    language: "O‘zbekcha",
    audiences: ["school", "student", "applicant"],
    description: "XIX asr Turkistonidagi muhabbat, oila va ijtimoiy hayot haqida tarixiy roman.",
    url: "book-reader.html?book=uz-otkan-kunlar",
    source: "Wikisource · PD-Uzbekistan",
    cover: "O",
    color: "lavender"
  },
  {
    id: "uz-kecha-kunduz",
    textFile: "book-texts/uz-kecha-kunduz.js",
    title: "Kecha va kunduz",
    author: "Abdulhamid Cho‘lpon",
    genre: "Roman",
    language: "O‘zbekcha",
    audiences: ["school", "student", "applicant"],
    description: "Zebi taqdiri orqali o‘z davrining hayoti va ijtimoiy muammolarini yoritgan roman.",
    url: "book-reader.html?book=uz-kecha-kunduz",
    source: "Wikisource · PD-Uzbekistan",
    cover: "K",
    color: "blue"
  },
  {
    id: "uz-jinlar-bazmi",
    textFile: "book-texts/uz-jinlar-bazmi.js",
    title: "Jinlar bazmi",
    author: "Abdulla Qodiriy",
    genre: "Hikoya",
    language: "O‘zbekcha",
    audiences: ["school", "student"],
    description: "Xalqona hikoya uslubida yozilgan, sirli voqealar tasvirlangan to‘liq hikoya.",
    url: "book-reader.html?book=uz-jinlar-bazmi",
    source: "Wikisource · PD-Uzbekistan",
    cover: "J",
    color: "blue"
  },
  {
    id: "uz-uloqda",
    textFile: "book-texts/uz-uloqda.js",
    title: "Uloqda",
    author: "Abdulla Qodiriy",
    genre: "Hikoya",
    language: "O‘zbekcha",
    audiences: ["school", "applicant"],
    description: "Uloq tomoshasiga oshiqib otlangan bolaning nigohi bilan yozilgan hikoya.",
    url: "book-reader.html?book=uz-uloqda",
    source: "Wikisource · PD-Uzbekistan",
    cover: "U",
    color: "peach"
  },
  {
    id: "uz-baxtsiz-kuyov",
    textFile: "book-texts/uz-baxtsiz-kuyov.js",
    title: "Baxtsiz kuyov",
    author: "Abdulla Qodiriy",
    genre: "Drama",
    language: "O‘zbekcha",
    audiences: ["school", "student", "applicant"],
    description: "Turkiston maishatidagi voqealarni aks ettirgan to‘rt pardali sahna asari.",
    url: "book-reader.html?book=uz-baxtsiz-kuyov",
    source: "Wikisource · PD-Uzbekistan",
    cover: "B",
    color: "mint"
  },
  {
    id: "uz-ona",
    textFile: "book-texts/uz-ona.js",
    title: "Ona",
    author: "Hamza Hakimzoda Niyoziy",
    genre: "She’riyat",
    language: "O‘zbekcha",
    audiences: ["school", "applicant"],
    description: "Ona mehrini va farzandning minnatdorligini tarannum etuvchi she’r.",
    url: "book-reader.html?book=uz-ona",
    source: "Wikisource · PD-Uzbekistan",
    cover: "O",
    color: "peach"
  },
  {
    id: "uz-ilm-ista",
    textFile: "book-texts/uz-ilm-ista.js",
    title: "Ilm ista",
    author: "Hamza Hakimzoda Niyoziy",
    genre: "She’riyat",
    language: "O‘zbekcha",
    audiences: ["school", "applicant"],
    description: "Ilmga intilish va ma’rifatning qadrini ulug‘lovchi she’r.",
    url: "book-reader.html?book=uz-ilm-ista",
    source: "Wikisource · PD-Uzbekistan",
    cover: "I",
    color: "lavender"
  },
  {
    id: "uz-maktab",
    textFile: "book-texts/uz-maktab.js",
    title: "Maktab",
    author: "Hamza Hakimzoda Niyoziy",
    genre: "She’riyat",
    language: "O‘zbekcha",
    audiences: ["school"],
    description: "Maktab, ta’lim va ma’rifatning ahamiyatiga bag‘ishlangan she’r.",
    url: "book-reader.html?book=uz-maktab",
    source: "Wikisource · PD-Uzbekistan",
    cover: "M",
    color: "blue"
  },
  {
    id: "uz-kitob",
    textFile: "book-texts/uz-kitob.js",
    title: "Kitob",
    author: "Hamza Hakimzoda Niyoziy",
    genre: "She’riyat",
    language: "O‘zbekcha",
    audiences: ["school", "applicant"],
    description: "Kitobni bilim va ma’rifat manbai sifatida madh etuvchi she’r.",
    url: "book-reader.html?book=uz-kitob",
    source: "Wikisource · PD-Uzbekistan",
    cover: "K",
    color: "mint"
  },
  {
    id: "uz-turkiston-muxtoriyatina",
    textFile: "book-texts/uz-turkiston-muxtoriyatina.js",
    title: "Turkiston muxtoriyatina",
    author: "Hamza Hakimzoda Niyoziy",
    genre: "She’riyat",
    language: "O‘zbekcha",
    audiences: ["student", "applicant"],
    description: "Turkiston muxtoriyati haqidagi tarixiy davr she’ri.",
    url: "book-reader.html?book=uz-turkiston-muxtoriyatina",
    source: "Wikisource · PD-Uzbekistan",
    cover: "T",
    color: "lavender"
  },
  {
    id: "uz-turkiy-guliston",
    textFile: "book-texts/uz-turkiy-guliston.js",
    title: "Turkiy guliston yoxud axloq",
    author: "Abdulla Avloniy",
    genre: "Ma’rifiy nasr",
    language: "O‘zbekcha",
    audiences: ["school", "student", "applicant"],
    description: "Ilm, tarbiya, vatan va yaxshi xulq haqidagi ma’rifiy asar.",
    url: "book-reader.html?book=uz-turkiy-guliston",
    source: "Wikisource · PD-Uzbekistan",
    sourceUrl: "https://wikisource.org/wiki/Turkiy_Guliston_yoxud_axloq",
    cover: "T",
    color: "mint"
  },
  {
    id: "uz-padarkush",
    textFile: "book-texts/uz-padarkush.js",
    title: "Padarkush",
    author: "Mahmudxo‘ja Behbudiy",
    genre: "Drama",
    language: "O‘zbekcha",
    audiences: ["school", "student", "applicant"],
    description: "Jaholat va tarbiyasizlik oqibatlarini ko‘rsatgan uch pardali drama.",
    url: "book-reader.html?book=uz-padarkush",
    source: "Wikisource · PD-old",
    sourceUrl: "https://wikisource.org/wiki/Padarkush",
    cover: "P",
    color: "peach"
  },
  {
    id: "uz-musulmon-sevgisi",
    textFile: "book-texts/uz-musulmon-sevgisi.js",
    title: "Musulmon sevgisi",
    author: "Abdurauf Fitrat",
    genre: "Hikoya",
    language: "O‘zbekcha",
    audiences: ["school", "student", "applicant"],
    description: "Yaradorlarning bir-biriga mehr va fidoyiligini hikoya qiladi.",
    url: "book-reader.html?book=uz-musulmon-sevgisi",
    source: "Wikisource · PD-Uzbekistan",
    sourceUrl: "https://wikisource.org/wiki/Musulmon_sevgisi",
    cover: "M",
    color: "blue"
  },
  {
    id: "uz-bir-amo-bolaning-hasrati",
    textFile: "book-texts/uz-bir-amo-bolaning-hasrati.js",
    title: "Bir a’mo bolaning hasrati",
    author: "Mahmudxo‘ja Behbudiy",
    genre: "Hikoya",
    language: "O‘zbekcha",
    audiences: ["school", "applicant"],
    description: "Ko‘zi ojiz bolaning onasini ko‘rish orzusini ifodalovchi ta’sirli asar.",
    url: "book-reader.html?book=uz-bir-amo-bolaning-hasrati",
    source: "Wikisource · PD-old",
    sourceUrl: "https://wikisource.org/wiki/Bir_a%E2%80%99mo_bolaning_hasrati",
    cover: "B",
    color: "lavender"
  },
  {
    id: "uz-zarbulmasal",
    textFile: "book-texts/uz-zarbulmasal.js",
    title: "Zarbulmasal",
    author: "Rojiy Xo‘qandiy",
    genre: "Hikmatli she’riyat",
    language: "O‘zbekcha",
    audiences: ["school", "student", "applicant"],
    description: "Maqol, pand-nasihat va xalqona hikmatlarga boy mumtoz she’riy to‘plam.",
    url: "book-reader.html?book=uz-zarbulmasal",
    source: "Wikisource · PD-Uzbekistan",
    sourceUrl: "https://wikisource.org/wiki/Zarbulmasal",
    cover: "Z",
    color: "peach"
  },
  {
    id: "bilim-school-study-guide",
    textFile: "book-texts/uz-maktab-oqish-qollanmasi.js",
    title: "Maktab o‘quvchisi uchun o‘qish qo‘llanmasi",
    author: "Bilim tahririyati",
    genre: "O‘quv qo‘llanma",
    language: "O‘zbekcha",
    audiences: ["school"],
    description: "Reja tuzish, matnni tushunish va o‘rganganlarni eslab qolish bo‘yicha tavsiyalar.",
    url: "book-reader.html?book=bilim-school-study-guide",
    source: "Bilim · mualliflik qo‘llanmasi",
    cover: "M",
    color: "mint"
  },
  {
    id: "bilim-student-research-guide",
    textFile: "book-texts/uz-talaba-ilmiy-oqish.js",
    title: "Talaba uchun ilmiy o‘qish va manba bilan ishlash",
    author: "Bilim tahririyati",
    genre: "O‘quv qo‘llanma",
    language: "O‘zbekcha",
    audiences: ["student"],
    description: "Ilmiy savol tuzish, manbalarni baholash, qayd olish va iqtibos keltirish asoslari.",
    url: "book-reader.html?book=bilim-student-research-guide",
    source: "Bilim · mualliflik qo‘llanmasi",
    cover: "T",
    color: "blue"
  },
  {
    id: "bilim-applicant-prep-guide",
    textFile: "book-texts/uz-abituriyent-tayyorgarlik.js",
    title: "Abituriyent uchun tayyorgarlik qo‘llanmasi",
    author: "Bilim tahririyati",
    genre: "O‘quv qo‘llanma",
    language: "O‘zbekcha",
    audiences: ["applicant"],
    description: "Haftalik reja, sinov testlari va xatolar ustida ishlash bo‘yicha yo‘l-yo‘riq.",
    url: "book-reader.html?book=bilim-applicant-prep-guide",
    source: "Bilim · mualliflik qo‘llanmasi",
    cover: "A",
    color: "lavender"
  }
];

window.readingBooks.forEach((book, index) => {
  book.coverUrl = createBookCover(book.title, book.author, book.color, index);
});
