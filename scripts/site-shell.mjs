// Rebuild the HTML navigation and footer for all three languages: node scripts/site-shell.mjs
import fs from "node:fs";
import path from "node:path";
  const LABELS = {
    tr: { sayfalar: ["Anasayfa", "Uygulamalar", "Hakkımızda", "Günlük", "Basın", "İletişim"], anasayfa: "QuaTro Studios anasayfa", menu: "Menü", anaMenu: "Ana menü", tema: "Tema", temalar: ["Cihaz teması", "Açık tema", "Koyu tema"], dil: "Dil",
      duyuruEtiket: "Duyurular", tanim: "Türkiye'den iki kişilik bağımsız uygulama stüdyosu. Her alan için kolay, güvenli ve işe yarayan uygulamalar.",
      uygulamalar: "Uygulamalar", tumu: "Tüm uygulamalar", studyo: "Stüdyo", hakkimizda: "Hakkımızda", gunluk: "Günlük", basin: "Basın kiti", iletisim: "İletişim", yasal: "Yasal", gizlilik: "Gizlilik", kosullar: "Kullanım koşulları", kunye: "Künye",
      telif: "© 2026 QuaTro Studios. Tüm hakları saklıdır.", kisiler: "Geylani Karagenç ve Yusuf Muammer Yıldız · Türkiye" },
    en: { sayfalar: ["Home", "Apps", "About", "Journal", "Press", "Contact"], anasayfa: "QuaTro Studios home", menu: "Menu", anaMenu: "Main menu", tema: "Theme", temalar: ["Device theme", "Light theme", "Dark theme"], dil: "Language",
      duyuruEtiket: "News", tanim: "A two-person independent app studio from Turkey. Easy, secure and useful apps for every field.",
      uygulamalar: "Apps", tumu: "All apps", studyo: "Studio", hakkimizda: "About us", gunluk: "Journal", basin: "Press kit", iletisim: "Contact", yasal: "Legal", gizlilik: "Privacy", kosullar: "Terms of use", kunye: "Legal notice",
      telif: "© 2026 QuaTro Studios. All rights reserved.", kisiler: "Geylani Karagenç and Yusuf Muammer Yıldız · Turkey" },
    de: { sayfalar: ["Start", "Apps", "Über uns", "Tagebuch", "Presse", "Kontakt"], anasayfa: "QuaTro Studios Startseite", menu: "Menü", anaMenu: "Hauptmenü", tema: "Design", temalar: ["Gerätedesign", "Helles Design", "Dunkles Design"], dil: "Sprache",
      duyuruEtiket: "Neuigkeiten", tanim: "Ein unabhängiges App-Studio mit zwei Personen aus der Türkei. Einfache, sichere und nützliche Apps für jeden Bereich.",
      uygulamalar: "Apps", tumu: "Alle Apps", studyo: "Studio", hakkimizda: "Über uns", gunluk: "Tagebuch", basin: "Pressekit", iletisim: "Kontakt", yasal: "Rechtliches", gizlilik: "Datenschutz", kosullar: "Nutzungsbedingungen", kunye: "Impressum",
      telif: "© 2026 QuaTro Studios. Alle Rechte vorbehalten.", kisiler: "Geylani Karagenç und Yusuf Muammer Yıldız · Türkei" },
  };
  const Q = '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="47" cy="47" r="33" fill="none" stroke="var(--field)" stroke-width="9"/><line x1="61" y1="61" x2="86" y2="86" stroke="var(--field)" stroke-width="10" stroke-linecap="round"/><path d="M36 36H58V58H36Z" fill="none" stroke="var(--mut)" stroke-width="3"/><circle cx="36" cy="36" r="7" fill="var(--n1)"/><circle cx="58" cy="36" r="7" fill="var(--n2)"/><circle cx="36" cy="58" r="7" fill="var(--n3)"/><circle cx="58" cy="58" r="7" fill="var(--n4)"/></svg>';
  const IKON = {
    sistem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>',
    acik: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    koyu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z"/></svg>',
  };

