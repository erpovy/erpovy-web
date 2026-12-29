export interface PricingPlan {
  id: string;
  name: string;
  badge: string;
  color: "emerald" | "blue" | "purple";
  tagline: string;
  targetAudience: string;
  annualPrice: string;
  annualPriceMin: number;
  annualPriceMax: number;
  monthlyEquivalent: string;
  monthlyNote: string;
  usersIncluded: number;
  additionalUserPrice?: string;
  setupCost: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "standart",
    name: "Erpovy Standart",
    tagline: "Çekirdek ERP",
    badge: "KOBİ'ler İçin İdeal",
    color: "emerald",
    targetAudience:
      "Finans, satış, satın alma ve stok takibini aynı yerde yöneten işletmeler.",
    annualPrice: "65.000 TL",
    annualPriceMin: 65000,
    annualPriceMax: 65000,
    monthlyEquivalent: "~5.417 TL / ay",
    monthlyNote: "Şirket için tek bir personelin aylık maliyetinden bile düşük!",
    usersIncluded: 3,
    setupCost: "20.000 TL (Tek Seferlik Kurulum & Veri Taşıma)",
    popular: false,
    ctaLabel: "Standart Paket İçin Demo İste",
    features: [
      "Muhasebe & Finans (Fatura, Kasa, Banka, Çek/Senet)",
      "Satış & Teklif Yönetimi",
      "Satın Alma ve Tedarikçi Yönetimi",
      "Stok & Envanter Takibi",
      "Cari Hesaplar & Ekstre Takibi",
      "Temel CRM (Müşteri & İletişim Geçmişi)",
      "Yönetici Özet Dashboard",
      "3 Kullanıcı Lisansı Dahil",
      "Otomatik Bulut Yedekleme & SSL Güvenliği",
      "Standart Bilet & E-Posta Destek",
    ],
  },
  {
    id: "professional",
    name: "Erpovy Professional",
    tagline: "Gelişmiş ERP",
    badge: "En Çok Tercih Edilen",
    color: "blue",
    targetAudience:
      "Birden fazla deposu, şubesi veya saha ekibi olan, büyüme ivmesindeki operasyonel işletmeler.",
    annualPrice: "110.000 TL",
    annualPriceMin: 110000,
    annualPriceMax: 110000,
    monthlyEquivalent: "~9.167 TL / ay",
    monthlyNote: "Çok şubeli ve çok depolu operasyonlar için eksiksiz güç.",
    usersIncluded: 5,
    additionalUserPrice: "6.000 TL + KDV / yıl",
    setupCost: "35.000 TL (Tek Seferlik Kurulum & Eğitim)",
    popular: true,
    ctaLabel: "Professional Paket İçin Demo İste",
    features: [
      "Standart Paketteki Tüm Modüller Dahil",
      "Gelişmiş Depo Yönetimi (WMS / Raf / Barkod)",
      "Çoklu Şube Yönetimi & Konsolide Raporlama",
      "Proje & Görev Takip Modülü",
      "Doküman Yönetim Sistemi (DMS & Sözleşmeler)",
      "Gelişmiş CRM & Satış Hunisi (Pipeline)",
      "B2B Müşteri / Bayi Sipariş Portali",
      "5 Kullanıcı Lisansı Dahil (İlave: 6.000 TL/yıl)",
      "Rol Bazlı Yetkilendirme (Granüler Kullanıcı İzinleri)",
      "Öncelikli Telefon & Canlı Uzman Destek",
    ],
  },
  {
    id: "enterprise",
    name: "Erpovy Enterprise",
    tagline: "Sanayi, Üretim & Büyük Ölçek",
    badge: "Sanayi & İmalat Lideri",
    color: "purple",
    targetAudience:
      "İmalatçılar, fabrikalar, e-ticaret devleri veya zincir işletmeler.",
    annualPrice: "220.000 TL",
    annualPriceMin: 220000,
    annualPriceMax: 220000,
    monthlyEquivalent: "~18.333 TL / ay",
    monthlyNote: "Üretimden pazaryerine anahtar teslim dijital kurumsallaşma.",
    usersIncluded: 10,
    additionalUserPrice: "Özel Tekliflendirilir",
    setupCost: "60.000 TL (Anahtar Teslim Canlıya Alma)",
    popular: false,
    ctaLabel: "Enterprise Çözüm Talebi",
    features: [
      "Professional Paketteki Tüm Modüller Dahil",
      "Üretim Yönetimi (Reçeteler, İş Emirleri, MRP I-II)",
      "İnsan Kaynakları & Bordro Yönetimi",
      "E-Ticaret & Pazaryeri Entegrasyonları (Trendyol, Hepsiburada vb.)",
      "Kalite Kontrol & İSG Süreç Takibi",
      "Özel API & Kurumsal Sistem Entegrasyonları",
      "10 Kullanıcı Lisansı Dahil (Genişletilebilir)",
      "Özel Müşteri Başarı Yöneticisi (Dedicated AM)",
      "SLA Garantisi & 7/24 Kesintisiz Destek",
      "Yerinde Anahtar Teslim Canlıya Alma",
    ],
  },
];

