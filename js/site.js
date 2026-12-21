// QuaTro Studios — ortak betik: üst menü, alt bilgi, tema (sistem/açık/koyu), kopyalama
{
  const DIL = ["en", "de"].includes(document.documentElement.lang) ? document.documentElement.lang : "tr";
  const METIN = {
    tr: { sayfalar: ["Anasayfa", "Uygulamalar", "Hakkımızda", "Günlük", "Basın", "İletişim"], anasayfa: "QuaTro Studios anasayfa", menu: "Menü", anaMenu: "Ana menü", tema: "Tema", temalar: ["Cihaz teması", "Açık tema", "Koyu tema"], dil: "Dil",
      duyuruEtiket: "Duyurular", blogRozet: "Günlükte yeni", duyurular: [["quatro-surumler.html","Web’de yayında","QuaTro Cyber Simulator","n1"],["codlab-surumler.html","Web’de yayında","QuaTro CodLab","n2"],["quatro-surumler.html","Google Play: Kapalı test aşaması","QuaTro Cyber Simulator","n3"]], tanim: "Türkiye'den iki kişilik bağımsız uygulama stüdyosu. Her alan için kolay, güvenli ve işe yarayan uygulamalar.",
      uygulamalar: "Uygulamalar", tumu: "Tüm uygulamalar", studyo: "Stüdyo", hakkimizda: "Hakkımızda", gunluk: "Günlük", basin: "Basın kiti", iletisim: "İletişim", yasal: "Yasal", gizlilik: "Gizlilik", kosullar: "Kullanım koşulları", kunye: "Künye",
      telif: "© 2026 QuaTro Studios. Tüm hakları saklıdır.", kisiler: "Geylani Karagenç ve Yusuf Muammer Yıldız · Türkiye", kopyalandi: "Kopyalandı", kopyalanamadi: "Kopyalanamadı, metni elle seç", kapat: "Kapat", imza: "Maestro ve Quax" },
    en: { sayfalar: ["Home", "Apps", "About", "Journal", "Press", "Contact"], anasayfa: "QuaTro Studios home", menu: "Menu", anaMenu: "Main menu", tema: "Theme", temalar: ["Device theme", "Light theme", "Dark theme"], dil: "Language",
      duyuruEtiket: "News", blogRozet: "New in the Journal", duyurular: [["quatro-surumler.html","Live on the web","QuaTro Cyber Simulator","n1"],["codlab-surumler.html","Live on the web","QuaTro CodLab","n2"],["quatro-surumler.html","Google Play: Closed testing stage","QuaTro Cyber Simulator","n3"]], tanim: "A two-person independent app studio from Turkey. Easy, secure and useful apps for every field.",
      uygulamalar: "Apps", tumu: "All apps", studyo: "Studio", hakkimizda: "About us", gunluk: "Journal", basin: "Press kit", iletisim: "Contact", yasal: "Legal", gizlilik: "Privacy", kosullar: "Terms of use", kunye: "Legal notice",
      telif: "© 2026 QuaTro Studios. All rights reserved.", kisiler: "Geylani Karagenç and Yusuf Muammer Yıldız · Turkey", kopyalandi: "Copied", kopyalanamadi: "Could not copy, please select the text manually", kapat: "Close", imza: "Maestro and Quax" },
    de: { sayfalar: ["Start", "Apps", "Über uns", "Tagebuch", "Presse", "Kontakt"], anasayfa: "QuaTro Studios Startseite", menu: "Menü", anaMenu: "Hauptmenü", tema: "Design", temalar: ["Gerätedesign", "Helles Design", "Dunkles Design"], dil: "Sprache",
      duyuruEtiket: "Neuigkeiten", blogRozet: "Neu im Tagebuch", duyurular: [["quatro-surumler.html","Im Web verfügbar","QuaTro Cyber Simulator","n1"],["codlab-surumler.html","Im Web verfügbar","QuaTro CodLab","n2"],["quatro-surumler.html","Google Play: Geschlossene Testphase","QuaTro Cyber Simulator","n3"]], tanim: "Ein unabhängiges App-Studio mit zwei Personen aus der Türkei. Einfache, sichere und nützliche Apps für jeden Bereich.",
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

  const ust = document.querySelector("header.ust");
  const ac = ust.querySelector(".menu-ac"), nav = ust.querySelector(".nav");
  document.documentElement.classList.add("qs-enhanced");
  [ac, ust.querySelector(".tema"), ust.querySelector(".serit")].forEach(el => { el.hidden = false; });
  temaUygula(temaAl());
  ust.querySelectorAll(".tema button").forEach(b => b.addEventListener("click", () => { try { localStorage.setItem("qs-tema", b.dataset.t); } catch {} temaUygula(b.dataset.t); }));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("acik")) { ac.click(); ac.focus(); }
  });
  document.addEventListener("click", event => {
    if (nav.classList.contains("acik") && !ust.contains(event.target)) ac.click();
  });
  const seritYol = ust.querySelector(".serit-yol"), seritGorus = ust.querySelector(".serit-gorus");
  const seritKacis = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const seritKur = () => {
    const blog = ((window.QSV && QSV.GUNLUK) || []).slice(0, 2).map(y => ["gunluk.html#" + encodeURIComponent(y.id), METIN.blogRozet, y.baslik, "n2", y.id]);
    const bir = blog.concat(METIN.duyurular).map(([h, r, m, k, y]) => `<a class="serit-it" href="${h}"${y ? ` data-yazi="${seritKacis(y)}"` : ""} data-tone="${k}"><b>${seritKacis(r)}</b>${seritKacis(m)}</a>`).join("");
    seritYol.innerHTML = `<div class="serit-set">${bir}</div>`;
    const gen = seritYol.firstChild.scrollWidth || 1;
    const tekrar = Math.max(1, Math.ceil((seritGorus.clientWidth || 800) / gen));
    const set = `<div class="serit-set">${bir + bir.repeat(tekrar - 1).replaceAll("<a ", '<a tabindex="-1" aria-hidden="true" ')}</div>`;
    seritYol.innerHTML = set + set.replace('class="serit-set"', 'class="serit-set" aria-hidden="true"');
    seritYol.querySelectorAll(".serit-set[aria-hidden] a").forEach(a => a.setAttribute("tabindex", "-1"));
    seritYol.style.setProperty("--serit-sure", Math.max(30, (gen * tekrar) / 40) + "s");
  };
  const pause = ust.querySelector(".serit-dur");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const labels = {tr:["Duraklat","Oynat"],en:["Pause","Play"],de:["Pausieren","Abspielen"]}[DIL];
  let hold;
  try { const value = sessionStorage.getItem("qs-ticker-paused"); if (value !== null) hold = value === "1"; } catch {}
  function applyPause() {
    const active = hold ?? motion.matches;
    ust.querySelector(".serit").classList.toggle("duraklatildi", active);
    pause.dataset.paused = String(active);
    pause.textContent = labels[active ? 1 : 0];
  }
  applyPause();
  motion.addEventListener("change", applyPause);
  pause.addEventListener("click", () => {
    hold = pause.dataset.paused !== "true";
    try { sessionStorage.setItem("qs-ticker-paused", hold ? "1" : "0"); } catch {}
    applyPause();
  });
  seritKur();
  document.addEventListener("DOMContentLoaded", seritKur);
  addEventListener("resize", () => { clearTimeout(seritKur.z); seritKur.z = setTimeout(seritKur, 250); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(seritKur);
  ac.addEventListener("click", () => { const a = nav.classList.toggle("acik"); ac.setAttribute("aria-expanded", String(a)); });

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

  // Günlük modalı: görsel geçişi koru, klavye ve yardımcı teknoloji odağını içeride tut.
  const kacis = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const odaklanabilir = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]';
  let acikPencere = null;
  const yaziyiBul = id => (window.QSV?.GUNLUK || []).find(x => x.id === id);
  const kaynagiBul = id => [...document.querySelectorAll("main [data-yazi]"), ...document.querySelectorAll(".serit-it[data-yazi]")]
    .find(a => a.dataset.yazi === id && !a.closest("[aria-hidden=true]") && a.tabIndex >= 0);
  function adrestekiYazi() {
    if (history.state?.qsYazi) return history.state.qsYazi;
    if (burasi !== "gunluk.html") return "";
    try { return decodeURIComponent(location.hash.slice(1)); } catch { return ""; }
  }
  window.qsYaziAc = (id, kaynak) => {
    if (acikPencere) return false;
    const y = yaziyiBul(id); if (!y) return false;
    const p = document.createElement("div");
    p.className = "yazi-perde";
    p.setAttribute("role", "dialog"); p.setAttribute("aria-modal", "true"); p.setAttribute("aria-labelledby", "yazi-baslik");
    p.innerHTML = `<article class="yazi-kutu"><button type="button" class="yazi-kapat" aria-label="${METIN.kapat}">×</button>
      <div class="yazi-ust"><time>${kacis(y.tarih)}${y.saat ? " · " + kacis(y.saat) : ""}</time><span class="etiket">${kacis(y.etiket)}</span></div>
      <h2 id="yazi-baslik" tabindex="-1">${kacis(y.baslik)}</h2>${y.metin.map(m => `<p>${kacis(m)}</p>`).join("")}
      <p class="yazi-imza">${METIN.imza}</p></article>`;
    const kutu = p.querySelector(".yazi-kutu"), baslik = p.querySelector("h2");
    if (kaynak) {
      const r = kaynak.getBoundingClientRect();
      kutu.style.setProperty("--x", (r.left + r.width / 2 - innerWidth / 2) + "px");
      kutu.style.setProperty("--y", (r.top + r.height / 2 - innerHeight / 2) + "px");
    }
    const onceki = kaynak || document.activeElement;
    const arka = [...document.body.children].filter(el => !["SCRIPT", "STYLE", "TEMPLATE"].includes(el.tagName))
      .map(el => [el, el.getAttribute("inert"), el.getAttribute("aria-hidden")]);
    acikPencere = { p, baslik, arka, onceki, id, bekliyor: false };
    document.body.append(p);
    document.documentElement.classList.add("kilitli");
    baslik.focus({ preventScroll: true });
    arka.forEach(([el]) => { el.setAttribute("inert", ""); el.setAttribute("aria-hidden", "true"); });
    if (motion.matches) {
      p.style.transition = kutu.style.transition = "none";
      p.classList.add("acik");
    } else {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (acikPencere?.p === p) p.classList.add("acik");
      }));
    }
    p.addEventListener("click", e => { if (e.target === p || e.target.closest(".yazi-kapat")) window.qsYaziKapat(); });
    return true;
  };
  function pencereyiGizle() {
    if (!acikPencere) return;
    const { p, arka, onceki } = acikPencere;
    acikPencere = null;
    p.setAttribute("inert", "");
    p.removeAttribute("role"); p.removeAttribute("aria-modal"); p.removeAttribute("aria-labelledby");
    p.querySelector("h2").removeAttribute("id");
    arka.forEach(([el, inert, gizli]) => {
      if (inert === null) el.removeAttribute("inert"); else el.setAttribute("inert", inert);
      if (gizli === null) el.removeAttribute("aria-hidden"); else el.setAttribute("aria-hidden", gizli);
    });
    document.documentElement.classList.remove("kilitli");
    const hedef = onceki?.isConnected && onceki !== document.body && !onceki.closest("[inert]")
      ? onceki : document.getElementById("qs-content");
    hedef?.focus({ preventScroll: true });
    // If a filtering/rerendering action removed the trigger, focus returns to main.
    if (document.activeElement === document.body) document.getElementById("qs-content")?.focus({ preventScroll: true });
    if (motion.matches) { p.remove(); return; }
    p.setAttribute("aria-hidden", "true");
    p.classList.remove("acik"); p.classList.add("kapaniyor");
    setTimeout(() => p.remove(), 320);
  }
  window.qsYaziKapat = () => {
    if (!acikPencere || acikPencere.bekliyor) return;
    if (history.state?.qsYazi === acikPencere.id) {
      acikPencere.bekliyor = true;
      history.back();
      return;
    }
    // Doğrudan paylaşılan bağlantının önceki sayfasına dönmeden listeyi göster.
    if (adrestekiYazi() === acikPencere.id) history.replaceState(history.state, "", location.pathname + location.search);
    pencereyiGizle();
  };
  function adresiUygula() {
    const id = adrestekiYazi();
    if (acikPencere?.id === id) return;
    pencereyiGizle();
    if (id) window.qsYaziAc(id, kaynagiBul(id));
  }
  addEventListener("popstate", adresiUygula);
  addEventListener("hashchange", adresiUygula);
  document.addEventListener("focusin", e => {
    if (acikPencere && !acikPencere.p.contains(e.target)) acikPencere.baslik.focus({ preventScroll: true });
  }, true);
  document.addEventListener("keydown", e => {
    if (!acikPencere) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopImmediatePropagation(); window.qsYaziKapat(); }
    if (e.key !== "Tab") return;
    const { p, baslik } = acikPencere;
    const aday = [...p.querySelectorAll(odaklanabilir)].filter(el => el.tabIndex >= 0 && el.getClientRects().length && !el.closest("[hidden], [inert]"));
    const i = aday.indexOf(document.activeElement);
    if (i < 0 || (e.shiftKey ? i === 0 : i === aday.length - 1)) {
      e.preventDefault();
      (aday[e.shiftKey ? aday.length - 1 : 0] || baslik).focus({ preventScroll: true });
    }
  }, true);
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-yazi]");
    if (!a || !window.QSV || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const id = a.dataset.yazi;
    if (!yaziyiBul(id)) return;
    e.preventDefault();
    if (window.qsYaziAc(id, a)) history.pushState({ ...history.state, qsYazi: id }, "", "#" + encodeURIComponent(id));
  });
  window.QS = { OYUN_ADRESI, Q, DIL, METIN };
  document.querySelectorAll("[data-oyun]").forEach(a => a.href = OYUN_ADRESI);
}
