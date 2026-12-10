/* Edit the settings, lesson media and translations in this file. */
const kartLumoSettings = {
  contactEmail: "",
  facility: {
    website: "https://baku-karting.az/bizim-club/",
    photo: "assets/media/baku-karting-briefing.jpeg",
    logo: "assets/media/baku-karting-logo.png",
    documentation: ""
  },
  founderPhoto: "assets/media/hasan-founder-racing.webp",
  // A number is displayed only when verified is true and a source has been recorded.
  statistics: [
    { key: "published", value: 8, verified: true, source: "Eight original clips supplied by KartLumo and available in the Safety Academy." },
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
    id: "spin", number: "01", category: "emergency", thumbnail: "",
    media: { kind: "video", src: "assets/media/lessons/01-spin.mp4" },
    title: { en: "After a spin", az: "Kart fırlandıqdan sonra", ru: "После разворота карта" },
    description: {
      en: "Follow a kart that spins and comes to a stop on track.",
      az: "Trasda fırlanıb dayanan kartın vəziyyətini izləyin.",
      ru: "Разберите ситуацию, в которой карт разворачивается и останавливается на трассе."
    }
  },
  {
    id: "accident", number: "02", category: "emergency", thumbnail: "",
    media: { kind: "video", src: "assets/media/lessons/02-accident.mp4" },
    title: { en: "After a collision", az: "Toqquşmadan sonra", ru: "После столкновения" },
    description: {
      en: "Follow the moments after two karts make contact on track.",
      az: "Trasda iki kartın toqquşmasından sonra baş verənlərə baxın.",
      ru: "Посмотрите, как развивается ситуация после столкновения двух картов."
    }
  },
  {
    id: "overtaking", number: "03", category: "overtaking", thumbnail: "",
    media: { kind: "video", src: "assets/media/lessons/03-overtaking.mp4" },
    title: { en: "Safe overtaking", az: "Təhlükəsiz ötmə", ru: "Безопасный обгон" },
    description: {
      en: "See how the space between two karts shapes an overtaking decision.",
      az: "Ötmə qərarı verərkən iki kart arasındakı məsafənin rolunu görün.",
      ru: "Посмотрите, как расстояние между картами влияет на решение об обгоне."
    }
  },
  {
    id: "no-contact", number: "04", category: "collision", thumbnail: "",
    media: { kind: "video", src: "assets/media/lessons/04-no-contact.mp4" },
    title: { en: "Avoiding contact", az: "Təmasdan yayınma", ru: "Как избежать контакта" },
    description: {
      en: "Watch how approaching another kart too closely can lead to contact.",
      az: "Başqa karta həddindən artıq yaxınlaşmağın necə təmasa səbəb ola biləcəyini görün.",
      ru: "Посмотрите, как слишком близкое сближение с другим картом может привести к контакту."
    }
  },
  {
    id: "safe-distance", number: "05", category: "collision", thumbnail: "",
    media: { kind: "video", src: "assets/media/lessons/05-safe-distance.mp4" },
    title: { en: "Keeping a safe distance", az: "Təhlükəsiz məsafə", ru: "Безопасная дистанция" },
    description: {
      en: "See what changes when the kart in front slows down and there is room ahead.",
      az: "Öndəki kart yavaşlayanda kifayət qədər məsafə saxlamağın vəziyyəti necə dəyişdirdiyini görün.",
      ru: "Посмотрите, как запас дистанции меняет ситуацию, когда карт впереди замедляется."
    }
  },
  {
    id: "safe-cornering", number: "06", category: "collision", thumbnail: "",
    media: { kind: "video", src: "assets/media/lessons/06-safe-cornering.mp4" },
    title: { en: "Safe cornering", az: "Döngəyə təhlükəsiz giriş", ru: "Безопасный вход в поворот" },
    description: {
      en: "Watch how a kart’s path changes as it approaches and enters a bend.",
      az: "Kartın döngəyə yaxınlaşanda və döngəyə girəndə trayektoriyasının necə dəyişdiyini izləyin.",
      ru: "Проследите, как меняется траектория карта при приближении к повороту и входе в него."
    }
  },
  {
    id: "track-obstacle", number: "07", category: "flags", thumbnail: "",
    media: { kind: "video", src: "assets/media/lessons/07-track-obstacle.mp4" },
    title: { en: "An obstacle and the yellow flag", az: "Trasda maneə və sarı bayraq", ru: "Препятствие и жёлтый флаг" },
    description: {
      en: "See how an obstacle on track and a marshal’s flag appear from a driver’s perspective.",
      az: "Trasdakı maneənin və marşalın bayrağının sürücüyə necə göründüyünü izləyin.",
      ru: "Посмотрите, как с места пилота выглядят препятствие на трассе и флаг маршала."
    }
  },
  {
    id: "track-direction", number: "08", category: "emergency", thumbnail: "",
    media: { kind: "video", src: "assets/media/lessons/08-track-direction.mp4" },
    title: { en: "Track direction", az: "Trasda hərəkət istiqaməti", ru: "Направление движения на трассе" },
    description: {
      en: "See what happens when a kart moves against the direction of traffic.",
      az: "Kart trasda müəyyən edilmiş hərəkət istiqamətinin əksinə gedəndə yaranan vəziyyəti görün.",
      ru: "Посмотрите, какая ситуация возникает, когда карт движется против направления заезда."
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
    docsOpen: "Project documentation", venueAlt: "Trackside briefing area with a screen and flags at Baku Karting & Event Center", venueLogo: "Baku Karting & Event Center logo", founderAlt: "Hasan Habibzada driving a black and red kart on a race track.",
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
    academyTitle: "Yarışdan əvvəl trası tanı.", academyCopy: "Səkkiz qısa animasiyaya mövzular üzrə baxın. Ekrandakı təlimatlar Azərbaycan və ingilis dillərindədir.",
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
    venueFact: "Bakıda 500 metrlik asfalt trası olan qapalı kartinq mərkəzi.",
    trackCopy: "KartLumo animasiyaları Baku Karting & Event Center-də trasın yanındakı monitorda nümayiş olunur. Ziyarətçilər yürüşü gözləyərkən trasda baş verə biləcək vəziyyətlərə baxa və suallarını rəsmi təlimat zamanı verə bilərlər.",
    trackDetails: "Hər sessiya mərkəzin rəsmi təhlükəsizlik təlimatına və təlimatçıların göstərişlərinə uyğun keçirilir.",
    venueWebsite: "Mərkəzin saytına keç", facilityPhoto: "Trasın fotoları gözlənilir", docsPending: "Layihə sənədləri gözlənilir", docsOpen: "Layihə sənədləri",
    venueAlt: "Baku Karting & Event Center-də ekran və bayraqlar olan tras kənarındakı təlimat sahəsi", venueLogo: "Baku Karting & Event Center-in loqosu", founderAlt: "Trasda qara-qırmızı kart sürən Hasan Habibzada.",
    impactTitle: "Animasiyadan daha artığı.", impactCopy: "İlk sessiyaya hazırlaşan sürücü üçün dörd təhlükəsizlik mövzusu.",
    categoryCount: "Təhlükəsizlik kateqoriyası", visualFirst: "Vizual öyrənmə", beginnerFirst: "Yeni sürücülər üçün təhsil", aiAnimation: "Süni intellektlə animasiya",
    published: "Yayımlanmış animasiyalar", drivers: "Əhatə olunan sürücülər", screenings: "Maarifləndirici nümayişlər", facilities: "İştirak edən kartinq mərkəzləri",
    pendingMetric: "Təsdiq gözlənilir", verifiedOnly: "Əhatə və iştirak göstəriciləri təsdiqləndikdən sonra dərc olunacaq.",
    founderTitle: "İdeyanın arxasındakı sürücü.", founderPhoto: "Təsisçinin portreti gözlənilir",
    founderCopy: "Kartinqlə məşğul olanda yeni sürücünün ilk yürüşdən əvvəl nə qədər məlumatı mənimsəməli olduğunu gördüm. Təlimatda bayraqlardan, ötmədən və kart dayandıqda görüləcək tədbirlərdən danışılır. Bir neçə dəqiqə sonra sürücü həm döngəni, həm də ətrafındakı kartları izləyərək həmin vəziyyətləri tanımalıdır. İstədim ki, yeni sürücülər bu vəziyyətləri əvvəlcədən görə bilsinlər.",
    founderCopy2: "KartLumo belə yarandı. Layihənin ideyasını mən irəli sürdüm və süni intellektin köməyi ilə qısa 2D animasiyalar hazırladım. Məqsədim ilk dəfə kart sürən insanın təlimatdakı bəzi terminlər ona hələ yad olsa belə, ekrandakı vəziyyəti başa düşməsi idi.",
    founderCopy3: "KartLumo-nu Baku Karting & Event Center-də tətbiq etdim. İndi animasiyalar trasın yanındakı monitorda nümayiş olunur. Təxminimə görə, videoları hər gün onlarla ziyarətçi görür. Daha sıx günlərdə bu rəqəm yüzə yaxınlaşır.",
    founderCopy4: "Sürücü sarı bayraqla bağlı vəziyyəti əvvəlcədən görsə, kartın sükanı arxasında həmin bayraqla qarşılaşanda yadına sala biləcəyi bir nümunəsi olacaq.",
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
    academyTitle: "Изучи трассу до начала гонки.", academyCopy: "Выберите тему из восьми коротких анимаций. Текст на экране — на азербайджанском и английском.",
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
    venueFact: "Крытый картинг-центр в Баку с 500-метровой асфальтовой трассой.",
    trackCopy: "Анимации KartLumo идут на мониторе рядом с трассой Baku Karting & Event Center. Пока посетители ждут заезда, они могут посмотреть, как выглядят разные ситуации на трассе, и задать свои вопросы на официальном инструктаже.",
    trackDetails: "На каждом заезде действуют правила центра и указания инструкторов.",
    venueWebsite: "Открыть сайт центра", facilityPhoto: "Фотографии трассы готовятся", docsPending: "Документация проекта готовится", docsOpen: "Документация проекта",
    venueAlt: "Зона инструктажа с экраном и флагами рядом с трассой Baku Karting & Event Center", venueLogo: "Логотип Baku Karting & Event Center", founderAlt: "Хасан Хабибзаде за рулём чёрно-красного карта на трассе.",
    impactTitle: "Больше, чем анимация.", impactCopy: "Четыре темы по безопасности, которые помогут новичку подготовиться к первому заезду.",
    categoryCount: "Категории безопасности", visualFirst: "Наглядное обучение", beginnerFirst: "Обучение для начинающих", aiAnimation: "Анимация с помощью ИИ",
    published: "Опубликованные анимации", drivers: "Охват пилотов", screenings: "Образовательные показы", facilities: "Участвующие картинг-центры",
    pendingMetric: "Ожидает подтверждения", verifiedOnly: "Данные об охвате и участии появятся после подтверждения.",
    founderTitle: "Пилот, стоящий за идеей.", founderPhoto: "Портрет основателя готовится",
    founderCopy: "Когда я занимался картингом, я заметил, сколько всего новичку нужно усвоить перед первым заездом. На инструктаже ему рассказывают о флагах, обгонах и о том, что делать, если карт остановился. Через несколько минут он уже должен распознавать эти ситуации на ходу, следя за поворотом и другими картами. Мне захотелось дать новичкам возможность увидеть всё это заранее.",
    founderCopy2: "Так появился KartLumo. Я придумал проект и сам создал серию коротких 2D-анимаций с помощью ИИ. Мне было важно, чтобы человек, который впервые садится за руль карта, мог понять, что происходит в каждом ролике, даже если какие-то слова на инструктаже он услышал впервые.",
    founderCopy3: "Я внедрил KartLumo в Baku Karting & Event Center. Теперь анимации показывают на мониторе рядом с трассой. По моей оценке, ролики ежедневно видят десятки посетителей центра, а в загруженные дни — около сотни.",
    founderCopy4: "Я хотел, чтобы, увидев жёлтый флаг уже за рулём, новичок мог вспомнить сцену, которую до этого видел на экране.",
    visionTag: "Планы на будущее", visionTitle: "Будущее безопасности начинается до первого круга.",
    visionCopy: "KartLumo планирует расширять библиотеку анимаций, готовить многоязычные материалы для инструктажей и сотрудничать с новыми картинг-центрами, чтобы инструкторам было проще объяснять правила, а новичкам — понимать их.",
    footerSlogan: "Гоняй с умом. Води безопасно.", contact: "Контакты", location: "Баку, Азербайджан", contactPending: "Электронная почта проекта появится позже",
    disclaimer: "KartLumo дополняет официальный инструктаж по безопасности. Прохождение инструктажа и соблюдение правил трассы и указаний инструктора обязательны.",
    attribution: "KartLumo · Основатель Хасан Хабибзаде"
  }
};