export interface CompetitorAdvantage {
  id: string;
  icon: string;
  title: string;
  highlight: string;
  description: string;
  competitorComparison: string;
}

export const COMPETITOR_ADVANTAGES: CompetitorAdvantage[] = [
  {
    id: "platform-independent",
    icon: "devices",
    title: "Modern Web & Mobil Deneyim",
    highlight: "Platform Bağımsız Özgürlük",
    description:
      "Mac, iPad, Android, Windows fark etmeksizin; ofiste, depoda veya sahada doğrudan tarayıcı hızıyla çalışır. Donanım bağımsızlığı sağlar.",
    competitorComparison:
      "Logo, Mikro gibi 2000'lerden kalma hantal uzak masaüstü (RDP), pahalı Windows Server lisansları veya kopup duran VPN sunucuları gerektirmez.",
  },
  {
    id: "transparent-pricing",
    icon: "receipt_long",
    title: "Gizli Maliyet Yok",
    highlight: "Şeffaf & Öngörülebilir Lisanslama",
    description:
      "Erpovy'de yıllık tek fatura ödersiniz. Ne ödeyeceğinizi baştan bilir, yıl ortasında sürpriz faturalarla karşılaşmazsınız.",
    competitorComparison:
      "Rakipler sizden her yıl zorunlu LEM (yazılım bakım bedeli), her ek modül için binlerce dolar ve her şube için ayrı lisans ister.",
  },
  {
    id: "rol-bazli-yetkilendirme",
    icon: "security",
    title: "Rol Bazlı Yetkilendirme",
    highlight: "Granüler & Hızlı Yetki Yönetimi",
    description:
      "Yetkili yöneticiler; saniyeler içinde personele veya departmana özel, kısıtlı ya da salt-okunur erişim tanımlayabilir. Bilgi güvenliği garanti altındadır.",
    competitorComparison:
      "Rakiplerde her kullanıcı rolü, alan kısıtlaması veya şube ayrımı için yetkili bayiye bağımlı olup bin dereden su getirmek gerekir.",
  },
];

export interface ComparisonRow {
  feature: string;
  traditional: string;
  erpovy: string;
  isAdvantage?: boolean;
}

export const HEAD_TO_HEAD_COMPARISON: ComparisonRow[] = [
  {
    feature: "Sunucu & Donanım Yatırımı",
    traditional: "100.000 TL+ fiziksel sunucu, klima odası, Windows Server & SQL lisansları",
    erpovy: "Modern bulut altyapısı, sıfır donanım yatırımı",
    isAdvantage: true,
  },
  {
    feature: "Erişim Şekli",
    traditional: "Yavaş ve güvensiz Uzak Masaüstü (RDP) veya karmaşık VPN bağlantısı",
    erpovy: "Herhangi bir tarayıcıdan (Mac, PC, Tablet, Mobil) anında güvenli erişim",
    isAdvantage: true,
  },
  {
    feature: "Yıllık Zorunlu Bakım (LEM)",
    traditional: "Her yıl lisans bedelinin %15-%25'i oranında zorunlu LEM bakım faturası",
    erpovy: "Gizli Bakım Bedelsiz — Güncellemeler ve bulut barındırma fiyata dahildir",
    isAdvantage: true,
  },
  {
    feature: "Modül Ekleme & Büyüme",
    traditional: "Her yeni modül (e-fatura, sipariş, depo) için ayrı lisans ve bayi ücreti",
    erpovy: "İhtiyacınıza uygun pakette zengin ve entegre modül seti",
    isAdvantage: true,
  },
  {
    feature: "Kullanıcı & Rol Yetkilendirme",
    traditional: "Bayi çağırma zorunluluğu, saatlik teknik servis faturası",
    erpovy: "Yönetici panelinden saniyeler içinde granüler rol bazlı yetkilendirme",
    isAdvantage: true,
  },
  {
    feature: "Yedekleme & Güvenlik",
    traditional: "Manuel harici disk yedekleri, fidye yazılımı (ransomware) riski",
    erpovy: "Otomatik günlük yedekleme, 256-bit banka düzeyinde SSL şifreleme",
    isAdvantage: true,
  },
];

