function makeTopicQuestions(topic, entries) {
  const answerPool = [...new Set(entries.map(([, answer]) => answer))];
  if (answerPool.length < 4)
    throw new Error(`${topic}: javob variantlari yetarli emas.`);

  return entries.map(([text, answer], index) => {
    const answerIndex = answerPool.indexOf(answer);
    const wrongAnswers = [];
    for (let step = 1; wrongAnswers.length < 3; step += 1) {
      const candidate =
        answerPool[(answerIndex + step + index) % answerPool.length];
      if (candidate !== answer && !wrongAnswers.includes(candidate))
        wrongAnswers.push(candidate);
    }
    const difficulty = index < 10 ? "easy" : index < 20 ? "medium" : "hard";
    return makeQuestion(text, answer, ...wrongAnswers, difficulty, topic);
  });
}

const extendedTopicQuestions = {
  literature: {
    "Janrlar va adabiyot asoslari": [
      [
        "Hissiy kechinmalarni ifodalashga asoslangan adabiy tur qaysi?",
        "Lirika",
      ],
      [
        "Voqealarni hikoya qilib berishga asoslangan adabiy tur qaysi?",
        "Epik tur",
      ],
      ["Sahna uchun yoziladigan adabiy tur qaysi?", "Drama"],
      ["Ruboiy odatda nechta misradan tuziladi?", "To‘rt misra"],
      ["Qahramonlik voqealarini keng tasvirlaydigan she’riy janr?", "Doston"],
      ["Hajmi romandan kichikroq bo‘lgan nasriy janr?", "Qissa"],
      ["Qisqa nasriy voqeani tasvirlaydigan janr?", "Hikoya"],
      ["Katta hajmli nasriy asar qanday ataladi?", "Roman"],
      ["G‘azal ko‘pincha qaysi adabiy turga mansub?", "Lirika"],
      ["Har bir bayti alohida qofiyalanadigan she’riy shakl?", "Masnaviy"],
      ["Xalq tajribasini qisqa hikmatli jumlada ifodalovchi janr?", "Maqol"],
      ["Yashirin javobni topishga undaydigan xalq janri?", "Topishmoq"],
      ["Sehrli yoki xayoliy voqealar bilan tanilgan nasriy janr?", "Ertak"],
      [
        "Og‘zaki tarqalib, tarixiy voqea haqida hikoya qiluvchi janr?",
        "Rivoyat",
      ],
      ["Qahramonlar fikr almashadigan nutq shakli?", "Dialog"],
      ["Bir qahramonning uzluksiz nutqi nima deyiladi?", "Monolog"],
      ["Fojiali ziddiyatlarga asoslangan dramatik janr?", "Tragediya"],
      ["Kulgili holatlarni tasvirlaydigan dramatik janr?", "Komediya"],
      ["Vafot etgan inson xotirasiga bag‘ishlangan she’r?", "Marsiya"],
      ["Qayg‘u va mungni ifodalovchi lirik janr?", "Elegiya"],
      ["Madh va ulug‘lash mazmunidagi she’riy janr?", "Qasida"],
      ["Asardagi voqealar rivoji va ketma-ketligi nima?", "Syujet"],
      ["Asarda yoritiladigan asosiy hayotiy masala nima?", "Mavzu"],
      ["Asarning yetakchi fikri va xulosasi nima deyiladi?", "G‘oya"],
      ["Asarning asosiy voqealar boshlanishidan oldingi qismi?", "Muqaddima"],
    ],
    "Adiblar va asarlar": [
      ["“Xamsa” dostonlar turkumini yozgan shoir kim?", "Alisher Navoiy"],
      ["“O‘tkan kunlar” romanining muallifi kim?", "Abdulla Qodiriy"],
      ["“Kecha va kunduz” romanini kim yozgan?", "Cho‘lpon"],
      ["“Shum bola” qissasining muallifi kim?", "G‘afur G‘ulom"],
      ["“Navoiy” tarixiy romanini yozgan adib kim?", "Oybek"],
      ["“Boburnoma” asarining muallifi kim?", "Zahiriddin Muhammad Bobur"],
      ["“Mehrobdan chayon” romanini kim yozgan?", "Abdulla Qodiriy"],
      ["“O‘g‘ri” hikoyasining muallifi kim?", "Abdulla Qahhor"],
      ["“Sariq devni minib” asarini kim yozgan?", "Xudoyberdi To‘xtaboyev"],
      ["“Dunyoning ishlari” qissasini kim yozgan?", "O‘tkir Hoshimov"],
      ["“Yulduzli tunlar” romanining muallifi kim?", "Pirimqul Qodirov"],
      ["“Zaynab va Omon” dostonini yozgan shoir kim?", "Hamid Olimjon"],
      ["“Jaloliddin Manguberdi” dramasining muallifi kim?", "Maqsud Shayxzoda"],
      ["“O‘zbegim” qasidasi bilan tanilgan shoir kim?", "Erkin Vohidov"],
      ["“Ruhlar isyoni” dostonini kim yozgan?", "Erkin Vohidov"],
      [
        "“Farhod va Shirin” dostonining Navoiy yozgan talqini qaysi turkumga kiradi?",
        "Xamsa",
      ],
      [
        "“Layli va Majnun” dostonini o‘zbek mumtoz adabiyotida kim yaratgan?",
        "Alisher Navoiy",
      ],
      [
        "“Sayohatnoma” asari bilan tanilgan ma’rifatparvar shoir kim?",
        "Muqimiy",
      ],
      ["“Sayding qo‘ya ber, sayyod” she’rini yozgan shoir kim?", "Furqat"],
      ["“Romeo va Julyetta” tragediyasining muallifi kim?", "Uilyam Shekspir"],
      ["“Hamlet” tragediyasini kim yozgan?", "Uilyam Shekspir"],
      ["“Don Kixot” romanining muallifi kim?", "Migel de Servantes"],
      [
        "“Ilohiy komediya” dostonini yozgan italyan shoiri kim?",
        "Dante Aligyeri",
      ],
      ["“Urush va tinchlik” romanining muallifi kim?", "Lev Tolstoy"],
      ["“Chol va dengiz” qissasini yozgan adib kim?", "Ernest Heminguey"],
    ],
    "Badiiy tasvir vositalari": [
      [
        "Bir narsani o‘xshashlik asosida boshqa narsaga qiyoslash san’ati?",
        "Tashbeh",
      ],
      ["O‘xshashlik asosida ko‘chma ma’noda tasvirlash san’ati?", "Istiora"],
      ["Qarama-qarshi tushunchalarni yonma-yon qo‘llash san’ati?", "Tazod"],
      ["Qofiyadan keyin takrorlanadigan so‘z yoki birikma nima?", "Radif"],
      ["Misralar oxiridagi ohangdosh so‘zlar nima deyiladi?", "Qofiya"],
      ["Bir so‘zning ikki ma’nosidan foydalanish san’ati?", "Tajnis"],
      ["Narsa-hodisani ataylab bo‘rttirib tasvirlash nima?", "Mubolag‘a"],
      ["Jonsiz narsaga inson xususiyatini berish san’ati?", "Jonlantirish"],
      ["So‘z yoki iborani qayta-qayta qo‘llash usuli?", "Takror"],
      ["Fikrni yashirin, teskari ma’noda ifodalash usuli?", "Kinoya"],
      ["Mashhur shaxs yoki voqeaga ishora qilish san’ati?", "Talmeh"],
      [
        "Mazmunan bir-biriga yaqin so‘zlarni uyg‘un qo‘llash san’ati?",
        "Tanosub",
      ],
      ["Jonsiz narsani tirik mavjudotdek tasvirlash usuli?", "Tashxis"],
      ["Hayvon yoki buyumga inson nutqini berish usuli?", "Intoq"],
      ["Fikrni bosqichma-bosqich kuchaytirib borish usuli?", "Tadrij"],
      ["She’rning har bir alohida satri nima deyiladi?", "Misra"],
      ["Ikki misradan tuzilgan she’riy birlik nima?", "Bayt"],
      ["She’rning bir necha misradan tuzilgan qismi nima?", "Band"],
      ["She’rda ritmik bo‘lakni ajratuvchi birlik nima?", "Turoq"],
      ["She’rning bo‘g‘inlar soniga asoslangan vazn tizimi?", "Barmoq vazni"],
      [
        "Mumtoz she’riyatda qisqa va cho‘ziq hijolarga asoslangan vazn?",
        "Aruz",
      ],
      ["G‘azalning dastlabki bayti qanday ataladi?", "Matla"],
      ["G‘azalning yakuniy bayti qanday ataladi?", "Maqta"],
      ["Shoirning adabiyotda qo‘llaydigan taxallusi nima?", "Taxallus"],
      [
        "Asardagi tasviriy ifodalar umumiy nom bilan nima deyiladi?",
        "Badiiy tasvir vositalari",
      ],
    ],
  },
  russian: {
    "Lug‘at va tarjima": [
      ["Rus tilida “do‘st” so‘zi qanday bo‘ladi?", "Друг"],
      ["“Quyosh” so‘zining ruscha tarjimasi qaysi?", "Солнце"],
      ["Rus tilida “uy” so‘zi qaysi?", "Дом"],
      ["“Oila” so‘zining ruscha tarjimasi qaysi?", "Семья"],
      ["Rus tilida “o‘qituvchi” qanday aytiladi?", "Учитель"],
      ["“Shahar” so‘zining ruscha tarjimasi qaysi?", "Город"],
      ["Rus tilida “ko‘cha” so‘zi qaysi?", "Улица"],
      ["“Ona” so‘zining ruscha tarjimasi qaysi?", "Мама"],
      ["Rus tilida “ota” qanday aytiladi?", "Отец"],
      ["“Olma” so‘zining ruscha tarjimasi qaysi?", "Яблоко"],
      ["Rus tilida “non” so‘zi qaysi?", "Хлеб"],
      ["“Rahmat” so‘zining ruscha tarjimasi qaysi?", "Спасибо"],
      ["Rus tilida “iltimos” qanday aytiladi?", "Пожалуйста"],
      ["“Xayrli tong” iborasining ruscha tarjimasi qaysi?", "Доброе утро"],
      ["Rus tilida “kechqurun” so‘zi qaysi?", "Вечер"],
      ["“Tong” so‘zining ruscha tarjimasi qaysi?", "Утро"],
      ["Rus tilida “kun” qanday aytiladi?", "День"],
      ["“Tun” so‘zining ruscha tarjimasi qaysi?", "Ночь"],
      ["Rus tilida “chiroyli” so‘zi qaysi?", "Красивый"],
      ["“Tez” so‘zining ruscha tarjimasi qaysi?", "Быстро"],
      ["Rus tilida “yangi” qanday aytiladi?", "Новый"],
      ["“Katta” so‘zining ruscha tarjimasi qaysi?", "Большой"],
      ["Rus tilida “kichik” so‘zi qaysi?", "Маленький"],
      ["“Daraxt” so‘zining ruscha tarjimasi qaysi?", "Дерево"],
      ["Rus tilida “do‘kon” qanday aytiladi?", "Магазин"],
    ],
    "So‘z turkumlari va zamonlar": [
      [
        "Rus tilida predmet nomini bildiruvchi so‘z turkumi?",
        "Существительное",
      ],
      ["Harakatni bildiruvchi so‘z turkumi rus tilida nima?", "Глагол"],
      [
        "Predmet belgisini bildiruvchi so‘z turkumi rus tilida nima?",
        "Прилагательное",
      ],
      ["“Я” olmoshi o‘zbekchada nimani bildiradi?", "Men"],
      ["“Мы” olmoshi o‘zbekchada nimani bildiradi?", "Biz"],
      ["“Книги” so‘zi “книга”ning qaysi shakli?", "Ko‘plik"],
      ["“Окно” so‘zi qaysi grammatik jinsga mansub?", "O‘rta jins"],
      ["“Стол” so‘zi qaysi grammatik jinsga mansub?", "Erkak jins"],
      ["“Книга” so‘zi qaysi grammatik jinsga mansub?", "Ayol jins"],
      ["“Я читаю” birikmasidagi fe’l qaysi zamonda?", "Hozirgi zamon"],
      ["“Вчера он читал” gapidagi fe’l qaysi zamonda?", "O‘tgan zamon"],
      [
        "“Завтра мы будем читать” gapida qaysi zamon ifodalangan?",
        "Kelasi zamon",
      ],
      ["“Читал” shakli qaysi jinsdagi birlik shaxsga mos?", "Erkak jins"],
      ["“Читала” shakli qaysi jinsdagi birlik shaxsga mos?", "Ayol jins"],
      ["“Читали” fe’l shakli qaysi songa mos?", "Ko‘plik"],
      ["Fe’lning boshlang‘ich shakli rus tilida nima deyiladi?", "Инфинитив"],
      ["Ruscha infinitiv ko‘pincha qaysi qo‘shimcha bilan tugaydi?", "-ть"],
      ["“Быстро” qaysi so‘z turkumiga kiradi?", "Наречие"],
      ["“Новая книга” birikmasida sifat qaysi jinsga moslashgan?", "Ayol jins"],
      ["“Новое окно” birikmasida sifat qaysi jinsga moslashgan?", "O‘rta jins"],
      ["“Новый дом” birikmasida sifat qaysi jinsga moslashgan?", "Erkak jins"],
      ["“Ты читаешь” fe’l shakli qaysi shaxsga tegishli?", "Ikkinchi shaxs"],
      ["“Он читает” fe’l shakli qaysi shaxsga tegishli?", "Uchinchi shaxs"],
      [
        "Buyruqni ifodalovchi fe’l mayli rus tilida nima?",
        "Повелительное наклонение",
      ],
      [
        "“Самый высокий” birikmasi sifatning qaysi darajasini bildiradi?",
        "Orttirma daraja",
      ],
    ],
    "Kelishiklar va gap tuzilishi": [
      ["Rus tilida ega odatda qaysi kelishikda keladi?", "Именительный падеж"],
      [
        "Bevosita to‘ldiruvchi ko‘pincha qaysi kelishikda bo‘ladi?",
        "Винительный падеж",
      ],
      [
        "“Кому? чему?” savollariga javob beradigan kelishik?",
        "Дательный падеж",
      ],
      [
        "“Кем? чем?” savollariga javob beradigan kelishik?",
        "Творительный падеж",
      ],
      [
        "“О ком? о чём?” savollari qaysi kelishikka tegishli?",
        "Предложный падеж",
      ],
      [
        "“Кого? чего?” savollariga javob beradigan kelishik?",
        "Родительный падеж",
      ],
      ["Rus tilida bosh kelishik qanday ataladi?", "Именительный падеж"],
      [
        "“Без книги” birikmasidagi “книги” qaysi kelishikda?",
        "Родительный падеж",
      ],
      [
        "“Дать другу” birikmasidagi “другу” qaysi kelishikda?",
        "Дательный падеж",
      ],
      [
        "“Пишу ручкой” gapidagi “ручкой” qaysi kelishikda?",
        "Творительный падеж",
      ],
      ["“Читаю книгу” gapidagi “книгу” qaysi kelishikda?", "Винительный падеж"],
      ["“О школе” birikmasidagi “школе” qaysi kelishikda?", "Предложный падеж"],
      ["Gapda harakatni bajaruvchi bo‘lak nima deyiladi?", "Ega"],
      ["Gapda ega haqida nima deyilishini bildiruvchi bo‘lak?", "Kesim"],
      ["“Я читаю книгу” gapidagi ega qaysi?", "Я"],
      ["“Мама готовит ужин” gapidagi kesim qaysi?", "Готовит"],
      ["Rus tilida inkor shakli ko‘pincha qaysi so‘z bilan yasaladi?", "Не"],
      ["“В школе” birikmasida “в” qaysi so‘z turkumi?", "Predlog"],
      [
        "So‘zlarning gapdagi tartibi va bog‘lanishi nimani hosil qiladi?",
        "Gap tuzilishi",
      ],
      ["“У меня есть книга” jumlasi qanday ma’no beradi?", "Menda kitob bor"],
      ["“Я иду в школу” gapida yo‘nalish qaysi predlog bilan berilgan?", "В"],
      ["Rus tilida “и” bog‘lovchisi o‘zbekchada nimani anglatadi?", "Va"],
      ["Savol gap oxiriga odatda qaysi belgi qo‘yiladi?", "So‘roq belgisi"],
      ["“Который” so‘zi ko‘pincha qaysi vazifani bajaradi?", "Nisbiy olmosh"],
      [
        "“Если бы я знал, я бы пришёл” gapida qanday mazmun bor?",
        "Shart va taxmin",
      ],
    ],
  },
};

