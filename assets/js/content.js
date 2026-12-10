/* ==========================================================================
   PORTFOLYO İÇERİĞİ — Siteyi güncellemek için yalnızca bu dosyayı düzenle.
   --------------------------------------------------------------------------
   • Her metin { tr: "...", en: "..." } biçimindedir. İngilizcesini boş
     bırakırsan Türkçesi gösterilir.
   • [Köşeli parantez] içindeki metinler doldurulmamış alanlardır; sitede
     pembe kesikli çerçeveyle işaretlenir.
   • Yeni proje / sertifika / yazı eklemek için ilgili listedeki bir bloğu
     kopyala, virgülle ayırarak altına yapıştır ve düzenle.
   ========================================================================== */

window.PORTFOLIO = {
  site: {
    url: "https://ecegunesdag.vercel.app",
    defaultLang: "tr"
  },

  /* ---------------- KİŞİSEL BİLGİLER ---------------- */
  person: {
    name: "Ecegüneş Dağ",
    mark: "EGD",                                   // Logo / marka kısaltması
    role: { tr: "Yazılım mühendisliği öğrencisi", en: "Software engineering student" },
    photo: "",                                     // Örn: "assets/img/profil.jpg" — boşsa EGD monogramı görünür
    status: { tr: "Staja açığım", en: "Open to internships" },   // Göstermek istemezsen: status: null
    lead: {
      tr: "İstanbul Gedik Üniversitesi'nde yazılım mühendisliği öğrencisiyim. Analitik düşünme ve çözüm odaklı yaklaşımımla, yapay zekâ destekli platformlardan web panellerine kadar fikirleri çalışan ürünlere dönüştürüyorum.",
      en: "I'm a software engineering student at Istanbul Gedik University. With analytical thinking and a solution-driven mindset, I turn ideas into working products — from AI-powered platforms to web dashboards."
    },
    about: [
      {
        tr: "Merhaba! Ben Ecegüneş Dağ; İstanbul Gedik Üniversitesi'nde yazılım mühendisliği 3. sınıf öğrencisiyim. Kendimi sürekli geliştirmeye odaklanıyor, yeni teknolojilere hızla uyum sağlıyor ve öğrendiklerimi gerçek projelere dönüştürmeyi önemsiyorum.",
        en: "Hi! I'm Ecegüneş Dağ, a third-year software engineering student at Istanbul Gedik University. I focus on constant self-improvement, adapt quickly to new technologies and care about turning what I learn into real projects."
      },
      {
        tr: "Laravel öğrenirken geliştirdiğim görev takip panelinden, TEKNOFEST 2026'da 5. olan yapay zekâ destekli bankacılık analiz platformu Anatolia AI'da yer almaya kadar farklı ölçeklerde ürünler üzerinde çalıştım. ACM ve HSD Gedik topluluklarındaki liderlik rollerimle organizasyon becerilerimi teknik yetkinliklerimle harmanlıyorum.",
        en: "I've worked on products of different scales — from a task-tracking panel I built while learning Laravel to contributing to Anatolia AI, an AI-powered banking analysis platform that placed 5th at TEKNOFEST 2026. Through leadership roles in the ACM and HSD Gedik communities, I combine organizational skills with technical ones."
      }
    ],
    focus: { tr: "Yapay zekâ destekli web uygulamaları (NLP, RAG) ve full-stack geliştirme", en: "AI-powered web applications (NLP, RAG) and full-stack development" },
    facts: [
      { icon: "map-pin", text: { tr: "İstanbul, Türkiye", en: "Istanbul, Türkiye" } },
      { icon: "graduation-cap", text: { tr: "İstanbul Gedik Üniversitesi · 3. sınıf", en: "Istanbul Gedik University · 3rd year" } },
      { icon: "chart-no-axes-column", text: { tr: "GPA 3.29 / 4.00", en: "GPA 3.29 / 4.00" } },
      { icon: "languages", text: { tr: "Türkçe (ana dil), İngilizce (A2)", en: "Turkish (native), English (A2)" } }
    ],
    code: [
      ["const", "ece", "{"],
      ["role", "'software engineer'"],
      ["stack", "['Laravel', 'Next.js', 'Python']"],
      ["teknofest", "'2026 · 5th'"],
      ["curiosity", "true"]
    ],
    // CV dosyası. İngilizce CV hazırlarsan assets/cv/ klasörüne koyup en: satırını değiştir.
    cv: { tr: "assets/cv/Ecegunes-Dag-CV.pdf", en: "assets/cv/Ecegunes-Dag-CV.pdf" }
  },

  /* ---------------- İLETİŞİM ---------------- */
  contact: [
    { icon: "mail", label: "ecegunesd@gmail.com", href: "mailto:ecegunesd@gmail.com" },
    { icon: "github", label: "github.com/gunesdg", href: "https://github.com/gunesdg" },
    { icon: "linkedin", label: "linkedin.com/in/ecegunesdag", href: "https://www.linkedin.com/in/ecegunesdag" }
  ],

  /* ---------------- EĞİTİM ---------------- */
  education: [
    {
      date: { tr: "2024 — Devam ediyor", en: "2024 — Present" },
      title: { tr: "Yazılım Mühendisliği (Lisans) · İstanbul Gedik Üniversitesi", en: "Software Engineering (BSc) · Istanbul Gedik University" },
      text: { tr: "3. sınıf · GPA 3.29 / 4.00", en: "3rd year · GPA 3.29 / 4.00" },
      tags: []
    },
    {
      date: { tr: "2025 — 2026", en: "2025 — 2026" },
      title: { tr: "Veri Analizi Okulu · YÖK", en: "Data Analysis School · Council of Higher Education (YÖK)" },
      text: { tr: "Ana dal: Yapay Zekâ ve Makine Öğrenmesi · Yan dal: Hesaplamalı Sosyal Bilimler. Marmara Üniversitesi (NSA), Boğaziçi, ODTÜ ve İTÜ iş birliğiyle.", en: "Major: AI & Machine Learning · Minor: Computational Social Science. In collaboration with Marmara University (NSA), Boğaziçi, METU and ITU." },
      tags: []
    },
    {
      date: { tr: "2020 — 2024", en: "2020 — 2024" },
      title: { tr: "Türk Kızılayı Kartal Anadolu Lisesi", en: "Türk Kızılayı Kartal Anatolian High School" },
      text: "",
      tags: []
    }
  ],

  /* ---------------- DENEYİM ---------------- */
  experience: [
    {
      date: { tr: "2026", en: "2026" },
      title: { tr: "Yarı Zamanlı Öğrenci Geliştirici · İstanbul Gedik Üniversitesi Yazılım Ofisi", en: "Part-time Student Developer · Istanbul Gedik University Software Office" },
      points: [
        { tr: "Laravel'i öğrenmem için verilen bir görev kapsamında, PHP & Laravel ile admin ve kullanıcı panelli bir görev takip uygulaması geliştirdim.", en: "As an assignment to learn Laravel, built a task-tracking app with separate admin and user panels using PHP & Laravel." },
        { tr: "Görev, mesajlaşma ve yetkilendirme modüllerini 3–4 haftada uçtan uca kodlayıp MySQL ile entegre ettim.", en: "Delivered task, messaging and authorization modules end-to-end in 3–4 weeks, integrated with MySQL." },
        { tr: "Mentör ve yapay zekâ desteğiyle kod yapısını iyileştirip ofisin proje standartlarına uyum sağladım.", en: "Improved code structure with mentor and AI support, aligning with the office's project standards." }
      ],
      tags: ["PHP", "Laravel", "MySQL"]
    },
    {
      date: { tr: "2026", en: "2026" },
      title: { tr: "Teknoloji ve İnovasyon Ekip Lideri · HSD Gedik Öğrenci Topluluğu", en: "Technology & Innovation Team Lead · HSD Gedik Student Community" },
      points: [
        { tr: "6 kişilik ekipte proje fikirlerinin geliştirilmesine ve sunumuna liderlik ettim.", en: "Led idea development and presentation in a 6-person team." },
        { tr: "Hackathon ve teknoloji haberlerini düzenli paylaşarak ekip katılımını artırdım.", en: "Boosted team engagement by regularly sharing hackathon and tech news." }
      ],
      tags: []
    },
    {
      date: { tr: "2025 — Devam ediyor", en: "2025 — Present" },
      title: { tr: "Başkan Yardımcısı · ACM Gedik Öğrenci Topluluğu", en: "Vice President · ACM Gedik Student Chapter" },
      points: [
        { tr: "Yazılım ve teknoloji ekipleri arasında görev dağılımı ve sprint planlamasını koordine ediyorum.", en: "Coordinating task distribution and sprint planning across software and technology teams." },
        { tr: "Teknik etkinlik ve seminerlerin planlanmasında ekipler arası bilgi akışını yönetiyorum.", en: "Managing cross-team communication when planning technical events and seminars." }
      ],
      tags: []
    }
  ],

  /* ---------------- YETENEKLER ---------------- */
  skills: [
    { title: { tr: "⌘ Web & backend", en: "⌘ Web & backend" }, text: { tr: "Sunucu tarafı uygulamalar, paneller ve API'ler.", en: "Server-side apps, dashboards and APIs." }, tags: ["PHP", "Laravel", "Blade", "FastAPI", "AdminLTE", { tr: "MVC mimarisi", en: "MVC architecture" }] },
    { title: { tr: "◈ Arayüz", en: "◈ Frontend" }, text: { tr: "Modern ve klasik web arayüzü teknolojileri.", en: "Modern and classic web UI technologies." }, tags: ["TypeScript", "React", "Next.js", "Vue.js", "jQuery", "HTML", "CSS", "Bootstrap"] },
    { title: { tr: "✦ Yapay zekâ & veri", en: "✦ AI & data" }, text: { tr: "Metinden bilgi çıkarma ve belgeye dayalı soru-cevap sistemleri.", en: "Information extraction and document-grounded Q&A systems." }, tags: [{ tr: "Python", en: "Python" }, { tr: "Doğal Dil İşleme (NLP)", en: "Natural Language Processing" }, "RAG", "Streamlit"] },
    { title: { tr: "▣ Masaüstü & diller", en: "▣ Desktop & languages" }, text: { tr: "Nesne yönelimli tasarım ve sistem odaklı programlama.", en: "Object-oriented design and systems-oriented programming." }, tags: ["C# (.NET)", "Windows Forms", "C", { tr: "C++ (akademik)", en: "C++ (academic)" }, { tr: "Python (algoritma)", en: "Python (algorithms)" }] },
    { title: { tr: "⛁ Veritabanı & araçlar", en: "⛁ Databases & tooling" }, text: { tr: "Veri katmanı, sürüm kontrolü ve yayına alma.", en: "Data layer, version control and deployment." }, tags: ["MySQL", "PostgreSQL", "SQL Server", "SQLite", "Git / GitHub", "Docker", "Vercel"] },
    { title: { tr: "✳ Çalışma biçimi", en: "✳ How I work" }, text: { tr: "Teknik becerilerimi tamamlayan yönlerim.", en: "Strengths that complement my technical skills." }, tags: [{ tr: "Problem çözme", en: "Problem solving" }, { tr: "Analitik düşünme", en: "Analytical thinking" }, { tr: "Takım çalışması", en: "Teamwork" }, { tr: "Zaman yönetimi", en: "Time management" }, { tr: "Gereksinim analizi", en: "Requirements analysis" }] }
  ],

  /* ---------------- PROJELER ---------------- */
  // Filtre kategorileri
  categories: {
    ai: { tr: "Yapay zekâ", en: "AI" },
    web: { tr: "Web", en: "Web" },
    mobile: { tr: "Mobil", en: "Mobile" },
    desktop: { tr: "Masaüstü", en: "Desktop" },
    algo: { tr: "Algoritma", en: "Algorithms" },
    analysis: { tr: "Analiz & tasarım", en: "Analysis & design" }
  },
  /* Her proje kendi sayfasına sahiptir: site.com/#proje-SLUG
     slug: yalnızca küçük harf, rakam ve tire
     visual: görsel yoksa çizim → web | mobile | terminal | data | graph | chat
     image: ekran görüntüsü (örn. "assets/img/anatolia.png") — varsa çizimin yerine geçer */
  projects: [
    {
      slug: "anatolia-ai",
      title: { tr: "Anatolia AI", en: "Anatolia AI" },
      subtitle: { tr: "Yapay zekâ destekli katılım bankacılığı analiz platformu", en: "AI-powered participation banking analysis platform" },
      categories: ["ai", "web"],
      year: "2026",
      featured: true,
      badge: { tr: "TEKNOFEST 5. ✦", en: "TEKNOFEST 5th ✦" },
      visual: "data",
      image: "",
      summary: { tr: "Katılım bankalarının kampanya ve ürün metinlerinden finansal bilgileri çıkaran, bankaları karşılaştıran ve sonuçları dashboard ile chatbot üzerinden sunan yapay zekâ platformu.", en: "An AI platform that extracts financial details from participation banks' campaign and product texts, compares banks and presents results via a dashboard and chatbot." },
      role: { tr: "Geliştirici", en: "Developer" },
      team: { tr: "4 kişilik ekip", en: "Team of 4" },
      context: { tr: "TEKNOFEST 2026 · Yapay Zekâ Dil Ajanları Yarışması", en: "TEKNOFEST 2026 · AI Language Agents Competition" },
      contribution: { tr: "Dört kişilik ekipte projenin geliştirme ve iyileştirme süreçlerinde ve TEKNOFEST yarışma sürecinde yer aldım.", en: "As part of a four-person team, I contributed to the project's development, improvement and TEKNOFEST competition process." },
      highlights: [
        { tr: "Katılım Bankacılığı senaryosunda Türkiye 5.'liği", en: "5th place nationally in the Participation Banking scenario" },
        { tr: "Kampanya ve ürün metinlerinden NLP ile yapılandırılmış finansal veri çıkarımı", en: "NLP-based extraction of structured financial data from campaign and product texts" },
        { tr: "Bankalar arası karşılaştırma; sonuçlar dashboard ve RAG tabanlı chatbot ile sunuluyor", en: "Cross-bank comparison, surfaced through a dashboard and a RAG-based chatbot" }
      ],
      result: { tr: "TEKNOFEST 2026 Yapay Zekâ Dil Ajanları Yarışması, 2. Senaryo (Katılım Bankacılığı) kategorisinde 5. sıra.", en: "5th place in TEKNOFEST 2026 AI Language Agents Competition, Scenario 2 (Participation Banking)." },
      tech: ["Python", "NLP", "RAG", "FastAPI", "Next.js", "React", "TypeScript", "PostgreSQL", "SQLite", "Docker"],
      links: { demo: "", code: "https://github.com/mehmetefeaytas/anatoliaAI" }
    },
    {
      slug: "unipath",
      title: { tr: "UNIPATH", en: "UNIPATH" },
      subtitle: { tr: "Akıllı kampüs navigasyon uygulaması", en: "Smart campus navigation app" },
      categories: ["mobile", "algo"],
      year: "2026",
      featured: true,
      badge: { tr: "TÜBİTAK 2209-A", en: "TÜBİTAK 2209-A" },
      visual: "mobile",
      image: "",
      summary: { tr: "Kampüs dışı ve bina içi yönlendirme sağlayarak kullanıcıların hedeflerine kolayca ulaşmasını amaçlayan mobil navigasyon uygulaması.", en: "A mobile navigation app that guides users both across campus and inside buildings so they reach their destination easily." },
      role: { tr: "Tasarım ve geliştirme", en: "Design & development" },
      team: null,
      context: { tr: "TÜBİTAK 2209-A Üniversite Öğrencileri Araştırma Projeleri başvurusu", en: "TÜBİTAK 2209-A Undergraduate Research Projects application" },
      contribution: { tr: "Projenin tasarım ve geliştirme çalışmalarında yer aldım; kampüs içi rota hesaplama, sesli yönlendirme ve verilerin yönetimine yönelik çözümler üzerinde çalıştım.", en: "I took part in design and development, working on in-campus route calculation, voice guidance and data management." },
      highlights: [
        { tr: "Dijkstra ve A* algoritmalarıyla en kısa rota hesaplama", en: "Shortest-route calculation with Dijkstra and A*" },
        { tr: "Hem kampüs dışı hem bina içi yönlendirme", en: "Both outdoor campus and indoor building navigation" },
        { tr: "Sesli yönlendirme desteği", en: "Voice guidance support" },
        { tr: "Firebase Cloud Firestore ile veri yönetimi", en: "Data management with Firebase Cloud Firestore" }
      ],
      result: null,
      tech: ["Flutter", "Dart", "Firebase Cloud Firestore", "Dijkstra", "A*"],
      links: { demo: "", code: "" }
    },
    {
      slug: "my-admin",
      title: { tr: "my-admin", en: "my-admin" },
      subtitle: { tr: "Görev takip ve yönetim paneli", en: "Task tracking & management panel" },
      categories: ["web"],
      year: "2026",
      featured: false,
      badge: { tr: "Laravel öğrenme projesi", en: "Laravel learning project" },
      visual: "web",
      image: "",
      summary: { tr: "Laravel'i öğrenmek için geliştirdiğim; kullanıcı ve yönetici rollerine göre farklı arayüzler sunan, görev yönetimi ve mesajlaşma özelliklerine sahip web tabanlı panel.", en: "A web-based panel I built to learn Laravel, with role-specific interfaces for users and admins, task management and messaging." },
      role: { tr: "Yarı zamanlı öğrenci geliştirici", en: "Part-time student developer" },
      team: null,
      context: { tr: "Yazılım Ofisi'nde Laravel öğrenme görevi", en: "Laravel learning assignment at the Software Office" },
      contribution: { tr: "İstanbul Gedik Üniversitesi Yazılım Ofisi'nde yarı zamanlı çalışırken Laravel'i öğrenmem için verilen bir görevdi. PHP ile yazılmış uygulamayı Laravel'e taşıdım. Görev yönetimi, kullanıcı yetkilendirme, profil ve mesajlaşma modülleri üzerinde çalışarak veritabanı işlemleri ve MVC mimarisi konusunda deneyim kazandım.", en: "This was an assignment given to me to learn Laravel while working part-time at the Istanbul Gedik University Software Office. I migrated a PHP application to Laravel, building task management, authorization, profile and messaging modules and gaining hands-on experience with database operations and MVC." },
      highlights: [
        { tr: "Admin ve kullanıcı için iki ayrı panel", en: "Two separate panels for admins and users" },
        { tr: "Görev, mesajlaşma ve yetkilendirme modülleri 3–4 haftada uçtan uca", en: "Task, messaging and authorization modules delivered end-to-end in 3–4 weeks" },
        { tr: "Saf PHP'den Laravel'e (MVC) geçiş", en: "Migration from plain PHP to Laravel (MVC)" },
        { tr: "MySQL veritabanı entegrasyonu", en: "MySQL database integration" }
      ],
      result: null,
      tech: ["PHP", "Laravel", "MySQL", "SQL", "AdminLTE", "Bootstrap", "Blade", "PDO"],
      links: { demo: "", code: "https://github.com/gunesdg/my-admin" }
    },
    {
      slug: "sinav-cizelgeleyici",
      title: { tr: "Graf Renklendirme Ders & Sınav Çizelgeleyici", en: "Graph-Colouring Course & Exam Scheduler" },
      subtitle: { tr: "Sıfır çakışmalı takvim otomasyonu", en: "Zero-conflict timetable automation" },
      categories: ["algo", "web"],
      year: "2026",
      featured: false,
      badge: null,
      visual: "graph",
      image: "",
      summary: { tr: "Ayrık matematik kısıtlarına uygun, DSATUR ve Bipartite Matching algoritmalarıyla çalışan sıfır çakışmalı ders ve sınav takvimi otomasyonu.", en: "A zero-conflict course and exam timetable generator built on discrete-math constraints using DSATUR and bipartite matching." },
      role: null, team: null,
      context: { tr: "Ayrık Matematik", en: "Discrete Mathematics" },
      contribution: { tr: "Arka plandaki graf algoritmalarını kurdum ve D3.js ile interaktif çakışma ve adım adım renklendirme simülasyonu arayüzünü geliştirdim.", en: "I implemented the underlying graph algorithms and built an interactive D3.js interface that visualizes conflicts and step-by-step colouring." },
      highlights: [
        { tr: "DSATUR ile graf renklendirme", en: "Graph colouring with DSATUR" },
        { tr: "Bipartite Matching ile atama", en: "Assignment via bipartite matching" },
        { tr: "D3.js ile adım adım renklendirme simülasyonu", en: "Step-by-step colouring simulation in D3.js" }
      ],
      result: null,
      tech: ["Python (Flask)", "SQLite", "D3.js", "HTML5 / CSS3"],
      links: { demo: "", code: "https://github.com/gunesdg/GraphColoring-ExamScheduler" }
    },
    {
      slug: "mevzuat-asistani",
      title: { tr: "Yapay Zekâ Destekli Mevzuat Asistanı", en: "AI Regulation Assistant" },
      subtitle: { tr: "Belgeye dayalı soru-cevap asistanı", en: "Document-grounded Q&A assistant" },
      categories: ["ai"],
      year: "2025",
      featured: false,
      badge: null,
      visual: "chat",
      image: "",
      summary: { tr: "Üniversite mevzuat belgelerini kaynak alan, uydurma yanıtları önlemek için kapalı bir veri setiyle (RAG yaklaşımı) çalışan soru-cevap asistanı.", en: "A Q&A assistant grounded in university regulation documents, working on a closed dataset (RAG approach) to prevent hallucinated answers." },
      role: null, team: null, context: null,
      contribution: { tr: "Yapılandırılmış belgelerden bilgi çıkarımı, bağlama dayalı yanıt üretimi ve uygulamanın Vercel üzerinde yayına alınması süreçlerini yürüttüm.", en: "I handled information extraction from structured documents, context-based answer generation and deploying the app on Vercel." },
      highlights: [
        { tr: "RAG ile yalnızca mevzuat belgelerine dayanan yanıtlar", en: "RAG-based answers grounded only in regulation documents" },
        { tr: "Streamlit arayüzü", en: "Streamlit interface" },
        { tr: "Vercel üzerinde yayında", en: "Deployed on Vercel" }
      ],
      result: null,
      tech: ["Python", "Streamlit", "RAG", "Git", "Vercel"],
      links: { demo: "", code: "" }
    },
    {
      slug: "ogrenci-yonetim-sistemi",
      title: { tr: "Öğrenci Kayıt ve Yönetim Sistemi", en: "Student Registration & Management System" },
      subtitle: { tr: "Masaüstü yönetim paneli", en: "Desktop management panel" },
      categories: ["desktop"],
      year: "2026",
      featured: false,
      badge: null,
      visual: "web",
      image: "",
      summary: { tr: "Nesne yönelimli programlama prensipleriyle tasarlanmış, listeyi anlık yenileyen (DataGrid Refresh) masaüstü yönetim paneli.", en: "A desktop management panel designed with OOP principles, featuring live list refresh (DataGrid Refresh)." },
      role: null, team: null, context: null,
      contribution: { tr: "Veritabanı şemasını tasarladım; ekleme, silme, güncelleme ve listeleme (CRUD) süreçlerini ve SQL bağlantı mimarisini uçtan uca kodladım.", en: "I designed the database schema and coded the CRUD flows and SQL connection architecture end-to-end." },
      highlights: [
        { tr: "OOP prensipleriyle katmanlı yapı", en: "Layered structure following OOP principles" },
        { tr: "Uçtan uca CRUD işlemleri", en: "End-to-end CRUD operations" },
        { tr: "SQL Server + ADO.NET bağlantı mimarisi", en: "SQL Server + ADO.NET connection architecture" }
      ],
      result: null,
      tech: ["C# (.NET Framework)", "Windows Forms", "SQL Server", "ADO.NET"],
      links: { demo: "", code: "https://github.com/gunesdg/Ogrenci-Yonetim-Sistemi" }
    },
    {
      slug: "ai-platform-dagitimi",
      title: { tr: "Yapay Zekâ Destekli Web Platformu Dağıtımı", en: "AI Web Platform Deployment" },
      subtitle: { tr: "Açık kaynak bir altyapının uyarlanıp yayına alınması", en: "Adapting and shipping an open-source AI backend" },
      categories: ["ai", "web"],
      year: "2026",
      featured: false,
      badge: null,
      visual: "terminal",
      image: "",
      summary: { tr: "Açık kaynaklı bir yapay zekâ backend altyapısının incelenip yerel ortama entegre edilmesi ve bulutta yayına alınması projesi.", en: "Analysing an open-source AI backend, integrating it locally and deploying it to the cloud." },
      role: null, team: null, context: null,
      contribution: { tr: "GitHub'daki kaynak kodu analiz ederek backend yapılandırmasını ve arayüz kişiselleştirmelerini yaptım; Git ile sürüm kontrolünü yöneterek uygulamayı Vercel'de uçtan uca yayına aldım.", en: "I analysed the source on GitHub, configured the backend and customised the UI, then managed versioning with Git and deployed the app end-to-end on Vercel." },
      highlights: [
        { tr: "Yabancı bir kod tabanını okuyup uyarlama", en: "Reading and adapting an unfamiliar codebase" },
        { tr: "Backend yapılandırması ve arayüz kişiselleştirme", en: "Backend configuration and UI customisation" },
        { tr: "Vercel'e uçtan uca deployment", en: "End-to-end deployment to Vercel" }
      ],
      result: null,
      tech: ["VS Code", "Git / GitHub", "Vercel"],
      links: { demo: "", code: "" }
    },
    {
      slug: "masaustu-prototipleri",
      title: { tr: "Masaüstü Uygulama Prototipleri", en: "Desktop Application Prototypes" },
      subtitle: { tr: "OOP dersi kapsamında mimari çalışmalar", en: "Architecture studies for the OOP course" },
      categories: ["desktop"],
      year: "2025",
      featured: false,
      badge: null,
      visual: "web",
      image: "",
      summary: { tr: "Nesne Yönelimli Programlama dersi kapsamında geliştirilen çeşitli masaüstü yazılım mimarisi ve veritabanı entegrasyonu örnekleri.", en: "A set of desktop software architecture and database integration examples built for the Object-Oriented Programming course." },
      role: null, team: null,
      context: { tr: "Nesne Yönelimli Programlama dersi", en: "Object-Oriented Programming course" },
      contribution: { tr: "Hata ayıklama, veritabanı bağlantı yönetimi ve sistem mimarisi dokümantasyonu çalışmalarını yaptım.", en: "I handled debugging, database connection management and system architecture documentation." },
      highlights: [],
      result: null,
      tech: ["C#", "Visual Studio", "SQL", "OOP"],
      links: { demo: "", code: "" }
    },
    {
      slug: "akilli-ev-analizi",
      title: { tr: "Akıllı Ev Otomasyon Sistemi", en: "Smart Home Automation System" },
      subtitle: { tr: "Gereksinim analizi ve sistem tasarımı", en: "Requirements analysis & system design" },
      categories: ["analysis"],
      year: "2025",
      featured: false,
      badge: null,
      visual: "data",
      image: "",
      summary: { tr: "Kullanıcı ihtiyaçlarına göre verimlilik ve güvenliği artırmaya yönelik akıllı ev otomasyon senaryolarının analizi ve tasarımı.", en: "Analysis and design of smart-home automation scenarios that improve efficiency and safety based on user needs." },
      role: null, team: null, context: null,
      contribution: { tr: "Sistem mimarisini modelledim; projenin teknik dokümantasyonunu ve kullanılabilirlik analizlerini hazırladım.", en: "I modelled the system architecture and prepared the technical documentation and usability analyses." },
      highlights: [],
      result: null,
      tech: [{ tr: "Gereksinim analizi", en: "Requirements analysis" }, { tr: "Teknik dokümantasyon", en: "Technical documentation" }, { tr: "Sistem modelleme", en: "System modelling" }],
      links: { demo: "", code: "" }
    }
  ],

  /* ---------------- BAŞARILAR & ETKİNLİKLER ---------------- */
  // kind: hackathon | competition | club | talk | volunteer | award | event | research
  // cert: varsa ilgili sertifikanın id'si → "Belgeyi gör" bağlantısı çıkar
  // project: varsa ilgili projenin slug'ı → "İlgili proje" bağlantısı çıkar
  achievements: [
    { kind: "award", date: { tr: "Eylül–Ekim 2026", en: "Sep–Oct 2026" }, icon: "trophy", title: { tr: "TEKNOFEST 2026 Güneydoğu · Yapay Zekâ Dil Ajanları Yarışması", en: "TEKNOFEST 2026 Southeast · AI Language Agents Competition" }, text: { tr: "2. Senaryo – Katılım Bankacılığı kategorisinde ekip arkadaşlarımla geliştirdiğimiz Anatolia AI ile finale kaldık. Final Şanlıurfa'da yapıldı.", en: "Reached the finals in Scenario 2 – Participation Banking with Anatolia AI, built with my teammates. The final was held in Şanlıurfa." }, result: { tr: "Finalist · 5.'lik", en: "Finalist · 5th place" }, project: "anatolia-ai", cert: "teknofest-2026" },
    { kind: "research", date: "2026", icon: "flask-conical", title: { tr: "TÜBİTAK 2209-A Araştırma Projesi Başvurusu", en: "TÜBİTAK 2209-A Research Project Application" }, text: { tr: "Akıllı kampüs navigasyon uygulaması UNIPATH ile üniversite öğrencileri araştırma projeleri programına başvurduk.", en: "Applied to the undergraduate research programme with UNIPATH, our smart campus navigation app." }, result: null, project: "unipath" },
    { kind: "hackathon", date: "2026", icon: "zap", title: { tr: "Teknoloji Odaklı İnovasyon Hackathonu", en: "Technology-Focused Innovation Hackathon" }, text: { tr: "Çevik bir ekiple zaman baskısı altında MVP geliştirdik; sistem tasarımı, veri akış mimarisi ve jüri sunumunda aktif rol aldım.", en: "Built an MVP under time pressure with an agile team; I took an active role in system design, data-flow architecture and the jury pitch." }, result: null },
    { kind: "event", date: { tr: "12 Mart 2026", en: "12 Mar 2026" }, icon: "users", title: { tr: "Yazılım Dünyasında Değişen Roller ve Teknolojide Kadın", en: "Changing Roles in Software and Women in Tech" }, text: { tr: "ACM Gedik ve Yazılım Mühendisliği bölümünün düzenlediği, sektördeki güncel gelişmeler ve teknolojide kadının yeri üzerine seminer.", en: "Seminar by ACM Gedik and the Software Engineering department on industry trends and women's place in tech." }, result: null, cert: "acm-teknolojide-kadin" },
    { kind: "event", date: { tr: "28 Şubat 2026", en: "28 Feb 2026" }, icon: "mic", title: { tr: "ACM Tech & Career Talks #1", en: "ACM Tech & Career Talks #1" }, text: { tr: "Teknoloji ve kariyer söyleşisine aktif katılım.", en: "Active participation in a technology and career talk." }, result: null, cert: "acm-career-talks" },
    { kind: "volunteer", date: { tr: "12 Aralık 2025", en: "12 Dec 2025" }, icon: "sprout", title: { tr: "ACM Gedik ile Fidan Dikme Etkinliği", en: "Tree Planting with ACM Gedik" }, text: { tr: "Çevre bilinci ve sürdürülebilir gelecek için gönüllü katılım.", en: "Volunteered for environmental awareness and a sustainable future." }, result: null, cert: "acm-fidan" },
    { kind: "event", date: { tr: "27 Kasım 2025", en: "27 Nov 2025" }, icon: "plane", title: { tr: "TUSAŞ Teknik Gezisi", en: "Turkish Aerospace (TUSAŞ) Technical Visit" }, text: { tr: "Havacılık ve savunma sanayisinde mühendislik süreçlerini yerinde inceleme fırsatı.", en: "An on-site look at engineering processes in the aerospace and defence industry." }, result: null, cert: "acm-tusas" }
  ],

  /* ---------------- SERTİFİKALAR ---------------- */
  // group: course (eğitim) | competition (yarışma) | event (etkinlik) — filtre için
  // docs: karta tıklanınca açılan belgeler. image: görsel yolu · url: doğrulama bağlantısı
  // Yeni sertifika: görselini assets/img/certs/ klasörüne koy, aşağıya bir blok ekle.
  certGroups: {
    course: { tr: "Eğitim", en: "Courses" },
    competition: { tr: "Yarışma", en: "Competitions" },
    event: { tr: "Etkinlik", en: "Events" }
  },
  certificates: [
    {
      id: "veri-ai", group: "course", icon: "brain-circuit",
      title: { tr: "Yapay Zekâ ve Makine Öğrenmesi", en: "Artificial Intelligence & Machine Learning" },
      issuer: { tr: "Veri Analizi Okulu · YÖK", en: "Data Analysis School · YÖK" }, date: "2025 – 2026",
      topic: { tr: "Ana dal · Başarı belgesi", en: "Major · Achievement" },
      note: { tr: "YÖK yürütücülüğünde, Marmara Üniversitesi Nüfus ve Sosyal Araştırmalar Enstitüsü koordinasyonunda; ODTÜ, İTÜ ve Boğaziçi Üniversitesi katkılarıyla. Modül sınavını başarıyla tamamladım.", en: "Run by YÖK and coordinated by Marmara University's Institute of Population and Social Research, with METU, ITU and Boğaziçi University. Passed the module exam." },
      docs: [
        { label: { tr: "Başarı belgesi", en: "Achievement" }, image: "assets/img/certs/veri-ai-basari.jpg", url: "https://belge.verianaliziokulu.com/676a3403-3633-4bd8-9b97-43dc6308e549" },
        { label: { tr: "Katılım belgesi", en: "Participation" }, image: "assets/img/certs/veri-ai-katilim.jpg", url: "https://belge.verianaliziokulu.com/5f37586c-61c8-4327-8b4a-5f44ee924bff" }
      ]
    },
    {
      id: "veri-hsb", group: "course", icon: "network",
      title: { tr: "Hesaplamalı Sosyal Bilimler", en: "Computational Social Science" },
      issuer: { tr: "Veri Analizi Okulu · YÖK", en: "Data Analysis School · YÖK" }, date: "2025 – 2026",
      topic: { tr: "Yan dal · Başarı belgesi", en: "Minor · Achievement" },
      note: { tr: "Veri Analizi Okulu 2025-2026 dönemi yan dal modülü; modül sınavını başarıyla tamamladım.", en: "Minor module of the Data Analysis School 2025-2026 term; passed the module exam." },
      docs: [
        { label: { tr: "Başarı belgesi", en: "Achievement" }, image: "assets/img/certs/veri-hsb-basari.jpg", url: "https://belge.verianaliziokulu.com/299b999c-0203-4fec-91fa-cf838aacecea" },
        { label: { tr: "Katılım belgesi", en: "Participation" }, image: "assets/img/certs/veri-hsb-katilim.jpg", url: "https://belge.verianaliziokulu.com/73b3ae7a-c110-4225-b48f-5c11db8ed7b4" }
      ]
    },
    {
      id: "teknofest-2026", group: "competition", icon: "trophy",
      title: { tr: "TEKNOFEST 2026 · Yapay Zekâ Dil Ajanları Yarışması", en: "TEKNOFEST 2026 · AI Language Agents Competition" },
      issuer: { tr: "T3 Vakfı & TEKNOFEST", en: "T3 Foundation & TEKNOFEST" }, date: { tr: "30 Eylül – 4 Ekim 2026", en: "30 Sep – 4 Oct 2026" },
      topic: { tr: "Finalist", en: "Finalist" },
      note: { tr: "TEKNOFEST 2026 Güneydoğu kapsamında, Şanlıurfa GAP Havalimanı'nda düzenlenen yarışmada finalist olarak katılım belgesi.", en: "Finalist participation certificate from the TEKNOFEST 2026 Southeast competition held at Şanlıurfa GAP Airport." },
      docs: [{ label: { tr: "Katılım belgesi", en: "Participation" }, image: "assets/img/certs/teknofest-2026.jpg", url: "" }]
    },
    {
      id: "cisco-os-support", group: "course", icon: "wrench",
      title: { tr: "Operating Systems Support", en: "Operating Systems Support" },
      issuer: { tr: "Cisco Networking Academy · SiberYetenek-CyberTalent", en: "Cisco Networking Academy · SiberYetenek-CyberTalent" }, date: { tr: "13 Kasım 2026", en: "13 Nov 2026" },
      topic: { tr: "BT destek · 22 saat", en: "IT support · 22 hours" },
      note: { tr: "Windows, macOS ve mobil sistemlerde sorun giderme; müşteri hizmetleri becerileri ve giriş seviyesi BT destek rollerine hazırlık. Eğitmen: Dr. Arzu Kılıtcı Calayır.", en: "Troubleshooting Windows, macOS and mobile systems; customer service skills and preparation for entry-level IT support roles. Instructor: Dr. Arzu Kılıtcı Calayır." },
      number: "9d60c1ef-9d5e-46c3-ac29-3642c77e630a",
      docs: [{ label: { tr: "Sertifika", en: "Certificate" }, image: "assets/img/certs/cisco-os-support.jpg", url: "https://www.netacad.com/recognitions/verify/9d60c1ef-9d5e-46c3-ac29-3642c77e630a" }]
    },
    {
      id: "cisco-os-basics", group: "course", icon: "monitor-cog",
      title: { tr: "Operating Systems Basics", en: "Operating Systems Basics" },
      issuer: { tr: "Cisco Networking Academy · SiberYetenek-CyberTalent", en: "Cisco Networking Academy · SiberYetenek-CyberTalent" }, date: { tr: "13 Kasım 2026", en: "13 Nov 2026" },
      topic: { tr: "İşletim sistemleri · 12 saat", en: "Operating systems · 12 hours" },
      note: { tr: "Bilgisayar ve mobil cihaz işletim sistemlerinin temelleri. Kazanılan beceriler: Linux, Windows, Android, iOS, mobil ağ bağlantısı ve işletim sistemi güvenliği. Eğitmen: Dr. Arzu Kılıtcı Calayır.", en: "Fundamentals of computer and mobile operating systems. Skills: Linux, Windows, Android, iOS, mobile network connectivity and operating system security. Instructor: Dr. Arzu Kılıtcı Calayır." },
      number: "237771e7-3d1d-4980-8191-9a8d56e5a1c3",
      docs: [{ label: { tr: "Sertifika", en: "Certificate" }, image: "assets/img/certs/cisco-os-basics.jpg", url: "https://www.netacad.com/recognitions/verify/237771e7-3d1d-4980-8191-9a8d56e5a1c3" }]
    },
    {
      id: "ai-web", group: "course", icon: "sparkles",
      title: { tr: "Yapay Zekâ ile Web Uygulamanı Tasarla", en: "Design Your Web App with AI" },
      issuer: { tr: "Üçüncü Binyıl Akademi", en: "Üçüncü Binyıl Academy" }, date: "21.02.2026",
      topic: { tr: "Seminer · Claude, React, Tailwind", en: "Seminar · Claude, React, Tailwind" },
      number: "00000052",
      docs: [{ label: { tr: "Seminer katılım sertifikası", en: "Seminar certificate" }, image: "assets/img/certs/ucuncu-binyil-ai-web.jpg", url: "" }]
    },
    {
      id: "akbank-siber", group: "course", icon: "shield",
      title: { tr: "Siber Güvenlik 101", en: "Cybersecurity 101" },
      issuer: { tr: "Akbank Gençlik Akademisi & Microfon", en: "Akbank Youth Academy & Microfon" }, date: { tr: "30–31 Ekim 2025", en: "30–31 Oct 2025" },
      topic: { tr: "Siber güvenlik", en: "Cybersecurity" },
      docs: [{ label: { tr: "Katılım belgesi", en: "Participation" }, image: "assets/img/certs/akbank-siber-101.jpg", url: "" }]
    },
    {
      id: "gelecek-hayalim", group: "course", icon: "shield-check",
      title: { tr: "Gelecek Hayalim Eğitimleri: Siber Güvenlik", en: "Gelecek Hayalim Training: Cybersecurity" },
      issuer: { tr: "Microfon · Ford Otosan & Vehbi Koç Vakfı", en: "Microfon · Ford Otosan & Vehbi Koç Foundation" }, date: "2.10.2025",
      topic: { tr: "Siber güvenlik", en: "Cybersecurity" },
      note: { tr: "Gelecek Hayalim Projesi farkındalık programı kapsamındaki eğitimi başarıyla tamamladım.", en: "Successfully completed the training within the Gelecek Hayalim awareness programme." },
      docs: [{ label: { tr: "Katılım sertifikası", en: "Certificate" }, image: "assets/img/certs/gelecek-hayalim-siber.jpg", url: "" }]
    },
    {
      id: "acm-sui", group: "course", icon: "blocks",
      title: { tr: "Blockchain Workshop · Sui & ACM Gedik", en: "Blockchain Workshop · Sui & ACM Gedik" },
      issuer: "ACM Gedik Student Chapter", date: { tr: "7 Aralık 2025", en: "7 Dec 2025" },
      topic: { tr: "Blokzincir · Move · Web3", en: "Blockchain · Move · Web3" },
      number: "CERT-MIVRURN1-T3B5F4",
      docs: [{ label: { tr: "Eğitim sertifikası", en: "Training certificate" }, image: "assets/img/certs/acm-sui-blockchain.jpg", url: "https://www.acmgedik.com/sertifika/dogrula/CERT-MIVRURN1-T3B5F4" }]
    },
    {
      id: "acm-teknolojide-kadin", group: "event", icon: "users",
      title: { tr: "Yazılım Dünyasında Değişen Roller ve Teknolojide Kadın", en: "Changing Roles in Software and Women in Tech" },
      issuer: "ACM Gedik Student Chapter", date: { tr: "12 Mart 2026", en: "12 Mar 2026" },
      topic: { tr: "Seminer", en: "Seminar" },
      number: "CERT-MMNX3KT2-W6P8Z1",
      docs: [{ label: { tr: "Katılım sertifikası", en: "Participation" }, image: "assets/img/certs/acm-teknolojide-kadin.jpg", url: "https://www.acmgedik.com/sertifika/dogrula/CERT-MMNX3KT2-W6P8Z1" }]
    },
    {
      id: "acm-career-talks", group: "event", icon: "mic",
      title: { tr: "ACM Tech & Career Talks #1", en: "ACM Tech & Career Talks #1" },
      issuer: "ACM Gedik Student Chapter", date: { tr: "28 Şubat 2026", en: "28 Feb 2026" },
      topic: { tr: "Söyleşi", en: "Talk" },
      number: "CERT-MM6BUGO5-55ELSH",
      docs: [{ label: { tr: "Katılım sertifikası", en: "Participation" }, image: "assets/img/certs/acm-career-talks.jpg", url: "https://www.acmgedik.com/sertifika/dogrula/CERT-MM6BUGO5-55ELSH" }]
    },
    {
      id: "acm-fidan", group: "event", icon: "sprout",
      title: { tr: "ACM Gedik ile Fidan Dikme Etkinliği", en: "Tree Planting with ACM Gedik" },
      issuer: "ACM Gedik Student Chapter", date: { tr: "12 Aralık 2025", en: "12 Dec 2025" },
      topic: { tr: "Gönüllülük", en: "Volunteering" },
      number: "CERT-MJ3507ST-EQ4NZO",
      docs: [{ label: { tr: "Katılım sertifikası", en: "Participation" }, image: "assets/img/certs/acm-fidan.jpg", url: "https://www.acmgedik.com/sertifika/dogrula/CERT-MJ3507ST-EQ4NZO" }]
    },
    {
      id: "acm-tusas", group: "event", icon: "plane",
      title: { tr: "TUSAŞ Teknik Gezisi", en: "Turkish Aerospace (TUSAŞ) Technical Visit" },
      issuer: "ACM Gedik Student Chapter", date: { tr: "27 Kasım 2025", en: "27 Nov 2025" },
      topic: { tr: "Teknik gezi", en: "Technical visit" },
      number: "CERT-MIJ1A5MA-C92VZ0",
      docs: [{ label: { tr: "Katılım sertifikası", en: "Participation" }, image: "assets/img/certs/acm-tusas.jpg", url: "https://www.acmgedik.com/sertifika/dogrula/CERT-MIJ1A5MA-C92VZ0" }]
    },
    {
      id: "mulakat-cv", group: "course", icon: "briefcase",
      title: { tr: "Mülakat Teknikleri & Etkili CV Hazırlama", en: "Interview Techniques & Effective CV Writing" },
      issuer: "", date: "2025",
      topic: { tr: "Kariyer", en: "Career" },
      docs: []
    }
  ],

  /* ---------------- BLOG YAZILARI ---------------- */
  // İlk yazını eklemek için aşağıdaki şablonu kopyalayıp [ ] arasına yapıştır:
  /*
    {
      slug: "ilk-yazim",                 // adres: site.com/#yazi-ilk-yazim
      date: "2026-12-10",                // YYYY-AA-GG
      tags: ["Laravel"],
      title: { tr: "Başlık", en: "Title" },
      excerpt: { tr: "Kısa özet", en: "Short summary" },
      body: {
        tr: `<p>Paragraf...</p><h2>Ara başlık</h2><pre><code>kod</code></pre>`,
        en: `<p>Paragraph...</p>`
      }
    }
  */
  posts: []
};
