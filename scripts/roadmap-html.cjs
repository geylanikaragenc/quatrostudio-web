// Emits progressively enhanced roadmap rows and journal article fallbacks.
const fs = require("node:fs");
const vm = require("node:vm");
const colors = {tamam:"var(--n1)",sirada:"var(--n3)",plan:"var(--n2)"};
const states = {
 tr:{tamam:"Tamamlandı",sirada:"Sırada",plan:"Planlanıyor"},
 en:{tamam:"Done",sirada:"Next",plan:"Planned"},
 de:{tamam:"Erledigt",sirada:"Als Nächstes",plan:"Geplant"}
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const catalogs = ["tr","en","de"];
for(const lang of catalogs){
 const base=lang==="tr"?"":lang+"/";
 const sandbox={window:{}};
 vm.runInNewContext(fs.readFileSync(lang==="tr"?"js/veri.js":"js/veri."+lang+".js","utf8"),sandbox);
 const data=sandbox.window.QSV;
 const rows=data.YOL;
 const timeline=rows.map(y=>`    <li class="${esc(y.durum)}" style="--c:${colors[y.durum]}" data-urun="${esc(y.urun)}"><div class="z-kart"><div class="z-ust"><time>${esc(y.tarih)}</time><span>${esc(y.urun)}</span><b class="z-durum">${esc(states[lang][y.durum])}</b></div><h3>${y.href ? `<a href="${esc(y.href)}">${esc(y.baslik)}</a>` : esc(y.baslik)}</h3><p>${esc(y.metin)}</p></div></li>`).join("\n");
 const p=base+"index.html";
 const page=fs.readFileSync(p,"utf8").replace(/(<ol class="zaman" id="zaman">)[\s\S]*?(<\/ol>)/,(_,a,b)=>a+"\n"+timeline+"\n  "+b);
 fs.writeFileSync(p,page);
 const journal=base+"gunluk.html";
 const articles=data.GUNLUK.map(y=>`<article class="yazi" id="${esc(y.id)}"><h2>${esc(y.baslik)}</h2><p class="mut">${esc(y.tarih)} · ${esc(y.etiket)}</p>${y.metin.map(p=>`<p>${esc(p)}</p>`).join("")}</article>`).join("\n");
 const source=fs.readFileSync(journal,"utf8").replace(/<!-- qs-journal:start -->[\s\S]*?<!-- qs-journal:end -->\n?/,"");
 fs.writeFileSync(journal,source.replace('  <div class="arac">','  <div class="arac" hidden>').replace('  <div id="yazilar"','<!-- qs-journal:start -->\n<noscript>\n'+articles+'\n</noscript>\n<!-- qs-journal:end -->\n  <div id="yazilar"'));
}
