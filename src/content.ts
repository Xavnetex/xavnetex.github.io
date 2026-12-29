export const github = "https://github.com/Xavnetex";
export const email = "haktanyurur0044@gmail.com";
export const bio = [
  "I'm Haktan Yürür, a 20-year-old Computer Programming student at İzmir University of Economics. I'm passionate about backend development, cybersecurity, and understanding how software systems work behind the scenes. My goal is to build secure, reliable, and maintainable applications while continuously improving my technical skills.",
  "Ben Haktan Yürür. İzmir Ekonomi Üniversitesi Bilgisayar Programcılığı bölümünde eğitim alan, backend geliştirme ve siber güvenlik alanlarına ilgi duyan bir yazılım öğrencisiyim. Güvenli, sürdürülebilir ve güvenilir yazılım sistemleri geliştirmeyi hedefliyorum.",
];
export const timeline = [
  [
    "Education",
    "Eğitim",
    "Computer Programming at İzmir University of Economics, İzmir, Türkiye.",
    "İzmir Ekonomi Üniversitesi, Bilgisayar Programcılığı. İzmir, Türkiye.",
  ],
  [
    "Current interests",
    "Şu anki ilgi alanlarım",
    "I like tracing a request from the browser to the database and exploring where each security check belongs.",
    "Bir isteğin tarayıcıdan veritabanına uzanan yolculuğunu ve her aşamada gereken güvenlik kontrollerini inceliyorum.",
  ],
  [
    "Looking ahead",
    "Hedefim",
    "My goal is to write backend services that other developers can understand, test and maintain.",
    "Diğer geliştiricilerin anlayabileceği, test edebileceği ve sürdürebileceği backend servisleri yazmayı hedefliyorum.",
  ],
];
export const categories = [
  ["Backend", "Backend"],
  ["Frontend", "Frontend"],
  ["Build & development tools", "Derleme ve geliştirme araçları"],
  ["Database", "Veritabanı"],
];
export const tech: [string, number, string, string][] = [
  [
    "C#",
    0,
    "Build typed services and model application logic with .NET.",
    " .NET ile servis geliştirme ve uygulama mantığını modelleme.",
  ],
  [
    "Java",
    0,
    "Organize server applications using classes and interfaces.",
    "Sınıflar ve arayüzlerle sunucu uygulamaları geliştirme.",
  ],
  [
    "PHP",
    0,
    "Process forms and handle requests on the server.",
    "Sunucuda form verilerini ve HTTP isteklerini işleme.",
  ],
  [
    "Python",
    0,
    "Automate tasks and transform data with scripts.",
    "Betiklerle görevleri otomatikleştirme ve verileri dönüştürme.",
  ],
  [
    "HTML5",
    1,
    "Give web pages a meaningful, accessible structure.",
    "Web sayfaları için anlamlı ve erişilebilir bir yapı kurma.",
  ],
  [
    "CSS3",
    1,
    "Adapt page layouts and motion to different screens.",
    "Sayfa düzenini ve animasyonları farklı ekranlara uyarlama.",
  ],
  [
    "JavaScript",
    1,
    "Handle browser events and fetch data from APIs.",
    "Tarayıcı olaylarını yönetme ve API üzerinden veri alma.",
  ],
  [
    "React",
    1,
    "Build interactive interfaces from reusable components.",
    "Yeniden kullanılabilir bileşenlerle etkileşimli arayüzler geliştirme.",
  ],
  [
    "Maven",
    2,
    "Manage Java dependencies, tests and builds.",
    "Java projelerinde bağımlılıkları, testleri ve derlemeleri yönetme.",
  ],
  [
    "Git",
    2,
    "Track changes and work on features in separate branches.",
    "Değişiklikleri takip etme ve ayrı dallarda özellik geliştirme.",
  ],
  [
    "GitHub",
    2,
    "Host repositories and review changes together.",
    "Kod depolarını barındırma ve değişiklikleri birlikte inceleme.",
  ],
  [
    "SQL Server",
    3,
    "Store relational data and query it with T-SQL in Microsoft SQL Server.",
    "Microsoft SQL Server ile ilişkisel verileri saklama ve T-SQL sorguları yazma.",
  ],
];
export const steps = [
  [
    "Client",
    "İstemci",
    "The browser requests the signed-in user’s profile.",
    "Tarayıcı, oturum açan kullanıcının profilini ister.",
  ],
  [
    "API",
    "API",
    "The API routes GET /me to the profile handler.",
    "API, GET /me isteğini profil işleyicisine yönlendirir.",
  ],
  [
    "Authentication",
    "Kimlik doğrulama",
    "The server validates the session and identifies the user.",
    "Sunucu oturumu doğrular ve kullanıcıyı belirler.",
  ],
  [
    "Business Logic",
    "İş mantığı",
    "The service checks access and selects the permitted profile fields.",
    "Servis erişim iznini kontrol eder ve görüntülenebilecek profil alanlarını seçer.",
  ],
  [
    "Database",
    "Veritabanı",
    "A parameterized query reads the record for the verified user ID.",
    "Parametreli sorgu, doğrulanmış kullanıcı kimliğine ait kaydı okur.",
  ],
  [
    "Response",
    "Yanıt",
    "The API returns the allowed fields as JSON to the browser.",
    "API izin verilen alanları JSON biçiminde tarayıcıya gönderir.",
  ],
];
export const principles = [
  [
    "Secure Authentication",
    "Güvenli kimlik doğrulama",
    "Verify identity before opening a session. Add a second factor for sensitive accounts.",
    "Oturum açmadan önce kimliği doğrula. Hassas hesaplarda ikinci bir faktör kullan.",
  ],
  [
    "Encryption",
    "Şifreleme",
    "Protect data in transit with TLS and keep encryption keys separate from stored data.",
    "Aktarımda TLS kullan ve şifreleme anahtarlarını saklanan verilerden ayrı tut.",
  ],
  [
    "Access Control",
    "Erişim kontrolü",
    "Check permissions on the server for each resource and action.",
    "Her kaynak ve işlem için sunucu tarafında izinleri denetle.",
  ],
  [
    "Data Protection",
    "Veri koruma",
    "Collect only necessary data and verify its integrity before use.",
    "Yalnızca gerekli verileri topla ve kullanmadan önce bütünlüğünü doğrula.",
  ],
  [
    "Secure Coding",
    "Güvenli kodlama",
    "Validate input at system boundaries and use parameterized queries.",
    "Girdileri sistem sınırlarında doğrula ve parametreli sorgular kullan.",
  ],
  [
    "OWASP Principles",
    "OWASP ilkeleri",
    "Use the OWASP Top 10 to guide reviews of common web application risks.",
    "Yaygın web uygulaması risklerini incelerken OWASP Top 10 listesinden yararlan.",
  ],
  [
    "Security Awareness",
    "Güvenlik farkındalığı",
    "Review changes for exposed secrets and sensitive information in logs.",
    "Değişiklikleri incelerken açığa çıkan anahtarları ve günlüklere yazılan hassas verileri kontrol et.",
  ],
];