export interface ModuleMatrixRow {
  name: string;
  category: string;
  standart: boolean | string;
  professional: boolean | string;
  enterprise: boolean | string;
}

export const DETAILED_MODULE_MATRIX: ModuleMatrixRow[] = [
  { name: "Yıllık lisans (KDV hariç)", category: "Genel", standart: PRICING_PLANS[0].annualPrice, professional: PRICING_PLANS[1].annualPrice, enterprise: PRICING_PLANS[2].annualPrice },
  { name: "Kullanıcı Sayısı", category: "Genel", standart: "3 Kullanıcı Dahil", professional: "5 Kullanıcı Dahil", enterprise: "10 Kullanıcı Dahil" },
  { name: "İlave Kullanıcı Desteği", category: "Genel", standart: "Ek paket ile", professional: "6.000 TL/yıl", enterprise: "Esnek Ölçeklenebilir" },
  { name: "Şube & Depo Desteği", category: "Genel", standart: "Tek Şube / Depo", professional: "Çoklu Şube & Depo", enterprise: "Sınırsız Şube & Depo" },
  
  { name: "Muhasebe & Finans", category: "Finans & Operasyon", standart: true, professional: true, enterprise: true },
  { name: "Fatura, İrsaliye, Çek/Senet", category: "Finans & Operasyon", standart: true, professional: true, enterprise: true },
  { name: "Kasa & Banka Hareketleri", category: "Finans & Operasyon", standart: true, professional: true, enterprise: true },
  { name: "Cari Hesap & Borç/Alacak", category: "Finans & Operasyon", standart: true, professional: true, enterprise: true },
  { name: "Satış & Teklif Yönetimi", category: "Finans & Operasyon", standart: true, professional: true, enterprise: true },
  { name: "Satın Alma ve Tedarikçi Yönetimi", category: "Finans & Operasyon", standart: true, professional: true, enterprise: true },
  { name: "Stok & Envanter Takibi", category: "Finans & Operasyon", standart: true, professional: true, enterprise: true },
  
  { name: "Yönetim raporları (BI)", category: "İleri Operasyon", standart: false, professional: true, enterprise: true },
  { name: "Ek depolama (GB)", category: "İleri Operasyon", standart: "DMS ile eklenir", professional: "Ek ücretle", enterprise: "Ek ücretle" },
  { name: "Gelişmiş Depo (WMS / Raf / Barkod)", category: "İleri Operasyon", standart: false, professional: true, enterprise: true },
  { name: "Çoklu Şube Yönetimi", category: "İleri Operasyon", standart: false, professional: true, enterprise: true },
  { name: "Proje & Görev Yönetimi", category: "İleri Operasyon", standart: false, professional: true, enterprise: true },
  { name: "Doküman Yönetim Sistemi (DMS)", category: "İleri Operasyon", standart: false, professional: true, enterprise: true },
  { name: "Gelişmiş CRM & Satış Hunisi", category: "İleri Operasyon", standart: "Temel CRM", professional: true, enterprise: true },
  { name: "B2B Müşteri / Bayi Portali", category: "İleri Operasyon", standart: false, professional: true, enterprise: true },

  { name: "Üretim (Reçete & İş Emirleri)", category: "Üretim & Entegrasyon", standart: false, professional: false, enterprise: true },
  { name: "Malzeme İhtiyaç Planlaması (MRP)", category: "Üretim & Entegrasyon", standart: false, professional: false, enterprise: true },
  { name: "İnsan Kaynakları & Bordro", category: "Üretim & Entegrasyon", standart: false, professional: false, enterprise: true },
  { name: "E-Ticaret & Pazaryeri Entegrasyonları", category: "Üretim & Entegrasyon", standart: false, professional: false, enterprise: true },
  { name: "Kalite Kontrol & İSG Süreçleri", category: "Üretim & Entegrasyon", standart: false, professional: false, enterprise: true },
  { name: "Özel API & Entegrasyon Desteği", category: "Üretim & Entegrasyon", standart: false, professional: false, enterprise: true },

  { name: "Rol Bazlı Yetkilendirme", category: "Güvenlik & Destek", standart: "Standart Roller", professional: "Gelişmiş Granüler", enterprise: "Tam Özel Rol Setleri" },
  { name: "Destek Yönetimi (Help Desk)", category: "Güvenlik & Destek", standart: true, professional: true, enterprise: true },
  { name: "Destek Seviyesi", category: "Güvenlik & Destek", standart: "Bilet & E-Posta", professional: "Öncelikli Telefon & Canlı", enterprise: "Özel Müşteri Yöneticisi + SLA" },
  { name: "Kurulum & Canlıya Alma", category: "Güvenlik & Destek", standart: "20.000 TL", professional: "35.000 TL", enterprise: "60.000 TL" },
];

