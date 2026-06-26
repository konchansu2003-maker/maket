const state = {
  project: "",
  scenario: "",
  questionIndex: 0,
  answers: [],
  selectedConfig: "work",
  pricedConfigs: null,
  explanationsVisible: true
};

const coveredScenarios = [
  {
    id: "web",
    title: "Веб-приложение",
    keywords: ["web", "сайт", "веб", "приложение", "интернет-магазин", "saas", "frontend", "фронтенд"]
  },
  {
    id: "api",
    title: "API-сервис",
    keywords: ["api", "апи", "backend", "бэкенд", "бекенд", "интеграция", "интеграц", "сервис", "endpoint", "микросервис"]
  },
  {
    id: "ml",
    title: "ML-инференс",
    keywords: ["ml", "ai", "модель", "инференс", "inference", "машинное обучение", "нейро", "машинн"]
  },
  {
    id: "crm",
    title: "1С / CRM",
    keywords: ["1с", "crm", "сотрудники", "офис", "учет", "учёт", "erp", "бухгалтер", "битрикс"]
  },
  {
    id: "db",
    title: "База данных",
    keywords: ["база", "database", "postgresql", "postgres", "mysql", "хранение данных", "субд", "данных"]
  }
];

const baseScenarioPricing = {
  web: {
    basic: { cpu: 2, ram: 4, disk: 60, price: 2800 },
    work: { cpu: 4, ram: 8, disk: 120, price: 6200 },
    pro: { cpu: 8, ram: 16, disk: 240, price: 12800 }
  },
  api: {
    basic: { cpu: 2, ram: 4, disk: 50, price: 2500 },
    work: { cpu: 4, ram: 8, disk: 100, price: 5800 },
    pro: { cpu: 8, ram: 16, disk: 200, price: 11600 }
  },
  ml: {
    basic: { cpu: 4, ram: 8, disk: 100, price: 7800 },
    work: { cpu: 8, ram: 16, disk: 200, price: 16800 },
    pro: { cpu: 16, ram: 32, disk: 400, price: 34200 }
  },
  crm: {
    basic: { cpu: 2, ram: 6, disk: 100, price: 4200 },
    work: { cpu: 4, ram: 12, disk: 200, price: 9200 },
    pro: { cpu: 8, ram: 24, disk: 400, price: 18800 }
  },
  db: {
    basic: { cpu: 2, ram: 8, disk: 150, price: 5600 },
    work: { cpu: 4, ram: 16, disk: 300, price: 11800 },
    pro: { cpu: 8, ram: 32, disk: 600, price: 24600 }
  }
};

const modifiers = {
  audience: {
    small: 1.0,
    medium: 1.25,
    large: 1.6
  },
  availability: {
    basic: 1.0,
    standard: 1.18,
    high: 1.45
  },
  storage: {
    low: 1.0,
    medium: 1.15,
    high: 1.35
  },
  budget: {
    economy: 0.9,
    balanced: 1.0,
    performance: 1.25
  }
};

const scenarioProfiles = {
  web: {
    type: "Веб-сервис",
    focus: "Акцент на стабильной работе сайта, базе данных и запасе под рост трафика.",
    ideal: "сайта, SaaS или интернет-магазина",
    computeWhy: "Запускает веб-приложение и фоновые задачи, чтобы сайт стабильно отвечал при росте трафика.",
    dataWhy: "Хранит пользователей, заказы, настройки и контент продукта.",
    storageWhy: "Хранит изображения, документы и резервные копии отдельно от приложения.",
    feature: ["Стабильная работа сайта", "Ресурсы подобраны с запасом под рост посещаемости и ежедневных операций."]
  },
  api: {
    type: "API-сервис",
    focus: "Акцент на параллельных запросах, стабильном backend и предсказуемом времени ответа.",
    ideal: "backend, публичного API или интеграционного сервиса",
    computeWhy: "Обрабатывает параллельные запросы API, фоновые задачи и интеграции.",
    dataWhy: "Хранит данные приложения, токены, логи операций и состояние интеграций.",
    storageWhy: "Хранит выгрузки, вложения и архивы обмена между системами.",
    feature: ["Стабильный backend", "Конфигурация учитывает параллельные запросы и работу интеграций."]
  },
  ml: {
    type: "ML-инференс",
    focus: "Акцент на вычислениях, оперативной памяти и масштабировании модели.",
    ideal: "ML-инференса, обработки запросов моделью или AI-функции в продукте",
    computeWhy: "Выделяет CPU и RAM для запуска модели, обработки запросов и очередей inference.",
    dataWhy: "Хранит результаты, метаданные запросов и служебные данные модели.",
    storageWhy: "Хранит версии моделей, датасеты, логи inference и результаты обработки.",
    feature: ["Ресурсы для модели", "Больше CPU и RAM помогает выдерживать параллельный inference и пики нагрузки."]
  },
  crm: {
    type: "1С / CRM",
    focus: "Акцент на RAM, стабильности бизнес-систем и надежном хранении данных.",
    ideal: "1С, CRM или внутренней бизнес-системы",
    computeWhy: "Поддерживает работу 1С/CRM, пользовательские сессии и фоновые регламентные задания.",
    dataWhy: "Хранит справочники, документы, сделки и операционные данные компании.",
    storageWhy: "Хранит резервные копии, вложения, отчеты и выгрузки.",
    feature: ["Память и стабильность", "Конфигурация учитывает RAM, хранение данных и рабочие сессии сотрудников."]
  },
  db: {
    type: "База данных",
    focus: "Акцент на диске, резервировании, надежности и стабильной работе СУБД.",
    ideal: "PostgreSQL/MySQL, аналитической или продуктовой базы данных",
    computeWhy: "Поддерживает сервисный слой, администрирование и вспомогательные задачи вокруг базы.",
    dataWhy: "Основной ресурс конфигурации: хранит данные, индексы и обеспечивает стабильную работу запросов.",
    storageWhy: "Расширяет место под резервные копии, журналы и долгосрочное хранение данных.",
    feature: ["Надежная база данных", "Больше диска, RAM и резервирования помогает сохранять скорость и устойчивость."]
  }
};

