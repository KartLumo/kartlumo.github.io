/* Edit the settings, lesson media and translations in this file. */
const kartLumoSettings = {
  contactEmail: "",
  facility: {
    website: "https://baku-karting.az/en/home/?lang=en",
    photo: "",
    logo: "",
    documentation: ""
  },
  founderPhoto: "",
  // A number is displayed only when verified is true and a source has been recorded.
  statistics: [
    { key: "published", value: null, verified: false, source: "" },
    { key: "drivers", value: null, verified: false, source: "" },
    { key: "screenings", value: null, verified: false, source: "" },
    { key: "facilities", value: null, verified: false, source: "" }
  ]
};

const academyCategories = [
  { id: "overtaking", key: "catOvertaking", art: "double" },
  { id: "collision", key: "catCollision", art: "grid" },
  { id: "flags", key: "catFlags", art: "flag" },
  { id: "emergency", key: "catEmergency", art: "hazard" }
];

// Lesson order in the catalogue is independent of the category filter.
// Use media: { kind: "video", src: "assets/media/lesson.mp4", captions: { en: "assets/media/lesson-en.vtt" } }
// or media: { kind: "external", src: "https://…" }. See the project README.
const academyLessons = [
  {
    id: "safe-pass", number: "01", category: "overtaking", thumbnail: "", media: null,
    title: { en: "A clean pass", az: "Təhlükəsiz ötmə", ru: "Безопасный обгон" },
    description: {
      en: "Compare two overtaking situations and see how available space changes the driver’s decision.",
      az: "İki ötmə vəziyyətini müqayisə edin və boş məsafənin sürücünün qərarına necə təsir etdiyini görün.",
      ru: "Сравните две ситуации обгона и посмотрите, как свободное пространство влияет на решение пилота."
    }
  },
  {
    id: "leave-space", number: "02", category: "collision", thumbnail: "", media: null,
    title: { en: "Leave room ahead", az: "Öndə məsafə saxla", ru: "Дистанция до карта впереди" },
    description: {
      en: "See how the gap between two karts affects the options available when the kart ahead slows.",
      az: "Öndəki kart yavaşlayanda iki kart arasındakı məsafənin sürücünün seçimlərinə necə təsir etdiyini görün.",
      ru: "Посмотрите, как дистанция между картами влияет на действия пилота, когда карт впереди замедляется."
    }
  },
  {
    id: "yellow-flag", number: "03", category: "flags", thumbnail: "", media: null,
    title: { en: "Yellow flag ahead", az: "Qarşıda sarı bayraq", ru: "Жёлтый флаг впереди" },
    description: {
      en: "Follow a driver approaching a marshal’s signal and an obstacle further along the track.",
      az: "Marşalın siqnalına və trasın bir qədər irəlisindəki maneəyə yaxınlaşan sürücünü izləyin.",
      ru: "Проследите, как пилот приближается к месту, где маршал подаёт сигнал о препятствии на трассе."
    }
  },
  {
    id: "after-spin", number: "04", category: "emergency", thumbnail: "", media: null,
    title: { en: "After a spin", az: "Kart fırlandıqdan sonra", ru: "После разворота карта" },
    description: {
      en: "Explore a scenario where a spin leaves a kart stopped and the driver needs to follow track instructions.",
      az: "Kart fırlanıb dayandıqda sürücünün trasda verilən göstərişlərə əməl etməli olduğu vəziyyətə baxın.",
      ru: "Разберите ситуацию, в которой карт остановился после разворота и пилоту нужно следовать указаниям персонала трассы."
    }
  },
  {
    id: "wait-to-pass", number: "05", category: "overtaking", thumbnail: "", media: null,
    title: { en: "When to wait", az: "Nə vaxt gözləməli", ru: "Когда отложить обгон" },
    description: {
      en: "Watch a driver assess an opening that closes as two karts approach a turn.",
      az: "İki kart döngəyə yaxınlaşanda ötmə üçün boş yerin necə daraldığını izləyin.",
      ru: "Посмотрите, как пилот оценивает возможность обгона, пока свободное пространство перед поворотом сокращается."
    }
  },
  {
    id: "corner-entry", number: "06", category: "collision", thumbnail: "", media: null,
    title: { en: "Space into a corner", az: "Döngədə təhlükəsiz məsafə", ru: "Дистанция на входе в поворот" },
    description: {
      en: "Follow two karts into a bend to see where their paths converge and how that can lead to contact.",
      az: "Döngəyə daxil olan iki kartın trayektoriyalarının harada yaxınlaşdığını və bunun təmasa necə səbəb ola biləcəyini görün.",
      ru: "Проследите за двумя картами на входе в поворот и увидьте, где их траектории сходятся и может произойти контакт."
    }
  },
  {
    id: "finish-signal", number: "07", category: "flags", thumbnail: "", media: null,
    title: { en: "The finish signal", az: "Finiş siqnalı", ru: "Финишный сигнал" },
    description: {
      en: "Recognise the end-of-session signal and the transition from the circuit back to the pit area.",
      az: "Sessiyanın bitdiyini bildirən siqnalı və trasdan pit zonasına qayıdış mərhələsini tanıyın.",
      ru: "Научитесь распознавать сигнал окончания заезда и разберите возвращение с трассы в зону пит-лейна."
    }
  },
  {
    id: "after-contact", number: "08", category: "emergency", thumbnail: "", media: null,
    title: { en: "After contact", az: "Təmasdan sonra", ru: "После столкновения" },
    description: {
      en: "See how a stopped kart and a marshal’s instructions shape the moments after contact.",
      az: "Təmasdan sonra dayanmış kartın və marşalın göstərişlərinin vəziyyətə necə təsir etdiyini görün.",
      ru: "Посмотрите, как меняется ситуация после контакта, когда карт остановился, а маршал даёт указания."
    }
  }
];

