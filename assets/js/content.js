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
        tr: "Laravel öğrenirken geliştirdiğim görev takip panelinden, TEKNOFEST 2026'da 5. olan yapay zekâ destekli bankacılık analiz platformu Anatolia AI'da yer almaya kadar farklı ölçeklerde ürünler üzerinde çalıştım. ACM Gedik'teki başkan yardımcılığım ve daha önce HSD Gedik'te üstlendiğim ekip liderliğiyle organizasyon becerilerimi teknik yetkinliklerimle harmanlıyorum.",
        en: "I've worked on products of different scales — from a task-tracking panel I built while learning Laravel to contributing to Anatolia AI, an AI-powered banking analysis platform that placed 5th at TEKNOFEST 2026. As Vice President of ACM Gedik, and through my earlier team lead role at HSD Gedik, I combine organizational skills with technical ones."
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
      ["stack", "['Laravel', 'Next.js', 'Python', 'Flutter']"],
      ["teknofest", "'2026 · 5th'"],
      ["curiosity", "true"]
    ],
    // CV dosyası. İngilizce CV hazırlarsan assets/cv/ klasörüne koyup en: satırını değiştir.
    cv: { tr: "assets/cv/Ecegunes-Dag-CV-2026-12.pdf", en: "assets/cv/Ecegunes-Dag-CV-2026-12.pdf" }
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
        { tr: "Laravel'i öğrenmem için verilen bir görev kapsamında, admin ve kullanıcı panelli bir görev takip uygulamasını önce saf PHP ve SQLite ile yazdım, ardından Laravel (MVC) ve MySQL'e taşıdım.", en: "As an assignment to learn Laravel, built a task-tracking app with separate admin and user panels, first in plain PHP with SQLite, then moved it to Laravel (MVC) and MySQL." },
        { tr: "Görev, mesajlaşma ve yetkilendirme modüllerini 3–4 haftada uçtan uca kodladım.", en: "Delivered task, messaging and authorization modules end-to-end in 3–4 weeks." },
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
    { title: { tr: "⌘ Web & backend", en: "⌘ Web & backend" }, text: { tr: "Sunucu tarafı uygulamalar, paneller ve API'ler.", en: "Server-side apps, dashboards and APIs." }, tags: ["PHP", "Laravel", "Blade", "Flask", "FastAPI", "AdminLTE", { tr: "MVC mimarisi", en: "MVC architecture" }], projects: ["my-admin", "solea-ai", "anatolia-ai", "sinav-cizelgeleyici"] },
    { title: { tr: "◈ Arayüz", en: "◈ Frontend" }, text: { tr: "Modern ve klasik web arayüzü teknolojileri.", en: "Modern and classic web UI technologies." }, tags: ["TypeScript", "React", "Next.js", "Vue.js", "jQuery", "HTML", "CSS", "Bootstrap"], projects: ["solea-ai", "anatolia-ai", "sinav-cizelgeleyici", "my-admin"] },
    { title: { tr: "✦ Yapay zekâ & veri", en: "✦ AI & data" }, text: { tr: "Metinden bilgi çıkarma, belgeye dayalı soru-cevap ve sıfırdan yapay sinir ağları.", en: "Information extraction, document-grounded Q&A and neural networks built from scratch." }, tags: [{ tr: "Python", en: "Python" }, { tr: "Doğal Dil İşleme (NLP)", en: "Natural Language Processing" }, "RAG", { tr: "Yapay sinir ağları (MLP)", en: "Neural networks (MLP)" }, "NumPy", "pandas", "Matplotlib", "Streamlit"], projects: ["kardiyo-mlp", "anatolia-ai", "mevzuat-asistani"] },
    { title: { tr: "▢ Mobil", en: "▢ Mobile" }, text: { tr: "Flutter ile çevrimdışı da çalışan mobil uygulamalar.", en: "Flutter apps that also work offline." }, tags: ["Flutter", "Dart", "Firebase Cloud Firestore", "shared_preferences", "flutter_tts", "speech_to_text"], projects: ["kardiyo-mlp", "unipath"] },
    { title: { tr: "▣ Masaüstü & diller", en: "▣ Desktop & languages" }, text: { tr: "Nesne yönelimli tasarım ve sistem odaklı programlama.", en: "Object-oriented design and systems-oriented programming." }, tags: ["C# (.NET)", "Windows Forms", "C", { tr: "C++ (akademik)", en: "C++ (academic)" }, { tr: "Python (algoritma)", en: "Python (algorithms)" }], projects: ["ogrenci-yonetim-sistemi", "masaustu-prototipleri", "sinav-cizelgeleyici"] },
    { title: { tr: "⛁ Veritabanı & araçlar", en: "⛁ Databases & tooling" }, text: { tr: "Veri katmanı, sürüm kontrolü ve yayına alma.", en: "Data layer, version control and deployment." }, tags: ["SQL Server (T-SQL)", "MySQL", "PostgreSQL", "SQLite", { tr: "İlişkisel tasarım (3NF)", en: "Relational design (3NF)" }, "Git / GitHub", "Docker", "Vercel"], projects: ["solea-ai", "ogrenci-yonetim-sistemi", "my-admin", "anatolia-ai", "sinav-cizelgeleyici", "ai-platform-dagitimi", "mevzuat-asistani"] },
    { title: { tr: "✳ Çalışma biçimi", en: "✳ How I work" }, text: { tr: "Teknik becerilerimi tamamlayan yönlerim.", en: "Strengths that complement my technical skills." }, tags: [{ tr: "Problem çözme", en: "Problem solving" }, { tr: "Analitik düşünme", en: "Analytical thinking" }, { tr: "Takım çalışması", en: "Teamwork" }, { tr: "Zaman yönetimi", en: "Time management" }, { tr: "Gereksinim analizi", en: "Requirements analysis" }], projects: ["anatolia-ai", "unipath"] }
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
     image: ekran görüntüsü (örn. "assets/img/anatolia.png") — varsa çizimin yerine geçer
     imageAlt: görseli kısaca anlatan metin (ekran okuyucular ve arama motorları için) */
  projects: [
    {
      slug: "kardiyo-mlp",
      title: { tr: "Kardiyo MLP", en: "Cardio MLP" },
      subtitle: { tr: "Sıfırdan yapay sinir ağı ile kalp-damar hastalığı risk tahmini", en: "Cardiovascular disease risk prediction with a neural network built from scratch" },
      categories: ["ai", "mobile"],
      year: "2026",
      featured: true,
      badge: { tr: "Kütüphanesiz MLP", en: "No-library MLP" },
      visual: "data",
      image: "assets/img/projects/kardiyo-kapak.jpg",
      imageAlt: { tr: "Kardiyo MLP uygulamasının üç ekranı: teşhis formu, ana ekran ve sinir ağı görünümü", en: "Three screens of the Kardiyo MLP app: diagnosis form, home screen and neural network view" },
      summary: { tr: "Hazır derin öğrenme kütüphanesi kullanmadan, ileri ve geri yayılımı zincir kuralıyla türetip NumPy ile kodladığımız 13-8-1 yapılı çok katmanlı algılayıcı. Kişi 13 klinik bulgusunu girip kalp-damar hastalığı olasılığını görebiliyor; bu bir teşhis değil, bilgi amaçlı bir risk tahmini.", en: "A 13-8-1 multilayer perceptron whose forward and backward passes we derived with the chain rule and coded in NumPy, without any deep-learning library. A user enters 13 clinical findings and sees the probability of cardiovascular disease; it is an informational risk estimate, not a diagnosis." },
      role: { tr: "Mobil uygulama (v2.0) ve sunumda veri hazırlığı–model tasarımı", en: "Mobile app (v2.0); presented data preparation & model design" },
      team: { tr: "4 kişilik ekip", en: "Team of 4" },
      context: { tr: "Yapay Zekânın Matematik Temelleri dersi dönem projesi", en: "Mathematical Foundations of AI course project" },
      contribution: { tr: "Uygulamanın 2.0 sürümünü Flutter ile baştan tasarlayıp geliştirdim: giriş, teşhis, sinir ağı, Model Lab ve ayarlar ekranları; model ağırlıklarını uygulamaya gömüp sonuçları eski sürümle test ettim, kodu GitHub'a ve APK'yı sürüm sayfasına yükledim. Sunumda veri hazırlığı, model tasarımı, aktivasyon, maliyet fonksiyonu ve gradyan inişi bölümlerini anlattım.", en: "I redesigned and rebuilt the app's version 2.0 in Flutter: welcome, diagnosis, neural network, Model Lab and settings screens; embedded the model weights, tested results against the earlier version, and published the code on GitHub with the APK as a release. In the presentation I covered data preparation, model design, activation, the cost function and gradient descent." },
      highlights: [
        { tr: "Yalnızca NumPy, pandas ve Matplotlib; 121 parametreli ağ sıfırdan kodlandı", en: "Only NumPy, pandas and Matplotlib; a 121-parameter network coded from scratch" },
        { tr: "UCI Heart Disease (Cleveland) verisi: 297 hasta, 13 klinik bulgu", en: "UCI Heart Disease (Cleveland): 297 patients, 13 clinical findings" },
        { tr: "Aşırı öğrenmeye karşı erken durdurma, 5 katlı çapraz doğrulama ve λ seçimi", en: "Early stopping, 5-fold cross-validation and λ tuning against overfitting" },
        { tr: "İnternetsiz çalışan Flutter uygulaması: canlı risk hesabı, dokunarak incelenen 13-8-1 ağ, Model Lab, açık/koyu tema, büyük yazı ve Türkçe–İngilizce", en: "Offline Flutter app: live risk score, a tappable 13-8-1 network view, Model Lab, light/dark theme, large text and Turkish–English" }
      ],
      result: { tr: "5 katlı çapraz doğrulamada ortalama %83,48 (±3,52) doğruluk.", en: "Mean accuracy of 83.48% (±3.52) in 5-fold cross-validation." },
      tech: ["Python", "NumPy", "pandas", "Matplotlib", { tr: "Yapay sinir ağları (MLP)", en: "Neural networks (MLP)" }, "Flutter", "Dart"],
      challenges: [
        { problem: { tr: "İlk eğitimde (λ = 1,0, 1500 tur) model eğitim verisini ezberledi; test kaybı 0,727'ye çıktı ve test doğruluğu %78,33'te kaldı.", en: "In the first run (λ = 1.0, 1,500 epochs) the model memorised the training data; test loss rose to 0.727 and test accuracy stayed at 78.33%." }, solution: { tr: "L2 düzenlileştirme katsayısını {0; 0,5; 1; 2; 5; 10} arasında taradık, en düşük kaybı veren λ = 5,0'ı seçtik ve en iyi ağırlıkları 351. epoch'ta geri yükleyen erken durdurma ekledik. 5 katlı çapraz doğrulamada doğruluk %83,48'e çıktı.", en: "We searched the L2 coefficient over {0; 0.5; 1; 2; 5; 10}, chose λ = 5.0 for the lowest loss, and added early stopping that restores the best weights at epoch 351. Accuracy in 5-fold cross-validation rose to 83.48%." } },
        { problem: { tr: "Eski uygulama %67,57 olasılığı \"düşük risk\" diye gösteriyordu; oysa sonuç yalnızca seçili eşiğin altında kalmıştı.", en: "The old app labelled a 67.57% probability as \"low risk\", although it had only fallen below the selected threshold." }, solution: { tr: "Varsayılan eşiği en yüksek F1 skorunu veren τ = 0,5 yaptık; sonucu \"Eşik altı / üstü (Sınıf 0 / 1)\" diye gösterdik ve her eşikte kaçırılan hasta ile yanlış alarm sayısını Model Lab'a ekledik.", en: "We set the default threshold to τ = 0.5, which gives the best F1 score, showed the result as \"below / above threshold (class 0 / 1)\", and added missed patients and false alarms for each threshold to Model Lab." } },
        { problem: { tr: "Yeni uygulamayı yazarken modelin kaynak kodu elimizde değildi; ağırlıklar yalnızca eski APK'nın içinde duruyordu.", en: "When writing the new app we didn't have the model's source code; the weights only existed inside the old APK." }, solution: { tr: "Ağırlıkları ve standardizasyon değerlerini APK'dan çıkarıp uygulamaya gömdüm; iki test hastasında eski sürümle aynı sonucu (%67,57 ve %97,15) verdiğini otomatik testlerle doğruladım.", en: "I extracted the weights and standardisation values from the APK and embedded them in the app, then verified with automated tests that two test patients give the same results as the old version (67.57% and 97.15%)." } }
      ],
      gallery: [
        { src: "assets/img/projects/kardiyo-ana-ekran.jpg", phone: true, caption: { tr: "Ana ekran: 13 soruluk hesap ve modelin özeti", en: "Home screen: the 13-question check and a model summary" } },
        { src: "assets/img/projects/kardiyo-teshis.jpg", phone: true, caption: { tr: "Teşhis: olasılık her cevapta yeniden hesaplanıyor, eşik seçilebiliyor", en: "Diagnosis: the probability updates with every answer, with a selectable threshold" } },
        { src: "assets/img/projects/kardiyo-sinir-agi.jpg", phone: true, caption: { tr: "Sinir ağı: 13-8-1 ağda sinyalin yolu, nörona dokununca ayrıntı", en: "Neural network: the signal's path through the 13-8-1 network, with details per neuron" } },
        { src: "assets/img/projects/kardiyo-hesap-adimlari.jpg", phone: true, caption: { tr: "Hesap adım adım: standartlaştırmadan karara 5 adım ve Z-skor tablosu", en: "Step by step: five steps from standardisation to decision, plus a z-score table" } },
        { src: "assets/img/projects/kardiyo-model-lab.jpg", phone: true, caption: { tr: "Model Lab: doğruluk kıyaslaması ve eğitim ayarları", en: "Model Lab: accuracy comparison and training settings" } },
        { src: "assets/img/projects/kardiyo-ayarlar.jpg", phone: true, caption: { tr: "Ayarlar: tema, yazı boyutu, yüksek kontrast ve dil", en: "Settings: theme, text size, high contrast and language" } },
        { src: "assets/img/projects/kardiyo-ilk-egitim.jpg", caption: { tr: "İlk eğitim: 200. turdan sonra test kaybı yükseliyor", en: "First run: test loss climbs after epoch 200" } },
        { src: "assets/img/projects/kardiyo-erken-durdurma.jpg", caption: { tr: "Final model: λ = 5,0 ve 351. epoch'ta erken durdurma", en: "Final model: λ = 5.0 and early stopping at epoch 351" } }
      ],
      links: { demo: "", release: "https://github.com/gunesdg/kardiyo-mlp/releases", code: "https://github.com/gunesdg/kardiyo-mlp" }
    },
    {
      slug: "solea-ai",
      title: { tr: "Solea AI", en: "Solea AI" },
      subtitle: { tr: "Yapay zekâ uygulaması için abonelik yönetim sistemi", en: "Subscription management system for an AI app" },
      categories: ["web", "analysis"],
      year: "2026",
      featured: true,
      badge: { tr: "Veritabanı · Bireysel proje", en: "Database · Solo project" },
      visual: "data",
      image: "assets/img/projects/solea-genel-bakis.jpg",
      imageAlt: { tr: "Solea AI yönetim panelinin genel bakış ekranı: paket yörüngeleri, aktif abone ve gelir kartları", en: "Solea AI admin panel overview: plan orbits, active subscriber and revenue cards" },
      summary: { tr: "Kurgusal bir yapay zekâ uygulamasının kullanıcılarını, paketlerini, aboneliklerini, ödemelerini ve destek taleplerini yöneten veritabanı ve yönetim paneli. Veri SQL Server'da duruyor; panel gelir, iptal ve kullanım analizlerini doğrudan veritabanından hesaplıyor.", en: "A database and admin panel that manages the users, plans, subscriptions, payments and support tickets of a fictional AI app. The data lives in SQL Server, and the panel computes revenue, churn and usage analytics straight from the database." },
      role: { tr: "Veritabanı tasarımı, backend ve arayüz", en: "Database design, backend & frontend" },
      team: { tr: "Bireysel", en: "Solo" },
      context: { tr: "Veritabanı dersi dönem projesi", en: "Database course project" },
      contribution: { tr: "Projenin tamamını tek başıma yaptım: ER modeli ve şema, veri üretme ve temizleme betikleri, T-SQL sorguları, Flask API, React arayüzü, testler, rapor ve README.", en: "I built the whole project on my own: ER model and schema, data generation and cleaning scripts, T-SQL queries, Flask API, React frontend, tests, report and README." },
      highlights: [
        { tr: "3NF'de 18 tablo; bire bir, bire çok ve çoka çok ilişkiler; PK, FK, NOT NULL, UNIQUE, CHECK ve DEFAULT kısıtları", en: "18 tables in 3NF; one-to-one, one-to-many and many-to-many relations; PK, FK, NOT NULL, UNIQUE, CHECK and DEFAULT constraints" },
        { tr: "Yaklaşık 280 bin kayıtlık sentetik veri; hatalı ve tekrar eden 138 kayıt temizlenip loglandı", en: "About 280k synthetic records; 138 faulty or duplicate records cleaned and logged" },
        { tr: "30 SELECT ve 16 CRUD sorgusu, 17 ileri düzey analiz, görünümler ve 10'dan fazla iş kuralı", en: "30 SELECT and 16 CRUD queries, 17 advanced analyses, views and 10+ business rules" },
        { tr: "KPI'lar ve gelir, iptal, kohort grafikleriyle yönetim paneli; CRUD ekranları, filtreler ve SQL sorgu paneli", en: "Admin dashboard with KPIs and revenue, churn and cohort charts; CRUD screens, filters and a SQL query panel" },
        { tr: "56 test senaryosunun hepsi başarılı; ER diyagramı, rapor ve veritabanı yedeği depoda", en: "All 56 test scenarios pass; ER diagram, report and database backup in the repo" }
      ],
      result: null,
      tech: ["SQL Server (T-SQL)", "Python", "Flask", "pyodbc", "React", "TypeScript", "Vite", "Tailwind CSS"],
      challenges: [
        { problem: { tr: "Üretilen veride hatalı, eksik ve tekrarlanan kayıtlar vardı; bunlar doğrudan yüklenirse raporlar yanlış çıkacaktı.", en: "The generated data contained faulty, missing and duplicate records; loading them as-is would have skewed the reports." }, solution: { tr: "Yükleme betiğine temizleme kuralları yazdım: 138 kayıt (40 kullanıcı, 23 ödeme, 75 kullanım kaydı) reddedildi, 65 alan düzeltildi ve her aktarım nedenleriyle birlikte loglanıp raporlandı.", en: "I wrote cleaning rules into the load script: 138 records (40 users, 23 payments, 75 usage logs) were rejected, 65 fields were corrected, and every import was logged and reported with reasons." } },
        { problem: { tr: "Aynı sorgular hem uygulamanın SQL panelinde, hem teslim edilen SQL dosyasında, hem de raporda yer alıyordu; elle kopyalamak tutarsızlığa yol açacaktı.", en: "The same queries appeared in the app's SQL panel, the submitted SQL file and the report; copying them by hand would have caused drift." }, solution: { tr: "Tüm sorguları tek bir katalog dosyasında (sorgular.py) topladım; panel, TumKodlar.sql ve rapor tablosu bu dosyadan üretiliyor. Kullanıcı girdileri SQL'e eklenmiyor, parametre olarak gönderiliyor.", en: "I gathered every query in a single catalog file (sorgular.py); the panel, TumKodlar.sql and the report table are all generated from it. User input is never spliced into SQL; it is sent as parameters." } },
        { problem: { tr: "Kurallara aykırı bir kayıt girildiğinde kullanıcı SQL Server'ın anlaşılmaz hata metnini görüyordu.", en: "When a record broke a rule, the user saw SQL Server's cryptic error text." }, solution: { tr: "Kuralları veritabanında kısıtlarla korudum (UNIQUE, CHECK, FK) ve her kısıt adını Türkçe, ne yapılacağını söyleyen bir mesaja bağladım; örneğin kayıtlı e-postayla ikinci kullanıcı açılamıyor.", en: "I enforced the rules in the database with constraints (UNIQUE, CHECK, FK) and mapped each constraint name to a clear Turkish message that says what to do; for example, a second user can't be created with an existing e-mail." } }
      ],
      gallery: [
        { src: "assets/img/projects/solea-genel-bakis.jpg", caption: { tr: "Genel bakış: KPI'lar ve paket yörüngeleri", en: "Overview: KPIs and plan orbits" } },
        { src: "assets/img/projects/solea-gelir-grafikleri.jpg", caption: { tr: "Gelir ve abonelik grafikleri", en: "Revenue and subscription charts" } },
        { src: "assets/img/projects/solea-kullanici-detay.jpg", caption: { tr: "Kullanıcı detay ekranı", en: "User detail screen" } },
        { src: "assets/img/projects/solea-er-diyagrami.jpg", caption: { tr: "ER diyagramı: 18 tablo", en: "ER diagram: 18 tables" } }
      ],
      links: { demo: "", code: "https://github.com/gunesdg/solea-ai" }
    },
    {
      slug: "unipath",
      title: { tr: "UNIPATH", en: "UNIPATH" },
      subtitle: { tr: "Akıllı kampüs navigasyon uygulaması", en: "Smart campus navigation app" },
      categories: ["mobile", "algo"],
      year: "2026",
      featured: true,
      badge: { tr: "TÜBİTAK 2209-A · Final projesi", en: "TÜBİTAK 2209-A · Final project" },
      visual: "mobile",
      image: "assets/img/projects/unipath-kapak.jpg",
      imageAlt: { tr: "UNIPATH uygulamasının üç ekranı: binalar listesi, ana sayfa ve kampüs haritası", en: "Three screens of the UNIPATH app: building list, home screen and campus map" },
      summary: { tr: "İstanbul Gedik Üniversitesi kampüsünde bina dışı ve bina içi sesli yol tarifi veren; dersliğin dolu olup olmadığını, hocanın ofiste mi derste mi olduğunu ve birimlerin açık olup olmadığını ders programına göre gösteren mobil navigasyon uygulaması.", en: "A mobile navigation app for the Istanbul Gedik University campus that gives spoken directions outdoors and inside buildings, and uses the timetable to show whether a classroom is in use, whether a lecturer is in their office or teaching, and whether offices are open." },
      role: { tr: "Tasarım ve geliştirme", en: "Design & development" },
      team: { tr: "3 kişilik ekip", en: "Team of 3" },
      context: { tr: "YAZ305 Mobil Uygulama dersi final projesi · TÜBİTAK 2209-A başvurusu", en: "YAZ305 Mobile Applications final project · TÜBİTAK 2209-A application" },
      contribution: { tr: "Projenin tasarım ve geliştirme çalışmalarında yer aldım; kampüs içi rota hesaplama, sesli yönlendirme ve verilerin yönetimine yönelik çözümler üzerinde çalıştım.", en: "I took part in design and development, working on in-campus route calculation, voice guidance and data management." },
      highlights: [
        { tr: "Dijkstra (kampüs) ve A* (bina içi) ile tek parça birleşik rota; asansör tercihi", en: "One combined route with Dijkstra (campus) and A* (indoors); elevator preference" },
        { tr: "Rota Planla ve \"Şu an neredeyim?\" ile rotanın bulunulan yerden yeniden hesaplanması", en: "Route planner and \"Where am I now?\" to recalculate from the current spot" },
        { tr: "Ders programına göre canlı durum: dolu/boş derslik, hoca ofiste mi derste mi, birim mesai saatleri", en: "Live status from the timetable: busy/free rooms, lecturer in office or teaching, office hours" },
        { tr: "Boş Derslik Bul, favori yerler ve kayıtlı rotalar (shared_preferences)", en: "Find a free room, favourite places and saved routes (shared_preferences)" },
        { tr: "Sesle arama ve Türkçe sesli adım adım yol tarifi (speech_to_text, flutter_tts)", en: "Voice search and spoken Turkish turn-by-turn directions (speech_to_text, flutter_tts)" },
        { tr: "Cloud Firestore'da 5 koleksiyon, 110 belge; internet yoksa önbellek ve uygulama içi yedekle çalışma", en: "5 Cloud Firestore collections, 110 documents; works offline from cache and a bundled backup" },
        { tr: "3 bloğun 29 katı CustomPainter ile kodla çizildi; flutter test ile 91 otomatik test", en: "29 floors of 3 blocks drawn in code with CustomPainter; 91 automated tests with flutter test" }
      ],
      result: null,
      tech: ["Flutter", "Dart", "Firebase Cloud Firestore", "shared_preferences", "flutter_tts", "speech_to_text", "Material 3", "Dijkstra", "A*"],
      challenges: [
        { problem: { tr: "Kat planları yalnızca ölçeksiz görsellerdi; bir resim üzerinde oda vurgulamak ya da rota çizmek mümkün değildi.", en: "The floor plans were only unscaled images; you can't highlight a room or draw a route on a picture." }, solution: { tr: "Ekip olarak 3 bloğun 29 katını veriye çevirdik: her oda normalize koordinatlarla tanımlandı ve Flutter'ın CustomPainter'ıyla kodla çizildi. Böylece arama sonucu doğrudan haritadaki odaya bağlanıyor ve rota planın üstüne çiziliyor.", en: "As a team we turned the 29 floors of 3 blocks into data: each room is defined with normalised coordinates and drawn in code with Flutter's CustomPainter, so a search result links straight to the room on the map and the route is drawn over the plan." } },
        { problem: { tr: "Bina içinde GPS güvenilir çalışmıyor; kullanıcının nerede olduğunu otomatik bilemiyorduk.", en: "GPS isn't reliable indoors, so we couldn't know automatically where the user was." }, solution: { tr: "Başlangıç noktasını kullanıcının seçtiği \"Rota Planla\" ekranını ve \"Şu an neredeyim?\" düğmesini ekledik; kaybolan kullanıcı yerini seçince rota oradan yeniden hesaplanıyor.", en: "We added a \"Plan Route\" screen where the user picks the start, plus a \"Where am I now?\" button; when a lost user picks their spot, the route is recalculated from there." } },
        { problem: { tr: "Kampüsteki yol ile bina içindeki koridorlar ayrı yapılardı; tek bir rota vermek gerekiyordu.", en: "Campus paths and indoor corridors were separate structures, yet users needed one route." }, solution: { tr: "Bina içinde A*, kampüs yolunda Dijkstra kullanıp üç parçayı (çıkılan bina, kampüs, varılan bina) tek rotada birleştirdik; asansör tercihi ve sağ/sol dönüş tarifi de bu rotadan üretiliyor.", en: "We used A* indoors and Dijkstra on campus paths and stitched the three legs (start building, campus, destination building) into one route; elevator preference and left/right turn directions are generated from it." } },
        { problem: { tr: "İnternet olmadığında uygulamanın boş kalmaması gerekiyordu.", en: "The app couldn't go blank without an internet connection." }, solution: { tr: "Veriyi üç katmandan okuduk: önce Cloud Firestore, yoksa son okunan önbellek, o da yoksa uygulamanın içindeki JSON yedeği.", en: "We read data in three layers: Cloud Firestore first, then the last cached copy, then a JSON backup bundled in the app." } }
      ],
      gallery: [
        { src: "assets/img/projects/unipath-acilis.jpg", phone: true, caption: { tr: "Açılış ekranı", en: "Splash screen" } },
        { src: "assets/img/projects/unipath-ana-sayfa.jpg", phone: true, caption: { tr: "Ana sayfa: arama, hızlı işlemler ve şu anki konum", en: "Home: search, quick actions and current location" } },
        { src: "assets/img/projects/unipath-binalar.jpg", phone: true, caption: { tr: "Binalar ve yakın noktalar", en: "Buildings and nearby places" } },
        { src: "assets/img/projects/unipath-rota-planla.jpg", phone: true, caption: { tr: "Rota planla: başlangıç ve varış, asansörlü erişilebilir rota seçeneği", en: "Route planner: start and destination, with an accessible elevator option" } },
        { src: "assets/img/projects/unipath-kampus-haritasi.jpg", phone: true, caption: { tr: "Kampüs haritası: binalar ve önemli noktalar şematik görünümde", en: "Campus map: buildings and key spots in a schematic view" } },
        { src: "assets/img/projects/unipath-bos-derslik.jpg", phone: true, caption: { tr: "Boş derslik bul: seçilen saatte boş olan sınıflar", en: "Free classroom finder: rooms that are free at the chosen time" } },
        { src: "assets/img/projects/unipath-ayarlar.jpg", phone: true, caption: { tr: "Ayarlar: asansör tercihi, sesli yol tarifi ve tema", en: "Settings: elevator preference, spoken directions and theme" } }
      ],
      links: { demo: "", code: "" }
    },
    {
      slug: "anatolia-ai",
      title: { tr: "Anatolia AI", en: "Anatolia AI" },
      subtitle: { tr: "Yapay zekâ destekli katılım bankacılığı analiz platformu", en: "AI-powered participation banking analysis platform" },
      categories: ["ai", "web"],
      year: "2026",
      featured: true,
      badge: { tr: "TEKNOFEST 5. ✦", en: "TEKNOFEST 5th ✦" },
      visual: "data",
      image: "assets/img/projects/anatolia-karsilastirma.jpg",
      imageAlt: { tr: "Anatolia AI karşılaştırma paneli: katılım bankalarının kâr payı oranları, güven puanı ve kaynak bağlantılarıyla", en: "Anatolia AI comparison panel: participation banks' profit-share rates with confidence scores and source links" },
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
      challenges: [
        { problem: { tr: "Python'un küçük harf dönüşümü Türkçe İ/I harflerini yanlış çeviriyordu; \"ÜCRETSİZ\" yazan bir belge \"masraf var\" diye sınıflanabiliyordu.", en: "Python's lower-casing mishandles Turkish İ/I, so a document saying \"ÜCRETSİZ\" (free of charge) could be classed as \"has fees\"." }, solution: { tr: "Ekip olarak bütün eşleştirmeleri Türkçeye uygun tek bir normalleştirme fonksiyonundan geçirdik; aynı hata projede üç ayrı yerde düzeltildi.", en: "As a team we routed every match through one Turkish-aware normalisation function; the same bug was fixed in three places." } },
        { problem: { tr: "\"1.500,00 TL\" gibi Türkçe sayılar 1,0 TL olarak okunuyor, bankalar arası karşılaştırma bozuluyordu.", en: "Turkish-formatted numbers such as \"1.500,00 TL\" were read as 1.0 TL, breaking the bank comparison." }, solution: { tr: "Türkçe binlik ve ondalık ayırıcıyı tanıyan bir sayı ayrıştırıcı yazıldı; ekran görüntüsünde 1.500 TL artık doğru okunuyor.", en: "A number parser that understands Turkish thousands and decimal separators was written; 1,500 TL is now read correctly." } },
        { problem: { tr: "Chatbot banka adını filtrelemediği için bir bankanın sorusunu başka bir bankanın oranıyla cevaplayabiliyordu.", en: "Because the chatbot didn't filter by bank name, it could answer a question about one bank with another bank's rate." }, solution: { tr: "Sorudaki banka adını algılayan bir adım ve kanıt eşiği eklendi; cevap yalnızca o bankanın belgelerinden üretiliyor.", en: "A step that detects the bank named in the question, plus an evidence threshold, was added; answers now come only from that bank's documents." } }
      ],
      gallery: [
        { src: "assets/img/projects/anatolia-karsilastirma.jpg", caption: { tr: "Karşılaştırma paneli: bankalar, değerler ve kaynakları", en: "Comparison panel: banks, values and their sources" } },
        { src: "assets/img/projects/anatolia-kaynak-vurgulama.jpg", caption: { tr: "Jüri denetim paneli: her değerin kaynak metni", en: "Jury audit panel: the source text behind each value" } }
      ],
      links: { demo: "", code: "https://github.com/mehmetefeaytas/anatoliaAI" }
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
      image: "assets/img/projects/my-admin-kapak.jpg",
      imageAlt: { tr: "my-admin için temsili kapak çizimi: görev listesi ve mesaj kutusu olan yönetim paneli (ekran görüntüsü değil)", en: "Illustrative cover for my-admin: an admin panel with a task list and a message box (not a screenshot)" },
      summary: { tr: "Laravel'i öğrenmek için geliştirdiğim; kullanıcı ve yönetici rollerine göre farklı arayüzler sunan, görev yönetimi ve mesajlaşma özelliklerine sahip web tabanlı panel.", en: "A web-based panel I built to learn Laravel, with role-specific interfaces for users and admins, task management and messaging." },
      role: { tr: "Yarı zamanlı öğrenci geliştirici", en: "Part-time student developer" },
      team: null,
      context: { tr: "Yazılım Ofisi'nde Laravel öğrenme görevi", en: "Laravel learning assignment at the Software Office" },
      contribution: { tr: "İstanbul Gedik Üniversitesi Yazılım Ofisi'nde yarı zamanlı çalışırken Laravel'i öğrenmem için verilen bir görevdi. Uygulamayı önce saf PHP ve SQLite ile yazdım, ardından Laravel (MVC) ve MySQL'e taşıdım. Görev yönetimi, kullanıcı yetkilendirme, profil ve mesajlaşma modülleri üzerinde çalışarak veritabanı işlemleri ve MVC mimarisi konusunda deneyim kazandım. GitHub'daki depo, uygulamanın PHP ve SQLite ile yazılmış sürümünü içeriyor.", en: "This was an assignment given to me to learn Laravel while working part-time at the Istanbul Gedik University Software Office. I first wrote the app in plain PHP with SQLite, then moved it to Laravel (MVC) and MySQL. Working on task management, authorization, profile and messaging modules gave me hands-on experience with database operations and MVC. The GitHub repository contains the version written in PHP with SQLite." },
      highlights: [
        { tr: "Admin ve kullanıcı için iki ayrı panel", en: "Two separate panels for admins and users" },
        { tr: "Görev, mesajlaşma ve yetkilendirme modülleri 3–4 haftada uçtan uca", en: "Task, messaging and authorization modules delivered end-to-end in 3–4 weeks" },
        { tr: "Saf PHP'den Laravel'e (MVC) geçiş", en: "Migration from plain PHP to Laravel (MVC)" },
        { tr: "Sonradan Laravel ve MySQL'e taşındı", en: "Later moved to Laravel and MySQL" }
      ],
      result: null,
      tech: ["PHP", "SQLite", "PDO", "SQL", "AdminLTE", "Bootstrap"],
      challenges: [
        { problem: { tr: "Her kullanıcı yalnızca kendi görevlerini görmeli ve değiştirebilmeliydi; adresteki görev numarasını değiştiren biri başkasının görevine ulaşabilirdi.", en: "Each user had to see and change only their own tasks; someone editing the task id in the URL could reach another user's task." }, solution: { tr: "Görevleri okuyan, güncelleyen ve silen her sorguya oturumdaki kullanıcının kimliğini koşul olarak ekledim; böylece başkasının görevine dokunan bir istek hiçbir kaydı etkilemiyor.", en: "I added the signed-in user's id as a condition to every query that reads, updates or deletes tasks, so a request aimed at someone else's task affects no rows." } },
        { problem: { tr: "Yönetici bir kullanıcıyı pasif yaptığında ya da rolünü değiştirdiğinde, o kullanıcının açık oturumu eski yetkilerle çalışmaya devam edebilirdi.", en: "When an admin deactivated a user or changed their role, that user's open session could keep working with the old permissions." }, solution: { tr: "Rolü ve aktiflik durumunu oturumda saklamak yerine her istekte veritabanından okudum; pasif ya da silinmiş kullanıcının oturumu hemen düşüyor. Yöneticinin kendi hesabını pasif yapması ya da silmesi de engelli.", en: "Instead of keeping the role and active flag in the session, I read them from the database on every request, so an inactive or deleted user is signed out at once. Admins also can't deactivate or delete their own account." } },
        { problem: { tr: "Tek kullanıcılı ilk sürümdeki görevler çok kullanıcılı yapıya geçerken sahipsiz kalıyordu ve eski durum adları yenileriyle uyuşmuyordu.", en: "Moving from the single-user first version to multiple users left existing tasks without an owner, and old status names didn't match the new ones." }, solution: { tr: "Tek bir işlem (transaction) içinde çalışan bir geçiş betiği yazdım: görev tablosuna kullanıcı sütununu ekliyor, sahipsiz görevleri ilk yöneticiye atıyor ve eski durum adlarını güncelliyor. Betik birden fazla çalıştırılsa da veriyi bozmuyor.", en: "I wrote a migration script that runs in a single transaction: it adds the owner column to the tasks table, assigns ownerless tasks to the first admin and renames old statuses. Running it more than once doesn't damage the data." } },
        { problem: { tr: "Formlar, başka bir siteden gönderilen sahte isteklere ve parola güvenliği sorunlarına açık olmamalıydı.", en: "Forms had to be safe from forged requests sent from another site, and passwords had to be stored safely." }, solution: { tr: "Her forma oturuma bağlı bir CSRF anahtarı ekleyip sabit süreli karşılaştırmayla doğruladım; parolaları hash'leyerek sakladım, tüm sorgularda hazır ifadeler (prepared statements) kullandım. Yönetici hesabı oluşturma ve parola sıfırlama yalnızca terminalden çalışıyor.", en: "I added a session-bound CSRF token to every form and checked it with a constant-time comparison, stored passwords hashed and used prepared statements for every query. Creating an admin account and resetting a password only work from the terminal." } }
      ],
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
      image: "assets/img/projects/sinav-cakisma-grafi.jpg",
      imageAlt: { tr: "Sınav çizelgeleyicinin çakışma grafı: dersler düğüm, çakışmalar kenar olarak renklendirilmiş", en: "Exam scheduler conflict graph: courses as coloured vertices, conflicts as edges" },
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
      challenges: [
        { problem: { tr: "Aynı öğrencisi ya da hocası olan dersler aynı saate düşmemeliydi; basit sıralamayla renklendirme gereğinden fazla zaman dilimi kullanabiliyordu.", en: "Courses sharing students or a lecturer couldn't fall in the same slot, and naive greedy colouring could use more time slots than needed." }, solution: { tr: "Dersleri düğüm, çakışmaları kenar olarak modelledim; Greedy ile DSATUR'u karşılaştırdım ve en kısıtlı dersi önce yerleştiren DSATUR'u kullandım.", en: "I modelled courses as vertices and conflicts as edges, compared Greedy with DSATUR, and used DSATUR, which places the most constrained course first." } },
        { problem: { tr: "Zaman dilimi bulunsa bile dersliklerin kapasitesi her derse yetmiyordu.", en: "Even with a time slot found, room capacity didn't fit every course." }, solution: { tr: "Her zaman diliminde ders–derslik atamasını kapasite kısıtlı bipartite matching ile yaptım.", en: "Within each slot I assigned courses to rooms with capacity-constrained bipartite matching." } }
      ],
      gallery: [
        { src: "assets/img/projects/sinav-cakisma-grafi.jpg", caption: { tr: "Çakışma grafı: 5 ders, 10 çakışma; DSATUR ve Greedy aynı sonuca, 5 zaman dilimine ulaşıyor", en: "Conflict graph: 5 courses and 10 conflicts; DSATUR and Greedy both reach 5 time slots" } }
      ],
      links: { demo: "", code: "https://github.com/gunesdg/GraphColoring-ExamScheduler" }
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
      image: "assets/img/projects/ogrenci-yonetim-kapak.jpg",
      imageAlt: { tr: "Öğrenci Kayıt ve Yönetim Sistemi için temsili kapak çizimi: düzenle ve sil düğmeli öğrenci tablosu ile kayıt formu (ekran görüntüsü değil)", en: "Illustrative cover for the Student Registration System: a student table with edit and delete buttons and a form (not a screenshot)" },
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
      challenges: [
        { problem: { tr: "Öğrenci ekleme ve güncelleme için iki ayrı form yazmak aynı kodu iki kez tekrarlamak demekti.", en: "Separate forms for adding and editing a student would have meant writing the same code twice." }, solution: { tr: "Tek bir form kullandım: form bir öğrenci numarasıyla açılırsa kaydı veritabanından yükleyip güncelliyor, numarasız açılırsa yeni kayıt ekliyor.", en: "I used one form: opened with a student id it loads that record and updates it, opened without one it adds a new record." } },
        { problem: { tr: "Ekleme, güncelleme ya da silmeden sonra tablodaki liste eski kalabiliyordu.", en: "After an add, edit or delete, the list in the table could go stale." }, solution: { tr: "Her işlemden sonra listeyi veritabanından yeniden okuyup tabloyu baştan doldurdum; güncelle ve sil düğmelerini doğrudan tablo satırına koyup tıklanan sütuna göre ilgili işlemi çalıştırdım.", en: "After every operation I re-read the list from the database and refilled the table. I put the edit and delete buttons right in each row and ran the matching operation based on the clicked column." } },
        { problem: { tr: "Veritabanı bağlantılarının açık kalmaması ve kullanıcı girdisinin SQL sorgusunu bozamaması gerekiyordu.", en: "Database connections must not be left open, and user input must not be able to break the SQL query." }, solution: { tr: "Bağlantıyı tek bir sınıfta topladım ve her işlemi using bloğu içinde açıp kapattım; tüm sorgularda değerleri parametre olarak gönderdim.", en: "I kept the connection in a single class, opened and closed it inside a using block for every operation, and passed all values as query parameters." } }
      ],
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
      image: "assets/img/projects/ai-platform-kapak.jpg",
      imageAlt: { tr: "Web platformu dağıtımı için temsili kapak çizimi: git push ve vercel komutlarından yayındaki sohbet arayüzüne ok (ekran görüntüsü değil)", en: "Illustrative cover for the platform deployment: an arrow from git push and vercel commands to the live chat interface (not a screenshot)" },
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
      challenges: [
        { problem: { tr: "Başkası tarafından yazılmış açık kaynak bir yapay zekâ altyapısını kendi ortamımda çalışır hâle getirip yayına almam gerekiyordu.", en: "I needed to get an open-source AI backend written by someone else running in my own environment and then ship it." }, solution: { tr: "Kaynak kodu inceleyip backend yapılandırmasını kendi ortamıma göre ayarladım, arayüzü kişiselleştirdim ve değişiklikleri Git ile yöneterek uygulamayı Vercel'de yayına aldım.", en: "I studied the source code, configured the backend for my environment, customised the interface, and shipped the app on Vercel while managing changes with Git." } }
      ],
      links: { demo: "", code: "" }
    },
    {
      slug: "mevzuat-asistani",
      title: { tr: "Yapay Zekâ Destekli Mevzuat Asistanı", en: "AI Regulation Assistant" },
      subtitle: { tr: "Yalnızca mevzuattan yanıt veren soru-cevap asistanı", en: "A Q&A assistant that answers only from the regulations" },
      categories: ["ai"],
      year: "2025",
      featured: false,
      badge: null,
      visual: "chat",
      image: "assets/img/projects/mevzuat-asistani-kapak.jpg",
      imageAlt: { tr: "Mevzuat Asistanı'nın açılış ekranı: \"Yönetmelikte ne yazıyor? Kısaca sor.\" başlığı, soru kutusu ve örnek sorular", en: "The Regulation Assistant's start screen: the heading \"What do the regulations say? Just ask.\", the question box and example questions" },
      summary: { tr: "Yanıtlarını yalnızca İstanbul Gedik Üniversitesi'nin 96 yönetmelik ve yönergesinden alan yerel RAG asistanı: her yanıtta döküman ve madde numarasını gösteriyor, mevzuatta karşılığı olmayan sorulara tahmin yürütmek yerine \"bulamadım\" diyor.", en: "A local RAG assistant that answers only from 96 Istanbul Gedik University regulations and directives: every answer cites the document and article number, and questions the regulations don't cover get \"not found\" instead of a guess." },
      role: null, team: null, context: null,
      contribution: { tr: "Mevzuat metinlerini MADDE başlıklarına ve bölüm eklerine göre parçalayan işleme hattını, çok dilli bir embedding modeli ve FAISS ile semantik aramayı, anahtar kelimeyle desteklenen hibrit sıralamayı ve React + Tailwind ile yazılmış, FastAPI ile sunulan web arayüzünü geliştirdim. Cevabın altında dayandığı madde etiketi var; tıklayınca maddenin tam metni açılıyor. Dil modeli yoksa cevap doğrudan madde metninden alıntılanıyor; Ollama ile yerel bir model çalışıyorsa kısa ve samimi bir cevap yazıyor.", en: "I built the pipeline that splits regulation texts by their articles and department annexes, semantic search with a multilingual embedding model and FAISS, keyword-assisted hybrid ranking, and a web interface written in React + Tailwind and served with FastAPI. Each answer shows the article it rests on; clicking it opens the full text. Without a language model the answer is quoted straight from the article; with a local model running through Ollama it writes a short, friendly answer." },
      highlights: [
        { tr: "Yalnızca mevzuattan yanıt: karşılığı yoksa \"bulamadım\" der", en: "Answers only from the regulations: says \"not found\" otherwise" },
        { tr: "Her yanıtta döküman adı ve madde numarası", en: "Every answer cites the document and article number" },
        { tr: "Tamamen yerel ve ücretsiz: ücretli API yok", en: "Fully local and free: no paid API" }
      ],
      result: null,
      tech: ["Python", "sentence-transformers", "FAISS", "RAG", "FastAPI", "React", "Tailwind CSS", "Ollama"],
      gallery: [
        { src: "assets/img/projects/mevzuat-asistani-bos-ekran.jpg", caption: { tr: "Açılış ekranı: soru kutusu ve örnek sorular", en: "Start screen: the question box and example questions" } },
        { src: "assets/img/projects/mevzuat-asistani-staj-cevabi.jpg", caption: { tr: "Cevap: yönergedeki cümleler, dayandığı madde etiketleri ve diğer ilgili maddeler", en: "Answer: sentences from the directive, the articles it rests on and other related articles" } }
      ],
      challenges: [
        { problem: { tr: "Genel amaçlı bir dil modeli yönetmelikler hakkında kulağa doğru gelen ama belgede olmayan yanıtlar uydurabiliyordu.", en: "A general-purpose language model could make up answers about regulations that sounded right but weren't in the documents." }, solution: { tr: "Asistanı kapalı bir veri setiyle, RAG yaklaşımıyla kurdum. Varsayılan modda yanıt, bulunan maddenin kendi cümlelerinden alıntılanıyor. Bulunan madde soruyu yeterince karşılamıyorsa en yakın madde yanıt diye gösterilmiyor, \"bulamadım\" deniyor. Yerel dil modeli modunda modele yalnızca bulunan maddeler veriliyor ve madde numarası göstermeyen yanıtlar reddediliyor.", en: "I built the assistant on a closed dataset with a RAG approach. By default the answer is quoted from the retrieved article's own sentences. If the best article doesn't really cover the question, it isn't presented as an answer; the assistant says \"not found\". In local language model mode the model only sees the retrieved articles, and answers that don't cite an article number are rejected." } },
        { problem: { tr: "Birçok birimin birbirine çok benzeyen staj ve uygulama yönergeleri var; yalnızca anlam benzerliğiyle arama, soruda adı geçen bölüm yerine başka bir bölümün yönergesini öne çıkarabiliyordu.", en: "Many units have near-identical internship and practice directives; ranking by meaning alone could surface another department's directive instead of the one named in the question." }, solution: { tr: "Sıralamayı hibrit yaptım: anlam benzerliği %70, sorudaki kelimelerin döküman ve madde başlığında geçmesi %30 ağırlık alıyor. Türkçe ekleri tolere etmek için basit bir kök bulma ve alan terimleri için eş anlamlı sözlüğü ekledim.", en: "I made ranking hybrid: semantic similarity weighs 70% and the question's words appearing in the document and article titles 30%. I added simple stemming to tolerate Turkish suffixes and a synonym list for domain terms." } }
      ],
      links: { demo: "", code: "https://github.com/gunesdg/mevzuat-asistani" }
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
      image: "assets/img/projects/masaustu-prototipleri-kapak.jpg",
      imageAlt: { tr: "Masaüstü Uygulama Prototipleri için temsili kapak çizimi: üst üste pencereler ve kalıtım gösteren sınıf diyagramı (ekran görüntüsü değil)", en: "Illustrative cover for the Desktop Prototypes: overlapping windows and a class diagram showing inheritance (not a screenshot)" },
      summary: { tr: "Nesne Yönelimli Programlama dersi kapsamında geliştirilen çeşitli masaüstü yazılım mimarisi ve veritabanı entegrasyonu örnekleri.", en: "A set of desktop software architecture and database integration examples built for the Object-Oriented Programming course." },
      role: null, team: null,
      context: { tr: "Nesne Yönelimli Programlama dersi", en: "Object-Oriented Programming course" },
      contribution: { tr: "Hata ayıklama, veritabanı bağlantı yönetimi ve sistem mimarisi dokümantasyonu çalışmalarını yaptım.", en: "I handled debugging, database connection management and system architecture documentation." },
      highlights: [],
      result: null,
      tech: ["C#", "Visual Studio", "SQL", "OOP"],
      links: { demo: "", code: "" }
    }
  ],

  /* ---------------- BAŞARILAR & ETKİNLİKLER ---------------- */
  // kind: hackathon | competition | club | talk | volunteer | award | event | research
  // cert: varsa ilgili sertifikanın id'si → "Belgeyi gör" bağlantısı çıkar
  // project: varsa ilgili projenin slug'ı → "İlgili proje" bağlantısı çıkar
  achievements: [
    { kind: "event", date: { tr: "18 Aralık 2026", en: "18 Dec 2026" }, icon: "atom", title: { tr: "Kuantum Dünyasında İnsan, Güven ve Gelecek", en: "People, Trust and the Future in a Quantum World" }, text: { tr: "HSD Gedik ve ACM Gedik iş birliğiyle İstanbul Gedik Üniversitesi'nde düzenlenen etkinliğe katılım.", en: "Attended the event organised by HSD Gedik and ACM Gedik at Istanbul Gedik University." }, result: null, cert: "acm-kuantum" },
    { kind: "award", date: { tr: "Eylül–Ekim 2026", en: "Sep–Oct 2026" }, icon: "trophy", title: { tr: "TEKNOFEST 2026 Güneydoğu · Yapay Zekâ Dil Ajanları Yarışması", en: "TEKNOFEST 2026 Southeast · AI Language Agents Competition" }, text: { tr: "2. Senaryo – Katılım Bankacılığı kategorisinde ekip arkadaşlarımla geliştirdiğimiz Anatolia AI ile finale kaldık. Final Şanlıurfa'da yapıldı.", en: "Reached the finals in Scenario 2 – Participation Banking with Anatolia AI, built with my teammates. The final was held in Şanlıurfa." }, result: { tr: "Finalist · 5.'lik", en: "Finalist · 5th place" }, project: "anatolia-ai", cert: "teknofest-2026" },
    { kind: "research", date: "2026", icon: "flask-conical", title: { tr: "TÜBİTAK 2209-A Araştırma Projesi Başvurusu", en: "TÜBİTAK 2209-A Research Project Application" }, text: { tr: "Akıllı kampüs navigasyon uygulaması UNIPATH ile üniversite öğrencileri araştırma projeleri programına başvurduk.", en: "Applied to the undergraduate research programme with UNIPATH, our smart campus navigation app." }, result: null, project: "unipath" },
    { kind: "hackathon", date: "2026", icon: "zap", title: { tr: "Teknoloji Odaklı İnovasyon Hackathonu", en: "Technology-Focused Innovation Hackathon" }, text: { tr: "Çevik bir ekiple zaman baskısı altında MVP geliştirdik; sistem tasarımı, veri akış mimarisi ve jüri sunumunda aktif rol aldım.", en: "Built an MVP under time pressure with an agile team; I took an active role in system design, data-flow architecture and the jury pitch." }, result: null },
    { kind: "event", date: { tr: "12 Mart 2026", en: "12 Mar 2026" }, icon: "users", title: { tr: "Yazılım Dünyasında Değişen Roller ve Teknolojide Kadın", en: "Changing Roles in Software and Women in Tech" }, text: { tr: "ACM Gedik ve Yazılım Mühendisliği bölümünün düzenlediği, sektördeki güncel gelişmeler ve teknolojide kadının yeri üzerine seminer.", en: "Seminar by ACM Gedik and the Software Engineering department on industry trends and women's place in tech." }, result: null, cert: "acm-teknolojide-kadin" },
    { kind: "event", date: { tr: "28 Şubat 2026", en: "28 Feb 2026" }, icon: "mic", title: { tr: "ACM Tech & Career Talks #1", en: "ACM Tech & Career Talks #1" }, text: { tr: "Teknoloji ve kariyer söyleşisine aktif katılım.", en: "Active participation in a technology and career talk." }, result: null, cert: "acm-career-talks" },
    { kind: "volunteer", date: { tr: "12 Aralık 2025", en: "12 Dec 2025" }, icon: "sprout", title: { tr: "ACM Gedik ile Fidan Dikme Etkinliği", en: "Tree Planting with ACM Gedik" }, text: { tr: "Çevre bilinci ve sürdürülebilir gelecek için gönüllü katılım.", en: "Volunteered for environmental awareness and a sustainable future." }, result: null, cert: "acm-fidan" },
    { kind: "event", date: { tr: "27 Kasım 2025", en: "27 Nov 2025" }, icon: "plane", title: { tr: "TUSAŞ Teknik Gezisi", en: "Turkish Aerospace (TUSAŞ) Technical Visit" }, text: { tr: "Havacılık ve savunma sanayisinde mühendislik süreçlerini yerinde inceleme fırsatı.", en: "An on-site look at engineering processes in the aerospace and defence industry." }, result: null, cert: "acm-tusas" },
    { kind: "talk", date: "2025", icon: "presentation", title: { tr: "IoT Temelleri Ders Sunumu", en: "IoT Fundamentals Class Presentation" }, text: { tr: "Bir dersimde nesnelerin internetinin (IoT) temellerini akıllı ev örneği üzerinden sunum olarak anlattım.", en: "In one of my classes, I presented the fundamentals of the Internet of Things (IoT) through a smart-home example." }, result: null }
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
      id: "acm-kuantum", group: "event", icon: "atom",
      title: { tr: "Kuantum Dünyasında İnsan, Güven ve Gelecek", en: "People, Trust and the Future in a Quantum World" },
      issuer: "ACM Gedik Student Chapter", date: { tr: "18 Aralık 2026", en: "18 Dec 2026" },
      topic: { tr: "Etkinlik", en: "Event" },
      number: "CERT-MXYMBRFU-EX9ZF3",
      docs: [{ label: { tr: "Katılım sertifikası", en: "Participation" }, image: "assets/img/certs/acm-kuantum.jpg" }]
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
      id: "teknofest-2026", group: "competition", icon: "trophy",
      title: { tr: "TEKNOFEST 2026 · Yapay Zekâ Dil Ajanları Yarışması", en: "TEKNOFEST 2026 · AI Language Agents Competition" },
      issuer: { tr: "T3 Vakfı & TEKNOFEST", en: "T3 Foundation & TEKNOFEST" }, date: { tr: "30 Eylül – 4 Ekim 2026", en: "30 Sep – 4 Oct 2026" },
      topic: { tr: "Finalist", en: "Finalist" },
      note: { tr: "TEKNOFEST 2026 Güneydoğu kapsamında, Şanlıurfa GAP Havalimanı'nda düzenlenen yarışmada finalist olarak katılım belgesi.", en: "Finalist participation certificate from the TEKNOFEST 2026 Southeast competition held at Şanlıurfa GAP Airport." },
      docs: [{ label: { tr: "Katılım belgesi", en: "Participation" }, image: "assets/img/certs/teknofest-2026.jpg", url: "" }]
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
      id: "ai-web", group: "course", icon: "sparkles",
      title: { tr: "Yapay Zekâ ile Web Uygulamanı Tasarla", en: "Design Your Web App with AI" },
      issuer: { tr: "Üçüncü Binyıl Akademi", en: "Üçüncü Binyıl Academy" }, date: "21.02.2026",
      topic: { tr: "Seminer · Claude, React, Tailwind", en: "Seminar · Claude, React, Tailwind" },
      number: "00000052",
      docs: [{ label: { tr: "Seminer katılım sertifikası", en: "Seminar certificate" }, image: "assets/img/certs/ucuncu-binyil-ai-web.jpg", url: "" }]
    },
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
      id: "acm-fidan", group: "event", icon: "sprout",
      title: { tr: "ACM Gedik ile Fidan Dikme Etkinliği", en: "Tree Planting with ACM Gedik" },
      issuer: "ACM Gedik Student Chapter", date: { tr: "12 Aralık 2025", en: "12 Dec 2025" },
      topic: { tr: "Gönüllülük", en: "Volunteering" },
      number: "CERT-MJ3507ST-EQ4NZO",
      docs: [{ label: { tr: "Katılım sertifikası", en: "Participation" }, image: "assets/img/certs/acm-fidan.jpg", url: "https://www.acmgedik.com/sertifika/dogrula/CERT-MJ3507ST-EQ4NZO" }]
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
      id: "acm-tusas", group: "event", icon: "plane",
      title: { tr: "TUSAŞ Teknik Gezisi", en: "Turkish Aerospace (TUSAŞ) Technical Visit" },
      issuer: "ACM Gedik Student Chapter", date: { tr: "27 Kasım 2025", en: "27 Nov 2025" },
      topic: { tr: "Teknik gezi", en: "Technical visit" },
      number: "CERT-MIJ1A5MA-C92VZ0",
      docs: [{ label: { tr: "Katılım sertifikası", en: "Participation" }, image: "assets/img/certs/acm-tusas.jpg", url: "https://www.acmgedik.com/sertifika/dogrula/CERT-MIJ1A5MA-C92VZ0" }]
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
      id: "mulakat-cv", group: "course", icon: "briefcase",
      title: { tr: "Mülakat Teknikleri & Etkili CV Hazırlama", en: "Interview Techniques & Effective CV Writing" },
      issuer: "", date: "2025",
      topic: { tr: "Kariyer", en: "Career" },
      docs: []
    }
  ]
};