const questions = [
  {
    text: "Сколько активных пользователей вы ожидаете в день в первые 6 месяцев?",
    why: "Нагрузка определяет количество вычислительных ресурсов. Я заложу запас роста, но не буду предлагать лишнее.",
    placeholder: "Например: около 1 000 пользователей",
    suggestions: ["До 500 пользователей", "Около 1 000 пользователей", "Более 5 000 пользователей"]
  },
  {
    text: "Насколько критичны простои? Допустима короткая пауза на обслуживание?",
    why: "От этого зависит, нужна ли резервная инфраструктура. Высокая доступность повышает надежность и стоимость.",
    placeholder: "Например: короткая пауза допустима",
    suggestions: ["Короткая пауза допустима", "Нужна повышенная доступность", "Простои недопустимы"]
  },
  {
    text: "Сколько данных нужно хранить на старте и в ближайшие месяцы?",
    why: "Объем данных влияет на размер диска, резервные копии и запас для роста базы или файлов.",
    placeholder: "Например: около 200 ГБ",
    suggestions: ["До 100 ГБ данных", "100–500 ГБ данных", "Более 500 ГБ данных"]
  },
  {
    text: "Есть ли ориентир по бюджету на облако в месяц?",
    why: "Бюджет помогает выбрать разумный баланс между текущими потребностями и запасом на рост.",
    placeholder: "Например: нужен сбалансированный вариант",
    suggestions: ["Экономичный старт", "Сбалансированный вариант", "Максимальная производительность"]
  }
];