window.quizBank.law = {
  title: "Huquq asoslari",
  description: "Konstitutsiya, inson huquqlari va huquqiy savodxonlik",
  topics: 3,
  style: "law",
  audiences: ["school", "student", "applicant"],
  source: "https://lex.uz/docs/-6445145",
  questions: [],
};
window.quizBank.astronomy = {
  title: "Astronomiya",
  description: "Quyosh tizimi, Yer va koinot",
  topics: 3,
  style: "astronomy",
  audiences: ["school", "student", "applicant"],
  source: "https://science.nasa.gov/solar-system/",
  questions: [],
};

extendedTopicQuestions.law = {
  "Konstitutsiya va davlat": [
    [
      "O‘zbekiston Respublikasining oliy yuridik kuchga ega hujjati qaysi?",
      "Konstitutsiya",
    ],
    ["O‘zbekistonda davlat hokimiyatining birdan-bir manbai kim?", "Xalq"],
    [
      "Qonunlarni qabul qiluvchi hokimiyat tarmog‘i qaysi?",
      "Qonun chiqaruvchi hokimiyat",
    ],
    [
      "O‘zbekistonda qonun chiqaruvchi oliy vakillik organi qanday ataladi?",
      "Oliy Majlis",
    ],
    [
      "O‘zbekistonda odil sudlovni qaysi hokimiyat tarmog‘i amalga oshiradi?",
      "Sud hokimiyati",
    ],
    [
      "Davlat boshqaruvi va qonunlarni ijro etish qaysi tarmoq vazifasi?",
      "Ijro etuvchi hokimiyat",
    ],
    [
      "Muhim davlat masalasini umumxalq ovoziga qo‘yish nima deyiladi?",
      "Referendum",
    ],
    ["O‘zbekiston Respublikasining davlat tili qaysi?", "O‘zbek tili"],
    ["O‘zbekiston Respublikasining poytaxti qaysi shahar?", "Toshkent"],
    [
      "Konstitutsiyada belgilangan davlat belgilaridan biri qaysi?",
      "Davlat bayrog‘i",
    ],
    [
      "O‘zbekiston Respublikasi davlat ramzlariga nimalar kiradi?",
      "Bayroq, gerb va madhiya",
    ],
    [
      "Hokimiyatning uch tarmog‘i qaysilar?",
      "Qonun chiqaruvchi, ijro etuvchi va sud",
    ],
    [
      "Konstitutsiya va qonunlar davlat uchun nimani belgilaydi?",
      "Asosiy qoida va vakolatlarni",
    ],
    [
      "Davlat nomidan faqat vakolatli organlar nima asosida ish yuritadi?",
      "Konstitutsiya va qonunlar asosida",
    ],
    [
      "Davlat hokimiyatini xalq nomidan kimlar amalga oshiradi?",
      "Vakolatli davlat organlari",
    ],
    [
      "O‘zbekiston hududida umummajburiy bo‘lgan asosiy qoidalar qayerda belgilanadi?",
      "Qonunlarda",
    ],
    ["Saylov orqali fuqarolar nimada ishtirok etadi?", "Davlat boshqaruvida"],
    [
      "Davlat bayrog‘i, gerbi va madhiyasi nimani ifodalaydi?",
      "Davlat ramzlarini",
    ],
    [
      "Mamlakatning asosiy qonuni boshqa hujjatlarga nisbatan qanday kuchga ega?",
      "Oliy yuridik kuchga",
    ],
    ["Qonunlarni ijro etishga mas’ul tarmoq qaysi?", "Ijro etuvchi hokimiyat"],
    [
      "Sudlar faoliyatining asosiy vazifalaridan biri nima?",
      "Odil sudlovni amalga oshirish",
    ],
    ["Umumxalq ovoz berish jarayonining nomi nima?", "Referendum"],
    [
      "O‘zbekiston xalqi nomidan ish olib borishga kimlar haqli?",
      "Oliy Majlis va Prezident",
    ],
    [
      "Davlat hokimiyati vakolatlari qayerda ko‘rsatiladi?",
      "Konstitutsiya va qonunlarda",
    ],
    [
      "Fuqarolarning davlat ishlarida bevosita ishtirokiga misol qaysi?",
      "Referendumda ovoz berish",
    ],
    [
      "Oliy Majlis qaysi hokimiyat tarmog‘iga kiradi?",
      "Qonun chiqaruvchi hokimiyat",
    ],
    [
      "Davlat boshqaruvida qonuniylik nimani anglatadi?",
      "Qonunlarga rioya qilishni",
    ],
    [
      "O‘zbekiston Respublikasining asosiy qonuni qanday ataladi?",
      "Konstitutsiya",
    ],
    [
      "Davlat ramzlariga hurmat ko‘rsatish nimani anglatadi?",
      "Davlatni va uning ramzlarini e’zozlashni",
    ],
    [
      "Xalq irodasini umumxalq miqyosida bildirish usullaridan biri qaysi?",
      "Referendum",
    ],
  ],
  "Inson huquqlari va burchlar": [
    [
      "Har bir inson uchun eng asosiy huquqlardan biri qaysi?",
      "Yashash huquqi",
    ],
    [
      "Insonning sha’ni va qadr-qimmati qanday qadriyat hisoblanadi?",
      "Daxlsiz qadriyat",
    ],
    ["Qonun oldida fuqarolar qanday bo‘lishi kerak?", "Teng"],
    ["Bilim olish imkoniyati qanday huquq deb ataladi?", "Ta’lim olish huquqi"],
    ["Fikrni erkin bildirish qanday huquq?", "So‘z erkinligi"],
    ["E’tiqodni tanlash yoki tanlamaslik erkinligi nima?", "Vijdon erkinligi"],
    [
      "Shaxsiy yozishmalar va uy-joy himoyasi qaysi huquq bilan bog‘liq?",
      "Shaxsiy hayot daxlsizligi",
    ],
    [
      "Insonni qonunsiz ushlab turmaslik qaysi huquqni himoya qiladi?",
      "Shaxsiy erkinlik huquqi",
    ],
    [
      "Inson o‘z huquqi buzilganda qayerga murojaat qilishi mumkin?",
      "Vakolatli davlat organiga",
    ],
    [
      "Aybsiz deb hisoblash prinsipi nimani anglatadi?",
      "Sud hukmigacha shaxs aybdor hisoblanmaydi",
    ],
    [
      "Boshqa insonlarning huquqlarini hurmat qilish nima?",
      "Har bir fuqaroning burchi",
    ],
    ["Qonunlarga rioya qilish kimning majburiyati?", "Har bir fuqaroning"],
    ["Tabiatni asrash fuqarolar uchun qanday vazifa?", "Umumiy burch"],
    [
      "Tarixiy va madaniy merosga qanday munosabatda bo‘lish kerak?",
      "Uni asrash va hurmat qilish kerak",
    ],
    [
      "Munosib mehnat qilish imkoniyati qaysi huquqqa kiradi?",
      "Mehnat qilish huquqi",
    ],
    ["O‘z mulkiga egalik qilish imkoniyati nima?", "Mulk huquqi"],
    [
      "Tibbiy yordam olish imkoniyati qaysi soha huquqi?",
      "Sog‘liqni saqlash huquqi",
    ],
    [
      "Boshqa odamga zo‘ravonlik qilmaslik nimani anglatadi?",
      "Boshqalarning huquqlarini hurmat qilishni",
    ],
    [
      "Soliq va yig‘imlarni belgilangan tartibda to‘lash nima?",
      "Fuqarolik burchi",
    ],
    [
      "Mamlakatni himoya qilishga tayyor turish qanday vazifa?",
      "Vatan oldidagi burch",
    ],
    [
      "Shaxsning fikri yoki e’tiqodi uchun kamsitmaslik qaysi prinsip?",
      "Tenglik prinsipi",
    ],
    [
      "Qonuniy tartibda yig‘ilish o‘tkazish qaysi erkinlikka aloqador?",
      "Tinch yig‘ilish erkinligi",
    ],
    [
      "O‘z huquq va erkinliklarini himoya qilish uchun kimdan yordam so‘rash mumkin?",
      "Advokatdan",
    ],
    [
      "Boshqa fuqaroning sha’ni va qadr-qimmatiga munosabat qanday bo‘lishi kerak?",
      "Hurmat bilan",
    ],
    [
      "Insonning huquqlari kim tomonidan himoya qilinadi?",
      "Konstitutsiya va qonunlar bilan",
    ],
    ["Fuqarolikni tasdiqlovchi hujjatga misol qaysi?", "Pasport yoki ID-karta"],
    [
      "O‘z huquqlarini bilish fuqaroga nimada yordam beradi?",
      "Ularni qonuniy himoya qilishda",
    ],
    [
      "Majburiyatni bajarmaslik qanday oqibatga olib kelishi mumkin?",
      "Qonunda belgilangan javobgarlikka",
    ],
    [
      "Insonning erkinligi va xavfsizligi qaysi huquqlar guruhiga kiradi?",
      "Shaxsiy huquqlar",
    ],
    [
      "Jamiyat va davlat hayotida ishtirok etish qaysi huquqiy imkoniyat?",
      "Siyosiy huquq",
    ],
  ],
  "Huquqiy savodxonlik": [
    [
      "Tomonlarning huquq va majburiyatlarini belgilovchi kelishuv nima?",
      "Shartnoma",
    ],
    ["Nizoni xolis ko‘rib, qaror chiqaradigan organ qaysi?", "Sud"],
    ["Sudda shaxs manfaatini himoya qiluvchi mutaxassis kim?", "Advokat"],
    [
      "Hodisa yoki holatni tasdiqlashga yordam beradigan ma’lumot nima?",
      "Dalil",
    ],
    ["Hodisani ko‘rgan va u haqida ma’lumot bera oladigan shaxs kim?", "Guvoh"],
    [
      "Nizoni o‘zaro kelishuv bilan hal qilishga ko‘maklashuvchi usul?",
      "Mediatsiya",
    ],
    [
      "Fuqarolarning huquqlarini belgilovchi umummajburiy qoida nima?",
      "Huquq normasi",
    ],
    ["Qonuniy hujjatni qayerdan tekshirish ma’qul?", "Rasmiy huquqiy manbadan"],
    [
      "Hujjatni imzolashdan oldin nima qilish kerak?",
      "Matnini to‘liq o‘qib chiqish",
    ],
    [
      "Birovning shaxsiy ma’lumotini ruxsatsiz tarqatish nimani buzishi mumkin?",
      "Shaxsiy hayot daxlsizligini",
    ],
    [
      "Internetda haqorat yoki tahdidga duch kelsa, nima qilish kerak?",
      "Dalillarni saqlab, ishonchli kattaga yoki vakolatli idoraga murojaat qilish",
    ],
    [
      "Voyaga yetmagan shaxs huquqiy muammoga duch kelsa, kimga aytishi mumkin?",
      "Ota-ona yoki ishonchli kattaga",
    ],
    ["Rasmiy murojaatda muammoni qanday bayon qilish kerak?", "Aniq va xolis"],
    [
      "Qonunda ruxsat etilmagan xatti-harakat nima deb ataladi?",
      "Huquqbuzarlik",
    ],
    [
      "Huquqbuzarlik uchun yuzaga keladigan qonuniy oqibat nima?",
      "Javobgarlik",
    ],
    [
      "Huquqiy axborotning yangiligi va ishonchliligini qanday tekshirish mumkin?",
      "Rasmiy manba va sanasini tekshirish orqali",
    ],
    [
      "Kelishuv shartlarini yozma ravishda qayd etuvchi hujjat nima?",
      "Yozma shartnoma",
    ],
    [
      "Nizo kelib chiqsa, avvalo qanday yo‘l tutish ma’qul?",
      "Vaziyatni tinch muhokama qilish",
    ],
    [
      "Boshqa shaxsning suratini tarqatishdan oldin nimani hisobga olish kerak?",
      "Uning roziligi va maxfiyligini",
    ],
    [
      "Sud qaroridan norozi tomon qonuniy tartibda nima qilishi mumkin?",
      "Yuqori instansiyaga shikoyat qilishi",
    ],
    ["Rasmiy davlat idorasiga yuboriladigan yozma so‘rov nima?", "Murojaat"],
    ["Shaxsga huquqiy maslahat beradigan mutaxassis kim?", "Yurist"],
    [
      "Shartnomadagi majburiyatni bajarmaslik qanday masala tug‘diradi?",
      "Shartnoma bo‘yicha javobgarlik",
    ],
    [
      "Hodisa haqidagi ma’lumotni o‘zgartirmasdan qayd etish nima uchun kerak?",
      "Ishonchli dalilni saqlash uchun",
    ],
    [
      "Boshqa odamning hisobiga ruxsatsiz kirish qanday xatti-harakat?",
      "Qonunga xilof harakat",
    ],
    [
      "Huquqiy hujjatdagi tushunarsiz band bo‘lsa, nima qilish kerak?",
      "Mutaxassisdan izoh so‘rash",
    ],
    [
      "Fuqarolar o‘rtasidagi nizolarni qonuniy ko‘rib chiqadigan tizim?",
      "Sud tizimi",
    ],
    ["Guvoh bergan ma’lumot nima deb yuritiladi?", "Guvohlik ko‘rsatuvi"],
    [
      "O‘z huquqini talab qilishda qanday yo‘l tutish kerak?",
      "Qonuniy tartibda",
    ],
    [
      "Huquqiy savodxonlikning foydasi nimada?",
      "Huquq va majburiyatlarni anglashda",
    ],
  ],
};

