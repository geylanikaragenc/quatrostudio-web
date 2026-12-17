// QuaTro Studios — ortak betik: üst menü, alt bilgi, tema (sistem/açık/koyu), kopyalama
{
  const DIL = ["en", "de"].includes(document.documentElement.lang) ? document.documentElement.lang : "tr";
  const METIN = {
    tr: { sayfalar: ["Anasayfa", "Uygulamalar", "Hakkımızda", "Günlük", "Basın", "İletişim"], anasayfa: "QuaTro Studios anasayfa", menu: "Menü", anaMenu: "Ana menü", tema: "Tema", temalar: ["Cihaz teması", "Açık tema", "Koyu tema"], dil: "Dil",
      duyuruEtiket: "Duyurular", blogRozet: "Günlükte yeni", duyurular: [["quatro.html", "Yeni oyun", "QuaTro Cyber Simulator çıktı, tarayıcıda ücretsiz oyna.", "n1"], ["codlab.html", "Web’de yayında", "QuaTro CodLab · Tarayıcıda dene", "n2"], ["quatro.html", "Yakında", "Cyber Simulator Android sürümü Google Play testinde.", "n3"]], tanim: "Türkiye'den iki kişilik bağımsız uygulama stüdyosu. Her alan için kolay, güvenli ve işe yarayan uygulamalar.",
      uygulamalar: "Uygulamalar", tumu: "Tüm uygulamalar", studyo: "Stüdyo", hakkimizda: "Hakkımızda", gunluk: "Günlük", basin: "Basın kiti", iletisim: "İletişim", yasal: "Yasal", gizlilik: "Gizlilik", kosullar: "Kullanım koşulları", kunye: "Künye",
      telif: "© 2026 QuaTro Studios. Tüm hakları saklıdır.", kisiler: "Geylani Karagenç ve Yusuf Muammer Yıldız · Türkiye", kopyalandi: "Kopyalandı", kopyalanamadi: "Kopyalanamadı, metni elle seç", kapat: "Kapat", imza: "Maestro ve Quax" },
    en: { sayfalar: ["Home", "Apps", "About", "Journal", "Press", "Contact"], anasayfa: "QuaTro Studios home", menu: "Menu", anaMenu: "Main menu", tema: "Theme", temalar: ["Device theme", "Light theme", "Dark theme"], dil: "Language",
      duyuruEtiket: "News", blogRozet: "New in the Journal", duyurular: [["quatro.html", "New game", "QuaTro Cyber Simulator is out, play it free in your browser.", "n1"], ["codlab.html", "Live on the web", "QuaTro CodLab · Try in browser", "n2"], ["quatro.html", "Coming soon", "The Cyber Simulator Android version is in Google Play testing.", "n3"]], tanim: "A two-person independent app studio from Turkey. Easy, secure and useful apps for every field.",
      uygulamalar: "Apps", tumu: "All apps", studyo: "Studio", hakkimizda: "About us", gunluk: "Journal", basin: "Press kit", iletisim: "Contact", yasal: "Legal", gizlilik: "Privacy", kosullar: "Terms of use", kunye: "Legal notice",
      telif: "© 2026 QuaTro Studios. All rights reserved.", kisiler: "Geylani Karagenç and Yusuf Muammer Yıldız · Turkey", kopyalandi: "Copied", kopyalanamadi: "Could not copy, please select the text manually", kapat: "Close", imza: "Maestro and Quax" },
    de: { sayfalar: ["Start", "Apps", "Über uns", "Tagebuch", "Presse", "Kontakt"], anasayfa: "QuaTro Studios Startseite", menu: "Menü", anaMenu: "Hauptmenü", tema: "Design", temalar: ["Gerätedesign", "Helles Design", "Dunkles Design"], dil: "Sprache",
      duyuruEtiket: "Neuigkeiten", blogRozet: "Neu im Tagebuch", duyurular: [["quatro.html", "Neues Spiel", "QuaTro Cyber Simulator ist da, spiel es kostenlos im Browser.", "n1"], ["codlab.html", "Im Web verfügbar", "QuaTro CodLab · Im Browser testen", "n2"], ["quatro.html", "Bald", "Die Android-Version von Cyber Simulator ist im Google-Play-Test.", "n3"]], tanim: "Ein unabhängiges App-Studio mit zwei Personen aus der Türkei. Einfache, sichere und nützliche Apps für jeden Bereich.",
      uygulamalar: "Apps", tumu: "Alle Apps", studyo: "Studio", hakkimizda: "Über uns", gunluk: "Tagebuch", basin: "Pressekit", iletisim: "Kontakt", yasal: "Rechtliches", gizlilik: "Datenschutz", kosullar: "Nutzungsbedingungen", kunye: "Impressum",
      telif: "© 2026 QuaTro Studios. Alle Rechte vorbehalten.", kisiler: "Geylani Karagenç und Yusuf Muammer Yıldız · Türkei", kopyalandi: "Kopiert", kopyalanamadi: "Kopieren fehlgeschlagen, bitte Text manuell auswählen", kapat: "Schließen", imza: "Maestro und Quax" },
  }[DIL];
  const SAYFALAR = ["index.html", "oyunlar.html", "hakkimizda.html", "gunluk.html", "basin.html", "iletisim.html"].map((h, i) => [h, METIN.sayfalar[i]]);
  const OYUN_ADRESI = "https://geylanikaragenc.com/quatro-web/";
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
  ust.innerHTML = `<div class="in"><a class="logo" href="index.html" aria-label="${METIN.anasayfa}">${Q}<span>QuaTro Studios</span></a>
    <button class="menu-ac" aria-expanded="false" aria-controls="nav">${METIN.menu}</button>
    <nav class="nav" id="nav" aria-label="${METIN.anaMenu}">${SAYFALAR.map(([h, a]) => `<a href="${h}"${h === burasi ? ' aria-current="page"' : ""}>${a}</a>`).join("")}</nav>
    <div class="dil" role="group" aria-label="${METIN.dil}">${[["tr", "TR", "Türkçe"], ["en", "EN", "English"], ["de", "DE", "Deutsch"]].map(([d, k, a]) => `<a href="${(DIL === "tr" ? "" : "../") + (d === "tr" ? "" : d + "/") + burasi}" hreflang="${d}" lang="${d}" title="${a}"${d === DIL ? ' aria-current="true"' : ""}>${k}</a>`).join("")}</div>
    <div class="tema" role="group" aria-label="${METIN.tema}">${[["sistem", METIN.temalar[0]], ["acik", METIN.temalar[1]], ["koyu", METIN.temalar[2]]].map(([t, a]) => `<button data-t="${t}" aria-label="${a}" title="${a}">${IKON[t]}</button>`).join("")}</div></div>
    <div class="serit" role="region" aria-label="${METIN.duyuruEtiket}"><span class="serit-etiket"><i aria-hidden="true"></i><span>${METIN.duyuruEtiket}</span></span><div class="serit-gorus" tabindex="0"><div class="serit-yol"></div></div></div>`;
  document.body.prepend(ust);
  temaUygula(temaAl());
  ust.querySelectorAll(".tema button").forEach(b => b.addEventListener("click", () => { try { localStorage.setItem("qs-tema", b.dataset.t); } catch (e) {} temaUygula(b.dataset.t); }));
  // Duyuru şeridi: menünün altında sürekli kayan haber satırı. Günlük'teki en yeni iki yazı kendiliğinden eklenir,
  // diğer duyurular METIN.duyurular listesinden gelir. Üstüne gelince ya da odaklanınca durur.
  const seritYol = ust.querySelector(".serit-yol"), seritGorus = ust.querySelector(".serit-gorus");
  const seritKacis = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const seritKur = () => {
    const blog = ((window.QSV && QSV.GUNLUK) || []).slice(0, 2).map(y => ["gunluk.html#" + encodeURIComponent(y.id), METIN.blogRozet, y.baslik, "n2", y.id]);
    const bir = blog.concat(METIN.duyurular).map(([h, r, m, k, y]) => `<a class="serit-it" href="${h}"${y ? ` data-yazi="${seritKacis(y)}"` : ""} style="--k:var(--${k})"><b>${seritKacis(r)}</b>${seritKacis(m)}</a>`).join("");
    seritYol.innerHTML = `<div class="serit-set">${bir}</div>`;
    const gen = seritYol.firstChild.scrollWidth || 1;
    const tekrar = Math.max(1, Math.ceil((seritGorus.clientWidth || 800) / gen));
    const set = `<div class="serit-set">${bir.repeat(tekrar)}</div>`;
    seritYol.innerHTML = set + set.replace('class="serit-set"', 'class="serit-set" aria-hidden="true"');
    seritYol.querySelectorAll(".serit-set[aria-hidden] a").forEach(a => a.setAttribute("tabindex", "-1"));
    seritYol.style.setProperty("--serit-sure", Math.max(30, (gen * tekrar) / 40) + "s");
  };
  seritKur();
  document.addEventListener("DOMContentLoaded", seritKur);
  addEventListener("resize", () => { clearTimeout(seritKur.z); seritKur.z = setTimeout(seritKur, 250); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(seritKur);
  const ac = ust.querySelector(".menu-ac"), nav = ust.querySelector(".nav");
  ac.addEventListener("click", () => { const a = nav.classList.toggle("acik"); ac.setAttribute("aria-expanded", String(a)); });

  const alt = document.createElement("footer");
  alt.className = "alt";
  alt.innerHTML = `<div class="in">
    <div><a class="logo" href="index.html">${Q}<span>QuaTro Studios</span></a><p class="mut kucuk" style="margin-top:12px">${METIN.tanim}</p></div>
    <div><h4>${METIN.uygulamalar}</h4><ul><li><a href="quatro.html">QuaTro Cyber Simulator</a></li><li><a href="codlab.html">QuaTro CodLab</a></li><li><a href="oyunlar.html">${METIN.tumu}</a></li></ul></div>
    <div><h4>${METIN.studyo}</h4><ul><li><a href="hakkimizda.html">${METIN.hakkimizda}</a></li><li><a href="gunluk.html">${METIN.gunluk}</a></li><li><a href="basin.html">${METIN.basin}</a></li><li><a href="iletisim.html">${METIN.iletisim}</a></li></ul></div>
    <div><h4>${METIN.yasal}</h4><ul><li><a href="gizlilik.html">${METIN.gizlilik}</a></li><li><a href="kosullar.html">${METIN.kosullar}</a></li><li><a href="kosullar.html#kunye">${METIN.kunye}</a></li></ul></div></div>
    <div class="telif"><span>${METIN.telif}</span><span>${METIN.kisiler}</span></div>`;
  document.body.append(alt);
  const support = document.createElement("a");
  support.href = "destek.html";
  support.textContent = {tr:"Destek ve sürümler",en:"Support & releases",de:"Hilfe und Versionen"}[DIL];
  alt.querySelector("ul").appendChild(document.createElement("li")).append(support);
  ac.setAttribute("aria-label", METIN.menu);
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("acik")) { ac.click(); ac.focus(); }
  });
  document.addEventListener("click", event => {
    if(nav.classList.contains("acik") && !ust.contains(event.target)) ac.click();
  });
  const heading=document.querySelector('h1');
  if(heading){
    const skip=document.createElement("a");
    skip.className="qs-skip";
    heading.id=heading.id||"qs-content"; heading.tabIndex=-1;
    skip.href="#"+heading.id;
    skip.textContent={tr:"İçeriğe geç",en:"Skip to content",de:"Zum Inhalt"}[DIL];
    document.body.prepend(skip);
  }

  // Kopyala düğmeleri: data-kopyala="#hedef" ya da data-metin="..."
  const bildirim = document.createElement("div");
  bildirim.className = "bildirim"; bildirim.setAttribute("role", "status");
  document.body.append(bildirim);
  window.qsBildir = m => { bildirim.textContent = m; bildirim.classList.add("goster"); clearTimeout(window.qsB); window.qsB = setTimeout(() => bildirim.classList.remove("goster"), 1800); };
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-kopyala],[data-metin]"); if (!b) return;
    const metin = b.dataset.metin || (document.querySelector(b.dataset.kopyala) || {}).innerText || "";
    try { await navigator.clipboard.writeText(metin.trim()); qsBildir(METIN.kopyalandi); } catch (err) { qsBildir(METIN.kopyalanamadi); }
  });

  // Günlük yazısı penceresi: arka plan kararır, yazı tıklanan karttan ekranın ortasına büyüyerek gelir
  const kacis = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  let acikPencere = null, oncekiOdak = null;
  window.qsYaziAc = (id, kaynak) => {
    const y = (window.QSV && QSV.GUNLUK || []).find(x => x.id === id); if (!y) return;
    if (acikPencere) return;
    oncekiOdak = kaynak || document.activeElement;
    const p = document.createElement("div");
    p.className = "yazi-perde"; p.setAttribute("role", "dialog"); p.setAttribute("aria-modal", "true"); p.setAttribute("aria-labelledby", "yazi-baslik");
    p.innerHTML = `<article class="yazi-kutu" tabindex="-1"><button class="yazi-kapat" aria-label="${METIN.kapat}">×</button>
      <div class="yazi-ust"><time>${kacis(y.tarih)}${y.saat ? " · " + kacis(y.saat) : ""}</time><span class="etiket">${kacis(y.etiket)}</span></div>
      <h2 id="yazi-baslik">${kacis(y.baslik)}</h2>${y.metin.map(m => `<p>${kacis(m)}</p>`).join("")}
      <p class="yazi-imza">${METIN.imza}</p></article>`;
    const kutu = p.querySelector(".yazi-kutu");
    if (kaynak) { const r = kaynak.getBoundingClientRect(); kutu.style.setProperty("--x", (r.left + r.width / 2 - innerWidth / 2) + "px"); kutu.style.setProperty("--y", (r.top + r.height / 2 - innerHeight / 2) + "px"); }
    document.body.append(p); document.documentElement.classList.add("kilitli");
    requestAnimationFrame(() => requestAnimationFrame(() => p.classList.add("acik")));
    kutu.focus(); acikPencere = p;
    p.addEventListener("click", e => { if (e.target === p || e.target.closest(".yazi-kapat")) qsYaziKapat(); });
  };
  function pencereyiGizle() {
    const p = acikPencere; if (!p) return; acikPencere = null;
    p.inert = true;
    p.removeAttribute("role");
    p.querySelector("h2").removeAttribute("id");
    p.classList.remove("acik"); p.classList.add("kapaniyor");
    document.documentElement.classList.remove("kilitli");
    setTimeout(() => p.remove(), 320);
    if (oncekiOdak?.isConnected) oncekiOdak.focus({ preventScroll:true });
  }
  window.qsYaziKapat = () => {
    if (!acikPencere) return;
    if (history.state?.qsYazi) { history.back(); return; }
    // Doğrudan paylaşılan bağlantının önceki sayfasına dönmeden listeyi göster.
    history.replaceState(history.state, "", location.pathname + location.search);
    pencereyiGizle();
  };
  window.addEventListener("popstate", e => {
    pencereyiGizle();
    const id = e.state?.qsYazi;
    if (!id) return;
    const kaynak = Array.from(document.querySelectorAll("[data-yazi]")).find(a => a.dataset.yazi === id);
    qsYaziAc(id, kaynak);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && acikPencere) qsYaziKapat(); });
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-yazi]");
    if (!a || !window.QSV || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (acikPencere) return;
    const id = a.dataset.yazi;
    qsYaziAc(id, a);
    if (acikPencere) history.pushState({qsYazi:id}, "", "#" + encodeURIComponent(id));
  });
  window.QS = { OYUN_ADRESI, Q, DIL, METIN };
  document.querySelectorAll("[data-oyun]").forEach(a => a.href = OYUN_ADRESI);
}
