window.skillTestBank = {
  logic: {
    title: "Mantiqiy fikrlash testi",
    description: "Sonli ketma-ketlik, mantiq va naqshlarni topish bo‘yicha IQ-uslubidagi mashq.",
    notice: "Bu klinik IQ testi emas va IQ raqamini o‘lchamaydi. Natija faqat ushbu mashqdagi javoblaringizni ko‘rsatadi.",
    audiences: ["school", "student", "applicant"],
    timeLimit: 600,
    questions: [
      { text: "Ketma-ketlikni davom ettiring: 2, 6, 12, 20, 30, ...", options: ["40", "42", "44", "36"], answer: "42", explanation: "Farqlar 4, 6, 8, 10; keyingisi 12, demak 30 + 12 = 42." },
      { text: "3, 9, 27, ... ketma-ketligidagi keyingi son qaysi?", options: ["54", "72", "81", "90"], answer: "81", explanation: "Har bir son oldingisini 3 ga ko‘paytirish orqali topiladi." },
      { text: "Barcha zinalar yog‘ochdan. Ayrim yog‘och buyumlar bo‘yalgan. Qaysi xulosa aniq to‘g‘ri?", options: ["Barcha zinalar bo‘yalgan", "Ayrim zinalar bo‘yalgan", "Barcha zinalar yog‘ochdan", "Hech bir zina bo‘yalmagan"], answer: "Barcha zinalar yog‘ochdan", explanation: "Bu xulosa shartda bevosita berilgan; bo‘yalgan buyumlar haqidagi ma’lumot zinaga tegishli ekanini bildirmaydi." },
      { text: "Kitob : o‘qish. Qaychi : ...", options: ["Yozish", "Kesish", "Chizish", "O‘lchash"], answer: "Kesish", explanation: "Kitob o‘qish uchun, qaychi kesish uchun ishlatiladi." },
      { text: "Qaysi son ortiqcha: 4, 9, 16, 20, 25?", options: ["9", "16", "20", "25"], answer: "20", explanation: "Qolgan sonlar 2, 3, 4 va 5 ning kvadratlari." },
      { text: "Aziza Dilshoddan baland. Dilshod Kamoldan baland. Kim eng past bo‘yli?", options: ["Aziza", "Dilshod", "Kamol", "Aniqlab bo‘lmaydi"], answer: "Kamol", explanation: "Tartib: Aziza > Dilshod > Kamol." },
      { text: "Soat 3:00 da soat va minut millari orasidagi kichik burchak qancha?", options: ["45°", "90°", "120°", "180°"], answer: "90°", explanation: "Soat 3 da minut mili 12 da, soat mili 3 da turadi; ular orasida to‘g‘ri burchak bor." },
      { text: "Agar bugun seshanba bo‘lsa, 10 kundan keyin haftaning qaysi kuni bo‘ladi?", options: ["Payshanba", "Juma", "Shanba", "Yakshanba"], answer: "Juma", explanation: "10 kun — bir hafta va yana 3 kun. Seshanbadan 3 kun keyin juma." },
      { text: "1, 1, 2, 3, 5, 8, ... ketma-ketligini davom ettiring.", options: ["11", "12", "13", "15"], answer: "13", explanation: "Har bir son oldingi ikki son yig‘indisiga teng: 5 + 8 = 13." },
      { text: "5 ta mashina 5 daqiqada 5 ta buyum tayyorlaydi. Shu tezlikda 100 ta mashina 100 ta buyumni necha daqiqada tayyorlaydi?", options: ["5 daqiqa", "20 daqiqa", "100 daqiqa", "500 daqiqa"], answer: "5 daqiqa", explanation: "Har bir mashina 5 daqiqada bittadan buyum tayyorlaydi; 100 mashina 100 buyumni bir vaqtda tayyorlaydi." },
      { text: "Qatorni davom ettiring: A, C, F, J, O, ...", options: ["S", "T", "U", "V"], answer: "U", explanation: "Harflar orasidagi qadamlar +2, +3, +4, +5; keyingi qadam +6: O dan U." },
      { text: "Barcha lolar gul. Hech bir gul tosh emas. Qaysi xulosa to‘g‘ri?", options: ["Ayrim lolalar tosh", "Hech bir lola tosh emas", "Barcha toshlar lola", "Xulosa chiqarib bo‘lmaydi"], answer: "Hech bir lola tosh emas", explanation: "Lolalar gullar to‘plamiga kiradi, gullar esa tosh emas." }
    ]
  },
  memory: {
    title: "Xotira mashqi",
    description: "Qisqa ketma-ketliklarni eslab qolish mashqi. Har savolda ma’lumot 6 soniya ko‘rsatiladi.",
    notice: "Mashq natijasi tibbiy yoki klinik xotira bahosi emas. Diqqat, uyqu va sharoit natijaga ta’sir qilishi mumkin.",
    audiences: ["school", "student", "applicant"],
    questions: [
      { text: "Qaysi raqamlar ketma-ketligi ko‘rsatildi?", memorize: "4 — 1 — 8 — 3", options: ["4 — 1 — 8 — 3", "4 — 8 — 1 — 3", "1 — 4 — 8 — 3", "4 — 1 — 3 — 8"], answer: "4 — 1 — 8 — 3", explanation: "Raqamlarning tartibini eslab qoling." },
      { text: "Qaysi ranglar tartibi ko‘rsatildi?", memorize: "Ko‘k — Sariq — Qizil — Yashil", options: ["Ko‘k — Sariq — Qizil — Yashil", "Ko‘k — Qizil — Sariq — Yashil", "Sariq — Ko‘k — Qizil — Yashil", "Ko‘k — Sariq — Yashil — Qizil"], answer: "Ko‘k — Sariq — Qizil — Yashil", explanation: "Ranglar ketma-ketligini yoddan eslang." },
      { text: "Qaysi harflar ketma-ketligi ko‘rsatildi?", memorize: "B — D — A — C — E", options: ["B — D — A — C — E", "B — A — D — C — E", "D — B — A — C — E", "B — D — C — A — E"], answer: "B — D — A — C — E", explanation: "Harflarning tartibini eslab qoling." },
      { text: "Qaysi shakllar ketma-ketligi ko‘rsatildi?", memorize: "Doira — Yulduz — Uchburchak — Kvadrat", options: ["Doira — Yulduz — Uchburchak — Kvadrat", "Doira — Uchburchak — Yulduz — Kvadrat", "Yulduz — Doira — Uchburchak — Kvadrat", "Doira — Yulduz — Kvadrat — Uchburchak"], answer: "Doira — Yulduz — Uchburchak — Kvadrat", explanation: "Shakllarning tartibini eslab qoling." },
      { text: "Qaysi raqamlar ketma-ketligi ko‘rsatildi?", memorize: "7 — 2 — 9 — 5 — 1", options: ["7 — 2 — 9 — 5 — 1", "7 — 9 — 2 — 5 — 1", "2 — 7 — 9 — 5 — 1", "7 — 2 — 5 — 9 — 1"], answer: "7 — 2 — 9 — 5 — 1", explanation: "Raqamlarning tartibini eslab qoling." },
      { text: "Qaysi so‘zlar tartibi ko‘rsatildi?", memorize: "Olma — Kitob — Quyosh — Daryo", options: ["Olma — Kitob — Quyosh — Daryo", "Olma — Quyosh — Kitob — Daryo", "Kitob — Olma — Quyosh — Daryo", "Olma — Kitob — Daryo — Quyosh"], answer: "Olma — Kitob — Quyosh — Daryo", explanation: "So‘zlar tartibini eslab qoling." },
      { text: "Qaysi ranglar tartibi ko‘rsatildi?", memorize: "Yashil — Oq — Binafsha — Qora — Ko‘k", options: ["Yashil — Oq — Binafsha — Qora — Ko‘k", "Yashil — Binafsha — Oq — Qora — Ko‘k", "Oq — Yashil — Binafsha — Qora — Ko‘k", "Yashil — Oq — Qora — Binafsha — Ko‘k"], answer: "Yashil — Oq — Binafsha — Qora — Ko‘k", explanation: "Ranglar tartibini yoddan eslang." },
      { text: "Qaysi harflar ketma-ketligi ko‘rsatildi?", memorize: "M — R — K — T — P", options: ["M — R — K — T — P", "M — K — R — T — P", "R — M — K — T — P", "M — R — T — K — P"], answer: "M — R — K — T — P", explanation: "Harflarning tartibini eslab qoling." }
    ]
  },
  focus: {
    title: "Diqqatni jamlash testi",
    description: "Belgilar va harflarni sinchiklab kuzatib, topshiriqqa mos javobni toping. Vaqt: 90 soniya.",
    notice: "Bu qisqa diqqat mashqi klinik tashxis emas. Xato topsangiz, shoshilmay qayta urinib ko‘ring.",
    audiences: ["school", "student", "applicant"],
    timeLimit: 90,
    questions: [
      { text: "Qatorda nechta A harfi bor?  A  B  A  C  D  A  B  A", options: ["3", "4", "5", "6"], answer: "4", explanation: "A harflarini qatorda birma-bir sanang." },
      { text: "Qatorda nechta 7 raqami bor?  3  7  1  7  4  2  7", options: ["2", "3", "4", "5"], answer: "3", explanation: "7 raqami uch marta uchraydi." },
      { text: "Qatorda nechta B harfi bor?  A  B  B  A  A  C  A  B", options: ["2", "3", "4", "5"], answer: "3", explanation: "B harfi uch marta uchraydi." },
      { text: "Qatorda nechta M harfi bor?  M  N  M  K  N  M  M  N", options: ["3", "4", "5", "6"], answer: "4", explanation: "M harfi to‘rt marta uchraydi." },
      { text: "Qatorda nechta 1 raqami bor?  1  2  1  3  2  1  4  1", options: ["3", "4", "5", "6"], answer: "4", explanation: "1 raqami to‘rt marta uchraydi." },
      { text: "Qatorda nechta R harfi bor?  R  P  R  Q  P  R  S  R", options: ["3", "4", "5", "6"], answer: "4", explanation: "R harfi to‘rt marta uchraydi." },
      { text: "Qatorda nechta 5 raqami bor?  5  2  8  5  3  5  9  2  5", options: ["3", "4", "5", "6"], answer: "4", explanation: "5 raqami to‘rt marta uchraydi." },
      { text: "Qatorda nechta K harfi bor?  K  L  M  K  N  K  L  K  M", options: ["2", "3", "4", "5"], answer: "4", explanation: "K harfi to‘rt marta uchraydi." },
      { text: "Qaysi belgi boshqalaridan farq qiladi?  ○  ○  ○  □  ○", options: ["Birinchi doira", "Ikkinchi doira", "Kvadrat", "Oxirgi doira"], answer: "Kvadrat", explanation: "Qatordagi yagona kvadrat — farqli belgi." },
      { text: "Qaysi so‘z aynan ikki marta yozilgan?  olma  nok  uzum  olma  anor", options: ["nok", "uzum", "olma", "anor"], answer: "olma", explanation: "“Olma” so‘zi ikki marta uchraydi." }
    ]
  },
  general: {
    title: "Umumiy bilim testi",
    description: "Tabiat, geografiya, tarix va kundalik bilimlarni sinab ko‘ring.",
    notice: "Natija ushbu qisqa testdagi javoblaringizni ko‘rsatadi.",
    audiences: ["school", "student", "applicant"],
    timeLimit: 300,
    questions: [
      { text: "Quyosh tizimida nechta sayyora bor?", options: ["7 ta", "8 ta", "9 ta", "10 ta"], answer: "8 ta", explanation: "Quyosh tizimida sakkizta sayyora bor." },
      { text: "Yerning tabiiy yo‘ldoshi qaysi?", options: ["Oy", "Quyosh", "Mars", "Venera"], answer: "Oy", explanation: "Oy Yerning tabiiy yo‘ldoshidir." },
      { text: "Suvning kimyoviy formulasi qaysi?", options: ["CO₂", "O₂", "H₂O", "NaCl"], answer: "H₂O", explanation: "Suv molekulasi ikki vodorod va bir kislorod atomidan tuzilgan." },
      { text: "Yer yuzidagi eng katta okean qaysi?", options: ["Atlantika", "Hind", "Shimoliy Muz", "Tinch"], answer: "Tinch", explanation: "Maydoni eng katta okean — Tinch okeani." },
      { text: "O‘zbekistonning poytaxti qaysi shahar?", options: ["Samarqand", "Toshkent", "Buxoro", "Xiva"], answer: "Toshkent", explanation: "O‘zbekiston poytaxti Toshkent shahridir." },
      { text: "O‘zbekiston mustaqilligi qaysi yilda e’lon qilingan?", options: ["1989", "1990", "1991", "1992"], answer: "1991", explanation: "O‘zbekiston mustaqilligi 1991-yilda e’lon qilingan." },
      { text: "Bir kilometr necha metrga teng?", options: ["100 metr", "500 metr", "1 000 metr", "10 000 metr"], answer: "1 000 metr", explanation: "Bir kilometr 1 000 metrga teng." },
      { text: "Fotosintez vaqtida o‘simliklar havodan asosan qaysi gazni oladi?", options: ["Kislorod", "Karbonat angidrid", "Vodorod", "Geliy"], answer: "Karbonat angidrid", explanation: "O‘simliklar fotosintezda karbonat angidriddan foydalanadi." },
      { text: "Quyoshga eng yaqin sayyora qaysi?", options: ["Venera", "Yer", "Merkuriy", "Mars"], answer: "Merkuriy", explanation: "Merkuriy Quyoshga eng yaqin sayyoradir." },
      { text: "Amir Temur davlatining poytaxti qaysi shahar bo‘lgan?", options: ["Toshkent", "Samarqand", "Buxoro", "Termiz"], answer: "Samarqand", explanation: "Samarqand Amir Temur davlatining poytaxti bo‘lgan." }
    ]
  },
  vocabulary: {
    title: "So‘z boyligi mashqi",
    description: "O‘zbekcha ma’nodosh va zid ma’noli so‘zlarni toping.",
    notice: "Natija ushbu mashqdagi so‘zlar bo‘yicha javoblaringizni ko‘rsatadi.",
    audiences: ["school", "student", "applicant"],
    timeLimit: 300,
    questions: [
      { text: "“Xursand” so‘zining ma’nodoshi qaysi?", options: ["Shod", "G‘amgin", "Charchagan", "Hayron"], answer: "Shod", explanation: "“Xursand” va “shod” ma’nodosh so‘zlardir." },
      { text: "“Tez” so‘zining zid ma’nolisi qaysi?", options: ["Chaqqon", "Shiddatli", "Sekin", "Darhol"], answer: "Sekin", explanation: "“Tez” va “sekin” zid ma’noli so‘zlardir." },
      { text: "“Jasur” so‘zining ma’nodoshi qaysi?", options: ["Botir", "Qo‘rqoq", "Kamtar", "Sokin"], answer: "Botir", explanation: "“Jasur” va “botir” bir-biriga yaqin ma’noni bildiradi." },
      { text: "“Saxiy” so‘zining zid ma’nolisi qaysi?", options: ["Mehribon", "Baxil", "Ochiqko‘ngil", "Muruvvatli"], answer: "Baxil", explanation: "“Saxiy” va “baxil” qarama-qarshi ma’noli." },
      { text: "“Chiroyli” so‘zining ma’nodoshi qaysi?", options: ["Go‘zal", "Xunuk", "Baland", "Yorqin"], answer: "Go‘zal", explanation: "“Chiroyli” va “go‘zal” ma’nodosh." },
      { text: "“Ko‘hna” so‘zining zid ma’nolisi qaysi?", options: ["Qadimiy", "Eski", "Yangi", "Tarixiy"], answer: "Yangi", explanation: "“Ko‘hna” eski, “yangi” esa uning zid ma’nolisidir." },
      { text: "“Taraqqiyot” so‘zining ma’nodoshi qaysi?", options: ["Rivojlanish", "To‘xtash", "Tanazzul", "Tanaffus"], answer: "Rivojlanish", explanation: "“Taraqqiyot” va “rivojlanish” yaqin ma’noni bildiradi." },
      { text: "“Murakkab” so‘zining zid ma’nolisi qaysi?", options: ["Qiyin", "Chigal", "Sodda", "Muhim"], answer: "Sodda", explanation: "“Murakkab” va “sodda” zid ma’noli so‘zlardir." },
      { text: "“Ziyrak” so‘zining ma’nodoshi qaysi?", options: ["Farosatli", "Beparvo", "Uyquchan", "Shoshqaloq"], answer: "Farosatli", explanation: "“Ziyrak” va “farosatli” bir-biriga yaqin ma’noni bildiradi." },
      { text: "“Ozod” so‘zining zid ma’nolisi qaysi?", options: ["Erkin", "Tutqun", "Mustaqil", "Hur"], answer: "Tutqun", explanation: "“Ozod” va “tutqun” zid ma’noli so‘zlardir." }
    ]
  },
  reading: {
    title: "Matnni tushunish testi",
    description: "Qisqa matnni o‘qib, mazmuniga oid savollarga javob bering.",
    notice: "Javoblar matnda berilgan ma’lumotlarga asoslanadi.",
    audiences: ["school", "student", "applicant"],
    context: "Aziza maktab hovlisida kichik kitob almashish javonini tashkil qildi. O‘quvchilar uyda o‘qib bo‘lgan kitoblarini javonga qo‘yib, o‘zlariga qiziq kitobni olib ketishdi. Birinchi haftada 18 ta kitob almashildi. Keyingi haftalarda o‘quvchilar javonga kitob tavsiyalari yozilgan qog‘ozlarni ham qo‘sha boshlashdi.",
    timeLimit: 240,
    questions: [
      { text: "Aziza nima tashkil qildi?", options: ["Sport to‘garagi", "Kitob almashish javoni", "Rasm ko‘rgazmasi", "Gulzor"], answer: "Kitob almashish javoni", explanation: "Aziza maktab hovlisida kitob almashish javonini tashkil qildi." },
      { text: "O‘quvchilar javonga qanday kitoblarni qo‘yishdi?", options: ["Yangi sotib olgan kitoblarini", "Uyda o‘qib bo‘lgan kitoblarini", "Faqat darsliklarni", "Rasmli jurnallarni"], answer: "Uyda o‘qib bo‘lgan kitoblarini", explanation: "Ular uyda o‘qib bo‘lgan kitoblarini javonga qo‘yishdi." },
      { text: "Birinchi haftada nechta kitob almashildi?", options: ["8 ta", "12 ta", "18 ta", "28 ta"], answer: "18 ta", explanation: "Birinchi haftada 18 ta kitob almashilgan." },
      { text: "Keyingi haftalarda o‘quvchilar javonga yana nima qo‘sha boshlashdi?", options: ["Kitob tavsiyalari yozilgan qog‘ozlar", "Yangi javonlar", "Dars jadvallari", "Rasmlar"], answer: "Kitob tavsiyalari yozilgan qog‘ozlar", explanation: "Ular kitob tavsiyalari yozilgan qog‘ozlarni ham qo‘shishdi." },
      { text: "Matndagi tashabbusning asosiy foydasi nimada?", options: ["O‘quvchilar kitoblarni o‘zaro bo‘lishib o‘qiydi", "Maktab darslari qisqaradi", "Faqat yangi kitoblar sotib olinadi", "Javon boshqa joyga ko‘chiriladi"], answer: "O‘quvchilar kitoblarni o‘zaro bo‘lishib o‘qiydi", explanation: "Javon o‘quvchilarga kitoblarni almashib o‘qish imkonini beradi." }
    ]
  },
  school: {
    title: "Maktab bilimlari testi",
    description: "Matematika, ona tili va tabiat fanlaridan maktab darajasidagi savollar.",
    notice: "Test maktab fanlaridan asosiy bilimlarni takrorlash uchun tuzilgan.",
    audiences: ["school"],
    timeLimit: 300,
    questions: [
      { text: "36 ni 4 ga bo‘lsak, javob nechaga teng?", options: ["8", "9", "10", "12"], answer: "9", explanation: "36 ÷ 4 = 9." },
      { text: "“Kitoblar” so‘zidagi ko‘plik qo‘shimchasi qaysi?", options: ["-chi", "-zor", "-lar", "-li"], answer: "-lar", explanation: "“Kitob” so‘ziga “-lar” qo‘shimchasi qo‘shilgan." },
      { text: "Suv qizib bug‘ga aylanish jarayoni nima deyiladi?", options: ["Muzlash", "Bug‘lanish", "Erish", "Qotish"], answer: "Bug‘lanish", explanation: "Suyuqlikning bug‘ holatiga o‘tishi bug‘lanish deyiladi." },
      { text: "7 × 8 nechaga teng?", options: ["48", "54", "56", "64"], answer: "56", explanation: "7 ni 8 ga ko‘paytirsak, 56 bo‘ladi." },
      { text: "Uchburchak ichki burchaklari yig‘indisi qancha?", options: ["90°", "180°", "270°", "360°"], answer: "180°", explanation: "Har qanday uchburchak ichki burchaklari yig‘indisi 180°." },
      { text: "O‘simliklar fotosintez uchun havodan qaysi gazni oladi?", options: ["Kislorod", "Karbonat angidrid", "Geliy", "Vodorod"], answer: "Karbonat angidrid", explanation: "Fotosintez jarayonida o‘simliklar karbonat angidridni ishlatadi." },
      { text: "Yerning tabiiy yo‘ldoshi qaysi?", options: ["Mars", "Quyosh", "Oy", "Venera"], answer: "Oy", explanation: "Oy Yer atrofida aylanadigan tabiiy yo‘ldoshdir." },
      { text: "O‘zbekistonning poytaxti qaysi shahar?", options: ["Buxoro", "Toshkent", "Samarqand", "Nukus"], answer: "Toshkent", explanation: "O‘zbekiston poytaxti — Toshkent." },
      { text: "“Yomg‘ir yog‘di, shuning uchun yo‘llar ho‘l bo‘ldi” gapida sabab qaysi?", options: ["Yo‘llarning ho‘l bo‘lishi", "Yomg‘ir yog‘ishi", "Shamol esishi", "Quyosh chiqishi"], answer: "Yomg‘ir yog‘ishi", explanation: "Yo‘llarning ho‘l bo‘lishiga yomg‘ir yog‘ishi sabab bo‘lgan." },
      { text: "Bir kilogramm necha grammga teng?", options: ["100 gramm", "500 gramm", "1 000 gramm", "10 000 gramm"], answer: "1 000 gramm", explanation: "Bir kilogramm 1 000 grammga teng." }
    ]
  },
  student: {
    title: "Talabalar uchun akademik savodxonlik",
    description: "Ilmiy manbalar, iqtibos va dalillar bilan ishlashni mashq qiling.",
    notice: "Bu mashq akademik o‘qish va yozishning asosiy ko‘nikmalarini takrorlaydi.",
    audiences: ["student"],
    timeLimit: 360,
    questions: [
      { text: "Birlamchi manbaga qaysi misol mos keladi?", options: ["Voqea qatnashchisining kundaligi", "Darslikdagi qisqa izoh", "Ensiklopediya maqolasi", "Boshqa maqola sharhi"], answer: "Voqea qatnashchisining kundaligi", explanation: "Birlamchi manba hodisa yoki tadqiqotga bevosita oid asl materialdir." },
      { text: "Akademik matnda iqtibos manbasini ko‘rsatish nima uchun kerak?", options: ["Fikr olingan manbani tan olish va tekshirish uchun", "Matnni uzunroq ko‘rsatish uchun", "Barcha xatolarni yashirish uchun", "Xulosa yozmaslik uchun"], answer: "Fikr olingan manbani tan olish va tekshirish uchun", explanation: "Manba ko‘rsatish muallifga hurmat va o‘quvchiga tekshirish imkonini beradi." },
      { text: "Boshqa muallifning fikrini manbasiz o‘z ishingizdek ko‘rsatish nima?", options: ["Tahlil", "Plagiat", "Tahrir", "Xulosa"], answer: "Plagiat", explanation: "Manbasiz ko‘chirilgan yoki o‘zlashtirilgan fikr plagiat hisoblanadi." },
      { text: "Ilmiy maqola annotatsiyasi odatda nimani beradi?", options: ["Tadqiqotning qisqa mazmunini", "Foydalanilmagan manbalar ro‘yxatini", "Faqat muallif tarjimai holini", "Barcha ilovalarni"], answer: "Tadqiqotning qisqa mazmunini", explanation: "Annotatsiya ishning maqsadi va asosiy mazmunini qisqacha tanishtiradi." },
      { text: "Yaxshi tadqiqot savoli qanday bo‘lishi kerak?", options: ["Aniq va tekshirish mumkin", "Juda keng va mavhum", "Javobi oldindan aytilgan", "Mavzuga aloqasiz"], answer: "Aniq va tekshirish mumkin", explanation: "Aniq savol tadqiqot chegarasini belgilashga yordam beradi." },
      { text: "Manbadagi fikrni o‘z so‘zlaringiz bilan bayon qilsangiz ham nima qilish kerak?", options: ["Manbani ko‘rsatish", "Muallifni yashirish", "Iqtibosni olib tashlash", "Fikrni dalilsiz qoldirish"], answer: "Manbani ko‘rsatish", explanation: "Parafraz qilingan fikr ham manbaga tayanadi." },
      { text: "4, 6 va 8 sonlarining o‘rta arifmetigi qancha?", options: ["5", "6", "7", "8"], answer: "6", explanation: "(4 + 6 + 8) ÷ 3 = 6." },
      { text: "Taqrizdan o‘tgan ilmiy maqola odatda kimlar tomonidan ko‘rib chiqiladi?", options: ["Soha mutaxassislari", "Faqat maqola muallifining do‘stlari", "Tasodifiy o‘quvchilar", "Reklama mutaxassislari"], answer: "Soha mutaxassislari", explanation: "Taqriz jarayonida tegishli soha mutaxassislari ishni baholaydi." },
      { text: "Dalilning asosiy vazifasi nima?", options: ["Da’voni asoslash", "Mavzuni o‘zgartirish", "Sarlavhani bezash", "Manbalarni yashirish"], answer: "Da’voni asoslash", explanation: "Dalil fikr yoki da’voning asosli ekanini ko‘rsatishga yordam beradi." },
      { text: "Foydalanilgan manbalar ro‘yxatiga nimalar kiritiladi?", options: ["Ishda foydalanilgan manbalar", "Faqat shaxsiy fikrlar", "Kelajakdagi reja", "Barcha o‘qilmagan kitoblar"], answer: "Ishda foydalanilgan manbalar", explanation: "Ro‘yxatda matnda foydalanilgan manbalar qayd etiladi." }
    ]
  },
  applicant: {
    title: "Abituriyent sinovi",
    description: "Kirish imtihonlariga tayyorgarlik uchun aralash fan savollari.",
    notice: "Bu qisqa sinov tayyorgarlik mashqi bo‘lib, rasmiy imtihon natijasini bashorat qilmaydi.",
    audiences: ["applicant"],
    timeLimit: 900,
    questions: [
      { text: "5x − 7 = 18 bo‘lsa, x nechaga teng?", options: ["3", "4", "5", "6"], answer: "5", explanation: "5x = 25, demak x = 5." },
      { text: "240 ning 25 foizi qancha?", options: ["40", "50", "60", "80"], answer: "60", explanation: "240 × 0,25 = 60." },
      { text: "Uchburchakning ikki burchagi 50° va 60°. Uchinchi burchak qancha?", options: ["60°", "70°", "80°", "90°"], answer: "70°", explanation: "180° − 50° − 60° = 70°." },
      { text: "She ___ to the library every Saturday.", options: ["go", "goes", "going", "gone"], answer: "goes", explanation: "Present Simple zamonida he/she/it bilan fe’lga -s qo‘shiladi." },
      { text: "“Child” so‘zining to‘g‘ri ko‘plik shakli qaysi?", options: ["Childs", "Childes", "Children", "Childrens"], answer: "Children", explanation: "“Child” so‘zining ko‘plik shakli — “children”." },
      { text: "O‘zbekiston mustaqilligi qaysi yilda e’lon qilingan?", options: ["1989", "1990", "1991", "1992"], answer: "1991", explanation: "Mustaqillik 1991-yilda e’lon qilingan." },
      { text: "Yer yuzidagi eng katta okean qaysi?", options: ["Atlantika", "Hind", "Tinch", "Shimoliy Muz"], answer: "Tinch", explanation: "Maydoni jihatidan eng katta okean — Tinch okeani." },
      { text: "Hujayrada energiya ishlab chiqarishda muhim rol o‘ynaydigan organoid qaysi?", options: ["Ribosoma", "Mitoxondriya", "Yadrocha", "Vakuola"], answer: "Mitoxondriya", explanation: "Mitoxondriya hujayraning energiya almashinuvida muhim qatnashadi." },
      { text: "“O‘tkan kunlar” romanining muallifi kim?", options: ["Cho‘lpon", "Abdulla Qodiriy", "Oybek", "G‘afur G‘ulom"], answer: "Abdulla Qodiriy", explanation: "“O‘tkan kunlar” romanini Abdulla Qodiriy yozgan." },
      { text: "Kuch, massa va tezlanish orasidagi bog‘lanishni ifodalovchi formula qaysi?", options: ["F = ma", "E = mc²", "V = IR", "P = mv"], answer: "F = ma", explanation: "Nyutonning ikkinchi qonuni F = ma ko‘rinishida yoziladi." },
      { text: "“Книга” so‘zi rus tilida qaysi grammatik jinsga mansub?", options: ["Erkak jins", "Ayol jins", "O‘rta jins", "Ko‘plik"], answer: "Ayol jins", explanation: "“Книга” rus tilida ayol jinsidagi ot." },
      { text: "3/4 + 1/8 yig‘indisi qaysi?", options: ["5/8", "6/8", "7/8", "1"], answer: "7/8", explanation: "3/4 = 6/8, shuning uchun 6/8 + 1/8 = 7/8." },
      { text: "Karbonat angidridning kimyoviy formulasi qaysi?", options: ["CO", "CO₂", "CaO", "O₂"], answer: "CO₂", explanation: "Karbonat angidrid molekulasi bir uglerod va ikki kislorod atomidan iborat." },
      { text: "“Men kitobni o‘qidim” gapida kesim qaysi so‘z?", options: ["Men", "Kitobni", "O‘qidim", "Gapda kesim yo‘q"], answer: "O‘qidim", explanation: "Kesim gapdagi harakatni bildiradi; bu gapda u “o‘qidim”." },
      { text: "Quyosh tizimida Quyoshga eng yaqin sayyora qaysi?", options: ["Yer", "Venera", "Merkuriy", "Mars"], answer: "Merkuriy", explanation: "Merkuriy Quyoshga eng yaqin sayyoradir." }
    ]
  }
};