export const PRICING_FAQ = [
  {
    question: "Kartla satın aldığımda ne öderim?",
    answer: "Paket seçtiğinizde yıllık lisans bedeli ve KDV tahsil edilir. Kurulum ayrıca ücretlendirilir. Seçtiğiniz ek ürünleri ve KDV dahil toplamı ödeme öncesinde sepette görebilirsiniz.",
  },
  {
    question: "Lisans yenileme ve kullanıcı sınırı nasıl çalışır?",
    answer: "Otomatik tahsilat yapılmaz. Son 30 günde veya süre dolduğunda Aboneliğim ve Ödemeler sayfasından yenileyebilirsiniz. Kullanıcı sınırına ulaştığınızda mevcut hesaplar açık kalır. Yeni hesap için boş yer veya ek kullanıcı hakkı gerekir.",
  },
  {
    question: "Paket dışında hangi modülleri ekleyebilirim?",
    answer: "Lojistik, demirbaş, hukuk, eğitim, servis, restoran, okul ve tarım yönetimi gibi ek modülleri Modül Market’te inceleyebilirsiniz. Satışa açık seçenekleri ve şirketinize uygulanacak güncel fiyatları hesabınızda görebilirsiniz.",
  },
  {
    question: "Paket almadan modül veya ek depolama alabilir miyim?",
    answer: "Evet. Aktif ana paketiniz yoksa ayrı aldığınız ürünler bir yıl geçerlidir ve şirket erişim sürenizi uzatmaz. Kullanım için şirket erişiminiz açık olmalıdır. Ek depolama için Doküman Yönetimi (DMS) gerekir. Aktif paketiniz varsa ek ürünler kalan süreye göre ücretlendirilir.",
  },
  {
    question: "Fiyatlara KDV dahil midir ve ödeme periyodu nasıldır?",
    answer:
      "Belirtilen fiyatlar yıllık lisanslama bedeli olup + KDV olarak faturalandırılır. Yıllık tek fatura düzenlenir, böylece şirketiniz bütçesini tam olarak öngörebilir.",
  },
  {
    question: "Eski yazılımımızdan (Logo, Mikro vb.) verilerimizi taşıyabilir misiniz?",
    answer:
      "Evet! Tek seferlik kurulum ve veri taşıma sürecimizde; mevcut cari kartlarınızı, stok listelerinizi, fiyat listelerinizi ve bakiye durumlarınızı Erpovy'ye güvenle ve eksiksiz aktarıyoruz.",
  },
  {
    question: "Yıl sonunda zorunlu LEM veya ek bakım ücreti ödeyecek miyim?",
    answer:
      "Hayır. Geleneksel programların aksine Erpovy'de 'LEM' veya zorunlu gizli bakım ücreti yoktur. Yıllık lisans bedeliniz; yazılımın tüm güncellemelerini, mevzuat uyumlarını ve bulut altyapı hizmetlerini kapsar.",
  },
  {
    question: "Ek kullanıcıya ihtiyacımız olduğunda ne yapıyoruz?",
    answer:
      "Professional pakette yıllık yalnızca 6.000 TL + KDV karşılığında dilediğiniz zaman ilave kullanıcı ekleyebilirsiniz. Standart veya Enterprise paketlerde de ihtiyacınıza göre esnek kullanıcı artırımı yapılır.",
  },
  {
    question: "Ayrı bir sunucu veya donanım almamız gerekiyor mu?",
    answer:
      "Kesinlikle hayır. Erpovy %100 bulut yerel modern bir platformdur. 100.000 TL'leri bulan fiziksel sunucu, Windows Server lisansı, SQL lisansı veya klima yatırımı yapmanıza gerek yoktur.",
  },
  {
    question: "Rol bazlı granüler yetkilendirme nedir?",
    answer:
      "Yöneticilerin, çalışanlara tek tıkla sadece kendi görmesi gereken cari, depo veya fatura ekranlarını açabilmesini; maliyet fiyatlarını veya kâr marjlarını personele saniyeler içinde gizleyebilmesini sağlayan modern rol yönetim altyapımızdır.",
  },
];
