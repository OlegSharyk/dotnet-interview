export const QA = [
  // ─── JUNIOR ───────────────────────────────────────────────
  {
    id: "j1", level: "Junior", cat: "ООП",
    q: "Які основні принципи ООП? Як вони реалізовані в C#?",
    a: "Чотири принципи:\n\n• **Інкапсуляція** — приховування деталей реалізації (модифікатори доступу: private, protected, public).\n• **Успадкування** — наслідування від базового класу (`class Dog : Animal`).\n• **Поліморфізм** — один інтерфейс, різна поведінка (virtual/override, перевантаження).\n• **Абстракція** — виділення суттєвих характеристик через абстрактні класи та інтерфейси.\n\nВсі чотири мають пряму підтримку синтаксису в C#."
  },
  {
    id: "j2", level: "Junior", cat: "ООП",
    q: "Які проблеми вирішує ООП? Які недоліки?",
    a: "**Вирішує:** організацію коду навколо реальних сутностей, повторне використання через спадкування, модульність і тестованість.\n\n**Недоліки:** надмірна складність (overengineering), проблема «крихкого базового класу», нижча продуктивність порівняно з процедурним кодом для простих задач, глибокі ієрархії важко підтримувати."
  },
  {
    id: "j3", level: "Junior", cat: "ООП",
    q: "Поясніть інкапсуляцію в C#.",
    a: "Інкапсуляція — приховування внутрішнього стану об'єкта та надання доступу лише через публічний інтерфейс. Реалізується через модифікатори (`private`, `protected`) та властивості (properties):\n\n```csharp\nclass BankAccount {\n  private decimal _balance;\n  public decimal Balance => _balance;\n  public void Deposit(decimal amount) {\n    if (amount > 0) _balance += amount;\n  }\n}\n```"
  },
  {
    id: "j4", level: "Junior", cat: "ООП",
    q: "Поясніть успадкування в C# з прикладом.",
    a: "Клас-нащадок отримує поля, властивості та методи базового класу. C# підтримує лише одиночне успадкування класів, але множинне — для інтерфейсів.\n\n```csharp\nclass Animal { public virtual void Speak() => Console.Write(\"...\"); }\nclass Dog : Animal { public override void Speak() => Console.Write(\"Woof!\"); }\n```\n\nКорисно для ієрархій: `Shape → Circle/Rectangle`, `Employee → Manager/Developer`."
  },
  {
    id: "j5", level: "Junior", cat: "ООП",
    q: "Що таке абстрактний клас? Чим відрізняється від звичайного?",
    a: "Абстрактний клас не може бути інстанційований (`abstract class Shape`). Може містити як реалізовані методи, так і абстрактні (без тіла, обов'язкові до реалізації нащадком).\n\n**Відмінності від звичайного класу:** не можна зробити `new Shape()`, може мати `abstract`-методи.\n\n**Відмінності від інтерфейсу:** може мати стан (поля), конструктор, реалізацію методів, модифікатори доступу."
  },
  {
    id: "j6", level: "Junior", cat: "ООП",
    q: "Що таке інтерфейс і чим відрізняється від абстрактного класу?",
    a: "Інтерфейс — контракт без стану (до C# 8). \n\n**Відмінності:** клас може реалізовувати кілька інтерфейсів, але наслідувати лише один клас; інтерфейс не може мати полів (до C# 8), конструктора.\n\nЗ C# 8 з'явились default interface implementations.\n\n**Правило вибору:** інтерфейс — для можливостей («може робити X»), абстрактний клас — для «є чимось»."
  },
  {
    id: "j7", level: "Junior", cat: "ООП",
    q: "Що дає ключове слово virtual?",
    a: "`virtual` дозволяє нащадкам перевизначати метод через `override`. Без нього метод у нащадку буде прихований (shadowing), а не перевизначений.\n\n**Можна позначати:** методи, властивості, індексатори, події.\n**Не можна:** статичні члени, конструктори, приватні методи."
  },
  {
    id: "j8", level: "Junior", cat: "ООП",
    q: "Різниця між перевантаженням і перевизначенням методу?",
    a: "**Перевантаження (overloading)** — кілька методів з однаковою назвою, але різними параметрами в одному класі. Вирішується на етапі компіляції.\n\n**Перевизначення (overriding)** — нащадок замінює реалізацію virtual-методу базового класу через `override`. Вирішується у рантаймі (поліморфізм)."
  },
  {
    id: "j9", level: "Junior", cat: "ООП",
    q: "Що таке upcast і downcast?",
    a: "**Upcast** — перетворення до базового типу (завжди безпечне, неявне):\n`Animal a = new Dog();`\n\n**Downcast** — перетворення до похідного типу (може кинути `InvalidCastException`):\n`Dog d = (Dog)a;`\n\nБезпечніше використовувати `as` (повертає null при невдачі) або `is` (перевірка типу з pattern matching)."
  },
  {
    id: "j10", level: "Junior", cat: "ООП",
    q: "Що таке події та делегати? Яка різниця?",
    a: "**Делегат** — тип, що зберігає посилання на метод (функціональний покажчик).\n**Подія** — огортає делегат, дозволяючи лише підписку/відписку ззовні (не можна викликати напряму).\n\n```csharp\ndelegate void Notify(string msg);\nclass Button { public event Notify Clicked; }\n// Підписка:\nbtn.Clicked += msg => Console.Write(msg);\n```\n\nДелегати — для callback, події — для патерну видавець-підписник."
  },
  {
    id: "j11", level: "Junior", cat: "C# Основи",
    q: "Різниця між T[] та List<T>? Що таке колекції?",
    a: "`T[]` — фіксований розмір, швидший доступ по індексу.\n`List<T>` — динамічний розмір, методи Add/Remove/Contains/Sort.\n\n**Основні колекції:** `List<T>`, `Dictionary<K,V>`, `HashSet<T>`, `Queue<T>`, `Stack<T>`.\n\nДля незмінного набору — `T[]`, для динамічного — `List<T>`."
  },
  {
    id: "j12", level: "Junior", cat: "C# Основи",
    q: "Що таке хеш-таблиця і хеш-функція? Колізії в словниках?",
    a: "**Хеш-функція** перетворює ключ у число (індекс). **Хеш-таблиця** — масив, де індекс визначається хеш-функцією.\n\n**Колізія** — два ключі дають однаковий хеш. `Dictionary<K,V>` вирішує колізії через chaining.\n\nСередня складність Get/Set — O(1), у гіршому — O(n). Важливо правильно перевизначати `GetHashCode()` і `Equals()`."
  },
  {
    id: "j13", level: "Junior", cat: "C# Основи",
    q: "Що таке Boxing і Unboxing?",
    a: "**Boxing** — пакування типу-значення (`int`, `struct`) у `object` (на heap):\n`object o = 42;`\n\n**Unboxing** — розпакування назад:\n`int i = (int)o;`\n\nОбидва є дорогими операціями (алокація heap, копіювання). Уникати в циклах. `List<int>` не боксує, `ArrayList` — боксує. Generics вирішують цю проблему."
  },
  {
    id: "j14", level: "Junior", cat: "C# Основи",
    q: "Особливості record і record struct?",
    a: "`record` (C# 9) — незмінний reference-тип з автоматичними `Equals`/`GetHashCode`/`ToString` за значеннями полів, оператором `with` для копіювання з змінами.\n\n`record struct` (C# 10) — те саме, але value-тип (на стеку).\n\nRecord ідеальний для DTO, Value Objects. Основна перевага — value-семантика рівності без ручного коду."
  },
  {
    id: "j15", level: "Junior", cat: "C# Основи",
    q: "Що дає ключове слово static?",
    a: "`static` — член належить типу, а не екземпляру.\n\n**Статичний клас:** всі члени static, не може бути інстанційований, не може наслідувати/бути успадкованим. Використовується для utility-класів (`Math`, `Console`).\n\nСтатичні поля — спільні для всіх екземплярів. Ризик — проблеми з тестуванням і глобальним станом."
  },
  {
    id: "j16", level: "Junior", cat: "C# Основи",
    q: "Що дає ключове слово sealed?",
    a: "`sealed class` — заборона наслідування.\n`sealed override` — заборона подальшого перевизначення методу.\n\n**Використання:** безпека (запобігання зміні поведінки), оптимізація (JIT може девіртуалізувати виклики).\n\nПриклад — `string` є sealed."
  },
  {
    id: "j17", level: "Junior", cat: "C# Основи",
    q: "Різниця між типами значень і типами посилань?",
    a: "**Value types** (`int`, `struct`, `enum`): зберігаються на стеку, копіюються за значенням.\n\n**Reference types** (`class`, `string`, `array`): зберігаються на heap, копіюється посилання.\n\n**Неправильне використання:** очікувати, що зміна копії `List<T>` не вплине на оригінал — вплине, бо обидва вказують на той самий об'єкт."
  },
  {
    id: "j18", level: "Junior", cat: "C# Основи",
    q: "Які типи даних є в C#?",
    a: "**Value types:** `int, long, float, double, decimal, bool, char, byte, sbyte, short, ushort, uint, ulong, struct, enum`\n\n**Reference types:** `string, class, interface, delegate, array, object`\n\n**decimal vs double:** `decimal` — точний (для грошей), `double` — IEEE 754 з округленням.\n\n`string` — незмінний reference-тип з value-семантикою рівності."
  },
  {
    id: "j19", level: "Junior", cat: "C# Основи",
    q: "Різниця між struct та class?",
    a: "**struct:** value-тип, на стеку, копіюється за значенням, не може наслідувати, немає null (якщо не Nullable).\n\n**class:** reference-тип, heap, копіюється посилання, підтримує спадкування.\n\nStruct доцільний для малих незмінних об'єктів (`Point`, `Color`). Великий mutable struct — погана практика."
  },
  {
    id: "j20", level: "Junior", cat: "C# Основи",
    q: "Різниця між стеком і heap?",
    a: "**Стек** — LIFO, швидкий, обмежений розмір (~1MB), автоматичне звільнення при виході зі scope.\n\n**Heap** — довільний доступ, великий, керується GC.\n\nValue types зазвичай на стеку (але якщо є полем class — на heap разом з об'єктом). Stack Overflow — нескінченна рекурсія."
  },
  {
    id: "j21", level: "Junior", cat: "C# Основи",
    q: "Що таке приведення типів? Явне vs неявне?",
    a: "**Неявне** — автоматично, коли немає ризику втрати даних: `int → long`, `float → double`.\n\n**Явне** — потрібна операція каст, є ризик: `(int)3.14` → 3.\n\nМожна визначити власні оператори через `implicit operator` та `explicit operator`. Для reference types — `as` (null при невдачі) і `is`."
  },
  {
    id: "j22", level: "Junior", cat: "C# Основи",
    q: "Як реалізувати Singleton в C#? Переваги й недоліки?",
    a: "```csharp\npublic sealed class Singleton {\n  private static readonly Singleton _instance = new();\n  private Singleton() {}\n  public static Singleton Instance => _instance;\n}\n```\n\n**Переваги:** єдиний екземпляр, глобальний доступ, потокобезпека (static initializer).\n\n**Недоліки:** ускладнює тестування (mock важко), прихована залежність, проблеми з потокобезпекою при неправильній реалізації. У сучасному коді краще DI-контейнер."
  },
  {
    id: "j23", level: "Junior", cat: "C# Основи",
    q: "Що таке LINQ-запити?",
    a: "LINQ (Language Integrated Query) — набір методів розширення для запитів до колекцій (IEnumerable) та БД (IQueryable).\n\n```csharp\nvar evens = numbers.Where(n => n % 2 == 0).Select(n => n * 2);\n// або query syntax:\nvar evens = from n in numbers where n%2==0 select n*2;\n```\n\nВиконується ліниво (deferred execution) для IEnumerable, або транслюється в SQL для IQueryable."
  },
  {
    id: "j24", level: "Junior", cat: "C# Основи",
    q: "First vs FirstOrDefault vs Single vs SingleOrDefault?",
    a: "• `First` — перший елемент, кидає виняток якщо колекція порожня.\n• `FirstOrDefault` — перший або default (null/0), не кидає.\n• `Single` — рівно один елемент, інакше виняток.\n• `SingleOrDefault` — один або default, виняток якщо більше одного.\n\n**Правило:** `Single/SingleOrDefault` коли очікуєте точно один результат (наприклад, по унікальному ID)."
  },
  {
    id: "j25", level: "Junior", cat: "Винятки",
    q: "Що таке винятки? Як обробляти? Власні винятки?",
    a: "Виняток — об'єкт, що описує помилку під час виконання.\n\n```csharp\ntry { /* ризикований код */ }\ncatch (ArgumentNullException ex) { /* специфічна */ }\ncatch (Exception ex) { /* загальна */ }\nfinally { /* завжди виконується */ }\n```\n\n**Власний виняток:**\n```csharp\nclass NotFoundException : Exception {\n  public NotFoundException(string msg) : base(msg) {}\n}\n```\nРекомендація: наслідувати від `Exception`, не `ApplicationException`."
  },
  {
    id: "j26", level: "Junior", cat: "Винятки",
    q: "try/catch/finally? Коли finally не виконується? throw vs throw ex?",
    a: "`finally` **не виконується** при: `Environment.FailFast()`, фатальних помилках CLR, примусовому завершенні процесу.\n\n• `throw` — перекидає виняток зі збереженням оригінального стеку ✅\n• `throw ex` — перекидає, але скидає стек (втрачається місце виникнення) ❌\n• `throw new Exception(msg, ex)` — загортає в новий виняток.\n\nЗавжди використовуйте `throw` без аргументів у catch-блоках."
  },
  {
    id: "j27", level: "Junior", cat: "Синтаксис",
    q: "Що таке умовний оператор і як його використовувати?",
    a: "Три форми: `if/else`, тернарний `condition ? a : b`, `switch`.\n\nЗ C# 8 — switch expression:\n```csharp\nstring grade = score switch {\n  >= 90 => \"A\",\n  >= 80 => \"B\",\n  _ => \"F\"\n};\n```\n\nPattern matching: `if (obj is string s && s.Length > 0)`."
  },
  {
    id: "j28", level: "Junior", cat: "Синтаксис",
    q: "Типи доступу (access modifiers) в C#?",
    a: "• `public` — скрізь.\n• `private` — лише в межах класу (за замовчуванням для членів).\n• `protected` — клас і нащадки.\n• `internal` — в межах збірки (за замовчуванням для класів).\n• `protected internal` — збірка або нащадки.\n• `private protected` (C# 7.2) — нащадки в межах збірки.\n• `file` (C# 11) — лише в межах файлу."
  },
  {
    id: "j29", level: "Junior", cat: "Синтаксис",
    q: "Перевантаження методів, необов'язкові параметри, override vs new?",
    a: "**Overloading** — різні сигнатури: `void Log(string msg)` і `void Log(string msg, bool debug)`.\n\n**Необов'язкові параметри:** `void Log(string msg, bool debug = false)` — один метод в IL.\n\n**override** — поліморфне перевизначення virtual-методу (поведінка залежить від типу *об'єкта*).\n\n**new** — приховує метод базового класу (shadowing), не поліморфне (поведінка залежить від типу *змінної*)."
  },
  {
    id: "j30", level: "Junior", cat: "Синтаксис",
    q: "Що таке namespace і як його використовувати?",
    a: "Простір імен — логічна організація коду, запобігає конфліктам імен.\n\n```csharp\nusing System.Collections.Generic;\nnamespace MyApp.Data.Repositories { ... }\n```\n\nЗ C# 10 — file-scoped namespace:\n```csharp\nnamespace MyApp.Models; // для всього файлу\n```\n\nЗа конвенцією відповідає структурі папок."
  },
  {
    id: "j31", level: "Junior", cat: "Синтаксис",
    q: "CTS, анонімні типи, generics, tuples?",
    a: "**CTS** — єдина система типів .NET, спільна для всіх мов CLR.\n\n**Анонімний тип:** `var p = new { Name = \"Anna\", Age = 25 };` — тільки для читання.\n\n**Generics:** `List<T>` — типобезпечні контейнери без boxing.\n\n**ValueTuple:** `(string Name, int Age) p = (\"Anna\", 25);` — value-тип, named fields, без boxing."
  },
  {
    id: "j32", level: "Junior", cat: "Патерни",
    q: "Що таке SOLID?",
    a: "• **S** — Single Responsibility: клас має одну причину для зміни.\n• **O** — Open/Closed: відкритий для розширення, закритий для модифікації.\n• **L** — Liskov Substitution: нащадок може замінити батька без порушення поведінки.\n• **I** — Interface Segregation: краще кілька специфічних інтерфейсів ніж один великий.\n• **D** — Dependency Inversion: залежити від абстракцій, не від конкретних реалізацій."
  },
  {
    id: "j33", level: "Junior", cat: "Патерни",
    q: "Які програмні шаблони ви знаєте?",
    a: "**Creational:** Singleton, Factory Method, Abstract Factory, Builder, Prototype.\n\n**Structural:** Adapter, Decorator, Facade, Proxy, Composite, Bridge, Flyweight.\n\n**Behavioral:** Observer, Strategy, Command, Chain of Responsibility, Iterator, Mediator, Template Method, State, Visitor.\n\nВ .NET: `IEnumerable` — Iterator, LINQ — Decorator/Pipeline, `HttpClient` — Facade."
  },
  {
    id: "j34", level: "Junior", cat: "Інше",
    q: "Що таке ORM?",
    a: "Object-Relational Mapper — інструмент для роботи з БД через об'єкти C# замість SQL. Таблиці маппляться на класи, рядки на екземпляри.\n\nВ .NET — Entity Framework Core, Dapper (micro-ORM).\n\n**Переваги:** менше boilerplate, типобезпека, міграції.\n**Недоліки:** важко оптимізувати складні запити, N+1 проблема, прихована складність."
  },
  {
    id: "j35", level: "Junior", cat: "Інше",
    q: "Принципи HTTP. Як запит іде від браузера до сервера?",
    a: "HTTP — stateless протокол запит-відповідь. Методи: GET, POST, PUT/PATCH, DELETE.\n\n**Шлях запиту:**\n1. DNS-резолюція домену → IP-адреса\n2. TCP-з'єднання (TLS-рукостискання для HTTPS)\n3. HTTP-запит (заголовки + тіло)\n4. Обробка на сервері\n5. HTTP-відповідь (статус-код + тіло)\n6. Рендеринг браузером\n\n**Статус-коди:** 2xx успіх, 3xx редирект, 4xx помилка клієнта, 5xx помилка сервера."
  },
  {
    id: "j36", level: "Junior", cat: "Тестування",
    q: "Для чого unit-тести?",
    a: "Unit-тест перевіряє ізольовану одиницю коду (метод, клас) з відомим вхідним значенням і очікуваним результатом.\n\n**Призначення:** раннє виявлення помилок, документація поведінки, безпека рефакторингу, специфікація вимог."
  },
  {
    id: "j37", level: "Junior", cat: "Тестування",
    q: "Переваги та недоліки unit-тестів?",
    a: "**Переваги:** швидке виявлення регресій, документація через тести, впевненість при рефакторингу, запуск в CI/CD.\n\n**Недоліки:** не виявляють інтеграційні проблеми, потребують часу на написання, можуть стати brittle при надмірному mocking, false security."
  },
  {
    id: "j38", level: "Junior", cat: "Тестування",
    q: "З яких трьох блоків складається unit-тест?",
    a: "**Arrange** — підготовка: ініціалізація об'єктів, налаштування mock-ів, визначення вхідних даних.\n\n**Act** — виконання: виклик тестованого методу.\n\n**Assert** — перевірка: порівняння результату з очікуваним.\n\nТакож відоме як AAA або Given-When-Then (BDD стиль)."
  },

  // ─── MIDDLE ───────────────────────────────────────────────
  {
    id: "m1", level: "Middle", cat: "Асинхронність",
    q: "Що таке асинхронність? Способи зупинити асинхронний метод?",
    a: "Асинхронність — виконання операцій без блокування потоку. В C# — async/await на основі Task.\n\n**Способи зупинки:**\n• `CancellationToken` — кооперативна відміна: `token.ThrowIfCancellationRequested()`\n• `Task.WhenAny` з timeout task\n• Не плутати із зупинкою — `await Task.Delay` лише вносить паузу."
  },
  {
    id: "m2", level: "Middle", cat: "Асинхронність",
    q: "Як використовувати async/await в C#?",
    a: "`async` — позначає метод як асинхронний, повертає `Task`/`Task<T>`/`ValueTask`.\n`await` — призупиняє виконання методу до завершення Task, не блокуючи поток.\n\nКомпілятор генерує state machine.\n\n⚠️ Не блокувати через `.Result` або `.Wait()` — може призвести до deadlock.\n\n✅ Завжди async до верху (async all the way)."
  },
  {
    id: "m3", level: "Middle", cat: "Асинхронність",
    q: "Що таке багатопотоковість? Реалізація в C#?",
    a: "Кілька потоків виконуються одночасно (або конкурентно).\n\n**В C#:**\n• `Thread` — низькорівнево\n• `ThreadPool` — пул потоків\n• `Task.Run` — для CPU-bound роботи\n• `Parallel.For/ForEach` — паралельні цикли\n\n**Правило:** async/await — для IO-bound, `Task.Run` — для CPU-bound.\n\n**Проблеми:** race condition, deadlock, starvation."
  },
  {
    id: "m4", level: "Middle", cat: "Асинхронність",
    q: "В чому різниця між потоком і процесом?",
    a: "**Процес** — ізольований простір пам'яті, незалежне виконання, власні ресурси.\n\n**Поток** — легший, ділить пам'ять з іншими потоками в межах процесу, швидше перемикання контексту.\n\nПотоки одного процесу можуть читати/писати спільні дані → потрібна синхронізація. Потоки різних процесів — IPC (pipes, sockets)."
  },
  {
    id: "m5", level: "Middle", cat: "Асинхронність",
    q: "Конструкції синхронізації потоків?",
    a: "• `lock` / `Monitor` — mutex для коду\n• `Mutex` — між процесами\n• `SemaphoreSlim` — обмеження кількості одночасних потоків (підтримує async!)\n• `ReaderWriterLockSlim` — багато читачів, один писець\n• `Interlocked` — атомарні операції (`Interlocked.Increment`)\n• `Volatile` — видимість між потоками\n• `ConcurrentDictionary/Queue` — потокобезпечні колекції"
  },
  {
    id: "m6", level: "Middle", cat: "Асинхронність",
    q: "Чи можна використовувати await всередині lock?",
    a: "❌ Ні — компілятор не дозволяє. `lock` — синхронне блокування, а `await` може продовжити виконання на іншому потоці.\n\n✅ Альтернатива — `SemaphoreSlim`:\n\n```csharp\nawait _semaphore.WaitAsync();\ntry { /* критична секція */ }\nfinally { _semaphore.Release(); }\n```"
  },
  {
    id: "m7", level: "Middle", cat: "Асинхронність",
    q: "Що таке дедлок? Як його створити та уникнути?",
    a: "**Deadlock** — два потоки чекають один на одного.\n\nКласика: поток A тримає lock1, чекає lock2; поток B тримає lock2, чекає lock1.\n\n**Уникнення:**\n• Завжди захоплювати locks в одному порядку\n• `Monitor.TryEnter` з timeout\n• Мінімізувати час утримання lock\n• SemaphoreSlim замість lock для async\n• Lock-free структури (Interlocked)"
  },
  {
    id: "m8", level: "Middle", cat: "C# Особливості",
    q: "Що таке рефлексія і як з нею працювати?",
    a: "Reflection — отримання інформації про типи в рантаймі та динамічний виклик членів.\n\n```csharp\nType t = typeof(MyClass);\nvar methods = t.GetMethods();\nvar instance = Activator.CreateInstance(t);\nt.GetMethod(\"Run\").Invoke(instance, null);\n```\n\n**Використання:** DI-контейнери, ORM, серіалізація, атрибути.\n\n⚠️ Повільніше прямих викликів — кешувати через MethodInfo або Expression Trees."
  },
  {
    id: "m9", level: "Middle", cat: "C# Особливості",
    q: "String vs StringBuilder в C#?",
    a: "`string` — незмінний (immutable). Кожна конкатенація створює новий об'єкт на heap.\n\n`StringBuilder` — mutable буфер, ефективний для багатьох змін.\n\n**Правило:**\n• До 3-5 конкатенацій → string interpolation/`+`\n• Більше або в циклі → `StringBuilder`\n• Відома кількість рядків → `string.Join` (одна алокація)"
  },
  {
    id: "m10", level: "Middle", cat: "C# Особливості",
    q: "Різниця між Eager та Lazy Loading?",
    a: "**Eager Loading** — дані завантажуються одразу (`Include` в EF Core). Уникає N+1, але може завантажити зайве.\n\n**Lazy Loading** — завантажуються при першому зверненні (проксі-класи). Зручний, але непередбачуваний, може викликати N+1.\n\n**Explicit Loading:** `context.Entry(e).Reference(x => x.R).Load()` — явний контроль."
  },
  {
    id: "m11", level: "Middle", cat: "C# Особливості",
    q: "Що таке Garbage Collector? Покоління? Коли GC прибирає?",
    a: "GC управляє пам'яттю автоматично. Три покоління:\n• **Gen0** — нові об'єкти, часте збирання (~кілька мс)\n• **Gen1** — пережили один GC\n• **Gen2** — довгоживучі об'єкти\n\n**GC запускається при:** недостатньо пам'яті для Gen0, явному `GC.Collect()`, системному тиску.\n\n**LOH** (Large Object Heap, >85KB) — завжди Gen2, не компактується за замовчуванням."
  },
  {
    id: "m12", level: "Middle", cat: "C# Особливості",
    q: "Чим record відрізняється від class?",
    a: "**Record:** рівність за значеннями полів, автогенерований ToString, оператор `with` для копіювання, деконструкція.\n\n**Class:** рівність за посиланням (якщо не перевизначено).\n\n```csharp\nrecord Person(string Name, int Age);\nvar p1 = new Person(\"Anna\", 25);\nvar p2 = p1 with { Age = 26 }; // копія\nbool eq = p1 == new Person(\"Anna\", 25); // true!\n```"
  },
  {
    id: "m13", level: "Middle", cat: "C# Особливості",
    q: "Extension methods — як реалізувати?",
    a: "Статичний метод у статичному класі, перший параметр — `this T`:\n\n```csharp\npublic static class StringExtensions {\n  public static bool IsNullOrEmpty(this string s)\n    => string.IsNullOrEmpty(s);\n}\n// Використання:\nmyStr.IsNullOrEmpty();\n```\n\nLINQ — повністю на extension methods. Не можуть звертатись до private членів."
  },
  {
    id: "m14", level: "Middle", cat: "Патерни",
    q: "IEnumerable vs IQueryable?",
    a: "**IEnumerable<T>** — виконання в пам'яті (LINQ to Objects). Матеріалізується поступово.\n\n**IQueryable<T>** — виразне дерево (Expression Tree) транслюється в SQL (EF Core). Виконується в БД.\n\n⚠️ Якщо викликати `AsEnumerable()` після IQueryable — решта фільтрів виконується в пам'яті, а не в БД!"
  },
  {
    id: "m15", level: "Middle", cat: "Патерни",
    q: "Що таке Dependency Injection і навіщо?",
    a: "DI — передача залежностей в клас ззовні замість їх створення всередині.\n\n```csharp\nclass OrderService {\n  private readonly IEmailSender _email;\n  public OrderService(IEmailSender email) => _email = email;\n}\n```\n\n**Переваги:** слабке зв'язування, тестованість (mock-и), дотримання DIP.\n\n**Lifetime:** `Singleton`, `Scoped` (на запит), `Transient` (щоразу новий)."
  },
  {
    id: "m16", level: "Middle", cat: "Патерни",
    q: "У чому різниця між MVC та MVP?",
    a: "**MVC:** Controller отримує запит, оновлює Model, обирає View. View і Model можуть взаємодіяти. Для веб.\n\n**MVP:** Presenter — посередник між View і Model, View пасивне (всі дії через Presenter). Для Windows Forms/WPF.\n\n**MVVM:** ViewModel з data binding до View, команди. Для WPF/MAUI/мобільних."
  },
  {
    id: "m17", level: "Middle", cat: "Пам'ять",
    q: "Управління пам'яттю в .NET Core. Керовані vs некеровані ресурси?",
    a: "**Керовані ресурси** — об'єкти в heap .NET, управляються GC автоматично.\n\n**Некеровані** — файлові дескриптори, мережеві з'єднання, COM-об'єкти — потребують явного звільнення.\n\n`IDisposable`/`using` — для детермінованого звільнення:\n```csharp\nusing var file = new FileStream(...);\n// автоматично Dispose() при виході\n```\n`SafeHandle` — обгортки для некерованих ресурсів із finalizer."
  },
  {
    id: "m18", level: "Middle", cat: "Пам'ять",
    q: "Чи можливі витоки пам'яті в .NET?",
    a: "✅ Так, можливі.\n\n**Причини:**\n• Підписка на події без відписки (event handler leak)\n• Статичні колекції що ростуть\n• Кеш без eviction\n• Неправильна реалізація `IDisposable`\n• Захоплення змінних у closure\n• Timer без Dispose\n\n**Інструменти:** dotMemory, PerfView, VS Memory Profiler, `dotnet-dump`."
  },
  {
    id: "m19", level: "Middle", cat: "БД",
    q: "Рівні ізоляції транзакцій та артефакти?",
    a: "• **Read Uncommitted** — брудне читання (dirty read)\n• **Read Committed** (SQL Server default) — немає dirty read, є non-repeatable read\n• **Repeatable Read** — немає non-repeatable, є phantom reads\n• **Serializable** — повна ізоляція, найповільніша\n• **Snapshot** — версіонування рядків, читання без блокування\n\n**Артефакти:** dirty read, non-repeatable read, phantom read, lost update."
  },
  {
    id: "m20", level: "Middle", cat: "EF Core",
    q: "Основні особливості Entity Framework Core?",
    a: "• Code-First та Database-First підходи\n• `DbContext` — Unit of Work + Identity Map\n• Change Tracking — відстеження змін\n• Migrations — версіонування схеми БД\n• Lazy/Eager/Explicit Loading\n• LINQ-запити транслюються в SQL\n• Підтримка: SQL Server, PostgreSQL (Npgsql), SQLite, MySQL\n\n`AsNoTracking()` для read-only запитів — значно швидше."
  },
  {
    id: "m21", level: "Middle", cat: "EF Core",
    q: "Як обробляти DbUpdateConcurrencyException?",
    a: "При оптимістичному concurrency EF порівнює RowVersion/ConcurrencyToken. При конфлікті кидає `DbUpdateConcurrencyException`.\n\n**Стратегії:**\n• **Client wins** — зберегти значення клієнта\n• **Store wins** — перезаписати з БД\n• **Custom merge** — ручне злиття\n\nОбробка через `entry.OriginalValues.SetValues` та повтор `SaveChanges`."
  },
  {
    id: "m22", level: "Middle", cat: "Event Driven",
    q: "Які брокери повідомлень ви знаєте?",
    a: "• **RabbitMQ** — AMQP, exchanges+queues, push-модель, routing\n• **Apache Kafka** — log-based streaming, retention, consumer groups, replay\n• **AWS SQS** — хмарна черга, at-least-once delivery\n• **Azure Service Bus** — queues + topics/subscriptions, sessions\n• **NATS** — легкий, pub/sub\n\n**Вибір:** залежить від throughput, delivery guarantees, необхідності replay, хмара vs self-hosted."
  },
  {
    id: "m23", level: "Middle", cat: "Event Driven",
    q: "Що таке Dead Letter Queue?",
    a: "DLQ — спеціальна черга для повідомлень, що не вдалося обробити (після N спроб, expired TTL, явний reject/nack).\n\nДозволяє аналізувати проблемні повідомлення без їх втрати.\n\n**Важливо:** моніторити DLQ, мати процес переобробки або ручного аналізу."
  },
  {
    id: "m24", level: "Middle", cat: "Web",
    q: "Що таке JWT-токен і чим відрізняється від bearer-токена?",
    a: "**JWT** (JSON Web Token) — стандарт токену: `header.payload.signature`, self-contained (несе claims).\n\n**Bearer** — схема авторизації: `Authorization: Bearer <token>`.\n\nJWT часто використовується як bearer-токен, але bearer може бути будь-яким токеном (opaque).\n\n⚠️ JWT stateless (не потребує БД перевірки), але не можна відкликати до закінчення терміну."
  },
  {
    id: "m25", level: "Middle", cat: "Web",
    q: "Як написати свій Middleware в ASP.NET Core?",
    a: "```csharp\npublic class TimingMiddleware {\n  private readonly RequestDelegate _next;\n  public TimingMiddleware(RequestDelegate next) => _next = next;\n\n  public async Task InvokeAsync(HttpContext ctx) {\n    var sw = Stopwatch.StartNew();\n    await _next(ctx);\n    Console.WriteLine($\"{sw.ElapsedMilliseconds}ms\");\n  }\n}\n// Реєстрація:\napp.UseMiddleware<TimingMiddleware>();\n```\nПорядок реєстрації middleware важливий."
  },
  {
    id: "m26", level: "Middle", cat: "Web",
    q: "Що таке Minimal API?",
    a: "Minimal API (ASP.NET Core 6+) — спрощений спосіб визначення ендпоінтів без контролерів:\n\n```csharp\napp.MapGet(\"/users/{id}\", async (int id, IUserService svc)\n  => await svc.GetById(id));\n```\n\n**Переваги:** менше boilerplate, швидший startup, відмінно для мікросервісів.\n\n**Недоліки:** менше вбудованих можливостей (filters, versioning) порівняно з Controller-based API."
  },

  // ─── SENIOR ───────────────────────────────────────────────
  {
    id: "s1", level: "Senior", cat: "Просунутий C#",
    q: "Як працює async/await детально? Чому не варто async void?",
    a: "async/await компілюється в **state machine**. При `await`: якщо Task не завершений — метод повертає незавершений Task, реєструє continuation. Коли Task завершується — continuation виконується (на SynchronizationContext або ThreadPool).\n\n**async void:**\n• Виняток не можна перехопити через await\n• Не можна дочекатись завершення (`await` не компілюється)\n• Тільки для event handlers де підпис зафіксований (`void Button_Click`)"
  },
  {
    id: "s2", level: "Senior", cat: "Просунутий C#",
    q: "Що таке Expression Tree?",
    a: "Дерево виразів — представлення коду як структури даних (AST).\n\n```csharp\nExpression<Func<int,int>> expr = x => x * 2;\n// не компілюється в IL — це дерево вузлів:\n// BinaryExpression(ParameterExpression, ConstantExpression)\n```\n\n**Використання:** IQueryable транслює LINQ у SQL через Expression Trees, dynamic query builders, ORM mappers.\n\n`Compile()` перетворює Expression у Func."
  },
  {
    id: "s3", level: "Senior", cat: "Просунутий C#",
    q: "Що таке Race Condition?",
    a: "Race condition — результат залежить від порядку/часу виконання потоків.\n\n**Приклад:** два потоки читають `Count=5`, обидва додають 1, обидва записують 6 замість 7.\n\n**Вирішення:**\n• `lock` / `Monitor`\n• `Interlocked.Increment`\n• `ConcurrentDictionary`\n• Immutable state\n\n**Виявлення:** Helgrind, Thread Sanitizer, стрес-тести з `Task.Run` × N."
  },
  {
    id: "s4", level: "Senior", cat: "Просунутий C#",
    q: "Що відбувається в методі Equals?",
    a: "`object.Equals()` за замовчуванням:\n• Reference types — порівняння посилань\n• Value types — порівняння значень (через reflection)\n\n**Важливо:** рівні об'єкти МАЮТЬ мати однаковий `GetHashCode()`. При перевизначенні `Equals` — обов'язково перевизначати `GetHashCode`.\n\n`==` для class — порівняння посилань (якщо не перевизначено).\n\n`record` автоматично генерує Equals по значеннях всіх полів."
  },
  {
    id: "s5", level: "Senior", cat: "Просунутий C#",
    q: "Що таке контекст синхронізації та ConfigureAwait(false)?",
    a: "`SynchronizationContext` — механізм продовження async у певному потоці (UI thread в WinForms/WPF).\n\n`ConfigureAwait(false)` — продовжити на будь-якому потоці ThreadPool, ігнорувати контекст.\n\n✅ В **бібліотечному** коді завжди `ConfigureAwait(false)` — запобігає deadlock при виклику з UI.\n\nВ ASP.NET Core немає SynchronizationContext за замовчуванням, але практика залишається корисною."
  },
  {
    id: "s6", level: "Senior", cat: "Просунутий C#",
    q: "Semaphore vs SemaphoreSlim?",
    a: "**Semaphore** — системний (kernel-level), підтримує named semaphores між процесами, важчий, блокуючий.\n\n**SemaphoreSlim** — user-mode, тільки в межах процесу, підтримує `WaitAsync()` для async/await, набагато легший.\n\n✅ Завжди обирати `SemaphoreSlim` якщо не потрібна міжпроцесна синхронізація."
  },
  {
    id: "s7", level: "Senior", cat: "Просунутий C#",
    q: "Як працює LINQ Zip та Aggregate?",
    a: "**Zip** — об'єднує дві послідовності попарно:\n```csharp\n[1,2,3].Zip([\"a\",\"b\",\"c\"]) // → [(1,\"a\"),(2,\"b\"),(3,\"c\")]\n```\n\n**Aggregate** — fold/reduce, акумулює результат:\n```csharp\nnums.Aggregate((acc, x) => acc + x) // сума\nnums.Aggregate(1, (acc, x) => acc * x) // добуток з seed\nnums.Aggregate(seed, func, resultSelector) // 3 параметри\n```"
  },
  {
    id: "s8", level: "Senior", cat: "Просунутий C#",
    q: "Default interface implementation — коли потрібне? Гарна практика?",
    a: "Default implementation (C# 8) — метод з тілом в інтерфейсі.\n\n**Сценарій:** еволюція API без зламу всіх реалізацій (backward compatibility при додаванні методів).\n\n**Думка:** суперечливе. ✅ Плюс — версіонування без breaking change. ❌ Мінус — розмиває межу між interface та abstract class, ускладнює розуміння, diamond problem.\n\nКраще уникати для нового коду."
  },
  {
    id: "s9", level: "Senior", cat: "Event Driven",
    q: "Найпоширеніші проблеми event-driven систем?",
    a: "• **Eventual consistency** — дані тимчасово неузгоджені\n• **Дублювання повідомлень** — at-least-once delivery вимагає idempotency\n• **Ordering** — не гарантований між партиціями\n• **Schema evolution** — зміна формату подій\n• **Складна трасування** — запит розбивається на потік подій\n• **Dead letter queue** — потрібен моніторинг\n• **Compensating transactions** — замість rollback"
  },
  {
    id: "s10", level: "Senior", cat: "Event Driven",
    q: "Outbox-патерн?",
    a: "Вирішує проблему атомарності: збереження події у таблицю `outbox` в **тій самій транзакції** що й бізнес-дані.\n\nОкремий процес (outbox processor) читає таблицю і публікує події в брокер, позначає як відправлені.\n\n**Гарантує:** at-least-once delivery навіть при падінні після commit БД.\n\n**Реалізації:** MassTransit Outbox, NServiceBus Outbox, власна реалізація."
  },
  {
    id: "s11", level: "Senior", cat: "Мікросервіси",
    q: "Як забезпечити транзакційність у розподілених системах?",
    a: "Немає розподілених ACID транзакцій без компромісів.\n\n**Підходи:**\n• **Saga** — ланцюг локальних транзакцій з компенсуючими (хореографія або оркестрація)\n• **2PC** (Two-Phase Commit) — координатор, але блокуючий і крихкий\n• **Outbox** — атомарність публікації подій\n• **Idempotency** — повторна обробка без побічних ефектів\n\n✅ Eventual consistency — прийняти як норму."
  },
  {
    id: "s12", level: "Senior", cat: "Мікросервіси",
    q: "Circuit Breaker патерн?",
    a: "Запобігає каскадним відмовам.\n\n**Стани:**\n• **Closed** — нормальна робота\n• **Open** — помилки > threshold → відразу fail fast (не чекати timeout)\n• **Half-Open** — тестовий запит — чи відновився сервіс?\n\n**В .NET:** Polly:\n```csharp\nPolicy.Handle<HttpRequestException>()\n  .CircuitBreakerAsync(3, TimeSpan.FromSeconds(30));\n```"
  },
  {
    id: "s13", level: "Senior", cat: "Мікросервіси",
    q: "CQRS vs CQS? Коли потрібно?",
    a: "**CQS** (Command Query Separation) — метод або змінює стан, або повертає дані, ніколи обидва.\n\n**CQRS** — на рівні архітектури: окремі моделі (класи, навіть БД) для читання і запису.\n\n**Коли потрібно:** різні вимоги до масштабування reads vs writes, складні read-моделі, Event Sourcing.\n\n❌ Не потрібно для простих CRUD — додає суттєву складність."
  },
  {
    id: "s14", level: "Senior", cat: "Мікросервіси",
    q: "Saga: хореографія та оркестрація?",
    a: "**Хореографія:** кожен сервіс реагує на події і публікує свої. Немає центрального координатора.\n✅ Слабке зв'язування. ❌ Складно відстежити flow.\n\n**Оркестрація:** центральний Saga Orchestrator надсилає команди і очікує відповіді.\n✅ Легше відстежити. ❌ Orchestrator — потенційна точка відмови.\n\nВибір залежить від складності та розміру команди."
  },
  {
    id: "s15", level: "Senior", cat: "Мікросервіси",
    q: "Kafka та Data Streaming — базові концепції?",
    a: "Kafka — розподілений append-only log.\n\n**Концепції:**\n• **Topic** → **Partitions** → **Offsets**\n• Producer пише → Broker → Consumer Group\n• Один consumer на partition в межах group\n• **Retention:** зберігає повідомлення N днів → replay\n• **Consumer Group** — горизонтальне масштабування\n\n**Ключові властивості:** throughput (M/s), ordering (в межах partition), exactly-once semantics."
  },
  {
    id: "s16", level: "Senior", cat: "Мікросервіси",
    q: "Kubernetes: pod, deployment, service, Ingress?",
    a: "• **Pod** — мінімальна одиниця розгортання, 1+ контейнерів, спільна мережа/storage\n• **Deployment** — декларативне управління pods (rolling update, rollback, scaling)\n• **Service** — стабільний endpoint для набору pods (ClusterIP, NodePort, LoadBalancer)\n• **Ingress** — HTTP/HTTPS роутінг ззовні до Services (rules за host/path)\n\nIngress потребує Ingress Controller (nginx, traefik, AWS ALB)."
  },
  {
    id: "s17", level: "Senior", cat: "Кешування",
    q: "Типи кешування — переваги та недоліки?",
    a: "• **In-Memory** (MemoryCache) — швидкий, локальний, втрачається при рестарті\n• **Distributed** (Redis, Memcached) — спільний для інстанцій, повільніший\n• **CDN** — статичні ресурси, близько до користувача\n• **Browser cache** — HTTP headers (Cache-Control)\n• **DB query cache** — вбудований в СУБД\n\n**Проблеми:** stale data, cache invalidation, thundering herd."
  },
  {
    id: "s18", level: "Senior", cat: "Кешування",
    q: "Стратегії кешування?",
    a: "• **Cache-Aside** (Lazy Loading) — читати з кешу, miss → з БД → в кеш *(найпоширеніша)*\n• **Write-Through** — запис одночасно в кеш і БД\n• **Write-Behind** — спочатку в кеш, асинхронно в БД\n• **Read-Through** — кеш сам завантажує з БД\n• **Refresh-Ahead** — передчасне оновлення популярних ключів\n\n**Інвалідація** — найскладніша частина кешування."
  },
  {
    id: "s19", level: "Senior", cat: "БД Senior",
    q: "Типи індексів та відмінності?",
    a: "• **Clustered** — фізичне сортування таблиці по ключу (1 на таблицю, за замовчуванням PK)\n• **Non-clustered** — окрема структура з вказівниками на рядки\n• **Covering index** — включає всі колонки запиту (немає key lookup)\n• **Composite** — кілька колонок (порядок колонок важливий!)\n• **Filtered** — індекс на підмножині рядків\n• **Columnstore** — для аналітики (column-oriented)\n• **Full-text** — пошук по тексту\n\n↑ читання, ↓ запис."
  },
  {
    id: "s20", level: "Senior", cat: "БД Senior",
    q: "NoSQL vs SQL — коли що використовувати?",
    a: "**SQL (PostgreSQL, SQL Server):** ACID транзакції, складні JOIN-запити, нормалізовані дані, звітність.\n\n**Document (MongoDB):** гнучка схема, вкладені документи, frequent schema changes.\n\n**Key-Value (Redis):** кешування, сесії, лічильники.\n\n**Column-family (Cassandra):** write-heavy, time-series, географічний розподіл.\n\n**Graph (Neo4j):** відносини, рекомендації, соціальні графи.\n\n✅ Якщо не знаєте — PostgreSQL."
  },
  {
    id: "s21", level: "Senior", cat: "БД Senior",
    q: "Шардинг і реплікація?",
    a: "**Реплікація:** копії даних на кількох вузлах.\n• Primary-Replica: write → primary, read → replicas\n• Підвищує доступність та read throughput\n\n**Шардинг:** горизонтальний поділ даних між вузлами по shard key.\n• Підвищує write throughput та ємність\n• Складність: cross-shard queries, resharding, hotspot\n\nЧасто комбінують: шардинг + реплікація кожного шарда."
  },
  {
    id: "s22", level: "Senior", cat: "Безпека",
    q: "OWASP Top 10 вразливості?",
    a: "1. **Injection** (SQL, Command, LDAP)\n2. **Broken Authentication**\n3. **Sensitive Data Exposure**\n4. **XML External Entities (XXE)**\n5. **Broken Access Control**\n6. **Security Misconfiguration**\n7. **XSS** (Cross-Site Scripting)\n8. **Insecure Deserialization**\n9. **Vulnerable Components**\n10. **Insufficient Logging & Monitoring**\n\nДодатково: CSRF, SSRF, Race Conditions, Path Traversal."
  },
  {
    id: "s23", level: "Senior", cat: "Безпека",
    q: "Де зберігати авторизаційний токен у браузері?",
    a: "✅ **httpOnly Cookie** — кращий варіант:\n• Недоступний через JS (захист від XSS)\n• Надсилається автоматично\n• Потребує CSRF захисту (SameSite=Strict/Lax + CSRF token)\n\n⚠️ **localStorage** — вразливий до XSS, але зручний для SPA без cookies.\n\n**sessionStorage** — очищається при закритті вкладки.\n\n**Рекомендація:** `httpOnly; Secure; SameSite=Lax`"
  },
  {
    id: "s24", level: "Senior", cat: "Логування",
    q: "Як відстежувати один запит у мікросервісах?",
    a: "**Distributed Tracing + Correlation ID:**\n\n1. Генерувати або передавати TraceId/CorrelationId\n2. Передавати у HTTP заголовках (`X-Correlation-Id`, `traceparent` W3C)\n3. Middleware додає до ILogger scope\n4. Кожен log-запис містить TraceId\n\n**Інструменти:** OpenTelemetry, Jaeger, Zipkin, Elastic APM, Datadog APM.\n\n**Structured logging** (Serilog/NLog) з TraceId → пошук в Kibana/Seq."
  },
  {
    id: "s25", level: "Senior", cat: "Логування",
    q: "Memory leak у сервісі — як знайти?",
    a: "1. Спостерігати ріст пам'яті через метрики (`dotnet-counters monitor`)\n2. Зробити heap dump: `dotnet-dump collect -p <pid>`\n3. Аналіз: `dotnet-dump analyze <dump>` → `dumpheap -stat`\n4. Порівняти кількість об'єктів в часі\n\n**Інструменти:**\n• dotMemory (JetBrains)\n• PerfView (Microsoft)\n• Visual Studio Diagnostic Tools\n• `dotnet-gcdump`"
  },
  {
    id: "s26", level: "Senior", cat: "Cloud",
    q: "5-10 хмарних сервісів?",
    a: "• **Compute:** EC2 / Azure VM / GCE\n• **Serverless:** Lambda / Azure Functions\n• **Containers:** ECS / AKS / GKE\n• **Storage:** S3 / Blob Storage / GCS\n• **Database:** RDS / Azure SQL / Cloud SQL\n• **Cache:** ElastiCache / Azure Cache for Redis\n• **Queue:** SQS / Service Bus / Cloud Pub/Sub\n• **CDN:** CloudFront / Azure CDN\n• **API Gateway:** AWS API GW / Azure APIM\n• **Monitoring:** CloudWatch / Azure Monitor"
  },
  {
    id: "s27", level: "Senior", cat: "Cloud",
    q: "Cloud Functions (Lambdas) — що це?",
    a: "Serverless compute: код виконується у відповідь на подію (HTTP запит, S3 upload, SQS message). Не потрібно управляти сервером.\n\n**Переваги:** масштабується до 0, pay-per-execution, zero ops.\n\n**Обмеження:** cold start, timeout (15 хв AWS), розмір пакету, stateless.\n\n**Ідеально для:** event-driven, intermittent workloads, ETL, webhooks."
  }
];

export const CATEGORIES = [...new Set(QA.map(q => q.cat))];
export const LEVELS = ["Junior", "Middle", "Senior"];
