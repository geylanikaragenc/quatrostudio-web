// QuaTro Studio — site içeriği (karakterler, günlük yazıları, oyun bilgileri)
window.QSV = {
  KARAKTERLER: [
    { id: "zer0",    ad: "Zer0",           rol: "Kaynağı bilinmiyor",                  metin: "Gelen kutuna ilk yazan kişi. Kim olduğunu oyunun sonunda bile tam bilemeyebilirsin." },
    { id: "elif",    ad: "Elif Kaya",      rol: "Hemşire, Şehir Hastanesi",            metin: "Hastanenin sistemleri kilitlendiğinde yardım isteyen ilk kişi. Kararın onun gecesini değiştirir." },
    { id: "murat",   ad: "Murat Aydın",    rol: "Mavi Fincan kafenin sahibi",          metin: "Küçük bir kafe, büyük bir fidye notu. Ona yardım edersen şehirde bir dostun olur." },
    { id: "deniz",   ad: "Deniz Arslan",   rol: "Gazeteci",                            metin: "Gerçeği yazmak için kanıta ihtiyacı var. Bulduklarını onunla paylaşıp paylaşmamak sana kalmış." },
    { id: "arda",    ad: "Arda",           rol: "Kuzen, üniversite öğrencisi",         metin: "Merakı onu tehlikeli işlere sürüklüyor. Ona doğru yolu göstermek senin elinde." },
    { id: "vex",     ad: "Vex",            rol: "Rakip hacker",                        metin: "Her hedefe senden önce ulaşıyor ve izlerini sana yıkmayı seviyor." },
    { id: "komiser", ad: "Komiser Nazlı Kaya", rol: "Siber Suçlar birimi",             metin: "İzlerini tanıyor. Onunla çalışmak da ondan kaçmak da bir seçim." },
    { id: "oyuncu",  ad: "Sen",            rol: "Ajan",                                metin: "Hangi fraksiyona katılacağına, kimi koruyacağına ve şehrin karanlığını nasıl kullanacağına sen karar verirsin." },
  ],
  GUNLUK: [
    { id: "sehir-gezilebilir", tarih: "4 Aralık 2026", etiket: "Güncelleme", baslik: "Sürüm 1.1: şehir artık gezilebilir",
      ozet: "QuaTro'da artık sekmeler arasında değil, şehrin içinde dolaşıyorsun: 8 mekân, konuşmalar ve seçimler.",
      metin: ["1.1 sürümüyle oyunun yapısını baştan kurduk. Evinden çıkıp Mavi Fincan'a, hastaneye, bankaya, üniversiteye, haber merkezine, karakola ve Bodrum'a gidebiliyorsun. Her mekânda incelenecek eşyalar ve konuşulacak insanlar var.", "Konuşmalarda seçenekleri sen seçiyorsun; seçimlerin ilişkilerini, itibarını ve hikâyenin gidişatını değiştiriyor. Karakterler artık konuşurken kendilerine özgü bir mırıltıyla sesleniyor. Proxy sunucuları da artık başta hazır gelmiyor: Darknet Market'ten kiralayıp ağına ekliyorsun."] },
    { id: "web-yayini", tarih: "4 Aralık 2026", etiket: "Duyuru", baslik: "QuaTro tarayıcıda yayında",
      ozet: "Oyunun tamamı artık tarayıcıda ücretsiz oynanabiliyor. Google Play sürümü test aşamasında.",
      metin: ["QuaTro Cyber Simulator'ın web sürümünü yayına aldık. Oyunun tamamı ücretsiz; hesap açmak gerekmiyor ve ilk açılıştan sonra internetsiz de oynanıyor.", "Android sürümü için Google Play test sürecine başlıyoruz. Bilgisayar için Steam sürümünü de planlıyoruz."] },
    { id: "yeni-ad", tarih: "4 Aralık 2026", etiket: "Stüdyo", baslik: "OmniVerse artık QuaTro",
      ozet: "Oyunumuzun adını değiştirdik ve stüdyomuza da aynı adı verdik.",
      metin: ["Geliştirme sürecinde 'OmniVerse' adını kullanıyorduk. Bu adın başka bir şirketin tescilli markası olduğunu fark edince değiştirmeye karar verdik.", "Logomuzdaki Q harfinin içindeki dört düğüm, stüdyomuzun dört ilkesini temsil ediyor: hikâye, strateji, öğrenme ve oyuncuya saygı."] },
    { id: "3b-karakterler", tarih: "4 Aralık 2026", etiket: "Geliştirme", baslik: "Karakterler 3B oldu",
      ozet: "QuaTro'nun 15 karakterini Blender'da modelledik; oyunda nefes alıyor ve konuşuyorlar.",
      metin: ["Önceki sürümlerde karakterler düz çizimlerdi. Bu sürümde 15 karakterin hepsini Blender'da 3B olarak modelledik ve katman katman işledik.", "Oyunda karakterler nefes alıyor, başlarını hafifçe oynatıyor, göz kırpıyor ve bir e-postayı açtığında konuşuyor. Dosya boyutu küçük kalsın diye her karakter birkaç hafif görselden oluşuyor."] },
    { id: "karartma", tarih: "4 Aralık 2026", etiket: "İçerik", baslik: "Yeni hikâye: Karartma",
      ozet: "12. günden itibaren şehrin havalimanı, limanı, suyu ve elektriği hedef alınıyor.",
      metin: ["Karartma, QuaTro'nun en büyük hikâye bölümü. Şehrin altyapısı sırayla saldırıya uğruyor ve neyi koruyacağına sen karar veriyorsun.", "Bölümle birlikte 12 yeni mekân, iki yeni karakter (rakip hacker Vex ve Komiser Nazlı Kaya) ve üç yeni son geldi."] },
  ],
  QUATRO: {
    sayilar: [["13", "farklı son"], ["19", "güvenlik konusu"], ["24", "mekân"], ["6", "mini oyun"], ["34", "başarım"], ["15", "3B karakter"]],
  },
};
