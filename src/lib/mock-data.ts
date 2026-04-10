// ============================================================
// Mock data for Kutubxana — digital library for 43 technikums
// of Karakalpakstan
// ============================================================

// ----- Types -----

export type Book = {
  id: string;
  title: string;
  author: string;
  description: string;
  category: string;
  language: "ru" | "kk" | "uz";
  year: number;
  pages: number;
  coverUrl: string;
  rating: number;
  readCount: number;
  isFeatured: boolean;
};

export type Category = {
  id: string;
  name: string;
  icon: string;
  bookCount: number;
  color: string;
};

export type Technikum = {
  id: string;
  name: string;
  district: string;
  studentCount: number;
  bookCount: number;
  activeReaders: number;
};

export type User = {
  id: string;
  name: string;
  role: "student" | "teacher" | "librarian" | "admin";
  technikumId: string;
  avatar: string;
};

// ----- Categories -----

export const categories: Category[] = [
  {
    id: "cat-programming",
    name: "Программирование",
    icon: "Code2",
    bookCount: 6,
    color: "#EE7828",
  },
  {
    id: "cat-electrical",
    name: "Электроэнергетика",
    icon: "Zap",
    bookCount: 5,
    color: "#806D61",
  },
  {
    id: "cat-preschool",
    name: "Дошкольное тәлим",
    icon: "Baby",
    bookCount: 5,
    color: "#C5BAAA",
  },
  {
    id: "cat-library",
    name: "Китапханашылық",
    icon: "Library",
    bookCount: 4,
    color: "#A89585",
  },
  {
    id: "cat-general",
    name: "Улыўма пәнлер",
    icon: "BookOpen",
    bookCount: 4,
    color: "#2C2C2C",
  },
];

// ----- Books -----

