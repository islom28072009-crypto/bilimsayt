function makeQuestion(text, answer, wrong1, wrong2, wrong3, difficulty, topic = "") {
  return { text, answer, options: [answer, wrong1, wrong2, wrong3], difficulty, topic };
}

window.quizBank = {
  math: {
    title: "Matematika", description: "Sonlar, algebra va geometriya", topics: 8, style: "math", audiences: ["school", "student", "applicant"],
    source: "https://www.khanacademy.org/math",
    questions: [
      makeQuestion("7 + 5 nechaga teng?", "12", "10", "11", "13", "easy"),
      makeQuestion("9 × 3 nechaga teng?", "27", "18", "21", "36", "easy"),
      makeQuestion("20 ning yarmi qancha?", "10", "5", "15", "20", "easy"),
      makeQuestion("Qaysi son juft?", "14", "7", "11", "19", "easy"),
      makeQuestion("100 − 37 nechaga teng?", "63", "53", "67", "73", "easy"),
      makeQuestion("6 × 8 nechaga teng?", "48", "42", "54", "56", "easy"),
      makeQuestion("Eng kichik tub son qaysi?", "2", "1", "3", "0", "easy"),
      makeQuestion("1 metr necha santimetr?", "100", "10", "1000", "50", "easy"),
      makeQuestion("3 ning kvadrati qancha?", "9", "6", "12", "27", "easy"),
      makeQuestion("12 ÷ 4 nechaga teng?", "3", "2", "4", "6", "easy"),
      makeQuestion("3x + 7 = 22 bo‘lsa, x nechaga teng?", "5", "3", "7", "9", "medium"),
      makeQuestion("240 ning 25 foizi qancha?", "60", "40", "50", "80", "medium"),
      makeQuestion("3/4 + 1/8 yig‘indisini toping.", "7/8", "4/12", "5/8", "1", "medium"),
      makeQuestion("Tomonlari 8 sm va 5 sm to‘g‘ri to‘rtburchak perimetri?", "26 sm", "13 sm", "40 sm", "80 sm", "medium"),
      makeQuestion("2⁵ qiymati nechaga teng?", "32", "10", "16", "25", "medium"),
      makeQuestion("x/4 = 6 bo‘lsa, x qancha?", "24", "10", "18", "2", "medium"),
      makeQuestion("5, 7 va 9 sonlarining o‘rta arifmetigi?", "7", "6", "8", "21", "medium"),
      makeQuestion("0,6 kasrini oddiy kasrda ifodalang.", "3/5", "6/10", "2/5", "5/3", "medium"),
      makeQuestion("Uchburchak ichki burchaklari yig‘indisi?", "180°", "90°", "270°", "360°", "medium"),
      makeQuestion("Radiusi 3 sm aylananing diametri?", "6 sm", "3 sm", "9 sm", "12 sm", "medium"),
      makeQuestion("x + y = 11 va x − y = 3. x nechaga teng?", "7", "4", "8", "14", "hard"),
      makeQuestion("x² − 5x + 6 = 0 tenglama ildizlari?", "2 va 3", "1 va 6", "−2 va −3", "−1 va −6", "hard"),
      makeQuestion("Nisbat 3:5, jami 64. Kichik ulush?", "24", "16", "32", "40", "hard"),
      makeQuestion("Ikki kubik tashlanganda yig‘indi 7 chiqish ehtimoli?", "1/6", "1/12", "1/4", "1/3", "hard"),
      makeQuestion("2x² = 50 va x musbat. x nechaga teng?", "5", "25", "10", "−5", "hard"),
      makeQuestion("Tomoni 6 sm kvadratning diagonali?", "6√2 sm", "12 sm", "36 sm", "3√2 sm", "hard"),
      makeQuestion("log₁₀(1000) nechaga teng?", "3", "2", "10", "100", "hard"),
      makeQuestion("Arifmetik progressiyada a₁=4, d=3. a₁₀ qancha?", "31", "27", "30", "34", "hard"),
      makeQuestion("Radiusi 2 sm shar hajmi?", "32π/3 sm³", "8π sm³", "16π sm³", "4π/3 sm³", "hard"),
      makeQuestion("f(x)=2x²−1 bo‘lsa, f(3) qancha?", "17", "11", "18", "35", "hard")
    ]
  },
  english: {
    title: "Ingliz tili", description: "Grammatika va so‘z boyligi", topics: 12, style: "english", audiences: ["school", "student", "applicant"],
    source: "https://learnenglish.britishcouncil.org/grammar",
    questions: [
      makeQuestion("“Olma” so‘zining inglizchasi?", "Apple", "Table", "Water", "Window", "easy"),
      makeQuestion("I ___ a student.", "am", "is", "are", "be", "easy"),
      makeQuestion("“Kitoblar” so‘zining tarjimasi?", "Books", "Book", "A book", "Booking", "easy"),
      makeQuestion("“Good morning” qachon aytiladi?", "Ertalab", "Kechasi", "Xayrlashganda", "Rahmat aytganda", "easy"),
      makeQuestion("“Child” so‘zining ko‘plik shakli?", "Children", "Childs", "Childes", "Childrens", "easy"),
      makeQuestion("She ___ to school every day.", "goes", "go", "going", "gone", "easy"),
      makeQuestion("“Big” so‘zining qarama-qarshi ma’nosi?", "Small", "Tall", "Long", "Wide", "easy"),
      makeQuestion("There ___ two cats in the garden.", "are", "is", "am", "be", "easy"),
      makeQuestion("“Yesterday” qaysi vaqtni bildiradi?", "Kecha", "Bugun", "Ertaga", "Hozir", "easy"),
      makeQuestion("“I can swim” gapining tarjimasi?", "Men suza olaman", "Men suzishni xohlayman", "Men suzdim", "Men suzmayman", "easy"),
      makeQuestion("If it ___ tomorrow, we will stay at home.", "rains", "will rain", "rained", "would rain", "medium"),
      makeQuestion("She ___ in London since 2020.", "has lived", "lives", "lived", "is living", "medium"),
      makeQuestion("By the time we arrived, the film ___.", "had started", "starts", "has started", "will start", "medium"),
      makeQuestion("This is the book ___ I told you about.", "that", "who", "where", "whose", "medium"),
      makeQuestion("They ___ dinner when I called.", "were having", "have", "had", "are having", "medium"),
      makeQuestion("He is interested ___ learning Spanish.", "in", "on", "at", "for", "medium"),
      makeQuestion("The opposite of “generous” is ___.", "selfish", "kind", "patient", "honest", "medium"),
      makeQuestion("I have never ___ to Japan.", "been", "went", "go", "being", "medium"),
      makeQuestion("The woman ___ lives next door is a doctor.", "who", "which", "where", "whose", "medium"),
      makeQuestion("“Although it was cold, we went out” nimani anglatadi?", "Sovuq bo‘lsa-da, tashqariga chiqdik", "Sovuq bo‘lgani uchun chiqmadi", "Sovuq bo‘lishini kutdik", "Tashqarida sovuq emas edi", "medium"),
      makeQuestion("If I ___ you, I would apologize.", "were", "am", "was", "will be", "hard"),
      makeQuestion("Not until the lights went out ___ how dark it was.", "did I realize", "I realized", "I had realized", "realized I", "hard"),
      makeQuestion("The report ___ by Friday.", "must be completed", "must complete", "must have completing", "must completed", "hard"),
      makeQuestion("Despite ___ tired, she continued working.", "being", "be", "was", "been", "hard"),
      makeQuestion("She speaks as if she ___ everything.", "knew", "knows", "will know", "has know", "hard"),
      makeQuestion("I wish I ___ more time yesterday.", "had had", "have", "would have", "will have", "hard"),
      makeQuestion("Hardly ___ when the phone rang.", "had I sat down", "I had sat down", "I sat down", "have I sit down", "hard"),
      makeQuestion("The proposal, ___ we discussed yesterday, was approved.", "which", "who", "where", "what", "hard"),
      makeQuestion("He denied ___ the confidential file.", "having taken", "to take", "take", "to have take", "hard"),
      makeQuestion("Were the weather better, we ___ hiking.", "would go", "will go", "went", "had gone", "hard")
    ]
  },
  science: {
    title: "Tabiiy fanlar", description: "Tabiat, koinot va tirik organizmlar", topics: 6, style: "science", audiences: ["school", "student", "applicant"],
    source: "https://education.nationalgeographic.org/resource/photosynthesis/",
    questions: [
      makeQuestion("Suv odatdagi bosimda necha °C da muzlaydi?", "0 °C", "10 °C", "50 °C", "100 °C", "easy"),
      makeQuestion("Quyoshga eng yaqin sayyora qaysi?", "Merkuriy", "Yer", "Mars", "Yupiter", "easy"),
      makeQuestion("O‘simlik suvni asosan qaysi qismi bilan shimadi?", "Ildizi", "Guli", "Mevasi", "Bargi", "easy"),
      makeQuestion("Inson nafas olish uchun qaysi gazdan foydalanadi?", "Kislorod", "Azot", "Vodorod", "Geliy", "easy"),
      makeQuestion("Suvning kimyoviy formulasi qaysi?", "H₂O", "CO₂", "O₂", "NaCl", "easy"),
      makeQuestion("Yerning tabiiy yo‘ldoshi nima?", "Oy", "Quyosh", "Mars", "Venera", "easy"),
      makeQuestion("O‘simliklar quyosh nuri yordamida nima hosil qiladi?", "Oziqa", "Tosh", "Tuproq", "Qum", "easy"),
      makeQuestion("Suvning qaynash harorati odatda qancha?", "100 °C", "0 °C", "50 °C", "150 °C", "easy"),
      makeQuestion("Qaysi hayvon sutemizuvchi?", "Kit", "Akula", "Baqa", "Timsoh", "easy"),
      makeQuestion("Magnitning qaysi qutblari bir-birini tortadi?", "Qarama-qarshi qutblar", "Bir xil qutblar", "Faqat shimol qutblar", "Hech biri", "easy"),
      makeQuestion("Fotosintezning yorug‘likka bog‘liq bosqichi qayerda kechadi?", "Tilakoid membranasida", "Stromada", "Yadroda", "Hujayra devorida", "medium"),
      makeQuestion("O‘simlik fotosintez uchun havodan qaysi gazni oladi?", "Karbonat angidrid", "Kislorod", "Azot", "Vodorod", "medium"),
      makeQuestion("Xlorofill qaysi rangdagi yorug‘likni ko‘proq qaytaradi?", "Yashil", "Qizil", "Ko‘k", "Binafsha", "medium"),
      makeQuestion("Yorug‘lik reaksiyalarida energiya qaysi molekulalarda saqlanadi?", "ATP va NADPH", "DNK va RNK", "Kislorod va azot", "Kraxmal va sellyuloza", "medium"),
      makeQuestion("Yer atmosferasida eng ko‘p uchraydigan gaz?", "Azot", "Kislorod", "Karbonat angidrid", "Argon", "medium"),
      makeQuestion("Tezlikni topish formulasi qaysi?", "Masofa ÷ vaqt", "Massa × hajm", "Kuch ÷ vaqt", "Vaqt ÷ masofa", "medium"),
      makeQuestion("Elektr tokini yaxshi o‘tkazadigan modda qaysi?", "Mis", "Rezina", "Shisha", "Quruq yog‘och", "medium"),
      makeQuestion("Qattiq moddaning suyuqlikka aylanishi nima deyiladi?", "Erish", "Qotish", "Bug‘lanish", "Kondensatsiya", "medium"),
      makeQuestion("Inson tanasida qonni haydaydigan a’zo?", "Yurak", "O‘pka", "Jigar", "Buyrak", "medium"),
      makeQuestion("Yer Quyosh atrofini taxminan qancha vaqtda aylanib chiqadi?", "365 kun", "24 soat", "30 kun", "12 soat", "medium"),
      makeQuestion("Kalvin sikli xloroplastning qaysi qismida kechadi?", "Stromada", "Tilakoid bo‘shlig‘ida", "Mitoxondriyada", "Hujayra membranasida", "hard"),
      makeQuestion("Fotosintezda oksidlanib elektron yo‘qotadigan modda?", "Suv", "Karbonat angidrid", "Glyukoza", "Xlorofill", "hard"),
      makeQuestion("C4 fotosintezidagi dastlabki barqaror birikmada necha uglerod bor?", "4", "2", "3", "6", "hard"),
      makeQuestion("C4 fotosintezining muhim afzalligi nimada?", "Suv yoki yorug‘lik cheklangan muhitga moslashish", "Tuproqsiz yashash", "Kislorod hosil bo‘lishini to‘xtatish", "Quyoshga ehtiyojni yo‘qotish", "hard"),
      makeQuestion("Nyutonning ikkinchi qonuni qaysi tenglama bilan ifodalanadi?", "F = ma", "E = mc²", "V = IR", "P = F/A", "hard"),
      makeQuestion("pH qiymati 7 dan kichik eritma qanday muhitga ega?", "Kislotali", "Ishqoriy", "Neytral", "Tuzsiz", "hard"),
      makeQuestion("Dominant allel geterozigota holatda qanday namoyon bo‘ladi?", "Fenotipda namoyon bo‘ladi", "Har doim yo‘qoladi", "Faqat keyingi avlodda ko‘rinadi", "Mutatsiyaga uchraydi", "hard"),
      makeQuestion("Yorug‘likning vakuumdagi tezligi taxminan qancha?", "300 000 km/s", "30 000 km/s", "3 000 km/s", "150 000 km/s", "hard"),
      makeQuestion("Mitoz bo‘linish natijasida nechta qiz hujayra hosil bo‘ladi?", "2", "1", "3", "4", "hard"),
      makeQuestion("Ovoz vakuumda tarqala oladimi?", "Yo‘q, moddiy muhit kerak", "Ha, yorug‘lik kabi", "Faqat yuqori chastotada", "Faqat past haroratda", "hard")
    ]
  },
  history: {
    title: "Tarix", description: "O‘zbekiston va jahon tarixi", topics: 9, style: "history", audiences: ["school", "student", "applicant"],
    source: "https://www.khanacademy.org/humanities/world-history",
    questions: [
      makeQuestion("Qadimgi Misr qaysi daryo bo‘yida rivojlangan?", "Nil", "Amudaryo", "Volga", "Amazonka", "easy"),
      makeQuestion("Qadimgi Misr hukmdorlari qanday atalgan?", "Fir’avn", "Ritsar", "Konsul", "Amir", "easy"),
      makeQuestion("Tarixni o‘rganishda qadimiy yozuvlar nimaga yordam beradi?", "O‘tmish haqida bilishga", "Ob-havoni o‘zgartirishga", "Kelajakni aniq aytishga", "Vaqtni to‘xtatishga", "easy"),
      makeQuestion("Arxeologlar qadimgi hayotni o‘rganishda nimani tekshiradi?", "Qadimiy buyum va yodgorliklarni", "Faqat yulduzlarni", "Faqat bulutlarni", "Kelajak xaritalarini", "easy"),
      makeQuestion("O‘zbekiston poytaxti qaysi shahar?", "Toshkent", "Samarqand", "Buxoro", "Xiva", "easy"),
      makeQuestion("Amir Temur davlatining poytaxti qaysi shahar bo‘lgan?", "Samarqand", "Toshkent", "Buxoro", "Termiz", "easy"),
      makeQuestion("Buyuk Ipak yo‘li qanday yo‘l edi?", "Savdo yo‘llari tarmog‘i", "Faqat harbiy yo‘l", "Dengiz kanali", "Temiryo‘l", "easy"),
      makeQuestion("Qadimgi Rimdagi mashhur amfiteatr nomi?", "Kolizey", "Parfenon", "Piramida", "Zikkurat", "easy"),
      makeQuestion("Ikkinchi jahon urushi qaysi yilda tugagan?", "1945", "1939", "1918", "1950", "easy"),
      makeQuestion("O‘zbekiston mustaqilligi qaysi yilda e’lon qilingan?", "1991", "1989", "1992", "1995", "easy"),
      makeQuestion("Buyuk Ipak yo‘li asosan qaysi hududlarni bog‘lagan?", "Sharqiy Osiyo va Yevropani", "Faqat Afrika shimoli va janubini", "Amerika va Avstraliyani", "Faqat Hindiston va Yaponiyani", "medium"),
      makeQuestion("Sanoat inqilobi dastlab qaysi mamlakatda boshlandi?", "Buyuk Britaniya", "Fransiya", "Ispaniya", "Rossiya", "medium"),
      makeQuestion("Fransuz inqilobi qaysi yilda boshlandi?", "1789", "1776", "1815", "1848", "medium"),
      makeQuestion("Feodal tuzumda harbiy xizmat qilgan jangchi tabaqa kimlar edi?", "Ritsarlar", "Savdogarlar", "Hunarmandlar", "Dehqonlar", "medium"),
      makeQuestion("Renessans avvalo qaysi mamlakatda boshlandi?", "Italiya", "Angliya", "Rossiya", "Norvegiya", "medium"),
      makeQuestion("Magna Carta qaysi yilda imzolangan?", "1215", "1066", "1492", "1648", "medium"),
      makeQuestion("Konstantinopol 1453-yilda qaysi imperiya tomonidan egallangan?", "Usmonli imperiyasi", "Rim imperiyasi", "Mo‘g‘ullar imperiyasi", "Franklar davlati", "medium"),
      makeQuestion("Birinchi jahon urushi qaysi yilda boshlangan?", "1914", "1905", "1918", "1939", "medium"),
      makeQuestion("BMT qaysi yilda tashkil topgan?", "1945", "1919", "1939", "1955", "medium"),
      makeQuestion("Qadimgi Afina boshqaruvining mashhur shakli?", "Demokratiya", "Feodal monarxiya", "Teokratiya", "Mustamlaka boshqaruvi", "medium"),
      makeQuestion("“Pax Mongolica” atamasi nimani anglatadi?", "Mo‘g‘ullar davrida savdo va aloqalar xavfsizlashgan davrni", "Rim imperiyasining parchalanishini", "Ipak ishlab chiqarish usulini", "Xitoydagi dehqonlar qo‘zg‘olonini", "hard"),
      makeQuestion("Qora o‘lat Yevropada eng og‘ir qaysi asrda tarqaldi?", "XIV asrda", "XI asrda", "XIII asrda", "XVI asrda", "hard"),
      makeQuestion("Uyg‘onish davri gumanizmi nimaga urg‘u berdi?", "Inson salohiyati va klassik merosga", "Faqat harbiy yurishlarga", "Feodal soliqlarni ko‘paytirishga", "Sanoat mashinalarini yaratishga", "hard"),
      makeQuestion("Sovuq urushning asosiy raqiblari kimlar edi?", "AQSh va Sovet Ittifoqi", "Rim va Karfagen", "Xitoy va Yaponiya", "Fransiya va Ispaniya", "hard"),
      makeQuestion("Vestfaliya tinchligi qaysi yilda tuzilgan?", "1648", "1492", "1789", "1815", "hard"),
      makeQuestion("Konstantinopolning qulashi qaysi tarixiy davr yakuni sifatida qaraladi?", "Vizantiya imperiyasi", "G‘arbiy Rim imperiyasi", "Makedoniya imperiyasi", "Karolinglar imperiyasi", "hard"),
      makeQuestion("Meydzi islohotlari qaysi mamlakatni tez modernizatsiya qildi?", "Yaponiya", "Hindiston", "Eron", "Misr", "hard"),
      makeQuestion("Buxorodagi Somoniylar maqbarasi qaysi asrga mansub?", "X asr", "VII asr", "XIII asr", "XVII asr", "hard"),
      makeQuestion("“Satyagraha” tushunchasi qaysi tarixiy arbob bilan bog‘liq?", "Mahatma Gandi", "Nelson Mandela", "Mustafa Kamol", "Sun Yat-sen", "hard"),
      makeQuestion("Versal shartnomasi Birinchi jahon urushidan keyin qaysi yilda imzolangan?", "1919", "1914", "1918", "1929", "hard")
    ]
  },
  geography: {
    title: "Geografiya", description: "Materiklar, davlatlar va tabiat", topics: 10, style: "geography", audiences: ["school", "student", "applicant"],
    source: "https://education.nationalgeographic.org/resource/geography/",
    questions: [
      makeQuestion("Dunyodagi eng katta materik qaysi?", "Osiyo", "Afrika", "Yevropa", "Avstraliya", "easy"),
      makeQuestion("Dunyodagi eng katta okean qaysi?", "Tinch okeani", "Atlantika", "Hind okeani", "Shimoliy Muz okeani", "easy"),
      makeQuestion("O‘zbekiston qaysi materikda joylashgan?", "Yevrosiyo", "Afrika", "Shimoliy Amerika", "Avstraliya", "easy"),
      makeQuestion("Yer yuzidagi eng baland tog‘ cho‘qqisi?", "Everest", "K2", "Elbrus", "Kilimanjaro", "easy"),
      makeQuestion("Nil daryosi qaysi materikda joylashgan?", "Afrika", "Osiyo", "Yevropa", "Janubiy Amerika", "easy"),
      makeQuestion("Ekvator Yer sharini qaysi yarimsharlarga ajratadi?", "Shimoliy va Janubiy", "Sharqiy va G‘arbiy", "Quruqlik va suv", "Tropik va qutbiy", "easy"),
      makeQuestion("Yaponiya qaysi okeanda joylashgan?", "Tinch okeani", "Atlantika", "Hind okeani", "Shimoliy Muz okeani", "easy"),
      makeQuestion("Sahroi Kabir qaysi materikda?", "Afrika", "Osiyo", "Avstraliya", "Yevropa", "easy"),
      makeQuestion("Yerning eng kichik materigi qaysi?", "Avstraliya", "Yevropa", "Antarktida", "Janubiy Amerika", "easy"),
      makeQuestion("O‘zbekiston poytaxti qaysi?", "Toshkent", "Samarqand", "Buxoro", "Andijon", "easy"),
      makeQuestion("Dunyoning eng katta issiq cho‘li qaysi?", "Sahroi Kabir", "Gobi", "Qizilqum", "Atakama", "medium"),
      makeQuestion("And tog‘lari qaysi materikda joylashgan?", "Janubiy Amerika", "Shimoliy Amerika", "Afrika", "Osiyo", "medium"),
      makeQuestion("Dunyoning eng chuqur ko‘li qaysi?", "Baykal", "Viktoriya", "Tanganika", "Ladoga", "medium"),
      makeQuestion("Amazonka daryosi asosan qaysi davlatdan oqib o‘tadi?", "Braziliya", "Misr", "Hindiston", "Xitoy", "medium"),
      makeQuestion("Iqlimni o‘rganuvchi fan qaysi?", "Klimatologiya", "Geologiya", "Kartografiya", "Demografiya", "medium"),
      makeQuestion("Xaritadagi masshtab nimani ko‘rsatadi?", "Xaritadagi va haqiqiy masofalar nisbatini", "Balandlik ranglarini", "Shamol yo‘nalishini", "Aholi sonini", "medium"),
      makeQuestion("Musson shamollari asosan nimasi bilan farqlanadi?", "Mavsumga qarab yo‘nalishini o‘zgartiradi", "Faqat qutblarda esadi", "Doim bir yo‘nalishda esadi", "Faqat tunda esadi", "medium"),
      makeQuestion("O‘zbekistonning eng katta daryolaridan biri?", "Amudaryo", "Nil", "Dunay", "Amazonka", "medium"),
      makeQuestion("Vulqonlar ko‘proq qaysi hududlarda uchraydi?", "Litosfera plitalari chegaralarida", "Materik markazida doim", "Faqat cho‘llarda", "Daryo deltalarida", "medium"),
      makeQuestion("Aholi zichligi qanday hisoblanadi?", "Aholi soni ÷ hudud maydoni", "Hudud maydoni × aholi soni", "Tug‘ilish − o‘lim", "Shaharlar soni ÷ daryolar soni", "medium"),
      makeQuestion("Xalqaro sana o‘zgarish chizig‘i taxminan qaysi meridianga yaqin?", "180°", "0°", "90° sharqiy", "45° g‘arbiy", "hard"),
      makeQuestion("Dunyodagi eng chuqur okean botig‘i qaysi?", "Mariana botig‘i", "Tonga botig‘i", "Yava botig‘i", "Puerto-Riko botig‘i", "hard"),
      makeQuestion("El-Ninyo hodisasi qaysi okean suvlari isishi bilan bog‘liq?", "Tinch okeanining ekvatorial qismi", "Atlantikaning shimoli", "Hind okeanining janubi", "Shimoliy Muz okeani", "hard"),
      makeQuestion("Karst relyefi asosan qaysi jinslarning erishi natijasida hosil bo‘ladi?", "Ohaktosh", "Granit", "Bazalt", "Marmar emas, qumtosh", "hard"),
      makeQuestion("Orografik yog‘in qaysi jarayon natijasida hosil bo‘ladi?", "Nam havo tog‘ yonbag‘rida ko‘tarilib soviganda", "Dengiz suvi muzlaganda", "Havo cho‘kib isinganda", "Faqat vulqon otilganda", "hard"),
      makeQuestion("Dunyoning eng yirik ichki deltalaridan biri Okavango qayerda?", "Botsvanada", "Kanadada", "Yaponiyada", "Peruda", "hard"),
      makeQuestion("Aral dengizi asosan qaysi ikki daryo suvi bilan to‘yinardi?", "Amudaryo va Sirdaryo", "Nil va Kongo", "Volga va Don", "Ili va Irtish", "hard"),
      makeQuestion("Subduksiya zonasi nima?", "Bir tektonik plita ikkinchisining ostiga kiradigan hudud", "Daryoning dengizga quyilish joyi", "Muzlikning erish chizig‘i", "Cho‘lning markaziy qismi", "hard"),
      makeQuestion("Dengiz sathidan balandlik odatda qaysi birlikda ifodalanadi?", "Metr", "Kilogramm", "Litr", "Selsiy", "hard"),
      makeQuestion("Tropik siklonlar Shimoliy yarimsharda odatda qaysi tomonga aylanadi?", "Soat miliga teskari", "Soat mili bo‘ylab", "Aylanmaydi", "Faqat sharqqa", "hard")
    ]
  },
  physics: {
    title: "Fizika", description: "Harakat, energiya va tabiat qonunlari", topics: 9, style: "physics", audiences: ["school", "student", "applicant"],
    source: "https://www.khanacademy.org/science/physics",
    questions: [
      makeQuestion("Kuchning SI tizimidagi birligi?", "Nyuton", "Joul", "Vatt", "Paskal", "easy"),
      makeQuestion("Tezlikni hisoblash formulasi?", "Masofa ÷ vaqt", "Massa × hajm", "Kuch ÷ vaqt", "Vaqt ÷ masofa", "easy"),
      makeQuestion("Elektr zaryadining birligi?", "Kulon", "Amper", "Volt", "Om", "easy"),
      makeQuestion("Yorug‘lik qaysi muhitda eng tez tarqaladi?", "Vakuumda", "Suvda", "Shishada", "Havoda", "easy"),
      makeQuestion("Massaning SI birligi?", "Kilogramm", "Nyuton", "Metr", "Sekund", "easy"),
      makeQuestion("Tovush vakuumda tarqala oladimi?", "Yo‘q", "Ha, tezroq tarqaladi", "Faqat baland tovush", "Faqat past tovush", "easy"),
      makeQuestion("Qaysi oddiy qurilma yukni ko‘tarishda tayanchdan foydalanadi?", "Richag", "Termometr", "Kompas", "Batareya", "easy"),
      makeQuestion("Tok kuchining birligi?", "Amper", "Volt", "Om", "Vatt", "easy"),
      makeQuestion("Yer jismlarni qaysi kuch bilan tortadi?", "Gravitatsiya", "Ishqalanish", "Magnitlanish", "Elastiklik", "easy"),
      makeQuestion("Quvvatning SI birligi?", "Vatt", "Joul", "Nyuton", "Kulon", "easy"),
      makeQuestion("Nyutonning ikkinchi qonuni qaysi?", "F = ma", "E = mc²", "V = IR", "P = F/A", "medium"),
      makeQuestion("12 V kuchlanish va 3 Ω qarshilikda tok kuchi?", "4 A", "9 A", "15 A", "36 A", "medium"),
      makeQuestion("Jism 100 m yo‘lni 20 s da bosib o‘tdi. Tezligi?", "5 m/s", "2 m/s", "20 m/s", "2000 m/s", "medium"),
      makeQuestion("10 N kuch jismni 3 m siljitdi. Bajarilgan ish?", "30 J", "13 J", "7 J", "3,3 J", "medium"),
      makeQuestion("Suvning solishtirma issiqlik sig‘imi kattaligi nimaga olib keladi?", "Sekin isib, sekin sovishiga", "Darhol qaynashiga", "Muzlamasligiga", "Elektr tokini o‘tkazishiga", "medium"),
      makeQuestion("Parallel ulangan bir xil rezistorlarda kuchlanish qanday bo‘ladi?", "Har bir tarmoqda bir xil", "Har tarmoqda nol", "Qarshilikka teng", "Faqat birinchi tarmoqda bor", "medium"),
      makeQuestion("Tebranish chastotasining birligi?", "Gers", "Metr", "Joul", "Tesla", "medium"),
      makeQuestion("Jismning impulsi qaysi formula bilan topiladi?", "p = mv", "p = F/A", "p = IV", "p = m/V", "medium"),
      makeQuestion("Tekis harakatdagi jismning tezlanishi qancha?", "0 m/s²", "1 m/s²", "9,8 m/s²", "Cheksiz", "medium"),
      makeQuestion("Mexanik energiya saqlanish qonuni nimani bildiradi?", "Yopiq tizimda energiya yo‘qolmaydi, turini o‘zgartiradi", "Energiya doim kamayadi", "Massa nolga teng bo‘ladi", "Kuch doim o‘zgarmaydi", "medium"),
      makeQuestion("Yorug‘likning vakuumdagi tezligi taxminan?", "3 × 10⁸ m/s", "3 × 10⁶ m/s", "3 × 10⁴ m/s", "3 × 10² m/s", "hard"),
      makeQuestion("Ideal gaz tenglamasi qaysi?", "PV = nRT", "F = ma", "V = IR", "E = hf²", "hard"),
      makeQuestion("Yorug‘lik chastotasi ikki baravar oshsa, foton energiyasi?", "Ikki baravar oshadi", "Yarmiga tushadi", "O‘zgarmaydi", "To‘rt baravar oshadi", "hard"),
      makeQuestion("Bir xil zaryadlar o‘zaro qanday ta’sirlashadi?", "Itarishadi", "Tortishadi", "Ta’sirlashmaydi", "Faqat vakuumda tortishadi", "hard"),
      makeQuestion("Induktiv qarshilik chastota oshganda qanday o‘zgaradi?", "Ortadi", "Kamayadi", "O‘zgarmaydi", "Nolga tenglashadi", "hard"),
      makeQuestion("Yarim yemirilish davri nimani bildiradi?", "Radioaktiv yadrolarning yarmi parchalanish vaqtini", "Barcha atomlar parchalanish vaqtini", "Harorat ikki baravar oshishini", "Nurlanish tezligini", "hard"),
      makeQuestion("Ideal transformator 220 V ni 22 V ga tushirsa, o‘ramlar nisbati N₁:N₂?", "10:1", "1:10", "2:1", "1:2", "hard"),
      makeQuestion("Markazga intilma tezlanish formulasi?", "v²/r", "vr", "r/v²", "mv", "hard"),
      makeQuestion("Suyuqlikka botirilgan jismga ta’sir qiluvchi Arximed kuchi nimaga teng?", "Siqib chiqargan suyuqlik og‘irligiga", "Jism massasiga", "Suyuqlik hajmiga", "Atmosfera bosimiga", "hard"),
      makeQuestion("Fotoeffektda elektron ajralishi uchun nima zarur?", "Chastota chegaraviy qiymatdan yuqori bo‘lishi", "Faqat yorug‘lik intensivligi katta bo‘lishi", "Harorat nol bo‘lishi", "Metall vakuumda bo‘lmasligi", "hard")
    ]
  },
  chemistry: {
    title: "Kimyo", description: "Moddalar, elementlar va reaksiyalar", topics: 8, style: "chemistry", audiences: ["school", "student", "applicant"],
    source: "https://www.khanacademy.org/science/chemistry",
    questions: [
      makeQuestion("Suvning kimyoviy formulasi?", "H₂O", "CO₂", "O₂", "NaCl", "easy"),
      makeQuestion("Oltinning kimyoviy belgisi?", "Au", "Ag", "Fe", "O", "easy"),
      makeQuestion("Nafas olish uchun zarur gaz?", "Kislorod", "Azot", "Vodorod", "Xlor", "easy"),
      makeQuestion("Osh tuzining formulasi?", "NaCl", "HCl", "NaOH", "KClO₃", "easy"),
      makeQuestion("Atom markazida nima joylashgan?", "Yadro", "Elektron qobiq", "Molekula", "Kristall", "easy"),
      makeQuestion("Kimyoviy elementni aniqlaydigan zarracha?", "Protonlar soni", "Neytronlar soni", "Elektron qobiq soni", "Molekula massasi", "easy"),
      makeQuestion("CO₂ tarkibida qaysi elementlar bor?", "Uglerod va kislorod", "Kalsiy va kislorod", "Uglerod va vodorod", "Kobalt va oltin", "easy"),
      makeQuestion("pH 7 bo‘lgan eritma qanday?", "Neytral", "Kislotali", "Ishqoriy", "Metall", "easy"),
      makeQuestion("Davriy jadvaldagi H belgisi qaysi element?", "Vodorod", "Geliy", "Simob", "Kislorod", "easy"),
      makeQuestion("Moddaning suyuqlikdan gazga aylanishi?", "Bug‘lanish", "Kondensatsiya", "Qotish", "Erish", "easy"),
      makeQuestion("Kislorod atomining odatdagi valentligi?", "II", "I", "III", "IV", "medium"),
      makeQuestion("H₂SO₄ moddasining nomi?", "Sulfat kislota", "Nitrat kislota", "Xlorid kislota", "Karbonat kislota", "medium"),
      makeQuestion("Kislota va ishqor reaksiyasida odatda nima hosil bo‘ladi?", "Tuz va suv", "Faqat kislorod", "Metall va vodorod", "Shakar va suv", "medium"),
      makeQuestion("Izotoplar nimasi bilan farq qiladi?", "Neytronlar soni bilan", "Protonlar soni bilan", "Element belgisi bilan", "Yadro zaryadi bilan", "medium"),
      makeQuestion("1 mol modda taxminan nechta zarracha saqlaydi?", "6,02 × 10²³", "3,00 × 10⁸", "9,81 × 10²", "1,60 × 10⁻¹⁹", "medium"),
      makeQuestion("NaOH qanday modda?", "Ishqor", "Kislota", "Neytral tuz", "Oksidlovchi gaz", "medium"),
      makeQuestion("Kimyoviy reaksiyada katalizator nima qiladi?", "Reaksiya tezligini o‘zgartirib, o‘zi sarflanmaydi", "Mahsulot massasini yo‘q qiladi", "Har doim reaksiya to‘xtatadi", "Atomlarni elementga aylantiradi", "medium"),
      makeQuestion("Metall bog‘lanishidagi erkin elektronlar qanday xususiyat beradi?", "Elektr o‘tkazuvchanlik", "Suvda erimaslik", "Shaffoflik", "Gaz holati", "medium"),
      makeQuestion("CH₄ molekulasida nechta vodorod atomi bor?", "4", "1", "2", "8", "medium"),
      makeQuestion("Ekzotermik reaksiya atrof-muhitga nima beradi?", "Issiqlik", "Faqat sovuqlik", "Elektronlarni yo‘q qiladi", "Massani yo‘qotadi", "medium"),
      makeQuestion("Katalizator faollanish energiyasiga qanday ta’sir qiladi?", "Kamaytiradi", "Oshiradi", "O‘zgartirmaydi", "Uni cheksiz qiladi", "hard"),
      makeQuestion("Le-Shatele prinsipiga ko‘ra bosim oshishi gaz muvozanatini qayerga siljitadi?", "Gaz molekulalari kam tomonga", "Gaz molekulalari ko‘p tomonga", "Har doim chapga", "Muvozanat o‘zgarmaydi", "hard"),
      makeQuestion("Oksidlanish-qaytarilish reaksiyasida oksidlanish nima?", "Elektron yo‘qotish", "Elektron qabul qilish", "Proton qabul qilish", "Neytron yo‘qotish", "hard"),
      makeQuestion("sp³ gibridlanishdagi bog‘lar orasidagi burchak taxminan?", "109,5°", "90°", "120°", "180°", "hard"),
      makeQuestion("Bufer eritma nimani barqarorlashtiradi?", "pH qiymatini", "Bosimni", "Hajmni", "Rangni", "hard"),
      makeQuestion("Ideal gaz tenglamasidagi R nimani anglatadi?", "Universal gaz doimiysi", "Radius", "Reaksiya tezligi", "Elektr qarshilik", "hard"),
      makeQuestion("Eritma konsentratsiyasi 1 litrda 2 mol modda bo‘lsa, molyarligi?", "2 M", "0,5 M", "1 M", "3 M", "hard"),
      makeQuestion("Galvanik elementda oksidlanish qaysi elektrodda kechadi?", "Anodda", "Katodda", "Tuz ko‘prigida", "Elektrolit yuzasida", "hard"),
      makeQuestion("Uglerod-14 ning yarim yemirilish davri taxminan?", "5730 yil", "573 yil", "14 yil", "1 million yil", "hard"),
      makeQuestion("Reaksiya tezligi harorat ortganda ko‘pincha nega oshadi?", "Samarali to‘qnashuvlar ko‘payadi", "Molekulalar yo‘qoladi", "Bosim doim kamayadi", "Katalizator hosil bo‘ladi", "hard")
    ]
  },
  biology: {
    title: "Biologiya", description: "Tirik organizmlar va inson tanasi", topics: 8, style: "biology", audiences: ["school", "student", "applicant"],
    source: "https://www.khanacademy.org/science/biology",
    questions: [
      makeQuestion("Tirik organizmning eng kichik tuzilish birligi?", "Hujayra", "A’zo", "To‘qima", "Organizm", "easy"),
      makeQuestion("O‘simlik hujayrasiga yashil rang beruvchi pigment?", "Xlorofill", "Gemoglobin", "Melanin", "Keratin", "easy"),
      makeQuestion("Inson tanasida qonni haydaydigan a’zo?", "Yurak", "O‘pka", "Jigar", "Buyrak", "easy"),
      makeQuestion("Irsiy axborot asosan qaysi molekulada saqlanadi?", "DNK", "Glyukoza", "Yog‘", "Suv", "easy"),
      makeQuestion("O‘simlik suvni asosan qaysi a’zosi bilan shimadi?", "Ildiz", "Barg", "Gul", "Meva", "easy"),
      makeQuestion("Inson nafas olishda qaysi a’zo bilan gaz almashadi?", "O‘pka", "Yurak", "Oshqozon", "Taloq", "easy"),
      makeQuestion("Qonni qizil rangga bo‘yovchi oqsil?", "Gemoglobin", "Insulin", "Keratin", "Amilaza", "easy"),
      makeQuestion("Asalarilar qaysi guruhga kiradi?", "Hasharotlar", "Sutemizuvchilar", "Sudralib yuruvchilar", "Baliqlar", "easy"),
      makeQuestion("O‘simlik hujayrasida fotosintez qayerda kechadi?", "Xloroplastda", "Yadroda", "Ribosomada", "Lizosomada", "easy"),
      makeQuestion("Oziq zanjirida o‘simliklar qanday ataladi?", "Produsentlar", "Konsumentlar", "Redutsentlar", "Parazitlar", "easy"),
      makeQuestion("Mitoz bo‘linish natijasida nechta qiz hujayra hosil bo‘ladi?", "2", "1", "3", "4", "medium"),
      makeQuestion("Insulin gormoni qaysi a’zoda ishlab chiqariladi?", "Oshqozon osti bezida", "Qalqonsimon bezda", "Buyrakda", "O‘pkada", "medium"),
      makeQuestion("Qonda kislorodni tashuvchi hujayralar?", "Eritrotsitlar", "Leykotsitlar", "Trombotsitlar", "Neyronlar", "medium"),
      makeQuestion("Tabiiy tanlanish nazariyasi qaysi olim bilan bog‘liq?", "Charlz Darvin", "Gregor Mendel", "Luis Paster", "Robert Kox", "medium"),
      makeQuestion("Oqsillarni sintez qiluvchi hujayra tuzilmasi?", "Ribosoma", "Mitoxondriya", "Vakuola", "Sentriola", "medium"),
      makeQuestion("Mitochondriyaning asosiy vazifasi?", "Hujayrada energiya ishlab chiqarish", "DNKni parchalanish", "Fotosintez qilish", "Suvni shimish", "medium"),
      makeQuestion("Mendel tajribalarida ko‘p ishlatgan o‘simlik?", "No‘xat", "Bug‘doy", "Makkajo‘xori", "G‘o‘za", "medium"),
      makeQuestion("Ekotizimdagi redutsentlarning vazifasi?", "Organik qoldiqlarni parchalash", "Quyosh nurini yutish", "Faqat ov qilish", "Kislorodni sarflash", "medium"),
      makeQuestion("Odamning somatik hujayrasida nechta xromosoma bor?", "46", "23", "44", "48", "medium"),
      makeQuestion("Qon ivishida muhim rol o‘ynaydigan hujayra bo‘lagi?", "Trombotsit", "Eritrotsit", "Neyron", "Osteotsit", "medium"),
      makeQuestion("DNK replikatsiyasi hujayra siklining qaysi bosqichida kechadi?", "S bosqichida", "G₁ bosqichida", "G₂ bosqichida", "M bosqichida", "hard"),
      makeQuestion("Geterozigota genotip qaysi ko‘rinishda yoziladi?", "Aa", "AA", "aa", "A", "hard"),
      makeQuestion("Oqsil sintezida mRNK kodonini tanib oladigan molekula?", "tRNK antikodoni", "Lipid", "Glyukoza", "rRNKdan tashqari hech narsa", "hard"),
      makeQuestion("Meioz bo‘linish natijasida xromosomalar soni qanday o‘zgaradi?", "Yarmiga kamayadi", "Ikki baravar oshadi", "O‘zgarmaydi", "To‘rt baravar oshadi", "hard"),
      makeQuestion("Tabiiy tanlanish populyatsiyadagi qaysi belgilarni ko‘proq saqlaydi?", "Ko‘payish muvaffaqiyatini oshiradigan belgilarni", "Har doim eng katta belgilarni", "Faqat retsessiv belgilarni", "Tasodifiy barcha belgilarni", "hard"),
      makeQuestion("Fermentning faol markazi qanday vazifani bajaradi?", "Substratni bog‘lab, reaksiyani katalizlaydi", "DNKni yadrodan chiqaradi", "Hujayrani bo‘ladi", "Kislorod ishlab chiqaradi", "hard"),
      makeQuestion("Hardy–Weinberg tenglamasi qaysi?", "p² + 2pq + q² = 1", "E = mc²", "F = ma", "a² + b² = c", "hard"),
      makeQuestion("O‘pka alveolalarida gaz almashinuvi qanday sodir bo‘ladi?", "Diffuziya orqali", "Faol transport orqali", "Endotsitoz orqali", "Mitoz orqali", "hard"),
      makeQuestion("Antitanalarni asosan qaysi hujayralar ishlab chiqaradi?", "B-limfotsitlardan hosil bo‘lgan plazmatik hujayralar", "Eritrotsitlar", "Trombotsitlar", "Neyronlar", "hard"),
      makeQuestion("Fotosintezning Kalvin siklida karbonat angidrid qaysi birikmaga birikadi?", "RuBP", "ATP", "Suv", "Kislorod", "hard")
    ]
  },
  language: {
    title: "Ona tili", description: "O‘zbek tili grammatikasi va imlo", topics: 10, style: "language", audiences: ["school", "student", "applicant"],
    source: "https://ziyouz.uz/",
    questions: [
      makeQuestion("O‘zbek tilida nechta unli tovush bor?", "6 ta", "5 ta", "7 ta", "8 ta", "easy"),
      makeQuestion("“Kitoblar” so‘zidagi ko‘plik qo‘shimchasi?", "-lar", "-chi", "-zor", "-li", "easy"),
      makeQuestion("Ot so‘z turkumi nimani bildiradi?", "Shaxs, narsa yoki joy nomini", "Harakatni", "Belgini", "Miqdorni", "easy"),
      makeQuestion("Gap oxirida so‘roq mazmunida qaysi tinish belgisi qo‘yiladi?", "So‘roq belgisi", "Nuqta", "Vergul", "Ikki nuqta", "easy"),
      makeQuestion("“Chiroyli” so‘zi qaysi so‘z turkumi?", "Sifat", "Ot", "Fe’l", "Olmosh", "easy"),
      makeQuestion("“Men maktabga bordim” gapidagi fe’l?", "bordim", "men", "maktabga", "gapdagi", "easy"),
      makeQuestion("“Va” qanday yordamchi so‘z turkumi?", "Bog‘lovchi", "Ko‘makchi", "Yuklama", "Undov", "easy"),
      makeQuestion("Qaysi so‘z to‘g‘ri yozilgan?", "ma’naviyat", "manaviyat", "ma`naviyat", "ma’naviyatt", "easy"),
      makeQuestion("“Men, sen, u” qaysi so‘z turkumi?", "Olmosh", "Ravish", "Sifat", "Bog‘lovchi", "easy"),
      makeQuestion("Darak gap oxiriga odatda qaysi belgi qo‘yiladi?", "Nuqta", "So‘roq belgisi", "Undov belgisi", "Qavs", "easy"),
      makeQuestion("Ega va kesim orasidagi asosiy munosabat?", "Predikativ munosabat", "Aniqlovchilik", "To‘ldiruvchilik", "Hol munosabati", "medium"),
      makeQuestion("“Tez yugurdi” birikmasida “tez” qaysi so‘z turkumi?", "Ravish", "Sifat", "Ot", "Olmosh", "medium"),
      makeQuestion("“O‘quvchilarimizdan” so‘zidagi shakl yasovchi qo‘shimchalar nechta?", "3 ta", "1 ta", "2 ta", "4 ta", "medium"),
      makeQuestion("Qaysi gap qo‘shma gap hisoblanadi?", "Quyosh chiqdi va havo isidi", "Quyoshli kun", "Men kitob o‘qidim", "Yangi maktab", "medium"),
      makeQuestion("“Oltin kuz” birikmasida “oltin” qanday ma’noda?", "Ko‘chma ma’noda", "Faqat metall ma’nosida", "Atama ma’nosida", "O‘z ma’nosida", "medium"),
      makeQuestion("Undalma gapda odatda qanday tinish belgisi bilan ajratiladi?", "Vergul", "Nuqta-vergul", "Qavs", "Tire", "medium"),
      makeQuestion("“Yozuvchi” so‘zi qaysi usul bilan yasalgan?", "Yasovchi qo‘shimcha bilan", "So‘zlarni qo‘shish bilan", "Qisqartma bilan", "Takrorlash bilan", "medium"),
      makeQuestion("Qaysi juftlik ma’nodosh so‘zlar?", "Go‘zal — chiroyli", "Katta — kichik", "Issiq — sovuq", "Bor — yo‘q", "medium"),
      makeQuestion("“Kitobni o‘qidim” gapida “kitobni” qaysi kelishikda?", "Tushum kelishigi", "Bosh kelishik", "Jo‘nalish kelishigi", "O‘rin-payt kelishigi", "medium"),
      makeQuestion("Rasmiy uslubga xos matnni tanlang.", "Ariza", "Ertak", "Maqol", "Lirik she’r", "medium"),
      makeQuestion("Qaysi so‘z qo‘shib yoziladi?", "kungaboqar", "har xil", "shu yer", "olib kel", "hard"),
      makeQuestion("“U kelganida, dars boshlangan edi” gapidagi ergash qism?", "U kelganida", "dars", "boshlangan edi", "dars boshlangan edi", "hard"),
      makeQuestion("Qaysi gapda sifatdosh qatnashgan?", "O‘qigan bola savolga javob berdi", "Bola tez yugurdi", "U kitobni o‘qidi", "Bola va qiz keldi", "hard"),
      makeQuestion("“Borgan sari” birikmasidagi “sari” qanday vazifada?", "Ko‘makchi", "Bog‘lovchi", "Yuklama", "Undov", "hard"),
      makeQuestion("“Ona tilim — jonu dilim” gapidagi tire nima sababdan qo‘yilgan?", "Ega va kesim ot bilan ifodalangan", "Uyushiq bo‘lak bor", "Undalma qatnashgan", "So‘roq gap bo‘lgani uchun", "hard"),
      makeQuestion("“Og‘iz + im” qo‘shilganda qanday shakl hosil bo‘ladi?", "og‘zim", "og‘izimlar", "og‘izga", "og‘izdan", "hard"),
      makeQuestion("“Afsuski, vaqtimiz oz qoldi” gapidagi “afsuski” nima?", "Kirish so‘z", "Undalma", "Kesim", "To‘ldiruvchi", "hard"),
      makeQuestion("Qaysi qatorda ravishdosh qo‘llangan?", "Kulib gapirdi", "Kulgan bola", "Kulgili voqea", "U kuldi", "hard"),
      makeQuestion("“Kim mehnat qilsa, u rohat ko‘radi” qanday qo‘shma gap?", "Ergashgan qo‘shma gap", "Bog‘langan qo‘shma gap", "Sodda yoyiq gap", "Atov gap", "hard"),
      makeQuestion("Qaysi so‘zda tutuq belgisi to‘g‘ri ishlatilgan?", "e’lon", "elon", "e`lon", "e’lonn", "hard")
    ]
  },
  computer: {
    title: "Informatika", description: "Kompyuter, dasturlash va raqamli savodxonlik", topics: 9, style: "computer", audiences: ["school", "student", "applicant"],
    source: "https://www.khanacademy.org/computing",
    questions: [
      makeQuestion("Kompyuterning hisoblash va boshqarish qurilmasi?", "Protsessor", "Monitor", "Klaviatura", "Printer", "easy"),
      makeQuestion("Ma’lumotni vaqtincha saqlaydigan xotira?", "RAM", "SSD", "DVD", "ROM", "easy"),
      makeQuestion("Veb-sahifalarni ko‘rish uchun qaysi dastur ishlatiladi?", "Brauzer", "Kalkulyator", "Arxivator", "Drayver", "easy"),
      makeQuestion("Klaviaturada matn kiritish qurilmasi qaysi?", "Klaviatura", "Monitor", "Karnay", "Skaner", "easy"),
      makeQuestion("Ikkilik sanoq tizimida qaysi raqamlar ishlatiladi?", "0 va 1", "0 dan 9 gacha", "1 va 2", "A va B", "easy"),
      makeQuestion("Internetdagi sahifalar manzili qanday ataladi?", "URL", "CPU", "RAM", "USB", "easy"),
      makeQuestion("Fayllarni uzoq muddat saqlash qurilmasi?", "SSD", "RAM", "Kesh", "Registr", "easy"),
      makeQuestion("Elektron jadval dasturiga misol?", "Excel", "Paint", "Notepad", "VLC", "easy"),
      makeQuestion("Kompyuter tarmog‘ida qurilmalarni bog‘laydigan qurilma?", "Router", "Plotter", "Proyektor", "Mikrofon", "easy"),
      makeQuestion("Kuchli va noyob parol qaysi?", "Katta-kichik harf, raqam va belgilar aralashmasi", "123456", "password", "Ism va tug‘ilgan yil", "easy"),
      makeQuestion("Algoritm nima?", "Muammoni yechish uchun aniq amallar ketma-ketligi", "Kompyuterning fizik qismi", "Faqat dasturlash tili", "Internet manzili", "medium"),
      makeQuestion("HTML asosan nima uchun ishlatiladi?", "Veb-sahifa tuzilishini belgilash", "Rasmni tahrirlash", "Ma’lumotni siqish", "Kompyuterni sovitish", "medium"),
      makeQuestion("CSS ning vazifasi nima?", "Veb-sahifa ko‘rinishini bezash", "Ma’lumotlar bazasini boshqarish", "Protsessorni ishga tushirish", "Tarmoqni shifrlash", "medium"),
      makeQuestion("Dasturlashdagi if sharti nima qiladi?", "Shartga qarab kodni bajaradi", "Takrorlashni doimiy qiladi", "Faylni siqadi", "O‘zgaruvchini o‘chiradi", "medium"),
      makeQuestion("Ma’lumotlar bazasidan ma’lumot olish tili?", "SQL", "HTML", "CSS", "PNG", "medium"),
      makeQuestion("Phishing hujumi odatda nimani ko‘zlaydi?", "Aldov orqali maxfiy ma’lumotni olish", "Ekran yorqinligini oshirish", "Faylni nusxalash", "Internet tezligini o‘lchash", "medium"),
      makeQuestion("Git dasturi asosan nima uchun ishlatiladi?", "Versiyalarni boshqarish", "Video montaj", "Elektron pochta", "Rasm chizish", "medium"),
      makeQuestion("Python da ro‘yxat (list) qaysi qavs bilan yoziladi?", "Kvadrat qavs []", "Figurali qavs {}", "Oddiy qavs ()", "Burchak qavs <>", "medium"),
      makeQuestion("Bir bayt necha bitdan iborat?", "8 bit", "4 bit", "10 bit", "16 bit", "medium"),
      makeQuestion("HTTPS nimani ta’minlashga yordam beradi?", "Brauzer va sayt orasidagi shifrlangan aloqa", "Kompyuterni avtomatik o‘chirish", "Fayllarni siqish", "Ekran tasvirini kattalashtirish", "medium"),
      makeQuestion("Big-O O(n) algoritmi uchun n ikki baravar oshsa, ish hajmi taxminan?", "Ikki baravar oshadi", "O‘zgarmaydi", "To‘rt baravar oshadi", "Yarimiga tushadi", "hard"),
      makeQuestion("Binar qidiruv ishlashi uchun tartiblangan ro‘yxat kerakmi?", "Ha", "Yo‘q, har qanday ro‘yxatda ishlaydi", "Faqat matnli ro‘yxatda", "Faqat bitta element bo‘lsa", "hard"),
      makeQuestion("Rekursiv funksiya nima?", "O‘zini o‘zi chaqiradigan funksiya", "Faqat bir marta ishlaydigan funksiya", "Natija qaytarmaydigan o‘zgaruvchi", "Faqat grafik chizadigan funksiya", "hard"),
      makeQuestion("Ma’lumotlar bazasida birlamchi kalitning vazifasi?", "Har bir yozuvni yagona aniqlash", "Jadvalni ranglash", "Parolni ko‘rsatish", "Faylni siqish", "hard"),
      makeQuestion("Ochiq kalitli kriptografiyada qaysi kalit hammaga tarqatilishi mumkin?", "Ochiq kalit", "Maxfiy kalit", "Sessiya paroli", "Xeshning o‘zi", "hard"),
      makeQuestion("TCP protokoli odatda qanday yetkazib berishni ta’minlaydi?", "Ishonchli va tartibli", "Faqat efirga uzatish", "Shifrlanmagan va tasodifiy", "Faqat simsiz", "hard"),
      makeQuestion("Xesh funksiyasining asosiy xususiyati?", "Kirish ma’lumotidan belgilangan uzunlikdagi iz hosil qiladi", "Ma’lumotni qayta tiklab beradi", "Fayllarni har doim kichraytiradi", "Tarmoq tezligini oshiradi", "hard"),
      makeQuestion("Obyektga yo‘naltirilgan dasturlashda klass nima?", "Obyektlar uchun andoza", "Faqat sonli o‘zgaruvchi", "Tarmoq protokoli", "Fayl kengaytmasi", "hard"),
      makeQuestion("Parallel dasturlashda race condition qachon yuz beradi?", "Natija bajarilish tartibiga bog‘liq bo‘lib qolsa", "Dastur faqat bitta oqimda ishlasa", "Diskda joy qolmasa", "Parol juda uzun bo‘lsa", "hard"),
      makeQuestion("Ma’lumotlarni normallashtirishning maqsadi?", "Takrorlanish va yangilash muammolarini kamaytirish", "Rasm sifatini oshirish", "Internet tezligini o‘lchash", "Kod satrlarini qisqartirish", "hard")
    ]
  },
  literature: {
    title: "Adabiyot", description: "O‘zbek va jahon adabiyoti, asarlar va janrlar", topics: 3, style: "literature", audiences: ["school", "student", "applicant"],
    source: "https://ziyouz.uz/",
    questions: []
  },
  russian: {
    title: "Rus tili", description: "Lug‘at, grammatika va gap tuzish", topics: 3, style: "russian", audiences: ["school", "student", "applicant"],
    source: "https://gramota.ru/",
    questions: []
  }
};