const configs = {
  basic: {
    name: "Базовый",
    icon: "01",
    price: 14900,
    shortDescription: "Минимально достаточная инфраструктура для аккуратного старта.",
    idealPrefix: "Для первой версии",
    description: "Минимально достаточная инфраструктура для первой версии и проверки спроса без лишних расходов.",
    idealFor: "Первая версия, внутренний сервис или продукт с предсказуемой небольшой нагрузкой",
    purpose: "Быстро запустить продукт и платить только за действительно нужные мощности",
    tradeoff: "Один вычислительный узел: при обновлении или сбое возможен короткий простой",
    availability: "Базовая",
    backup: "Ежедневно",
    support: "Стандартная",
    load: "до 1 500 польз./день",
    growth: "x1.5 без миграции",
    features: [
      ["Экономичный старт", "Только обязательные сервисы для первой версии продукта"],
      ["Управляемая база", "Cloud.ru обслуживает PostgreSQL и делает резервные копии"],
      ["Раздельное хранение", "Файлы не занимают диск приложения и легче масштабируются"],
      ["Базовый контроль", "Метрики показывают загрузку и помогают заметить проблему"]
    ],
    resources: [
      { code: "VM", name: "Evolution Compute", spec: "1 ВМ · 2 vCPU · 8 ГБ RAM", why: "Запускает код приложения, API и фоновые задачи. Конфигурации достаточно для первой версии и первых пользователей.", impact: "Позволяет быстро развернуть сервис и менять мощность без покупки серверов.", without: "Без вычислительной машины приложению негде работать.", price: 5700 },
      { code: "DB", name: "Evolution Managed PostgreSQL", spec: "2 vCPU · 8 ГБ · 100 ГБ", why: "Хранит пользователей, операции и настройки продукта. Cloud.ru берет на себя обновления и резервные копии.", impact: "Команда тратит время на продукт, а не на обслуживание базы данных.", without: "Самостоятельная база потребует настройки, мониторинга и ручного восстановления.", price: 6500 },
      { code: "S3", name: "Evolution Object Storage", spec: "100 ГБ", why: "Хранит изображения, документы, выгрузки и резервные копии отдельно от приложения.", impact: "Файлы доступны независимо от состояния сервера и не мешают масштабировать приложение.", without: "Файлы займут диск ВМ и усложнят перенос или восстановление.", price: 700 },
      { code: "NET", name: "Virtual Private Cloud", spec: "Приватная сеть + публичный IP", why: "Изолирует внутренние сервисы и дает приложению контролируемый выход в интернет.", impact: "Снижает риск случайного доступа к базе и служебным компонентам.", without: "Сервисы будут сложнее безопасно связать между собой.", price: 2000 }
    ]
  },
  work: {
    name: "Рабочий",
    icon: "02",
    price: 24900,
    shortDescription: "Сбалансированная архитектура для работающего продукта.",
    idealPrefix: "Для коммерческого",
    description: "Сбалансированная архитектура для работающего продукта: обновления без остановки и запас для роста.",
    idealFor: "Коммерческий веб-сервис, SaaS или API с регулярным пользовательским трафиком",
    purpose: "Поддерживать стабильную работу продукта во время роста, обновлений и локальных сбоев",
    tradeoff: "Выше стоимость, зато команда получает резервирование ключевых компонентов",
    availability: "Повышенная",
    backup: "Каждые 6 часов",
    support: "Приоритетная",
    load: "до 5 000 польз./день",
    growth: "x5 без миграции",
    features: [
      ["Обновления без остановки", "Два узла позволяют переключить трафик во время релиза"],
      ["Быстрое восстановление БД", "Реплика сокращает риск потери доступности данных"],
      ["Распределение нагрузки", "Балансировщик направляет запросы только на рабочие узлы"],
      ["Наблюдаемость", "Метрики, логи и уведомления помогают быстрее находить причины сбоев"]
    ],
    resources: [
      { code: "VM", name: "Evolution Compute", spec: "2 ВМ · 2 vCPU · 8 ГБ RAM", why: "Два узла обслуживают приложение параллельно. Один можно обновить или перезапустить без полной остановки сервиса.", impact: "Релизы становятся спокойнее, а локальный сбой не выключает продукт целиком.", without: "При сбое единственной ВМ пользователи потеряют доступ до восстановления.", price: 9800 },
      { code: "DB", name: "Evolution Managed PostgreSQL", spec: "4 vCPU · 16 ГБ · реплика", why: "Основная база получает резервную реплику, готовую принять нагрузку при проблеме.", impact: "Снижается время восстановления и риск длительной недоступности критичных данных.", without: "Восстановление придется выполнять из резервной копии, что займет больше времени.", price: 10300 },
      { code: "LB", name: "Evolution Load Balancer", spec: "Балансировка + health checks", why: "Проверяет состояние узлов и распределяет запросы между доступными экземплярами приложения.", impact: "Пользователи автоматически попадают на рабочий узел, а нагрузка распределяется равномерно.", without: "Переключать трафик при сбое или обновлении придется вручную.", price: 1800 },
      { code: "S3", name: "Evolution Object Storage", spec: "250 ГБ + резервные копии", why: "Хранит пользовательские файлы и резервные копии вне вычислительных узлов.", impact: "Упрощает масштабирование и защищает файлы при замене или сбое ВМ.", without: "Файлы будут привязаны к конкретному серверу и усложнят восстановление.", price: 1200 },
      { code: "MON", name: "Cloud Monitoring", spec: "Метрики, логи и уведомления", why: "Собирает состояние инфраструктуры и предупреждает команду об отклонениях.", impact: "Проблемы обнаруживаются до массовых жалоб пользователей.", without: "Команда узнает о сбое поздно и дольше ищет его причину.", price: 1800 }
    ]
  },
  pro: {
    name: "Про",
    icon: "03",
    price: 46900,
    shortDescription: "Расширенная конфигурация для критичной нагрузки и активного роста.",
    idealPrefix: "Для высоконагруженного",
    description: "Отказоустойчивая архитектура для критичного продукта, активного роста и повышенных требований к защите.",
    idealFor: "Высоконагруженный сервис, маркетплейс, финтех или продукт с жесткими требованиями к доступности",
    purpose: "Сохранять доступность при отказах, всплесках нагрузки и атаках на публичное приложение",
    tradeoff: "Максимальная стоимость и больше компонентов, которые требуют контроля архитектуры",
    availability: "Высокая",
    backup: "Непрерывно",
    support: "Критичная 24/7",
    load: "до 15 000 польз./день",
    growth: "x15 без миграции",
    features: [
      ["Устойчивость к отказам", "Три узла и HA-база сохраняют работу при сбое компонента"],
      ["Рост без ручного переноса", "Архитектура выдерживает всплески и масштабируется по мере роста"],
      ["Защита публичного контура", "WAF фильтрует типовые атаки до попадания в приложение"],
      ["Глубокая диагностика", "Трассировка связывает медленный запрос с конкретным компонентом"]
    ],
    resources: [
      { code: "VM", name: "Evolution Compute", spec: "3 ВМ · 4 vCPU · 16 ГБ RAM", why: "Три узла дают резерв мощности и сохраняют кворум при обслуживании или отказе одного экземпляра.", impact: "Продукт продолжает работать при локальном сбое и выдерживает пики нагрузки.", without: "Отказ или обновление узла заметно снизит доступную мощность.", price: 19400 },
      { code: "DB", name: "Evolution Managed PostgreSQL HA", spec: "8 vCPU · 32 ГБ · HA-кластер", why: "Кластер базы автоматически переключает роль основного узла при сбое.", impact: "Критичные операции и данные остаются доступны без длительного ручного восстановления.", without: "Сбой основной базы остановит все операции, зависящие от данных.", price: 18900 },
      { code: "LB", name: "Evolution Load Balancer", spec: "Балансировка + health checks", why: "Распределяет поток между тремя узлами и исключает неисправные из маршрутизации.", impact: "Сервис стабильно отвечает во время пиков и частичных отказов.", without: "Нагрузка может перегрузить отдельный узел, а сбой потребует ручного переключения.", price: 2400 },
      { code: "WAF", name: "Web Application Firewall", spec: "Фильтрация публичного трафика", why: "Останавливает SQL-инъекции, XSS и другие типовые атаки до попадания в приложение.", impact: "Снижает риск компрометации данных и разгружает команду безопасности.", without: "Приложение будет самостоятельно принимать и фильтровать вредоносные запросы.", price: 3600 },
      { code: "MON", name: "Cloud Monitoring Pro", spec: "Метрики, логи и трассировка", why: "Связывает запрос пользователя с работой каждого компонента и показывает узкие места.", impact: "Команда быстрее устраняет сложные инциденты и оптимизирует производительность.", without: "Поиск причины межсервисной ошибки займет значительно больше времени.", price: 2600 }
    ]
  }
};

const serviceCatalog = {
  compute: {
    title: "Evolution Compute",
    kicker: "Вычислительные ресурсы",
    summary: "Виртуальные машины, на которых работает код приложения, API и фоновые задачи.",
    points: [
      ["Для чего нужен", "Запускает приложение и дает ему процессор, оперативную память и диск."],
      ["Когда масштабировать", "Когда растет число запросов, фоновых задач или время ответа сервиса."],
      ["Что контролировать", "Загрузку CPU, RAM, диска и доступность экземпляров."]
    ]
  },
  database: {
    title: "Evolution Managed PostgreSQL",
    kicker: "Управляемая база данных",
    summary: "Хранит бизнес-данные, а Cloud.ru берет на себя обслуживание, обновления и резервное копирование.",
    points: [
      ["Для чего нужна", "Хранит пользователей, транзакции, настройки и другие структурированные данные."],
      ["Почему managed", "Команде не нужно самостоятельно обновлять PostgreSQL и настраивать резервные копии."],
      ["Что контролировать", "Объем данных, число подключений, медленные запросы и свободное место."]
    ]
  },
  network: {
    title: "Сеть и публичный API",
    kicker: "Связность и доступ",
    summary: "Безопасно связывает компоненты архитектуры и принимает запросы пользователей из интернета.",
    points: [
      ["Для чего нужна", "Изолирует внутренние сервисы и контролирует доступ к публичным компонентам."],
      ["Почему важна", "База данных не должна быть напрямую доступна из интернета."],
      ["Что контролировать", "Правила доступа, публичные IP, пропускную способность и сетевые ошибки."]
    ]
  }
};

