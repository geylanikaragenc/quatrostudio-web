// QuaTro Studio — ortak betik: üst menü, alt bilgi, tema (sistem/açık/koyu), kopyalama
{
  const SAYFALAR = [["index.html", "Anasayfa"], ["oyunlar.html", "Oyunlar"], ["quatro.html", "QuaTro"], ["hakkimizda.html", "Hakkımızda"], ["gunluk.html", "Günlük"], ["basin.html", "Basın"], ["iletisim.html", "İletişim"]];
  const OYUN_ADRESI = "https://geylanikaragenc.github.io/quatro-web/";
  const Q = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="47" cy="47" r="33" fill="none" stroke="var(--field)" stroke-width="9"/><line x1="61" y1="61" x2="86" y2="86" stroke="var(--field)" stroke-width="10" stroke-linecap="round"/><path d="M36 36H58V58H36Z" fill="none" stroke="var(--mut)" stroke-width="3"/><circle cx="36" cy="36" r="7" fill="var(--n1)"/><circle cx="58" cy="36" r="7" fill="var(--n2)"/><circle cx="36" cy="58" r="7" fill="var(--n3)"/><circle cx="58" cy="58" r="7" fill="var(--n4)"/></svg>';
  const IKON = {
    sistem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    acik: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    koyu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>',
  };
  const burasi = (location.pathname.split("/").pop() || "index.html");

  // Tema: kullanıcının seçimi hatırlanır; "sistem" cihaz ayarını izler
  const temaAl = () => { try { return localStorage.getItem("qs-tema") || "sistem"; } catch (e) { return "sistem"; } };
  const temaUygula = t => {
    if (t === "sistem") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", t === "koyu" ? "dark" : "light");
    document.querySelectorAll(".tema button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.t === t)));
  };
  temaUygula(temaAl());

  const ust = document.createElement("header");
  ust.className = "ust";
  ust.innerHTML = `<div class="in"><a class="logo" href="index.html" aria-label="QuaTro Studio anasayfa">${Q}<span>QuaTro Studio</span></a>
    <button class="menu-ac" aria-expanded="false" aria-controls="nav">Menü</button>
    <nav class="nav" id="nav" aria-label="Ana menü">${SAYFALAR.map(([h, a]) => `<a href="${h}"${h === burasi ? ' aria-current="page"' : ""}>${a}</a>`).join("")}</nav>
    <div class="tema" role="group" aria-label="Tema">${[["sistem", "Cihaz teması"], ["acik", "Açık tema"], ["koyu", "Koyu tema"]].map(([t, a]) => `<button data-t="${t}" aria-label="${a}" title="${a}">${IKON[t]}</button>`).join("")}</div></div>`;
  document.body.prepend(ust);
  const taslak = document.createElement("div");
  taslak.className = "taslak";
  taslak.textContent = "Taslak: quatrostudio.com henüz yayında değil. İçerik ve görünüm değişebilir.";
  document.body.prepend(taslak);
  temaUygula(temaAl());
  ust.querySelectorAll(".tema button").forEach(b => b.addEventListener("click", () => { try { localStorage.setItem("qs-tema", b.dataset.t); } catch (e) {} temaUygula(b.dataset.t); }));
  const ac = ust.querySelector(".menu-ac"), nav = ust.querySelector(".nav");
  ac.addEventListener("click", () => { const a = nav.classList.toggle("acik"); ac.setAttribute("aria-expanded", String(a)); });

  const alt = document.createElement("footer");
  alt.className = "alt";
  alt.innerHTML = `<div class="in">
    <div><a class="logo" href="index.html">${Q}<span>QuaTro Studio</span></a><p class="mut kucuk" style="margin-top:12px">Türkiye'den iki kişilik bağımsız oyun stüdyosu. Kararlarınla değişen, oynarken bir şey öğreten oyunlar.</p></div>
    <div><h4>Oyunlar</h4><ul><li><a href="quatro.html">QuaTro Cyber Simulator</a></li><li><a href="oyunlar.html">Tüm oyunlar</a></li><li><a href="${OYUN_ADRESI}" rel="noopener">Tarayıcıda oyna</a></li></ul></div>
    <div><h4>Stüdyo</h4><ul><li><a href="hakkimizda.html">Hakkımızda</a></li><li><a href="gunluk.html">Günlük</a></li><li><a href="basin.html">Basın kiti</a></li><li><a href="iletisim.html">İletişim</a></li></ul></div>
    <div><h4>Yasal</h4><ul><li><a href="gizlilik.html">Gizlilik</a></li><li><a href="kosullar.html">Kullanım koşulları</a></li><li><a href="kosullar.html#kunye">Künye</a></li></ul></div></div>
    <div class="telif"><span>© 2026 QuaTro Studio. Tüm hakları saklıdır.</span><span>Geylani Karagenç ve Yusuf Muammer Yıldız · Türkiye</span></div>`;
  document.body.append(alt);

  // Kopyala düğmeleri: data-kopyala="#hedef" ya da data-metin="..."
  const bildirim = document.createElement("div");
  bildirim.className = "bildirim"; bildirim.setAttribute("role", "status");
  document.body.append(bildirim);
  window.qsBildir = m => { bildirim.textContent = m; bildirim.classList.add("goster"); clearTimeout(window.qsB); window.qsB = setTimeout(() => bildirim.classList.remove("goster"), 1800); };
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-kopyala],[data-metin]"); if (!b) return;
    const metin = b.dataset.metin || (document.querySelector(b.dataset.kopyala) || {}).innerText || "";
    try { await navigator.clipboard.writeText(metin.trim()); qsBildir("Kopyalandı"); } catch (err) { qsBildir("Kopyalanamadı, metni elle seç"); }
  });
  window.QS = { OYUN_ADRESI, Q };
  document.querySelectorAll("[data-oyun]").forEach(a => a.href = OYUN_ADRESI);
}