export const books: Book[] = [
  // === Программирование (6) ===
  {
    id: "book-1",
    title: "Основы программирования на Python",
    author: "А. В. Лутц",
    description:
      "Полный курс по языку Python для начинающих: от переменных и циклов до ООП и работы с файлами. Подходит для студентов техникумов без опыта программирования.",
    category: "cat-programming",
    language: "ru",
    year: 2023,
    pages: 480,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.8,
    readCount: 1243,
    isFeatured: true,
  },
  {
    id: "book-2",
    title: "Веб-разработка: HTML, CSS и JavaScript",
    author: "Д. Н. Дакетт",
    description:
      "Практическое руководство по созданию современных веб-сайтов. Множество примеров и упражнений для закрепления материала.",
    category: "cat-programming",
    language: "ru",
    year: 2022,
    pages: 512,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.6,
    readCount: 987,
    isFeatured: true,
  },
  {
    id: "book-3",
    title: "Базы данных и SQL для начинающих",
    author: "К. Р. Фейерштейн",
    description:
      "Изучение реляционных баз данных, языка SQL и основ проектирования. Практические задания на PostgreSQL.",
    category: "cat-programming",
    language: "ru",
    year: 2023,
    pages: 320,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.5,
    readCount: 654,
    isFeatured: false,
  },
  {
    id: "book-4",
    title: "Алгоритмы и структуры данных",
    author: "Т. Х. Кормен",
    description:
      "Классический учебник по алгоритмам, адаптированный для студентов средних специальных учебных заведений.",
    category: "cat-programming",
    language: "ru",
    year: 2021,
    pages: 390,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.3,
    readCount: 412,
    isFeatured: false,
  },
  {
    id: "book-5",
    title: "Основы C++ для техникумов",
    author: "М. А. Шилдт",
    description:
      "Пошаговое изучение языка C++: синтаксис, функции, указатели, классы. Задания для самостоятельной работы после каждой главы.",
    category: "cat-programming",
    language: "ru",
    year: 2022,
    pages: 448,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.2,
    readCount: 378,
    isFeatured: false,
  },
  {
    id: "book-6",
    title: "Мобильная разработка на Kotlin",
    author: "Ф. Б. Косарев",
    description:
      "Создание Android-приложений с нуля. От установки среды разработки до публикации в Google Play.",
    category: "cat-programming",
    language: "ru",
    year: 2024,
    pages: 368,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.7,
    readCount: 289,
    isFeatured: true,
  },

  // === Электроэнергетика (5) ===
  {
    id: "book-7",
    title: "Электротехника и электроника",
    author: "В. С. Касаткин",
    description:
      "Фундаментальный учебник по электротехнике: цепи постоянного и переменного тока, трансформаторы, электрические машины.",
    category: "cat-electrical",
    language: "ru",
    year: 2022,
    pages: 540,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.6,
    readCount: 1087,
    isFeatured: true,
  },
  {
    id: "book-8",
    title: "Электрические измерения и приборы",
    author: "А. К. Тихонов",
    description:
      "Методы и средства электрических измерений. Аналоговые и цифровые измерительные приборы, погрешности измерений.",
    category: "cat-electrical",
    language: "ru",
    year: 2021,
    pages: 296,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.1,
    readCount: 534,
    isFeatured: false,
  },
  {
    id: "book-9",
    title: "Электроснабжение промышленных предприятий",
    author: "Б. И. Кудрин",
    description:
      "Системы электроснабжения, распределительные сети, выбор оборудования, защита и автоматика.",
    category: "cat-electrical",
    language: "ru",
    year: 2023,
    pages: 420,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.4,
    readCount: 723,
    isFeatured: false,
  },
  {
    id: "book-10",
    title: "Монтаж электрооборудования",
    author: "Р. Ж. Нестеренко",
    description:
      "Практическое пособие по монтажу, наладке и эксплуатации электрооборудования. Нормы безопасности и ПУЭ.",
    category: "cat-electrical",
    language: "ru",
    year: 2022,
    pages: 350,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.5,
    readCount: 891,
    isFeatured: true,
  },
  {
    id: "book-11",
    title: "Возобновляемые источники энергии",
    author: "Г. М. Усманов",
    description:
      "Солнечная и ветровая энергетика в условиях Каракалпакстана. Проектирование и эксплуатация малых энергоустановок.",
    category: "cat-electrical",
    language: "ru",
    year: 2024,
    pages: 280,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.8,
    readCount: 456,
    isFeatured: true,
  },

  // === Дошкольное тәлим (5) ===
  {
    id: "book-12",
    title: "Детская психология",
    author: "Л. С. Выготский",
    description:
      "Основы возрастной психологии детей от рождения до 7 лет. Развитие мышления, речи и эмоциональной сферы.",
    category: "cat-preschool",
    language: "ru",
    year: 2021,
    pages: 340,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.9,
    readCount: 1456,
    isFeatured: true,
  },
  {
    id: "book-13",
    title: "Методика дошкольного воспитания",
    author: "С. А. Козлова",
    description:
      "Современные методы и формы организации образовательного процесса в дошкольных учреждениях.",
    category: "cat-preschool",
    language: "ru",
    year: 2022,
    pages: 410,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.5,
    readCount: 834,
    isFeatured: false,
  },
  {
    id: "book-14",
    title: "Развивающие игры для дошкольников",
    author: "Б. П. Никитин",
    description:
      "Коллекция развивающих игр и упражнений для детей 3–7 лет. Развитие логики, памяти и творческого мышления.",
    category: "cat-preschool",
    language: "ru",
    year: 2023,
    pages: 256,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.7,
    readCount: 1102,
    isFeatured: true,
  },
  {
    id: "book-15",
    title: "Балалар бақшасында сабақ өткізіў",
    author: "Н. К. Аманбаева",
    description:
      "Мектепке шекемги тәрбия усыллары ҳәм балалар менен ислесиў тәжирийбеси. Қарақалпақ тилинде.",
    category: "cat-preschool",
    language: "kk",
    year: 2023,
    pages: 220,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.4,
    readCount: 567,
    isFeatured: false,
  },
  {
    id: "book-16",
    title: "Инклюзивное дошкольное образование",
    author: "Е. В. Самсонова",
    description:
      "Работа с детьми с особыми образовательными потребностями. Адаптация программ и создание доступной среды.",
    category: "cat-preschool",
    language: "ru",
    year: 2024,
    pages: 310,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.6,
    readCount: 345,
    isFeatured: false,
  },

  // === Китапханашылық (4) ===
  {
    id: "book-17",
    title: "Основы библиотечного дела",
    author: "Ю. Н. Столяров",
    description:
      "Организация работы библиотеки: комплектование фондов, каталогизация, обслуживание читателей.",
    category: "cat-library",
    language: "ru",
    year: 2022,
    pages: 380,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.3,
    readCount: 623,
    isFeatured: false,
  },
  {
    id: "book-18",
    title: "Цифровая библиотека: технологии и практика",
    author: "А. И. Земсков",
    description:
      "Создание и управление электронными библиотеками. Оцифровка, метаданные, системы поиска и доступа.",
    category: "cat-library",
    language: "ru",
    year: 2023,
    pages: 290,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.7,
    readCount: 478,
    isFeatured: true,
  },
  {
    id: "book-19",
    title: "Китапхана жумысын шөлкемлестириў",
    author: "Б. Т. Сапарова",
    description:
      "Қарақалпақстандағы китапхана тараўы ушын қолланба. Фондларды басқарыў, оқыўшыларға хызмет көрсетиў.",
    category: "cat-library",
    language: "kk",
    year: 2024,
    pages: 240,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.5,
    readCount: 312,
    isFeatured: false,
  },
  {
    id: "book-20",
    title: "Библиографоведение и информационная культура",
    author: "Г. Л. Левин",
    description:
      "Информационная грамотность и культура чтения. Навыки поиска, анализа и систематизации информации.",
    category: "cat-library",
    language: "ru",
    year: 2022,
    pages: 330,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.2,
    readCount: 289,
    isFeatured: false,
  },

  // === Улыўма пәнлер (4) ===
  {
    id: "book-21",
    title: "Математика для техникумов",
    author: "И. Д. Пехлецкий",
    description:
      "Алгебра, начала анализа, геометрия и теория вероятностей. Адаптировано для средних специальных учебных заведений.",
    category: "cat-general",
    language: "ru",
    year: 2022,
    pages: 460,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.4,
    readCount: 1567,
    isFeatured: true,
  },
  {
    id: "book-22",
    title: "Физика: курс для ССУЗ",
    author: "В. Ф. Дмитриева",
    description:
      "Механика, термодинамика, электричество и оптика. Лабораторные работы и задачи с решениями.",
    category: "cat-general",
    language: "ru",
    year: 2023,
    pages: 520,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.3,
    readCount: 1234,
    isFeatured: false,
  },
  {
    id: "book-23",
    title: "Қарақалпақ тили ҳәм әдебияты",
    author: "Қ. Ж. Бердимуратов",
    description:
      "Қарақалпақ тилиниң грамматикасы, стилистикасы ҳәм классикалық әдебият үлгилери. Техникум студентлери ушын.",
    category: "cat-general",
    language: "kk",
    year: 2024,
    pages: 380,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.6,
    readCount: 890,
    isFeatured: true,
  },
  {
    id: "book-24",
    title: "История Каракалпакстана",
    author: "Ж. Т. Хожаниязов",
    description:
      "От древности до современности: культура, государственность и выдающиеся деятели Каракалпакстана.",
    category: "cat-general",
    language: "ru",
    year: 2023,
    pages: 340,
    coverUrl: "/api/placeholder/300/400",
    rating: 4.8,
    readCount: 1045,
    isFeatured: false,
  },
];