extendedTopicQuestions.astronomy = {
  "Quyosh tizimi": [
    ["Quyosh qanday osmon jismi hisoblanadi?", "Yulduz"],
    ["Quyosh tizimida nechta sayyora bor?", "Sakkizta"],
    ["Quyoshga eng yaqin sayyora qaysi?", "Merkuriy"],
    ["Quyoshdan ikkinchi sayyora qaysi?", "Venera"],
    ["Quyoshdan uchinchi sayyora qaysi?", "Yer"],
    ["Quyoshdan to‘rtinchi sayyora qaysi?", "Mars"],
    ["Quyosh tizimidagi eng katta sayyora qaysi?", "Yupiter"],
    ["Halqalari bilan mashhur sayyora qaysi?", "Saturn"],
    ["Quyoshdan eng uzoqdagi sakkizinchi sayyora qaysi?", "Neptun"],
    ["Quyosh tizimidagi eng kichik sayyora qaysi?", "Merkuriy"],
    ["Qizil sayyora deb qaysi sayyora ataladi?", "Mars"],
    ["Quyosh tizimida hayot borligi ma’lum bo‘lgan sayyora qaysi?", "Yer"],
    ["Pluton hozir qanday osmon jismi toifasiga kiradi?", "Mitti sayyora"],
    [
      "Asteroidlarning asosiy kamari qaysi ikki sayyora oralig‘ida?",
      "Mars va Yupiter",
    ],
    [
      "Muz va changdan tuzilib, Quyoshga yaqinlashganda dumi ko‘rinishi mumkin bo‘lgan jism?",
      "Kometa",
    ],
    ["Sayyorani aylanib yuruvchi tabiiy osmon jismi nima?", "Tabiiy yo‘ldosh"],
    [
      "Quyosh tizimidagi sayyoralarni orbitada ushlab turuvchi asosiy ta’sir?",
      "Gravitatsiya",
    ],
    ["Yerning tabiiy yo‘ldoshi qaysi?", "Oy"],
    [
      "Veneraning sirt harorati sayyoralar orasida qanday xususiyatga ega?",
      "Eng issiq",
    ],
    ["Yupiter qaysi turdagi sayyoraga kiradi?", "Gaz giganti"],
    ["Marsning tabiiy yo‘ldoshlari nomlari qaysilar?", "Fobos va Deymos"],
    [
      "Saturn halqalari asosan nimalardan tashkil topgan?",
      "Muz va tosh bo‘laklaridan",
    ],
    ["Yer atmosferasida ko‘p uchraydigan gazlardan biri qaysi?", "Azot"],
    ["Quyosh tizimining markazida qaysi jism joylashgan?", "Quyosh"],
    ["Sayyoraning Quyosh atrofidagi yo‘li nima deyiladi?", "Orbita"],
    [
      "Sayyoralar Quyosh atrofida qanday yo‘nalishda harakat qiladi?",
      "Orbita bo‘ylab",
    ],
    ["Quyosh energiyasining asosiy manbai qaysi jarayon?", "Yadro sintezi"],
    ["Yerga eng yaqin yulduz qaysi?", "Quyosh"],
    [
      "Oy va boshqa sayyoralarni yoritib ko‘rinadigan asosiy manba?",
      "Quyosh nuri",
    ],
    ["Quyosh tizimidagi sayyoralar qaysi jism atrofida aylanadi?", "Quyosh"],
  ],
  "Yer va Oy": [
    ["Yer o‘z o‘qi atrofida taxminan qancha vaqtda aylanadi?", "24 soatda"],
    [
      "Yer Quyosh atrofini taxminan qancha vaqtda aylanib chiqadi?",
      "365 kunda",
    ],
    [
      "Kun va tun almashishining asosiy sababi nima?",
      "Yerning o‘z o‘qi atrofida aylanishi",
    ],
    [
      "Fasllar almashishiga asosiy sabab nima?",
      "Yer o‘qining qiyaligi va Quyosh atrofida aylanishi",
    ],
    ["Oy qanday osmon jismi?", "Yerning tabiiy yo‘ldoshi"],
    ["Oy o‘zidan yorug‘lik chiqaradimi?", "Yo‘q, Quyosh nurini qaytaradi"],
    [
      "Oy fazalari nimaga bog‘liq?",
      "Oyning yoritilgan qismini turlicha ko‘rishimizga",
    ],
    ["Yangi oy paytida Oy osmondan qanday ko‘rinadi?", "Deyarli ko‘rinmaydi"],
    [
      "To‘lin oyda Oyning qaysi tomoni ko‘rinadi?",
      "Yoritilgan tomoni deyarli to‘liq",
    ],
    [
      "Quyosh tutilishi qachon yuz beradi?",
      "Oy Quyosh bilan Yer orasidan o‘tganda",
    ],
    [
      "Oy tutilishi qachon yuz beradi?",
      "Yer Quyosh bilan Oy orasiga tushganda",
    ],
    [
      "Oy Yer atrofini taxminan qancha vaqtda aylanadi?",
      "Bir oyga yaqin vaqtda",
    ],
    ["Yer sirtining katta qismini nima qoplaydi?", "Suv"],
    [
      "Yer atmosferasining asosiy vazifalaridan biri nima?",
      "Hayot uchun muhit va himoya yaratish",
    ],
    [
      "Kompas ignasi asosan qaysi yo‘nalishlarni ko‘rsatadi?",
      "Shimol va janubni",
    ],
    ["Yerning eng tashqi qattiq qatlami nima deyiladi?", "Yer po‘sti"],
    [
      "Dunyo okeanidagi suv sathining muntazam ko‘tarilib-pasayishiga Oy qanday ta’sir qiladi?",
      "Gravitatsion tortishish orqali",
    ],
    [
      "Quyosh tutilishini ko‘z bilan bevosita kuzatish xavfsizmi?",
      "Yo‘q, maxsus himoya kerak",
    ],
    [
      "Yerning Shimoliy va Janubiy qutblarini tutashtiruvchi xayoliy chiziq?",
      "Yer o‘qi",
    ],
    [
      "Yerning ekvatori sayyorani qanday qismlarga ajratadi?",
      "Shimoliy va Janubiy yarimsharlarga",
    ],
    ["Yerning Quyosh atrofidagi harakati nima deyiladi?", "Yillik aylanish"],
    [
      "Yerning o‘z o‘qi atrofidagi harakati nima deyiladi?",
      "Sutkalik aylanish",
    ],
    ["Fazoda Yerga eng yaqin osmon jismi qaysi?", "Oy"],
    [
      "Quyosh chiqishi va botishi nimaning ko‘rinma natijasi?",
      "Yerning aylanishi",
    ],
    [
      "Oy yuzasida ko‘rinadigan qoramtir tekisliklar qanday ataladi?",
      "Oy dengizlari",
    ],
    ["Oy tutilishida Yerning soyasi qaysi jismga tushadi?", "Oyga"],
    ["Quyosh tutilishida Oy soyasi qaysi jismga tushadi?", "Yerga"],
    ["Oy yuzasidagi dumaloq chuqurliklar nima deyiladi?", "Kraterlar"],
    [
      "Yer atmosferasida ob-havo hodisalari asosan qaysi qatlamda kechadi?",
      "Troposferada",
    ],
    ["Yerning shakli qanday?", "Qutblardan biroz yassilangan shar"],
  ],
  "Yulduzlar va koinot": [
    ["Yulduzlar asosan qanday modda holatidan tashkil topgan?", "Plazma"],
    [
      "Yulduzlar energiyani asosan qaysi jarayon orqali chiqaradi?",
      "Yadro sintezi",
    ],
    ["Quyosh tizimi joylashgan galaktika qanday ataladi?", "Somon yo‘li"],
    ["Yorug‘lik yili nimani o‘lchaydi?", "Masofani"],
    ["Yulduz ranglari nimaga bog‘liq?", "Sirt haroratiga"],
    ["Ko‘plab yulduz, gaz va changdan iborat ulkan tizim nima?", "Galaktika"],
    [
      "Yulduzlar va sayyoralar oralig‘idagi gaz-chang buluti nima deyiladi?",
      "Tumanlik",
    ],
    [
      "Yulduz umrining oxirida kuchli portlash bilan yakunlanishi nima?",
      "Supernova",
    ],
    [
      "Gravitatsiyasi juda kuchli, hatto yorug‘lik ham chiqib keta olmaydigan jism?",
      "Qora tuynuk",
    ],
    [
      "Yulduzlarni kuzatishda yorug‘likni yig‘ib, tasvirni kattalashtiruvchi asbob?",
      "Teleskop",
    ],
    [
      "Yulduzlar osmondagi ko‘rinma shakllariga ko‘ra qanday nomlangan guruh?",
      "Yulduz turkumi",
    ],
    ["Somon yo‘li qaysi turdagi osmon tuzilmasi?", "Galaktika"],
    ["Koinotdagi jismlar o‘rtasidagi tortishish ta’siri nima?", "Gravitatsiya"],
    ["Eng issiq yulduzlar odatda qanday rangda ko‘rinadi?", "Ko‘k"],
    ["Nisbatan sovuqroq yulduzlar ko‘pincha qanday rangda ko‘rinadi?", "Qizil"],
    ["Yerga eng yaqin yulduz qaysi?", "Quyosh"],
    [
      "Koinotdan keladigan ko‘rinadigan yorug‘likni qayd etuvchi teleskop turi?",
      "Optik teleskop",
    ],
    [
      "Koinotdagi juda zich yulduz qoldig‘i qanday atalishi mumkin?",
      "Neytron yulduz",
    ],
    [
      "Quyoshdan tashqaridagi yulduz atrofida aylanuvchi sayyora nima?",
      "Ekzosayyora",
    ],
    [
      "Galaktikalar orasidagi ulkan bo‘shliq to‘liq bo‘shmi?",
      "Yo‘q, unda gaz va zarrachalar ham bor",
    ],
    [
      "Quyosh yorug‘ligi Yerga taxminan necha daqiqada yetib keladi?",
      "8 daqiqada",
    ],
    [
      "Yulduzning ko‘rinma yorqinligiga masofadan tashqari nima ta’sir qiladi?",
      "Haqiqiy yorqinligi",
    ],
    [
      "Sayyoralar yulduzlardan qanday muhim jihati bilan farq qiladi?",
      "O‘zidan yorug‘lik chiqarmaydi",
    ],
    [
      "Astronomlar uzoq osmon jismlarini o‘rganishda nimani tahlil qiladi?",
      "Ulardan kelayotgan nurni",
    ],
    [
      "Koinotning juda zich boshlang‘ich holatdan kengaya boshlagan modeli?",
      "Katta portlash modeli",
    ],
    [
      "Yulduzlararo chang va gazning zich hududi yulduzlar uchun qanday rol o‘ynashi mumkin?",
      "Yulduzlar hosil bo‘ladigan hudud",
    ],
    [
      "Quyoshdan keyin Yerga eng yaqin yulduzlardan biri qaysi tizimda joylashgan?",
      "Alfa Sentavr tizimida",
    ],
    [
      "Teleskopning kosmosga joylashtirilishining bir sababi nima?",
      "Atmosfera xalaqitini kamaytirish",
    ],
    ["Koinotdagi jismlarning o‘zaro tortishish ta’siri nima?", "Gravitatsiya"],
    [
      "Yulduz turkumlari yulduzlar orasidagi haqiqiy yaqinlikni doim ko‘rsatadimi?",
      "Yo‘q, ular ko‘rish chizig‘idagi naqshlardir",
    ],
  ],
};