const screens = [...document.querySelectorAll(".screen")];
const chat = document.querySelector("#chat");
const answerInput = document.querySelector("#answer-input");
const modalBackdrop = document.querySelector("#modal-backdrop");
const infoModalBackdrop = document.querySelector("#info-modal-backdrop");
let toastTimer;

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function money(value) {
  return new Intl.NumberFormat("ru-RU").format(value) + " ₽";
}

function roundTo(value, step) {
  return Math.round(value / step) * step;
}

function roundPrice(value) {
  return roundTo(value, value > 10000 ? 500 : 100);
}

function getScenario(id = state.scenario) {
  return coveredScenarios.find(item => item.id === id) || coveredScenarios[0];
}

function matchAnswer(value, rules, fallback) {
  const normalized = (value || "").toLowerCase();
  const found = rules.find(rule => rule.keys.some(key => normalized.includes(key)));
  return found ? found.value : fallback;
}

function resolveModifiers() {
  const [audienceAnswer, availabilityAnswer, storageAnswer, budgetAnswer] = state.answers;
  const audience = matchAnswer(audienceAnswer, [
    { value: "large", keys: ["более", "5000", "5 000", "10000", "10 000", "высок"] },
    { value: "small", keys: ["до 500", "500", "небольш", "мал"] },
    { value: "medium", keys: ["1000", "1 000", "сред", "около"] }
  ], "medium");
  const availability = matchAnswer(availabilityAnswer, [
    { value: "high", keys: ["недопуст", "24/7", "24 / 7", "критич", "high"] },
    { value: "standard", keys: ["повыш", "резерв", "standard"] },
    { value: "basic", keys: ["пауза", "допуст", "basic"] }
  ], "standard");
  const storage = matchAnswer(storageAnswer, [
    { value: "low", keys: ["до 100", "мало", "низк"] },
    { value: "high", keys: ["более 500", "больше 500", "тера", "тб", "много"] },
    { value: "medium", keys: ["100", "200", "300", "400", "500", "сред"] }
  ], "medium");
  const budget = matchAnswer(budgetAnswer, [
    { value: "economy", keys: ["эконом", "до 15", "15000", "15 000", "дешев"] },
    { value: "performance", keys: ["максим", "производ", "гибк", "скорост"] },
    { value: "balanced", keys: ["сбаланс", "до 30", "30000", "30 000", "баланс"] }
  ], "balanced");

  return {
    audience,
    availability,
    storage,
    budget,
    audienceModifier: modifiers.audience[audience],
    availabilityModifier: modifiers.availability[availability],
    storageModifier: modifiers.storage[storage],
    budgetModifier: modifiers.budget[budget]
  };
}

function splitPrice(total, shares) {
  let used = 0;
  return shares.map((share, index) => {
    if (index === shares.length - 1) return Math.max(100, total - used);
    const value = roundPrice(total * share);
    used += value;
    return value;
  });
}

function getNodeCount(configId, availability) {
  const base = { basic: 1, work: 2, pro: 3 }[configId];
  if (availability === "high") return Math.max(base, 3);
  if (availability === "standard") return Math.max(base, 2);
  return base;
}

function getLoadText(configId, audience) {
  const ranges = {
    small: { basic: "до 700 польз./день", work: "до 2 500 польз./день", pro: "до 8 000 польз./день" },
    medium: { basic: "до 1 500 польз./день", work: "до 5 000 польз./день", pro: "до 15 000 польз./день" },
    large: { basic: "до 5 000 польз./день", work: "до 15 000 польз./день", pro: "до 50 000 польз./день" }
  };
  return ranges[audience][configId];
}

function getGrowthText(configId) {
  return { basic: "x1.5 без миграции", work: "x5 без миграции", pro: "x15 без миграции" }[configId];
}