// ----- Technikums (43 total) -----

export const technikums: Technikum[] = [
  // Нөкис қаласы — 8
  { id: "tech-1", name: "Нөкис информациялық технологиялар техникумы", district: "Нөкис қаласы", studentCount: 820, bookCount: 2400, activeReaders: 312 },
  { id: "tech-2", name: "Нөкис медицина техникумы", district: "Нөкис қаласы", studentCount: 950, bookCount: 3100, activeReaders: 445 },
  { id: "tech-3", name: "Нөкис педагогика техникумы", district: "Нөкис қаласы", studentCount: 740, bookCount: 2200, activeReaders: 289 },
  { id: "tech-4", name: "Нөкис қурылыс техникумы", district: "Нөкис қаласы", studentCount: 680, bookCount: 1800, activeReaders: 234 },
  { id: "tech-5", name: "Нөкис аграр техникумы", district: "Нөкис қаласы", studentCount: 560, bookCount: 1600, activeReaders: 198 },
  { id: "tech-6", name: "Нөкис экономика ҳәм сервис техникумы", district: "Нөкис қаласы", studentCount: 710, bookCount: 2000, activeReaders: 267 },
  { id: "tech-7", name: "Нөкис энергетика техникумы", district: "Нөкис қаласы", studentCount: 620, bookCount: 1900, activeReaders: 245 },
  { id: "tech-8", name: "Нөкис транспорт техникумы", district: "Нөкис қаласы", studentCount: 580, bookCount: 1700, activeReaders: 212 },

  // Әмиўдәрья — 3
  { id: "tech-9", name: "Әмиўдәрья агроэнергетика техникумы", district: "Әмиўдәрья", studentCount: 420, bookCount: 1200, activeReaders: 156 },
  { id: "tech-10", name: "Әмиўдәрья педагогика техникумы", district: "Әмиўдәрья", studentCount: 380, bookCount: 1100, activeReaders: 134 },
  { id: "tech-11", name: "Әмиўдәрья көп тармақлы техникумы", district: "Әмиўдәрья", studentCount: 350, bookCount: 1000, activeReaders: 112 },

  // Елликқала — 3
  { id: "tech-12", name: "Елликқала аграр техникумы", district: "Елликқала", studentCount: 390, bookCount: 1150, activeReaders: 145 },
  { id: "tech-13", name: "Елликқала педагогика техникумы", district: "Елликқала", studentCount: 410, bookCount: 1200, activeReaders: 167 },
  { id: "tech-14", name: "Елликқала көп тармақлы техникумы", district: "Елликқала", studentCount: 340, bookCount: 980, activeReaders: 123 },

  // Төрткүл — 4
  { id: "tech-15", name: "Төрткүл медицина техникумы", district: "Төрткүл", studentCount: 520, bookCount: 1600, activeReaders: 198 },
  { id: "tech-16", name: "Төрткүл аграр техникумы", district: "Төрткүл", studentCount: 440, bookCount: 1300, activeReaders: 165 },
  { id: "tech-17", name: "Төрткүл педагогика техникумы", district: "Төрткүл", studentCount: 460, bookCount: 1350, activeReaders: 178 },
  { id: "tech-18", name: "Төрткүл энергетика техникумы", district: "Төрткүл", studentCount: 380, bookCount: 1100, activeReaders: 134 },

  // Беруний — 3
  { id: "tech-19", name: "Беруний аграр техникумы", district: "Беруний", studentCount: 370, bookCount: 1050, activeReaders: 128 },
  { id: "tech-20", name: "Беруний педагогика техникумы", district: "Беруний", studentCount: 400, bookCount: 1200, activeReaders: 156 },
  { id: "tech-21", name: "Беруний көп тармақлы техникумы", district: "Беруний", studentCount: 330, bookCount: 950, activeReaders: 112 },

  // Кегейли — 3
  { id: "tech-22", name: "Кегейли аграр техникумы", district: "Кегейли", studentCount: 360, bookCount: 1000, activeReaders: 123 },
  { id: "tech-23", name: "Кегейли педагогика техникумы", district: "Кегейли", studentCount: 390, bookCount: 1150, activeReaders: 145 },
  { id: "tech-24", name: "Кегейли көп тармақлы техникумы", district: "Кегейли", studentCount: 310, bookCount: 900, activeReaders: 98 },

  // Шымбай — 1
  { id: "tech-25", name: "Шымбай көп тармақлы техникумы", district: "Шымбай", studentCount: 450, bookCount: 1400, activeReaders: 178 },

  // Қараөзек — 2
  { id: "tech-26", name: "Қараөзек аграр техникумы", district: "Қараөзек", studentCount: 340, bookCount: 980, activeReaders: 112 },
  { id: "tech-27", name: "Қараөзек педагогика техникумы", district: "Қараөзек", studentCount: 370, bookCount: 1050, activeReaders: 134 },

  // Тахтакөпир — 1
  { id: "tech-28", name: "Тахтакөпир көп тармақлы техникумы", district: "Тахтакөпир", studentCount: 290, bookCount: 850, activeReaders: 89 },

  // Хожели — 4
  { id: "tech-29", name: "Хожели медицина техникумы", district: "Хожели", studentCount: 480, bookCount: 1500, activeReaders: 189 },
  { id: "tech-30", name: "Хожели аграр техникумы", district: "Хожели", studentCount: 410, bookCount: 1200, activeReaders: 156 },
  { id: "tech-31", name: "Хожели педагогика техникумы", district: "Хожели", studentCount: 430, bookCount: 1250, activeReaders: 167 },
  { id: "tech-32", name: "Хожели энергетика техникумы", district: "Хожели", studentCount: 360, bookCount: 1050, activeReaders: 123 },

  // Қанлыкөл — 1
  { id: "tech-33", name: "Қанлыкөл көп тармақлы техникумы", district: "Қанлыкөл", studentCount: 280, bookCount: 820, activeReaders: 78 },

  // Шоманай — 1
  { id: "tech-34", name: "Шоманай көп тармақлы техникумы", district: "Шоманай", studentCount: 260, bookCount: 780, activeReaders: 72 },

  // Қоңырат — 3
  { id: "tech-35", name: "Қоңырат химия-технология техникумы", district: "Қоңырат", studentCount: 440, bookCount: 1300, activeReaders: 167 },
  { id: "tech-36", name: "Қоңырат педагогика техникумы", district: "Қоңырат", studentCount: 380, bookCount: 1100, activeReaders: 145 },
  { id: "tech-37", name: "Қоңырат көп тармақлы техникумы", district: "Қоңырат", studentCount: 350, bookCount: 1000, activeReaders: 123 },

  // Мойнақ — 1
  { id: "tech-38", name: "Мойнақ көп тармақлы техникумы", district: "Мойнақ", studentCount: 240, bookCount: 720, activeReaders: 67 },

  // Нөкис районы — 1
  { id: "tech-39", name: "Нөкис районы аграр техникумы", district: "Нөкис районы", studentCount: 360, bookCount: 1050, activeReaders: 134 },

  // Тахиаташ — 2
  { id: "tech-40", name: "Тахиаташ энергетика техникумы", district: "Тахиаташ", studentCount: 480, bookCount: 1500, activeReaders: 189 },
  { id: "tech-41", name: "Тахиаташ көп тармақлы техникумы", district: "Тахиаташ", studentCount: 390, bookCount: 1150, activeReaders: 145 },

  // Бозатаў — 2
  { id: "tech-42", name: "Бозатаў аграр техникумы", district: "Бозатаў", studentCount: 300, bookCount: 880, activeReaders: 89 },
  { id: "tech-43", name: "Бозатаў көп тармақлы техникумы", district: "Бозатаў", studentCount: 270, bookCount: 800, activeReaders: 78 },
];