const extras={
 tr:{skip:"İçeriğe geç",pause:"Duraklat",support:"Destek ve sürümler"},
 en:{skip:"Skip to content",pause:"Pause",support:"Support & releases"},
 de:{skip:"Zum Inhalt",pause:"Pausieren",support:"Hilfe und Versionen"}
};
for(const DIL of ["tr","en","de"]){
 const folder=DIL==="tr"?".":DIL, base=DIL==="tr"?"/":"/"+DIL+"/";
 const METIN=LABELS[DIL], EXTRA=extras[DIL];
 const SAYFALAR=["","oyunlar.html","hakkimizda.html","gunluk.html","basin.html","iletisim.html"].map((h,i)=>[h,METIN.sayfalar[i]]);
 for(const burasi of fs.readdirSync(folder).filter(f=>f.endsWith(".html"))){
  if(DIL==="tr" && burasi==="404.html") continue; // Standalone multilingual fallback for GitHub Pages
  const file=path.join(folder,burasi);
  let source=fs.readFileSync(file,"utf8");
  const route=burasi==="index.html"?"":burasi;
  const head=`<!-- qs-header:start -->
<a class="qs-skip" href="#qs-content">${EXTRA.skip}</a>
<header class="ust"><div class="in"><a class="logo" href="${base}" aria-label="${METIN.anasayfa}">${Q}<span>QuaTro Studios</span></a>
    <button class="menu-ac" type="button" hidden aria-expanded="false" aria-controls="nav">${METIN.menu}</button>
    <nav class="nav" id="nav" aria-label="${METIN.anaMenu}">${SAYFALAR.map(([h,a],i)=> `<a href="${base+h}"${(i===0?"index.html":h)===burasi?' aria-current="page"':""}>${a}</a>`).join("")}</nav>
    <div class="dil" role="group" aria-label="${METIN.dil}">${[["tr", "TR", "Türkçe"], ["en", "EN", "English"], ["de", "DE", "Deutsch"]].map(([d, k, a]) => `<a href="${(d === "tr" ? "/" : "/" + d + "/") + route}" hreflang="${d}" lang="${d}" title="${a}"${d === DIL ? ' aria-current="true"' : ""}>${k}</a>`).join("")}</div>
    <div class="tema" hidden role="group" aria-label="${METIN.tema}">${[["sistem", METIN.temalar[0]], ["acik", METIN.temalar[1]], ["koyu", METIN.temalar[2]]].map(([t, a]) => `<button data-t="${t}" aria-label="${a}" title="${a}">${IKON[t]}</button>`).join("")}</div></div>
    <div class="serit" hidden role="region" aria-label="${METIN.duyuruEtiket}"><span class="serit-etiket"><i aria-hidden="true"></i><span>${METIN.duyuruEtiket}</span></span><button class="serit-dur" type="button" aria-controls="qs-announcement-viewport">${EXTRA.pause}</button><div class="serit-gorus" id="qs-announcement-viewport" tabindex="0"><div class="serit-yol"></div></div></div></header>
<!-- qs-header:end -->`;
  const foot=`<!-- qs-footer:start -->
<footer class="alt"><div class="in">
    <div><a class="logo" href="${base}">${Q}<span>QuaTro Studios</span></a><p class="mut kucuk qs-footer-intro">${METIN.tanim}</p></div>
    <div><h4>${METIN.uygulamalar}</h4><ul><li><a href="${base}quatro.html">QuaTro Cyber Simulator</a></li><li><a href="${base}codlab.html">QuaTro CodLab</a></li><li><a href="${base}oyunlar.html">${METIN.tumu}</a></li><li><a href="${base}destek.html">${EXTRA.support}</a></li></ul></div>
    <div><h4>${METIN.studyo}</h4><ul><li><a href="${base}hakkimizda.html">${METIN.hakkimizda}</a></li><li><a href="${base}gunluk.html">${METIN.gunluk}</a></li><li><a href="${base}basin.html">${METIN.basin}</a></li><li><a href="${base}iletisim.html">${METIN.iletisim}</a></li></ul></div>
    <div><h4>${METIN.yasal}</h4><ul><li><a href="${base}gizlilik.html">${METIN.gizlilik}</a></li><li><a href="${base}kosullar.html">${METIN.kosullar}</a></li><li><a href="${base}kosullar.html#kunye">${METIN.kunye}</a></li></ul></div></div>
    <div class="telif"><span>${METIN.telif}</span><span>${METIN.kisiler}</span></div></footer>
<!-- qs-footer:end -->`;
  if(source.includes("<!-- qs-header:start -->")){
   source=source.replace(/<!-- qs-header:start -->[\s\S]*?<!-- qs-header:end -->/,()=>head);
   source=source.replace(/<!-- qs-footer:start -->[\s\S]*?<!-- qs-footer:end -->/,()=>foot);
  }else{
   source=source.replace(/<body([^>]*)>/i,(_,attrs)=>`<body${attrs}>\n${head}\n`);
   if (!/<main\b/i.test(source)){
    source=source.replace("<!-- qs-header:end -->","<!-- qs-header:end -->\n<main>");
    source=source.replace(/<script src="[^"]*js\/site\.js/,m=>"</main>\n"+m);
   }
   source=source.replace(/<main\b([^>]*)>/i, (_,attrs) => '<main'+attrs+(attrs.includes('id="qs-content"')?'':' id="qs-content"')+(attrs.includes('tabindex=')?'':' tabindex="-1"')+'>');
   source=source.replace(/<script src="[^"]*js\/site\.js/,m=>foot+"\n"+m);
  }
  source=source.replace(/href="(?:\.\/)?index\.html(#[^"]*)?"/g,(_,fragment="")=>`href="${base}${fragment}"`);
  if (burasi==="404.html") source=source.replace(/((?:href|src)=")(?![a-z]+:|[\/#])([^"]+)"/gi,(_,a,b)=>a+base+b+'"');
  fs.writeFileSync(file,source);
 }
}