function buildResources(configId, base, price, mods, profile) {
  const cpuScale = Math.max(0.9, (mods.audienceModifier + mods.budgetModifier) / 2);
  const ramScale = Math.max(1, (mods.audienceModifier + mods.storageModifier + mods.budgetModifier) / 3);
  const cpu = Math.max(base.cpu, Math.ceil(base.cpu * cpuScale));
  const ram = Math.max(base.ram, Math.ceil(base.ram * ramScale));
  const disk = Math.max(base.disk, roundTo(base.disk * mods.storageModifier, 10));
  const nodes = getNodeCount(configId, mods.availability);
  const shares = state.scenario === "ml"
    ? [0.55, 0.22, 0.13, 0.10]
    : state.scenario === "db"
      ? [0.22, 0.52, 0.14, 0.12]
      : state.scenario === "crm"
        ? [0.34, 0.40, 0.14, 0.12]
        : [0.40, 0.34, 0.14, 0.12];
  const [computePrice, dataPrice, storagePrice, opsPrice] = splitPrice(price, shares);
  const computeSpec = `${nodes} ${nodes === 1 ? "ВМ" : "ВМ"} · всего ${cpu} vCPU · ${ram} ГБ RAM`;
  const dataName = state.scenario === "db" ? "Evolution Managed PostgreSQL" : state.scenario === "ml" ? "Evolution Managed PostgreSQL" : "Evolution Managed PostgreSQL";
  const dataSpec = `${Math.max(2, Math.ceil(cpu / 2))} vCPU · ${Math.max(8, ram)} ГБ RAM · ${disk} ГБ`;
  const storageSpec = `${Math.max(80, roundTo(disk * 0.7, 10))} ГБ + резервные копии`;
  const opsName = configId === "basic" ? "Virtual Private Cloud" : "Load Balancer + Cloud Monitoring";
  const opsSpec = configId === "basic" ? "Приватная сеть + публичный доступ" : "Балансировка, метрики и уведомления";

  return [
    {
      code: "VM",
      name: state.scenario === "ml" ? "Evolution Compute для inference" : "Evolution Compute",
      spec: computeSpec,
      why: profile.computeWhy,
      impact: "Команда получает нужный запас мощности и может масштабировать сервис без покупки серверов.",
      without: "Без вычислительных ресурсов приложению или сервису негде обрабатывать запросы.",
      price: computePrice
    },
    {
      code: "DB",
      name: dataName,
      spec: dataSpec,
      why: profile.dataWhy,
      impact: "Данные остаются в управляемом сервисе с резервным копированием и понятным масштабированием.",
      without: "Самостоятельное обслуживание базы потребует больше времени на обновления, мониторинг и восстановление.",
      price: dataPrice
    },
    {
      code: "S3",
      name: "Evolution Object Storage",
      spec: storageSpec,
      why: profile.storageWhy,
      impact: "Файлы и копии не занимают диск приложения и проще переносятся между средами.",
      without: "Хранение на диске сервера усложнит масштабирование и восстановление.",
      price: storagePrice
    },
    {
      code: configId === "basic" ? "NET" : "MON",
      name: opsName,
      spec: opsSpec,
      why: configId === "basic"
        ? "Изолирует внутренние компоненты и контролирует доступ к публичным сервисам."
        : "Распределяет нагрузку, следит за состоянием компонентов и помогает быстрее находить сбои.",
      impact: "Инфраструктура остается понятной, управляемой и готовой к росту.",
      without: "Команде будет сложнее контролировать доступ, нагрузку и состояние сервисов.",
      price: opsPrice
    }
  ];
}

function applyDynamicPricing() {
  const scenario = getScenario();
  const profile = scenarioProfiles[scenario.id];
  const scenarioPricing = baseScenarioPricing[scenario.id] || baseScenarioPricing.web;
  const mods = resolveModifiers();
  Object.entries(configs).forEach(([id, config]) => {
    const base = scenarioPricing[id];
    const price = roundPrice(base.price * mods.audienceModifier * mods.availabilityModifier * mods.storageModifier * mods.budgetModifier);
    config.price = price;
    config.description = `${config.shortDescription} ${profile.focus}`;
    config.idealFor = `${config.idealPrefix} ${profile.ideal}`;
    config.purpose = id === "basic"
      ? "Запустить решение с минимально необходимыми ресурсами и понятной стоимостью"
      : id === "work"
        ? "Поддерживать стабильную работу сервиса при росте нагрузки и регулярных обновлениях"
        : "Сохранить доступность и производительность при пиках нагрузки и повышенных требованиях";
    config.tradeoff = id === "basic"
      ? "Минимальная стоимость, но меньше резервирования для критичных компонентов"
      : id === "work"
        ? "Баланс стоимости и надежности за счет резервирования ключевых компонентов"
        : "Больше компонентов и выше стоимость ради запаса мощности и отказоустойчивости";
    config.availability = mods.availability === "high" ? "Высокая" : mods.availability === "standard" ? "Повышенная" : "Базовая";
    config.backup = mods.storage === "high" ? "Каждые 6 часов" : id === "pro" ? "Каждые 6 часов" : "Ежедневно";
    config.support = id === "pro" ? "Приоритетная 24/7" : id === "work" ? "Приоритетная" : "Стандартная";
    config.load = getLoadText(id, mods.audience);
    config.growth = getGrowthText(id);
    config.features = [
      profile.feature,
      ["Расчетная стоимость", `${money(price)} в месяц с учетом нагрузки, хранения, надежности и бюджета.`],
      ["Запас роста", `${config.growth}: можно начать с выбранного уровня и расширять ресурсы по мере развития.`],
      ["Экспертная проверка", "Конфигурацию можно передать специалисту Cloud.ru вместе с контекстом диалога."]
    ];
    config.resources = buildResources(id, base, price, mods, profile);
  });
  state.pricedConfigs = configs;
}

function toast(message) {
  const element = document.querySelector("#toast");
  element.textContent = message;
  element.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove("show"), 3200);
}

function restart() {
  state.project = "";
  state.scenario = "";
  state.questionIndex = 0;
  state.answers = [];
  state.pricedConfigs = null;
  chat.innerHTML = "";
  document.querySelector("#project-description").value = "";
  modalBackdrop.hidden = true;
  infoModalBackdrop.hidden = true;
  showScreen("welcome");
}

function detectScenario(description, explicitScenario = "") {
  if (explicitScenario) {
    return coveredScenarios.find(item => item.id === explicitScenario) || coveredScenarios[0];
  }
  const normalized = description.toLowerCase();
  return coveredScenarios.find(item => item.keywords.some(keyword => normalized.includes(keyword))) || coveredScenarios[0];
}

function addMessage(text, type = "agent", why = "") {
  const wrapper = document.createElement("div");
  wrapper.className = `message ${type}`;
  wrapper.innerHTML = type === "agent"
    ? `<span class="expert-avatar">AI</span><div class="bubble">${text}</div>`
    : `<div class="bubble">${text}</div>`;
  chat.appendChild(wrapper);
  if (why) {
    const reason = document.createElement("div");
    reason.className = "why";
    reason.innerHTML = `<strong>Зачем спрашиваю:</strong> ${why}`;
    chat.appendChild(reason);
  }
  chat.scrollTop = chat.scrollHeight;
}