// ----- Users (sample) -----

export const users: User[] = [
  { id: "user-1", name: "Жасмина Каримов", role: "student", technikumId: "tech-1", avatar: "/api/placeholder/40/40" },
  { id: "user-2", name: "Гүлнара Ережепова", role: "student", technikumId: "tech-1", avatar: "/api/placeholder/40/40" },
  { id: "user-3", name: "Бекзод Юсупов", role: "student", technikumId: "tech-2", avatar: "/api/placeholder/40/40" },
  { id: "user-4", name: "Айгүл Сапарова", role: "teacher", technikumId: "tech-3", avatar: "/api/placeholder/40/40" },
  { id: "user-5", name: "Рустам Матякубов", role: "teacher", technikumId: "tech-7", avatar: "/api/placeholder/40/40" },
  { id: "user-6", name: "Замира Утемуратова", role: "librarian", technikumId: "tech-1", avatar: "/api/placeholder/40/40" },
  { id: "user-7", name: "Нурлан Абдуллаев", role: "librarian", technikumId: "tech-15", avatar: "/api/placeholder/40/40" },
  { id: "user-8", name: "Канат Бердимуратов", role: "admin", technikumId: "tech-1", avatar: "/api/placeholder/40/40" },
];

// ----- Stats -----

export const stats = {
  totalBooks: books.length,
  totalStudents: technikums.reduce((sum, t) => sum + t.studentCount, 0),
  totalTechnikums: technikums.length,
  activeReaders: technikums.reduce((sum, t) => sum + t.activeReaders, 0),
  totalCategories: categories.length,
} as const;

// ----- Helper Functions -----

export function getBooksByCategory(categoryId: string): Book[] {
  return books.filter((book) => book.category === categoryId);
}

export function getFeaturedBooks(): Book[] {
  return books.filter((book) => book.isFeatured);
}

export function searchBooks(query: string): Book[] {
  const q = query.toLowerCase();
  return books.filter(
    (book) =>
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.description.toLowerCase().includes(q)
  );
}

export function getBookById(id: string): Book | undefined {
  return books.find((book) => book.id === id);
}

export function getTechnikumById(id: string): Technikum | undefined {
  return technikums.find((t) => t.id === id);
}
