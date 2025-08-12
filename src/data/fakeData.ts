export const quizQuestion = {
    question: "Какой язык используется в React?",
    options: ["Python", "JavaScript", "C++", "PHP"],
    correctIndex: 1
};

export const userData = {
    name: "Огабек Баротов",
    avatar: "https://placehold.co/20x20",
    testsCompleted: 12,
    averageScore: 85,
    achievementsCount: 5,
};

export const recentTests = [
    { id: 1, title: "HTML & CSS", score: 90, date: "2025-08-01" },
    { id: 2, title: "JavaScript", score: 80, date: "2025-08-05" },
    { id: 3, title: "React Basics", score: 85, date: "2025-08-08" },
    { id: 4, title: "TypeScript", score: 88, date: "2025-08-10" },
];

export const allResults = [
    {
        id: 101,
        testName: "JavaScript Advanced",
        questions: 20,
        correct: 18,
        score: 90,
        date: "2025-07-20"
    },
    {
        id: 102,
        testName: "React State Management",
        questions: 15,
        correct: 12,
        score: 80,
        date: "2025-07-25"
    },
    {
        id: 103,
        testName: "Node.js Basics",
        questions: 10,
        correct: 9,
        score: 90,
        date: "2025-07-28"
    }
];

export const balanceData = {
    currentBalance: 450,
    currency: "$",
    tariff: {
        name: "Pro",
        expires: "2025-09-01",
        features: [
            "Неограниченное количество тестов",
            "Подробная статистика",
            "Доступ к достижениям"
        ]
    },
    paymentHistory: [
        { id: 201, date: "2025-06-01", amount: 300, description: "Оплата тарифа Pro" },
        { id: 202, date: "2025-07-01", amount: 300, description: "Продление тарифа Pro" }
    ]
};

export const achievementsData = [
    { id: 301, title: "Первый тест", description: "Пройден первый тест", icon: "🎯" },
    { id: 302, title: "Серия 5 побед", description: "5 тестов подряд с оценкой выше 80%", icon: "🔥" },
    { id: 303, title: "Гуру React", description: "Набрал 100% в тесте по React", icon: "⚛️" },
    { id: 304, title: "Постоянство", description: "30 дней активности подряд", icon: "📅" },
    { id: 305, title: "Мастер JS", description: "90% и выше в тестах по JavaScript", icon: "💡" }
];