function updateContext() {
  const scenario = getScenario();
  const confidence = Math.min(96, 72 + state.answers.length * 7);
  document.querySelector(".confidence i").style.width = `${confidence}%`;
  document.querySelector(".confidence strong").textContent = `Контекст понятен на ${confidence}%`;
  const values = document.querySelectorAll("#context-list dd");
  values[0].textContent = scenarioProfiles[scenario.id].type;
  if (state.answers[0]) values[1].textContent = state.answers[0];
  if (state.answers[1]) values[3].textContent = state.answers[1].slice(0, 28);
  if (state.answers[2]) values[2].textContent = state.answers[2].slice(0, 28);
  if (state.answers[3]) values[4].textContent = state.answers[3].slice(0, 28);
}

function askQuestion() {
  const question = questions[state.questionIndex];
  document.querySelector("#question-progress").textContent = `Вопрос ${state.questionIndex + 1} из ${questions.length}`;
  answerInput.placeholder = question.placeholder;
  setTimeout(() => {
    addMessage(question.text, "agent", question.why);
    const suggestions = document.createElement("div");
    suggestions.className = "answer-suggestions";
    suggestions.innerHTML = question.suggestions.map(answer => `<button data-answer="${answer}">${answer}</button>`).join("");
    chat.appendChild(suggestions);
    chat.scrollTop = chat.scrollHeight;
  }, 350);
}

function startProject(description, explicitScenario = "") {
  if (!description.trim()) {
    toast("Сначала опишите задачу или выберите шаблон");
    return;
  }
  const scenario = detectScenario(description, explicitScenario);
  state.project = description.trim();
  state.scenario = scenario.id;
  state.questionIndex = 0;
  state.answers = [];
  state.pricedConfigs = null;
  chat.innerHTML = "";
  infoModalBackdrop.hidden = true;
  document.querySelector("#context-title").textContent = scenario.title;
  showScreen("questions");
  addMessage(`Понял задачу: «${state.project}». Подберу архитектуру и покажу, из чего складывается стоимость.`);
  askQuestion();
  updateContext();
  answerInput.focus();
}

function submitAnswer(answer) {
  if (!answer.trim()) {
    toast("Выберите быстрый ответ или введите свой вариант");
    answerInput.focus();
    return;
  }
  document.querySelectorAll(".answer-suggestions").forEach(element => element.remove());
  addMessage(answer.trim(), "user");
  state.answers.push(answer.trim());
  state.questionIndex += 1;
  answerInput.value = "";
  updateContext();
  if (state.questionIndex < questions.length) {
    askQuestion();
  } else {
    answerInput.disabled = true;
    setTimeout(() => {
      addMessage("Спасибо. Информации достаточно — собираю три варианта конфигурации и рассчитываю стоимость по выбранным параметрам.", "agent");
      setTimeout(generateResults, 700);
    }, 300);
  }
}

function generateResults() {
  showScreen("loading");
  const statuses = [
    "Сопоставляю задачу с референсными архитектурами...",
    "Рассчитываю конфигурацию вычислений, базы данных и сети...",
    "Добавляю запас роста и объяснения..."
  ];
  statuses.forEach((status, index) => setTimeout(() => {
    document.querySelector("#loading-status").textContent = status;
  }, index * 800));
  setTimeout(() => {
    applyDynamicPricing();
    renderConfigs();
    answerInput.disabled = false;
    showScreen("results");
  }, 2600);
}

function renderConfigs() {
  applyDynamicPricing();
  const grid = document.querySelector("#config-grid");
  grid.innerHTML = Object.entries(configs).map(([id, config]) => `
    <article class="config-card ${id === "work" ? "recommended" : ""}">
      ${id === "work" ? '<span class="recommend-badge">Рекомендуем</span>' : ""}
      <span class="config-icon">${config.icon}</span>
      <h3>${config.name}</h3>
      <p>${config.description}</p>
      <div class="config-fit"><span>Подходит для</span><strong>${config.idealFor}</strong></div>
      <div class="config-price"><strong>${money(config.price)}</strong><small>Стоимость в месяц</small></div>
      <div class="config-features">${config.features.slice(0, 3).map(feature => `<div><strong>${feature[0]}</strong><span>${feature[1]}</span></div>`).join("")}</div>
      <button class="feature-link" data-action="show-tariff-info" data-config-id="${id}">Все функции и ограничения →</button>
      <button class="${id === "work" ? "primary-button" : "secondary-button"}" data-config="${id}">Открыть расчет <span>→</span></button>
    </article>
  `).join("");
}

function openDetails(id) {
  if (!state.pricedConfigs) applyDynamicPricing();
  state.selectedConfig = id;
  const config = configs[id];
  infoModalBackdrop.hidden = true;
  document.querySelector("#detail-kicker").innerHTML = `<span></span> ${id === "work" ? "Рекомендуемый вариант" : "Вариант конфигурации"}`;
  document.querySelector("#detail-name").textContent = config.name;
  document.querySelector("#detail-description").textContent = config.description;
  document.querySelector("#detail-price").textContent = money(config.price);
  document.querySelector("#detail-year").textContent = `≈ ${money(config.price * 12)} в год`;
  document.querySelector("#summary-load").textContent = config.load;
  document.querySelector("#summary-growth").textContent = config.growth;
  document.querySelector("#detail-ideal").textContent = config.idealFor;
  document.querySelector("#detail-purpose").textContent = config.purpose;
  document.querySelector("#detail-tradeoff").textContent = config.tradeoff;
  document.querySelector("#resource-list").innerHTML = config.resources.map(resource => `
    <div class="resource">
      <span class="resource-icon">${resource.code}</span>
      <div>
        <h4>${resource.name}</h4>
        <p>${resource.spec}</p>
        <p class="resource-why"><strong>Зачем в этом тарифе:</strong> ${resource.why}</p>
        <button class="resource-more" data-service-code="${resource.code}">Что дает сервис и что будет без него →</button>
      </div>
      <span class="resource-price">${money(resource.price)} / мес.</span>
    </div>
  `).join("");
  state.explanationsVisible = true;
  document.querySelector("[data-action='toggle-explanations']").textContent = "Скрыть пояснения";
  showScreen("details");
}