const kartLumoCopy = {
  en: {
    primaryNav: "Main navigation", footerNav: "Footer navigation", menu: "Menu", close: "Close lesson",
    filterLabel: "Filter lessons by category", metadataTitle: "KartLumo | Race Smarter. Drive Safer.",
    metadataDescription: "KartLumo is a motorsport safety education initiative founded by Hasan Habibzada. Explore visual karting lessons in English, Azerbaijani and Russian.",
    all: "All lessons", countOne: "{n} lesson", countMany: "{n} lessons",
    catOvertaking: "Safe overtaking", catCollision: "Collision prevention", catFlags: "Racing flags", catEmergency: "Emergency procedures",
    watch: "Watch animation", soon: "Coming soon", available: "Available", lesson: "Lesson",
    placeholderNote: "This animation will appear here when it is published.",
    externalWatch: "Open video", mediaError: "This video could not be loaded. Try opening it directly.",
    captionsEnglish: "English", captionsAzerbaijani: "Azerbaijani", captionsRussian: "Russian",
    docsOpen: "Project documentation", venueAlt: "Baku Karting & Event Center track", venueLogo: "Baku Karting & Event Center logo", founderAlt: "Portrait of Hasan Habibzada",
    published: "Published animations", drivers: "Drivers reached", screenings: "Educational screenings", facilities: "Participating karting facilities", pendingMetric: "Awaiting verification"
  },
  az: {
    skip: "Məzmuna keç", primaryNav: "Əsas naviqasiya", footerNav: "Alt menyu", menu: "Menyu", close: "Dərsi bağla",
    language: "Dil", home: "Ana səhifə", about: "Haqqımızda", academy: "Təhlükəsizlik Akademiyası", approach: "Yanaşmamız", impact: "Təsir", founder: "Təsisçi", start: "Öyrənməyə başla",
    metadataTitle: "KartLumo | Düşünərək yarış. Təhlükəsiz sür.",
    metadataDescription: "KartLumo Hasan Habibzada tərəfindən yaradılmış avtoidmanda təhlükəsizlik təşəbbüsüdür. Kartinq dərslərini Azərbaycan, ingilis və rus dillərində kəşf edin.",
    heroKicker: "Avtoidmanda təhlükəsizlik təşəbbüsü", heroA: "Düşünərək yarış.", heroB: "Təhlükəsiz sür.",
    heroCopy: "KartLumo kartinqin mürəkkəb təhlükəsizlik təlimatlarını aydın 2D animasiyalara çevirir ki, yeni sürücülər trasa çıxmazdan əvvəl əsas qaydalarla tanış olsunlar.",
    explore: "Akademiyanı kəşf et", discover: "Missiyamızla tanış ol", scroll: "Davamını gör", photoCredit: "Foto: Alef Morais",
    missionTag: "Missiyamız", missionTitle: "Təhlükəsizlik dil baryeri tanımamalıdır.",
    missionCopy: "İlk kartinq təlimatında bir dəfəyə çoxlu yeni məlumat verilə bilər. KartLumo vizual hekayələr və süni intellektin köməyi ilə hazırlanmış animasiyalar vasitəsilə trasdakı vəziyyətləri göstərir. Bu, təhlükəsizlik qaydalarını anlamağı və onlar barədə sual verməyi asanlaşdırır.",
    access: "Əlçatanlıq", accessCopy: "Vəziyyəti ekranda göstərərək dil və bilik baryerlərini azaltmaq.",
    innovation: "İnnovasiya", innovationCopy: "Yazılı təlimatları təkrar izlənə bilən qısa vizual səhnələrə çevirmək.",
    responsibility: "Məsuliyyət", responsibilityCopy: "Yeni sürücülərə sükan arxasına keçməzdən əvvəl təhlükəsizlik vərdişləri formalaşdırmaqda kömək etmək.",
    academyTitle: "Yarışdan əvvəl trası tanı.", academyCopy: "Dərs planlarına mövzular üzrə baxın. Hər animasiya yeni sürücünün trasda qarşılaşa biləcəyi bir vəziyyəti göstərəcək.",
    filterLabel: "Dərsləri kateqoriyaya görə süzgəcdən keçir", all: "Bütün dərslər", countOne: "{n} dərs", countMany: "{n} dərs",
    catOvertaking: "Təhlükəsiz ötmə", catCollision: "Toqquşmanın qarşısının alınması", catFlags: "Yarış bayraqları", catEmergency: "Fövqəladə hallarda davranış",
    watch: "Animasiyanı izlə", soon: "Tezliklə", available: "İzləmək mümkündür", lesson: "Dərs",
    placeholderNote: "Animasiya yayımlandıqda burada görünəcək.", externalWatch: "Videonu aç", mediaError: "Videonu yükləmək mümkün olmadı. Videonu birbaşa açmağa çalışın.",
    captionsEnglish: "İngilis dili", captionsAzerbaijani: "Azərbaycan dili", captionsRussian: "Rus dili",
    journeyTag: "Öyrənmə yolu", journeyTitle: "İlk təlimatdan ilk dövrəyə.",
    step1: "Tanış ol", step1Copy: "Trasda eşidəcəyiniz əsas təhlükəsizlik anlayışları ilə tanış olun.",
    step2: "Təsəvvür et", step2Copy: "Bayrağın, maneənin və ya başqa kartın vəziyyəti necə dəyişdirdiyini görün.",
    step3: "Hazırlaş", step3Copy: "Suallarınızı trasdakı rəsmi təlimat zamanı verin.",
    step4: "Məsuliyyətlə sür", step4Copy: "Trasın qaydalarını və təlimatçıların göstərişlərini tətbiq edin.",
    approachTitle: "Texnologiya avtoidman təhsili ilə birləşir.",
    process1: "Mürəkkəb təlimatları müəyyənləşdiririk", process1Copy: "Şifahi təlimatdan təsəvvür etməkdə çətinlik yaradan vəziyyətlərdən başlayırıq.",
    process2: "Vizual ssenarilər hazırlayırıq", process2Copy: "Hər vəziyyəti ayrıca səhnələşdirir və sürücünün verməli olduğu qərarı ön plana çəkirik.",
    process3: "Süni intellektlə 2D animasiyalar yaradırıq", process3Copy: "İstehsalda süni intellektdən yararlanır, hər səhnəni aydınlıq, temp və subtitrlər baxımından redaktə edirik.",
    process4: "Materialları təlimatçıların rəyinə hazırlayırıq", process4Copy: "Kartinq təlimatçılarının klipləri və qeydləri öz təlimatları və tras qaydaları ilə müqayisə edə bilməsi üçün materialları bir yerə toplayırıq.",
    trackTag: "Trasda tətbiq", trackTitle: "Real tras üçün hazırlanıb.",
    trackCopy: "KartLumo-nun Baku Karting & Event Center-də nəzərdə tutulan tətbiqi yeni sürücülərə sessiyadan əvvəl vizual giriş təqdim etməkdir. Təlimatçılar animasiyaları brifinqdən əvvəl göstərə və ya sürücünün sualı olduqda müvafiq səhnəyə qayıda bilərlər.",
    trackDetails: "Hər sessiya mərkəzin rəsmi təhlükəsizlik təlimatına və təlimatçıların göstərişlərinə uyğun keçirilir.",
    venueWebsite: "Mərkəzin saytına keç", facilityPhoto: "Trasın fotoları gözlənilir", docsPending: "Layihə sənədləri gözlənilir", docsOpen: "Layihə sənədləri",
    venueAlt: "Baku Karting & Event Center-in trası", venueLogo: "Baku Karting & Event Center-in loqosu", founderAlt: "Hasan Habibzadanın portreti",
    impactTitle: "Animasiyadan daha artığı.", impactCopy: "İlk sessiyaya hazırlaşan sürücü üçün dörd təhlükəsizlik mövzusu.",
    categoryCount: "Təhlükəsizlik kateqoriyası", visualFirst: "Vizual öyrənmə", beginnerFirst: "Yeni sürücülər üçün təhsil", aiAnimation: "Süni intellektlə animasiya",
    published: "Yayımlanmış animasiyalar", drivers: "Əhatə olunan sürücülər", screenings: "Maarifləndirici nümayişlər", facilities: "İştirak edən kartinq mərkəzləri",
    pendingMetric: "Təsdiq gözlənilir", verifiedOnly: "Əhatə və iştirak göstəriciləri təsdiqləndikdən sonra dərc olunacaq.",
    founderTitle: "İdeyanın arxasındakı sürücü.", founderPhoto: "Təsisçinin portreti gözlənilir",
    founderCopy: "Hasan Habibzada avtoidmana, innovasiyaya və əlçatan təhsilə marağından KartLumo-nu yaradıb. Kartinq ona bir sual verdi: trasa ilk dəfə çıxan sürücü tanımadığı vəziyyəti vaxtında necə anlaya bilər?",
    founderCopy2: "O, KartLumo-nu bu sual ətrafında qurub. Animasiyalar yeni sürücülərə trasda qarşılaşa biləcəkləri vəziyyətləri əvvəlcədən görmək və onlara yenidən baxmaq imkanı verir.",
    visionTag: "Gələcəyə baxış", visionTitle: "Təhlükəsizliyin gələcəyi ilk dövrədən əvvəl başlayır.",
    visionCopy: "KartLumo animasiya kitabxanasını genişləndirməyi, təlimatlar üçün çoxdilli materiallar hazırlamağı və daha çox kartinq mərkəzi ilə əməkdaşlıq etməyi hədəfləyir. Məqsəd yeni sürücülərin hazırlığını həm öyrətməyi, həm də başa düşməyi asanlaşdırmaqdır.",
    footerSlogan: "Düşünərək yarış. Təhlükəsiz sür.", contact: "Əlaqə", location: "Bakı, Azərbaycan", contactPending: "Layihənin e-poçt ünvanı gözlənilir",
    disclaimer: "KartLumo rəsmi təhlükəsizlik təlimatını tamamlayır. Rəsmi təlimatda iştirak etmək, trasın qaydalarına və təlimatçıların göstərişlərinə əməl etmək vacibdir.",
    attribution: "KartLumo · Təsisçi Hasan Habibzada"
  },
  ru: {
    skip: "Перейти к содержимому", primaryNav: "Основная навигация", footerNav: "Навигация внизу страницы", menu: "Меню", close: "Закрыть урок",
    language: "Язык", home: "Главная", about: "О проекте", academy: "Академия безопасности", approach: "Наш подход", impact: "Результаты", founder: "Основатель", start: "Начать обучение",
    metadataTitle: "KartLumo | Гоняй с умом. Води безопасно.",
    metadataDescription: "KartLumo — инициатива Хасана Хабибзаде по безопасности в автоспорте. Изучайте картинг на русском, английском и азербайджанском языках.",
    heroKicker: "Инициатива по безопасности в автоспорте", heroA: "Гоняй с умом.", heroB: "Води безопасно.",
    heroCopy: "KartLumo превращает сложные правила безопасности в понятные 2D-анимации, чтобы начинающие пилоты освоили основы ещё до выезда на трассу.",
    explore: "Открыть академию", discover: "Узнать о нашей миссии", scroll: "Далее на странице", photoCredit: "Фото Алефа Мораиса",
    missionTag: "Миссия", missionTitle: "У безопасности нет языковых барьеров.",
    missionCopy: "На первом инструктаже по картингу можно услышать много незнакомых правил сразу. KartLumo наглядно показывает ситуации на трассе с помощью анимации, созданной при поддержке ИИ. Так правила проще понять, а возникающие вопросы — обсудить.",
    access: "Доступность", accessCopy: "Показываем ситуации на экране, чтобы язык и отсутствие опыта не мешали обучению.",
    innovation: "Инновации", innovationCopy: "Превращаем письменные инструкции в короткие сцены, которые можно пересмотреть.",
    responsibility: "Ответственность", responsibilityCopy: "Помогаем начинающим задуматься о безопасности ещё до того, как они сядут за руль.",
    academyTitle: "Изучи трассу до начала гонки.", academyCopy: "Выберите тему и ознакомьтесь с планами уроков. Каждая анимация покажет одну ситуацию, с которой новичок может столкнуться на трассе.",
    filterLabel: "Фильтр уроков по категории", all: "Все уроки", countOne: "{n} урок", countFew: "{n} урока", countMany: "{n} уроков",
    catOvertaking: "Безопасный обгон", catCollision: "Предотвращение столкновений", catFlags: "Гоночные флаги", catEmergency: "Действия в нештатных ситуациях",
    watch: "Смотреть анимацию", soon: "Скоро", available: "Доступно", lesson: "Урок",
    placeholderNote: "Анимация появится здесь после публикации.", externalWatch: "Открыть видео", mediaError: "Видео не загрузилось. Попробуйте открыть его по прямой ссылке.",
    captionsEnglish: "Английский", captionsAzerbaijani: "Азербайджанский", captionsRussian: "Русский",
    journeyTag: "Этапы обучения", journeyTitle: "От первого инструктажа до первого круга.",
    step1: "Познакомьтесь", step1Copy: "Изучите основные понятия безопасности, о которых расскажут на трассе.",
    step2: "Посмотрите", step2Copy: "Увидьте, как флаг, препятствие или другой карт меняют ситуацию.",
    step3: "Подготовьтесь", step3Copy: "Задайте свои вопросы на официальном инструктаже перед заездом.",
    step4: "Водите ответственно", step4Copy: "Соблюдайте правила трассы и указания инструктора.",
    approachTitle: "Технологии для обучения в автоспорте.",
    process1: "Выделяем сложные инструкции", process1Copy: "Начинаем с ситуаций, которые трудно представить по одному устному объяснению.",
    process2: "Разрабатываем визуальные сценарии", process2Copy: "Делаем раскадровку каждой ситуации и выделяем решение, которое предстоит принять пилоту.",
    process3: "Создаём 2D-анимацию с помощью ИИ", process3Copy: "Используем ИИ при создании роликов и редактируем каждую сцену, следя за темпом, ясностью и субтитрами.",
    process4: "Готовим материалы для проверки инструкторами", process4Copy: "Собираем ролики и пояснения, чтобы инструкторы могли сверить их с правилами трассы и своим инструктажем.",
    trackTag: "Применение на трассе", trackTitle: "Создано для реальной трассы.",
    trackCopy: "Предлагаемый формат для Baku Karting & Event Center — наглядное знакомство с правилами перед первым заездом. Инструкторы могли бы показать анимации перед инструктажем или вернуться к конкретной сцене, чтобы ответить на вопрос пилота.",
    trackDetails: "На каждом заезде действуют правила центра и указания инструкторов.",
    venueWebsite: "Открыть сайт центра", facilityPhoto: "Фотографии трассы готовятся", docsPending: "Документация проекта готовится", docsOpen: "Документация проекта",
    venueAlt: "Трасса Baku Karting & Event Center", venueLogo: "Логотип Baku Karting & Event Center", founderAlt: "Портрет Хасана Хабибзаде",
    impactTitle: "Больше, чем анимация.", impactCopy: "Четыре темы по безопасности, которые помогут новичку подготовиться к первому заезду.",
    categoryCount: "Категории безопасности", visualFirst: "Наглядное обучение", beginnerFirst: "Обучение для начинающих", aiAnimation: "Анимация с помощью ИИ",
    published: "Опубликованные анимации", drivers: "Охват пилотов", screenings: "Образовательные показы", facilities: "Участвующие картинг-центры",
    pendingMetric: "Ожидает подтверждения", verifiedOnly: "Данные об охвате и участии появятся после подтверждения.",
    founderTitle: "Пилот, стоящий за идеей.", founderPhoto: "Портрет основателя готовится",
    founderCopy: "Хасан Хабибзаде основал KartLumo благодаря своему интересу к автоспорту, технологиям и доступному образованию. Опыт в картинге подсказал ему вопрос: как помочь новичку вовремя распознать незнакомую ситуацию на трассе?",
    founderCopy2: "Этот вопрос лёг в основу KartLumo. С помощью анимации начинающий пилот может заранее увидеть, как развивается ситуация, и пересмотреть сцену перед выездом на трассу.",
    visionTag: "Планы на будущее", visionTitle: "Будущее безопасности начинается до первого круга.",
    visionCopy: "KartLumo планирует расширять библиотеку анимаций, готовить многоязычные материалы для инструктажей и сотрудничать с новыми картинг-центрами, чтобы инструкторам было проще объяснять правила, а новичкам — понимать их.",
    footerSlogan: "Гоняй с умом. Води безопасно.", contact: "Контакты", location: "Баку, Азербайджан", contactPending: "Электронная почта проекта появится позже",
    disclaimer: "KartLumo дополняет официальный инструктаж по безопасности. Прохождение инструктажа и соблюдение правил трассы и указаний инструктора обязательны.",
    attribution: "KartLumo · Основатель Хасан Хабибзаде"
  }
};