const topicRules = {
  math: [
    { name: "Kasrlar va foizlar", pattern: /kasr|foiz|prosent|%|ulush/i },
    { name: "Algebra va tenglamalar", pattern: /tenglama|f\(|log|ildiz|progressiya|nisbat|x²|x\s*[+−=]/i },
    { name: "Geometriya", pattern: /uchburchak|kvadrat|aylana|radius|diametr|perimetr|burchak|shar|diagonal|sm\b/i },
    { name: "Ehtimollik va statistika", pattern: /ehtimol|kubik|o‘rta arifmetik/i },
    { name: "Sonlar va amallar", pattern: /./ }
  ],
  english: [
    { name: "Lug‘at va tarjima", pattern: /so‘z|tarjima|opposite|meaning|synonym|antonym|vocabulary|borrow|lend/i },
    { name: "Fe’l zamonlari", pattern: /yesterday|since|by the time|have never|when i called|every day|already|tense/i },
    { name: "Gap tuzilishi", pattern: /if |not until|hardly|although|despite|as if|wish|were the weather|relative|which|who/i },
    { name: "Grammatika", pattern: /./ }
  ],
  science: [
    { name: "Biologiya va o‘simliklar", pattern: /o‘simlik|hujayra|organizm|yurak|mitoz|qon|gen|alle|hayvon|fotosintez|xlorofill|nafas/i },
    { name: "Kimyo va moddalar", pattern: /suv|h₂o|co₂|kislorod|gaz|eritma|ph|modda|harorat|muzlay|qaynash|erish/i },
    { name: "Fizika va energiya", pattern: /kuch|tezlik|tok|magnit|nyuton|yorug‘lik|ovoz|issiqlik|elektr|energiya/i },
    { name: "Koinot va Yer", pattern: /sayyora|quyosh|yer|oy|atmosfera|koinot|yulduz|orbita/i },
    { name: "Tabiat asoslari", pattern: /./ }
  ],
  history: [
    { name: "O‘zbekiston tarixi", pattern: /o‘zbekiston|amir temur|samarqand|buxoro|somoniy|ipak yo‘li|mustaqillik/i },
    { name: "Qadimgi dunyo", pattern: /qadimgi|misr|nil|rim|afina|kolizey|konstantinopol|vizantiya|arxeolog/i },
    { name: "Jahon tarixi", pattern: /urush|inqilob|sanoat|renessans|magna carta|bmt|feodal|vestfaliya|sovuq urush/i },
    { name: "Tarixiy shaxslar va davrlar", pattern: /./ }
  ],
  geography: [
    { name: "Materiklar va okeanlar", pattern: /materik|okean|yarimshar|ekvator|dunyoning eng katta/i },
    { name: "Davlatlar va shaharlar", pattern: /o‘zbekiston|toshkent|yaponiya|braziliya|botsvana|misr|davlat|mamlakat/i },
    { name: "Iqlim va tabiat hodisalari", pattern: /iqlim|shamol|musson|yog‘in|el-ninyo|siklon|cho‘l|sahro|vulqon/i },
    { name: "Xarita va Yer tuzilishi", pattern: /xarita|masshtab|meridian|plita|subduksiya|karst|orograf|dengiz sath/i },
    { name: "Relyef va suvlar", pattern: /tog‘|cho‘qqi|daryo|ko‘l|botig‘i|dengiz|amazonka|nil|aral/i }
  ],
  physics: [
    { name: "Mexanika va harakat", pattern: /kuch|tezlik|masofa|vaqt|nyuton|ishqalanish|richag|gravitatsiya|ish\b|jism/i },
    { name: "Elektr va magnit", pattern: /tok|zaryad|amper|volt|om\b|rezistor|elektr|kuchlanish|kulon/i },
    { name: "Issiqlik va energiya", pattern: /issiqlik|harorat|suv|qiz|sov|quvvat|energiya|joul|vatt/i },
    { name: "Yorug‘lik va tovush", pattern: /yorug‘lik|tovush|ovoz|vakuum|to‘lqin|optik/i },
    { name: "Fizika asoslari", pattern: /./ }
  ],
  chemistry: [
    { name: "Atom va elementlar", pattern: /atom|yadro|proton|neytron|izotop|element|davriy|valentlik|belgi/i },
    { name: "Moddalar va bog‘lanishlar", pattern: /formula|h₂o|co₂|nacl|h₂so₄|ch₄|molekula|bog‘|uglerod|kislorod/i },
    { name: "Reaksiyalar va tezlik", pattern: /reaksiya|katalizator|oksidlan|qaytaril|muvozanat|ekzotermik|faollanish/i },
    { name: "Eritmalar va kislotalar", pattern: /ph|kislota|ishqor|bufer|eritma|konsentratsiya|molyar|tuz va suv/i },
    { name: "Kimyo hisoblari", pattern: /mol\b|gaz tenglama|r nimani|yarim yemirilish|109,5|sp³/i }
  ],
  biology: [
    { name: "Hujayra va genetika", pattern: /hujayra|mitoz|meioz|dnk|mrnk|trnk|genotip|xromosoma|allel|oqsil|ribosoma|mitoxondriya/i },
    { name: "Inson tanasi", pattern: /inson|qon|yurak|o‘pka|insulin|eritrotsit|trombotsit|gemoglobin|antitana|a’zo/i },
    { name: "O‘simliklar", pattern: /o‘simlik|xlorofill|ildiz|barg|gul|fotosintez|xloroplast|kalvin|ru bp/i },
    { name: "Ekologiya va evolyutsiya", pattern: /ekotizim|oziq zanjir|redutsent|produsent|konsument|tabiiy tanlanish|darvin|evolyutsiya/i },
    { name: "Organizmlar olami", pattern: /./ }
  ],
  language: [
    { name: "So‘z turkumlari", pattern: /so‘z turkumi|ot so‘z|sifat|ravish|olmosh|bog‘lovchi|ko‘makchi|yuklama|fe’l/i },
    { name: "Gap va sintaksis", pattern: /gap|ega|kesim|qo‘shma|ergash|predikativ|sifatdosh|ravishdosh|undalma/i },
    { name: "Imlo va tinish belgilari", pattern: /yozil|imlo|belgi|tutuq|vergul|nuqta|tire|so‘roq/i },
    { name: "So‘z yasalishi va ma’no", pattern: /qo‘shimcha|ma’n|yas|ko‘plik|kelishik|uslub|birikma/i },
    { name: "Til asoslari", pattern: /./ }
  ],
  computer: [
    { name: "Kompyuter qurilmalari", pattern: /kompyuter|protsessor|monitor|klaviatura|printer|ram|ssd|xotira|qurilma|bit|bayt/i },
    { name: "Dasturlash va algoritmlar", pattern: /algoritm|dasturlash|python|funksiya|if sharti|binar qidiruv|big-o|rekurs|klass|parallel/i },
    { name: "Veb va ma’lumotlar bazasi", pattern: /html|css|veb-sahifa|sql|ma’lumotlar bazasi|birlamchi kalit|normallashtirish/i },
    { name: "Internet va xavfsizlik", pattern: /internet|url|brauzer|router|tarmoq|parol|phishing|https|tcp|kriptograf|xesh|kalit/i },
    { name: "Raqamli savodxonlik", pattern: /./ }
  ],
  literature: [
    { name: "Janrlar va adabiyot asoslari", pattern: /janr|ruboiy|lirika|drama|roman|hikoya|she’r|doston/i },
    { name: "Adiblar va asarlar", pattern: /navoiy|qodiriy|cho‘lpon|g‘afur|oybek|asar|alpomish/i },
    { name: "Badiiy tasvir vositalari", pattern: /tashbeh|istiora|tazod|mubolag‘a|radif|qofiya|aruz|badiiy/i }
  ],
  russian: [
    { name: "Lug‘at va tarjima", pattern: /tarjima|ma’nosi|rus tilida|ruschasi|qaysi so‘z/i },
    { name: "So‘z turkumlari va zamonlar", pattern: /fe’l|ot|sifat|hozirgi|o‘tgan|kelasi|ko‘plik|jins/i },
    { name: "Kelishiklar va gap tuzilishi", pattern: /kelishik|gapda|to‘ldiruvchi|в |у |если|который/i }
  ]
};

const extraQuestions = {
  math: [
    makeQuestion("2/5 + 1/5 yig‘indisini toping.", "3/5", "3/10", "1/5", "1", "easy", "Kasrlar va foizlar"),
    makeQuestion("4x − 8 = 12 bo‘lsa, x nechaga teng?", "5", "4", "6", "8", "medium", "Algebra va tenglamalar"),
    makeQuestion("Tomonlari 7 sm va 4 sm bo‘lgan to‘g‘ri to‘rtburchak yuzi qancha?", "28 sm²", "22 sm²", "11 sm²", "14 sm²", "easy", "Geometriya"),
    makeQuestion("Tanga bir marta tashlanganda gerb tushish ehtimoli qancha?", "1/2", "1/4", "1", "0", "easy", "Ehtimollik va statistika"),
    makeQuestion("18 va 24 sonlarining eng katta umumiy bo‘luvchisi?", "6", "3", "12", "2", "medium", "Sonlar va amallar")
  ],
  english: [
    makeQuestion("“Quick” so‘zining ma’nodoshini toping.", "Fast", "Slow", "Late", "Weak", "easy", "Lug‘at va tarjima"),
    makeQuestion("They ___ already finished their homework.", "have", "has", "is", "was", "medium", "Fe’l zamonlari"),
    makeQuestion("“Men unga qo‘ng‘iroq qilsam, u javob berdi” gapining to‘g‘ri tarjimasini tanlang.", "When I called him, he answered", "When I call him, he answers", "I called him tomorrow", "He calls me now", "medium", "Gap tuzilishi"),
    makeQuestion("She is good ___ solving puzzles.", "at", "in", "on", "for", "easy", "Grammatika"),
    makeQuestion("“Borrow” fe’lining ma’nosi qaysi?", "Qarzga olmoq", "Qarzga bermoq", "Sotib yubormoq", "Yo‘qotmoq", "easy", "Lug‘at va tarjima")
  ],
  science: [
    makeQuestion("Urug‘ unishi uchun eng zarur sharoitlardan biri?", "Suv va mos harorat", "Faqat kuchli yorug‘lik", "Tuzli tuproq", "Muzlash", "easy", "Biologiya va o‘simliklar"),
    makeQuestion("Osh tuzining kimyoviy formulasi qaysi?", "NaCl", "H₂O", "CO₂", "O₂", "easy", "Kimyo va moddalar"),
    makeQuestion("Jismga ta’sir etuvchi kuchni o‘lchaydigan asbob?", "Dinamometr", "Termometr", "Barometr", "Kompas", "easy", "Fizika va energiya"),
    makeQuestion("Quyosh tizimidagi eng katta sayyora qaysi?", "Yupiter", "Mars", "Merkuriy", "Venera", "easy", "Koinot va Yer"),
    makeQuestion("Tirik organizmlar va ularning muhitini o‘rganuvchi fan?", "Ekologiya", "Geometriya", "Astronomiya", "Mineralogiya", "easy", "Tabiat asoslari")
  ],
  history: [
    makeQuestion("Amir Temur qaysi shaharda maqbara majmuasida dafn etilgan?", "Samarqand", "Toshkent", "Xiva", "Qo‘qon", "easy", "O‘zbekiston tarixi"),
    makeQuestion("Qadimgi Yunonistonda demokratiya bilan mashhur shahar qaysi?", "Afina", "Sparta", "Rim", "Troya", "easy", "Qadimgi dunyo"),
    makeQuestion("Birinchi jahon urushi qaysi yilda boshlangan?", "1914", "1918", "1939", "1945", "easy", "Jahon tarixi"),
    makeQuestion("O‘zbekiston Respublikasi Konstitutsiyasi ilk bor qaysi yilda qabul qilingan?", "1992", "1991", "1995", "2000", "easy", "O‘zbekiston tarixi"),
    makeQuestion("Qadimgi Rim Respublikasida xalq vakillaridan tuzilgan kengash?", "Senat", "Duma", "Parlament", "Oliy Majlis", "medium", "Tarixiy shaxslar va davrlar")
  ],
  geography: [
    makeQuestion("Afrikadagi eng uzun daryolardan biri qaysi?", "Nil", "Dunay", "Amudaryo", "Volga", "easy", "Materiklar va okeanlar"),
    makeQuestion("O‘zbekistonning poytaxti qaysi?", "Toshkent", "Samarqand", "Buxoro", "Nukus", "easy", "Davlatlar va shaharlar"),
    makeQuestion("Ob-havoning uzoq yillik o‘rtacha holati nima deyiladi?", "Iqlim", "Shamol", "Yog‘in", "Bosim", "easy", "Iqlim va tabiat hodisalari"),
    makeQuestion("Xaritada shimol yo‘nalishini ko‘rsatishda ko‘p ishlatiladigan belgi?", "Kompas", "Masshtab", "Termometr", "Barometr", "easy", "Xarita va Yer tuzilishi"),
    makeQuestion("Daryoning boshlanadigan joyi qanday ataladi?", "Manba", "Delta", "Bo‘g‘oz", "Qo‘ltiq", "easy", "Relyef va suvlar")
  ],
  physics: [
    makeQuestion("Jism 60 metrni 10 sekundda bosib o‘tsa, tezligi qancha?", "6 m/s", "10 m/s", "50 m/s", "600 m/s", "easy", "Mexanika va harakat"),
    makeQuestion("Elektr zanjiridagi tok kuchi qaysi asbob bilan o‘lchanadi?", "Ampermetr", "Voltmetr", "Termometr", "Dinamometr", "easy", "Elektr va magnit"),
    makeQuestion("Energiya saqlanish qonuniga ko‘ra energiya qanday bo‘ladi?", "Bir turdan boshqasiga aylanadi", "Yo‘qdan paydo bo‘ladi", "Doim yo‘qoladi", "Faqat issiqlikka aylanadi", "medium", "Issiqlik va energiya"),
    makeQuestion("Yorug‘likning qaytishida tushish burchagi nimaga teng?", "Qaytish burchagiga", "Sinish burchagiga doim", "90° ga doim", "Nolga", "medium", "Yorug‘lik va tovush"),
    makeQuestion("Massaning SI tizimidagi birligi?", "Kilogramm", "Nyuton", "Joul", "Paskal", "easy", "Fizika asoslari")
  ],
  chemistry: [
    makeQuestion("Uglerod atomining kimyoviy belgisi qaysi?", "C", "Ca", "Co", "Cl", "easy", "Atom va elementlar"),
    makeQuestion("Karbonat angidridning formulasi qaysi?", "CO₂", "CO", "CaO", "CH₄", "easy", "Moddalar va bog‘lanishlar"),
    makeQuestion("Kimyoviy reaksiyada boshlang‘ich moddalar nima deyiladi?", "Reagentlar", "Katalizatorlar", "Izotoplar", "Erituvchilar", "medium", "Reaksiyalar va tezlik"),
    makeQuestion("Ko‘k lakmus kislotali eritmada qanday rangga o‘zgaradi?", "Qizil", "Yashil", "Ko‘k", "Oq", "easy", "Eritmalar va kislotalar"),
    makeQuestion("18 gramm suv taxminan necha molga teng? (H₂O = 18 g/mol)", "1 mol", "2 mol", "0,5 mol", "18 mol", "medium", "Kimyo hisoblari")
  ],
  biology: [
    makeQuestion("Irsiy axborotni saqlovchi asosiy molekula?", "DNK", "Kraxmal", "Gemoglobin", "Suv", "easy", "Hujayra va genetika"),
    makeQuestion("Odam qon aylanish tizimining markaziy a’zosi?", "Yurak", "O‘pka", "Jigar", "Buyrak", "easy", "Inson tanasi"),
    makeQuestion("O‘simliklarda suv va mineral moddalarni tuproqdan oladigan qism?", "Ildiz", "Gul", "Meva", "Urug‘", "easy", "O‘simliklar"),
    makeQuestion("Oziq zanjirida energiyaning asosiy boshlang‘ich manbai?", "Quyosh", "Tuproq", "Oy", "Shamol", "easy", "Ekologiya va evolyutsiya"),
    makeQuestion("Zamburug‘lar biologiyada qaysi guruhga kiradi?", "Alohida organizmlar olamiga", "Sutemizuvchilarga", "Faqat o‘simliklarga", "Sudralib yuruvchilarga", "medium", "Organizmlar olami")
  ],
  language: [
    makeQuestion("“Daraxt” qaysi so‘z turkumiga kiradi?", "Ot", "Sifat", "Fe’l", "Ravish", "easy", "So‘z turkumlari"),
    makeQuestion("“Bolalar bog‘da o‘ynadi” gapida kesim qaysi?", "o‘ynadi", "Bolalar", "bog‘da", "gap", "easy", "Gap va sintaksis"),
    makeQuestion("Qaysi so‘z to‘g‘ri yozilgan?", "mas’ul", "masul", "ma’sul", "mas’ull", "easy", "Imlo va tinish belgilari"),
    makeQuestion("“Gulzor” so‘zida so‘z yasovchi qo‘shimcha qaysi?", "-zor", "-lar", "-ni", "-da", "medium", "So‘z yasalishi va ma’no"),
    makeQuestion("His-hayajon bilan aytilgan gap oxiriga odatda qaysi belgi qo‘yiladi?", "Undov belgisi", "Vergul", "Nuqtali vergul", "Ikki nuqta", "easy", "Til asoslari")
  ],
  computer: [
    makeQuestion("Kompyuterning asosiy hisob-kitoblarni bajaruvchi qismi?", "Protsessor", "Sichqoncha", "Monitor", "Printer", "easy", "Kompyuter qurilmalari"),
    makeQuestion("O‘zgaruvchining qiymati dastur davomida o‘zgarishi mumkinmi?", "Ha", "Yo‘q, hech qachon", "Faqat matn bo‘lsa", "Faqat internetsiz", "easy", "Dasturlash va algoritmlar"),
    makeQuestion("HTML hujjatida havola yaratish uchun qaysi teg ishlatiladi?", "<a>", "<p>", "<img>", "<table>", "medium", "Veb va ma’lumotlar bazasi"),
    makeQuestion("Internetdagi qurilmalarni aniqlash uchun ishlatiladigan manzil turi?", "IP manzil", "CSS", "JPEG", "RAM", "easy", "Internet va xavfsizlik"),
    makeQuestion("Elektron jadvalda formula odatda qaysi belgi bilan boshlanadi?", "=", "#", "&", "@", "easy", "Raqamli savodxonlik")
  ],
  literature: [
    makeQuestion("She’riy asarda muallifning his-tuyg‘ulari va kechinmalari yetakchi bo‘lgan tur qaysi?", "Lirika", "Drama", "Roman", "Maqola", "easy", "Janrlar va adabiyot asoslari"),
    makeQuestion("Ruboiy odatda necha misradan iborat bo‘ladi?", "To‘rt misra", "Ikki misra", "Olti misra", "Sakkiz misra", "easy", "Janrlar va adabiyot asoslari"),
    makeQuestion("Sahna uchun yozilib, qahramonlar dialogiga asoslangan asar turi?", "Drama", "Lirika", "Maqola", "Masal", "easy", "Janrlar va adabiyot asoslari"),
    makeQuestion("Qisqa nasriy voqeani tasvirlaydigan janr qaysi?", "Hikoya", "Doston", "Qasida", "G‘azal", "easy", "Janrlar va adabiyot asoslari"),
    makeQuestion("Xalq og‘zaki ijodida qahramonlik voqealarini keng tasvirlaydigan janr?", "Doston", "Ruboiy", "Topishmoq", "Maqola", "easy", "Janrlar va adabiyot asoslari"),
    makeQuestion("“Xamsa” asarini yaratgan buyuk o‘zbek shoiri kim?", "Alisher Navoiy", "Abdulla Qodiriy", "Oybek", "G‘afur G‘ulom", "medium", "Adiblar va asarlar"),
    makeQuestion("“O‘tkan kunlar” romanining muallifi kim?", "Abdulla Qodiriy", "Cho‘lpon", "Oybek", "Hamza Hakimzoda", "medium", "Adiblar va asarlar"),
    makeQuestion("“Shum bola” qissasini kim yozgan?", "G‘afur G‘ulom", "Abdulla Qahhor", "Oybek", "Cho‘lpon", "medium", "Adiblar va asarlar"),
    makeQuestion("“Kecha va kunduz” romanining muallifi kim?", "Cho‘lpon", "Abdulla Qodiriy", "Erkin Vohidov", "G‘afur G‘ulom", "medium", "Adiblar va asarlar"),
    makeQuestion("“Alpomish” qaysi adabiy merosga mansub?", "O‘zbek xalq dostoni", "Tarixiy roman", "Lirik she’r", "Ilmiy maqola", "medium", "Adiblar va asarlar"),
    makeQuestion("Bir narsani boshqa narsa bilan o‘xshatib tasvirlash san’ati nima deyiladi?", "Tashbeh", "Tazod", "Radif", "Tajnis", "hard", "Badiiy tasvir vositalari"),
    makeQuestion("Bir tushunchani o‘xshashlik asosida ko‘chma ma’noda atash san’ati?", "Istiora", "Tashbeh", "Qofiya", "Takror", "hard", "Badiiy tasvir vositalari"),
    makeQuestion("Qarama-qarshi tushunchalarni yonma-yon qo‘llash qanday san’at?", "Tazod", "Tashbeh", "Istiora", "Talmeh", "hard", "Badiiy tasvir vositalari"),
    makeQuestion("She’rda qofiyadan keyin takrorlanib keladigan so‘z yoki birikma nima?", "Radif", "Vazn", "Band", "Turoq", "hard", "Badiiy tasvir vositalari"),
    makeQuestion("Narsa yoki hodisani ataylab bo‘rttirib tasvirlash san’ati?", "Mubolag‘a", "Tazod", "Tashbeh", "Kinoya", "hard", "Badiiy tasvir vositalari")
  ],
  russian: [
    makeQuestion("Rus tilida “kitob” so‘zi qanday bo‘ladi?", "Книга", "Окно", "Стол", "Ручка", "easy", "Lug‘at va tarjima"),
    makeQuestion("“Здравствуйте” so‘zi qanday ma’noni bildiradi?", "Assalomu alaykum", "Xayrli tun", "Rahmat", "Marhamat", "easy", "Lug‘at va tarjima"),
    makeQuestion("Rus tilida “suv” so‘zining tarjimasi qaysi?", "Вода", "Земля", "Солнце", "Небо", "easy", "Lug‘at va tarjima"),
    makeQuestion("“Большой” so‘zining o‘zbekcha ma’nosi qaysi?", "Katta", "Kichik", "Yangi", "Tez", "easy", "Lug‘at va tarjima"),
    makeQuestion("Rus tilida “maktab” qanday aytiladi?", "Школа", "Улица", "Книга", "Работа", "easy", "Lug‘at va tarjima"),
    makeQuestion("“Книга” so‘zi qaysi grammatik jinsga mansub?", "Ayol jinsiga", "Erkak jinsiga", "O‘rta jinsga", "Ko‘plik shakliga", "medium", "So‘z turkumlari va zamonlar"),
    makeQuestion("“Столы” so‘zi qanday shaklda?", "Ko‘plik", "Birlik", "O‘tgan zamon", "Kelasi zamon", "medium", "So‘z turkumlari va zamonlar"),
    makeQuestion("“Я читаю” birikmasida fe’l qaysi zamonda?", "Hozirgi zamon", "O‘tgan zamon", "Kelasi zamon", "Buyruq mayli", "medium", "So‘z turkumlari va zamonlar"),
    makeQuestion("“Красивый” qaysi so‘z turkumiga kiradi?", "Sifat", "Ot", "Fe’l", "Ravish", "medium", "So‘z turkumlari va zamonlar"),
    makeQuestion("“Вчера” so‘zi qaysi vaqtni bildiradi?", "Kecha", "Bugun", "Ertaga", "Hozir", "medium", "So‘z turkumlari va zamonlar"),
    makeQuestion("“Я читаю книгу” gapida “книгу” qaysi kelishikda?", "Tushum kelishigida", "Bosh kelishikda", "Jo‘nalish kelishigida", "Chiqish kelishigida", "hard", "Kelishiklar va gap tuzilishi"),
    makeQuestion("“Мы живём в городе” gapida “в городе” qaysi kelishikni ko‘rsatadi?", "O‘rin-payt kelishigini", "Bosh kelishikni", "Tushum kelishigini", "Chiqish kelishigini", "hard", "Kelishiklar va gap tuzilishi"),
    makeQuestion("“Я пишу ручкой” gapida “ручкой” qaysi kelishikda?", "Vosita kelishigida", "Tushum kelishigida", "Bosh kelishikda", "Jo‘nalish kelishigida", "hard", "Kelishiklar va gap tuzilishi"),
    makeQuestion("“Если бы я знал, я бы пришёл” gapida qanday mazmun ifodalangan?", "Shart va amalga oshmagan taxmin", "Buyruq", "Hozirgi odat", "Aniq kelajak rejasi", "hard", "Kelishiklar va gap tuzilishi"),
    makeQuestion("“Который” so‘zi gapda ko‘pincha qanday vazifa bajaradi?", "Nisbiy olmosh", "Ko‘makchi", "Undov", "Yuklama", "hard", "Kelishiklar va gap tuzilishi")
  ]
};

Object.entries(window.quizBank).forEach(([id, subject]) => {
  subject.questions.push(...extraQuestions[id]);
  const rules = topicRules[id];
  subject.questions.forEach((question) => {
    if (question.topic) return;
    const searchableText = `${question.text} ${question.answer}`;
    question.topic = rules.find((rule) => rule.pattern.test(searchableText))?.name || rules[rules.length - 1].name;
  });
  subject.topics = new Set(subject.questions.map((question) => question.topic)).size;
});

Object.entries(window.quizBank).forEach(([id, subject]) => {
  const expectedQuestionCount = id === "literature" || id === "russian" ? 15 : 35;
  if (subject.questions.length !== expectedQuestionCount) {
    throw new Error(`${subject.title} savollar bazasida ${expectedQuestionCount} ta savol bo‘lishi kerak.`);
  }
});