for (const [subjectId, topics] of Object.entries(extendedTopicQuestions)) {
  const subject = window.quizBank[subjectId];
  for (const [topic, entries] of Object.entries(topics)) {
    if (
      entries.length !== 25 &&
      subjectId !== "law" &&
      subjectId !== "astronomy"
    ) {
      throw new Error(
        `${subject.title} — ${topic}: 25 ta yangi savol kutilgan edi.`,
      );
    }
    if (
      (subjectId === "law" || subjectId === "astronomy") &&
      entries.length !== 30
    ) {
      throw new Error(`${subject.title} — ${topic}: 30 ta savol kutilgan edi.`);
    }
    subject.questions.push(...makeTopicQuestions(topic, entries));
  }
  subject.topics = Object.keys(topics).length;
}

for (const subjectId of Object.keys(extendedTopicQuestions)) {
  const topicCounts = window.quizBank[subjectId].questions.reduce(
    (counts, question) => {
      counts[question.topic] = (counts[question.topic] || 0) + 1;
      return counts;
    },
    {},
  );
  if (Object.values(topicCounts).some((count) => count !== 30)) {
    throw new Error(
      `${window.quizBank[subjectId].title} fanida har bir mavzu uchun 30 ta savol bo‘lishi kerak.`,
    );
  }
}