function toggleExplanations(button) {
  state.explanationsVisible = !state.explanationsVisible;
  document.querySelectorAll(".resource-why").forEach(item => item.hidden = !state.explanationsVisible);
  button.textContent = state.explanationsVisible ? "Скрыть пояснения" : "Показать пояснения";
}

function downloadProposal() {
  if (!state.pricedConfigs) applyDynamicPricing();
  const config = configs[state.selectedConfig];
  const content = [
    `Cloud.ru — расчет облачной архитектуры`,
    `Вариант: ${config.name}`,
    `Задача: ${state.project}`,
    `Расчетная стоимость: ${money(config.price)} в месяц, ${money(config.price * 12)} в год`,
    "",
    "Состав решения:",
    ...config.resources.map(item => `- ${item.name}: ${item.spec} — ${money(item.price)}/мес.\n  Зачем: ${item.why}\n  Эффект: ${item.impact}`),
    "",
    `Для кого подходит: ${config.idealFor}`,
    `Главная задача: ${config.purpose}`,
    `Компромисс: ${config.tradeoff}`,
    "",
    "Расчет подготовлен по выбранным параметрам. При необходимости его можно передать специалисту Cloud.ru для проверки и уточнения."
  ].join("\n");
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `Cloud.ru_${config.name}_расчет.txt`;
  link.click();
  URL.revokeObjectURL(link.href);
  document.querySelector("#success-filename").textContent = `Cloud.ru_${config.name}_расчет.pdf`;
  document.querySelector("#success-filesize").textContent = `${config.resources.length} сервиса · тарифы и параметры расчета`;
  showScreen("success");
}

function openModal() {
  infoModalBackdrop.hidden = true;
  modalBackdrop.hidden = false;
}

function closeModal() {
  modalBackdrop.hidden = true;
}

function openInfoModal({ kicker = "Cloud.ru Evolution", title, content, actions = "" }) {
  document.querySelector("#info-modal-kicker").innerHTML = `<span></span> ${kicker}`;
  document.querySelector("#info-modal-title").textContent = title;
  document.querySelector("#info-modal-content").innerHTML = content;
  document.querySelector("#info-modal-actions").innerHTML = actions;
  infoModalBackdrop.hidden = false;
}

function closeInfoModal() {
  infoModalBackdrop.hidden = true;
}

function showTariffInfo(id) {
  const config = configs[id];
  openInfoModal({
    kicker: `Тариф ${config.name}`,
    title: "Что вы получаете и чем жертвуете",
    content: `
      <p class="info-lead">${config.description}</p>
      <div class="info-facts">
        <div><span>Для кого</span><strong>${config.idealFor}</strong></div>
        <div><span>Главная задача</span><strong>${config.purpose}</strong></div>
        <div><span>Компромисс</span><strong>${config.tradeoff}</strong></div>
      </div>
      <h3>Функции тарифа</h3>
      <div class="info-list">${config.features.map(feature => `<div><span>✓</span><p><strong>${feature[0]}</strong>${feature[1]}</p></div>`).join("")}</div>
      <div class="comparison-strip">
        <div><span>Доступность</span><strong>${config.availability}</strong></div>
        <div><span>Резервные копии</span><strong>${config.backup}</strong></div>
        <div><span>Поддержка</span><strong>${config.support}</strong></div>
      </div>
    `,
    actions: `<button class="primary-button" data-action="open-config" data-config-id="${id}">Открыть подробный расчет <span>→</span></button><button class="secondary-button" data-action="open-expert">Обсудить с экспертом</button>`
  });
}

function showResourceInfo(code) {
  const resource = configs[state.selectedConfig].resources.find(item => item.code === code);
  if (!resource) return;
  openInfoModal({
    kicker: "Сервис в составе тарифа",
    title: resource.name,
    content: `
      <p class="info-lead">${resource.spec}</p>
      <div class="service-story">
        <div><span>01</span><h3>Для чего нужен</h3><p>${resource.why}</p></div>
        <div><span>02</span><h3>Что дает бизнесу</h3><p>${resource.impact}</p></div>
        <div><span>03</span><h3>Что будет без него</h3><p>${resource.without}</p></div>
      </div>
      <div class="service-price"><span>Стоимость в конфигурации</span><strong>${money(resource.price)} / месяц</strong></div>
    `,
    actions: `<button class="primary-button" data-action="close-info-modal">Понятно <span>✓</span></button><a class="secondary-button link-button" href="https://cloud.ru/products" target="_blank" rel="noreferrer">Каталог сервисов ↗</a>`
  });
}

function showCatalogService(key) {
  const service = serviceCatalog[key];
  if (!service) return;
  openInfoModal({
    kicker: service.kicker,
    title: service.title,
    content: `<p class="info-lead">${service.summary}</p><div class="service-story">${service.points.map((point, index) => `<div><span>0${index + 1}</span><h3>${point[0]}</h3><p>${point[1]}</p></div>`).join("")}</div>`,
    actions: `<button class="primary-button" data-action="load-demo">Подобрать архитектуру <span>→</span></button><a class="secondary-button link-button" href="https://cloud.ru/products" target="_blank" rel="noreferrer">Все продукты Cloud.ru ↗</a>`
  });
}

function showComparison() {
  applyDynamicPricing();
  openInfoModal({
    kicker: "Сравнение конфигураций",
    title: "Как выбрать подходящий вариант",
    content: `
      <div class="comparison-table">
        <div class="comparison-row comparison-header"><span>Критерий</span>${Object.values(configs).map(config => `<strong>${config.name}</strong>`).join("")}</div>
        <div class="comparison-row"><span>Для кого</span>${Object.values(configs).map(config => `<p>${config.idealFor}</p>`).join("")}</div>
        <div class="comparison-row"><span>Доступность</span>${Object.values(configs).map(config => `<p>${config.availability}</p>`).join("")}</div>
        <div class="comparison-row"><span>Резервные копии</span>${Object.values(configs).map(config => `<p>${config.backup}</p>`).join("")}</div>
        <div class="comparison-row"><span>Поддержка</span>${Object.values(configs).map(config => `<p>${config.support}</p>`).join("")}</div>
        <div class="comparison-row"><span>Стоимость</span>${Object.values(configs).map(config => `<p><strong>${money(config.price)}</strong></p>`).join("")}</div>
      </div>
    `,
    actions: `<button class="primary-button" data-action="open-config" data-config-id="work">Открыть рекомендуемый <span>→</span></button><button class="secondary-button" data-action="open-expert">Помочь с выбором</button>`
  });
}

function showHelp() {
  openInfoModal({
    kicker: "Как работает AI-архитектор",
    title: "От задачи до готового расчета",
    content: `<div class="service-story"><div><span>01</span><h3>Опишите задачу</h3><p>Расскажите о продукте обычными словами: сайт, API, ML-инференс, 1С/CRM или база данных.</p></div><div><span>02</span><h3>Ответьте на вопросы</h3><p>Агент уточнит аудиторию, надежность, объем данных и бюджет, чтобы подобрать ресурсы точнее.</p></div><div><span>03</span><h3>Сравните варианты</h3><p>Вы увидите Базовый, Рабочий и Про-вариант и сможете передать контекст эксперту Cloud.ru.</p></div></div>`,
    actions: `<button class="primary-button" data-action="load-demo">Запустить пример <span>→</span></button><button class="secondary-button" data-action="open-expert">Задать вопрос эксперту</button>`
  });
}

function showHistory() {
  applyDynamicPricing();
  openInfoModal({
    kicker: "Мои проекты",
    title: "Последние расчеты",
    content: `<div class="history-item"><span>WEB</span><div><strong>SaaS-сервис для команд</strong><p>Рабочий · ${money(configs.work.price)} / месяц · расчетная стоимость</p></div><button data-action="load-demo">Открыть →</button></div><p class="info-note">Здесь будут храниться версии расчетов, комментарии эксперта и скачанные предложения.</p>`,
    actions: `<button class="primary-button" data-action="restart">Создать новый расчет <span>→</span></button>`
  });
}

function showProfile() {
  openInfoModal({
    kicker: "Профиль Cloud.ru",
    title: "Алексей Крылов",
    content: `<div class="info-facts"><div><span>Организация</span><strong>Cloud Startup</strong></div><div><span>Роль</span><strong>Технический основатель</strong></div><div><span>Статус</span><strong>Профиль клиента</strong></div></div><p class="info-note">Профиль помогает хранить историю расчетов и быстрее передавать контекст эксперту.</p>`,
    actions: `<a class="primary-button link-button" href="https://cloud.ru/" target="_blank" rel="noreferrer">Перейти на Cloud.ru ↗</a><button class="secondary-button" data-action="close-info-modal">Закрыть</button>`
  });
}

document.querySelector("#start-form").addEventListener("submit", event => {
  event.preventDefault();
  startProject(document.querySelector("#project-description").value);
});

document.querySelectorAll("[data-template]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector("#project-description").value = button.dataset.template;
    startProject(button.dataset.template, button.dataset.scenario);
  });
});

document.querySelector("#answer-form").addEventListener("submit", event => {
  event.preventDefault();
  submitAnswer(answerInput.value);
});

document.querySelector("#config-grid").addEventListener("click", event => {
  const button = event.target.closest("[data-config]");
  if (button) openDetails(button.dataset.config);
});

document.addEventListener("click", event => {
  const answerButton = event.target.closest("[data-answer]");
  if (answerButton) {
    submitAnswer(answerButton.dataset.answer);
    return;
  }
  const resourceButton = event.target.closest("[data-service-code]");
  if (resourceButton) {
    showResourceInfo(resourceButton.dataset.serviceCode);
    return;
  }
  const serviceButton = event.target.closest("[data-service]");
  if (serviceButton) {
    showCatalogService(serviceButton.dataset.service);
    return;
  }
  const button = event.target.closest("[data-action]");
  if (!button) return;
  if (button.tagName === "A") event.preventDefault();
  const actions = {
    restart,
    "show-results": () => showScreen("results"),
    "back-to-questions": () => showScreen("questions"),
    "open-expert": openModal,
    "close-modal": closeModal,
    "close-info-modal": closeInfoModal,
    "toggle-explanations": () => toggleExplanations(button),
    "download-proposal": downloadProposal,
    "download-again": downloadProposal,
    "show-history": showHistory,
    "show-profile": showProfile,
    "toggle-help": showHelp,
    "compare-configs": showComparison,
    "show-tariff-info": () => showTariffInfo(button.dataset.configId),
    "open-config": () => openDetails(button.dataset.configId),
    "load-demo": () => startProject("Веб-приложение с базой данных для 1 000 активных пользователей в день")
  };
  actions[button.dataset.action]?.();
});

document.querySelector("#expert-form").addEventListener("submit", event => {
  event.preventDefault();
  closeModal();
  toast("Контекст передан эксперту. Он свяжется с вами в рабочее время.");
  event.target.reset();
});

modalBackdrop.addEventListener("click", event => {
  if (event.target === modalBackdrop) closeModal();
});

infoModalBackdrop.addEventListener("click", event => {
  if (event.target === infoModalBackdrop) closeInfoModal();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
    closeInfoModal();
  }
});
