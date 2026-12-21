'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {products, i18n} = require('../data/product-status.json');
const langs = ['tr', 'en', 'de'];
const locale = lang => lang === 'tr' ? '' : lang + '/';
const releasePath = id => products[id].page.replace('.html', '-surumler.html');
const esc = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const safeLink = link => link && new URL(link).protocol === 'https:' ? esc(link) : '';
const statusText = (lang, {platform,state}) => platform + ': ' + i18n[lang][state];
const rozetler = (lang,id) => [i18n[lang].web, ...products[id].channels.map(ch => statusText(lang,ch))];
const ticker = lang => [...Object.entries(products).map(([id,p]) => [releasePath(id),i18n[lang].web,p.name,p.accent]), ...Object.entries(products).flatMap(([id,p]) => p.channels.filter(ch=>ch.state==='test').map(ch=>[releasePath(id),statusText(lang,ch),p.name,'n3']))];
const dateText = (lang,p) => new Intl.DateTimeFormat(lang,{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(p.webSince+'T00:00:00Z'));
const productData = lang => Object.fromEntries(Object.entries(products).map(([id,p])=>[id,{...p, path:releasePath(id), notes:p.notes[lang], badges:rozetler(lang,id)}]));
// The two historic web launch and three platform rows in the original QSV.YOL are replaced by catalog rows.
// Future rows carry statusKey so this can run repeatedly without deleting unrelated editorial milestones.
const historic = row => {
 const {urun,durum,baslik} = row;
 return ((urun==='Cyber Simulator' && durum==='tamam' && /^(Tarayıcıda yayında|Live in the browser|Im Browser verfügbar)$/.test(baslik))
  || (urun==='CodLab' && durum==='tamam' && /^(QuaTro CodLab doğdu|QuaTro CodLab is born|QuaTro CodLab ist geboren)$/.test(baslik))
  || (durum==='sirada' && ['Cyber Simulator','CodLab'].includes(urun) && /Google Play/i.test(baslik.replace('Google-Play','Google Play')))
  || (durum==='plan' && urun==='Cyber Simulator' && /^Steam/.test(baslik)));
};
const roadmap = (lang, rows) => {
 const t=i18n[lang];
 const web=[];const upcoming=[];
 for (const [id,p] of Object.entries(products)) {
   web.push({statusKey:id+'-web',durum:'tamam',tarih:dateText(lang,p),urun:p.short,baslik:t.web,metin:p.notes[lang][0][1],href:releasePath(id)});
   for (const ch of p.channels) {
     upcoming.push({statusKey:id+'-'+ch.platform,durum:ch.state==='planned'?'plan':ch.state==='live'?'tamam':'sirada',tarih:t[ch.state==='planned'?'planned':ch.state==='live'?'done':'next'],urun:p.short,baslik:statusText(lang,ch),metin:ch.detail?.[lang] || (ch.state==='test'?(ch.testUrl?t.join:t.noTest):(ch.url?t.store:t.noStore)),href:releasePath(id)});
   }
 }
 const editorial=rows.filter(r=>!r.statusKey && !historic(r));
 const anchor=editorial.findIndex(r=>r.durum!=='tamam');
 const done=anchor<0?editorial:editorial.slice(0,anchor), remaining=anchor<0?[]:editorial.slice(anchor);
 // Preserve historic launch ordering: Cyber launch, version milestones, CodLab launch, subsequent editorial rows.
 const codLabAnchor=done.findIndex(r=>r.urun!=='Cyber Simulator');
 const i=codLabAnchor<0?done.length:codLabAnchor;
 return [web[0],...done.slice(0,i),web[1],...done.slice(i),...upcoming,...remaining];
};
const releasePage = (lang,id) => {
 const p=products[id], t=i18n[lang], name=p.name+' · '+t.release, file=releasePath(id);
 const url=toLang=>'https://quatrostudios.com/'+locale(toLang)+file;
 const links=[...langs.map(l=>'<link rel="alternate" hreflang="'+l+'" href="'+url(l)+'">'),'<link rel="alternate" hreflang="x-default" href="'+url('tr')+'">'].join('\n');
 const switchers=langs.map(l=>'<a hreflang="'+l+'" lang="'+l+'" href="/'+locale(l)+file+'"'+(l===lang?' aria-current="page"':'')+'>'+{tr:'Türkçe',en:'English',de:'Deutsch'}[l]+'</a>').join(' · ');
 return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests">
<title>${esc(name)} · QuaTro Studios</title>
<meta name="description" content="${esc(t.about)}">
<link rel="canonical" href="${url(lang)}">
${links}
<meta property="og:type" content="website">
<meta property="og:site_name" content="QuaTro Studios">
<meta property="og:locale" content="${{tr:"tr_TR",en:"en_US",de:"de_DE"}[lang]}">
${langs.filter(code=>code!==lang).map(code=>'<meta property="og:locale:alternate" content="'+{tr:"tr_TR",en:"en_US",de:"de_DE"}[code]+'">').join("\n")}
<meta property="og:title" content="${esc(name)}">
<meta property="og:description" content="${esc(t.about)}">
<meta property="og:url" content="${url(lang)}">
<meta property="og:image" content="https://quatrostudios.com/img/og.png">
<link rel="icon" href="/img/favicon.png">
<link rel="stylesheet" href="/css/fontlar.css">
<link rel="stylesheet" href="/css/site.css?v=261221b">
</head>
<body>
<!-- generated: node tools/sync-product-status.cjs -->
<main class="band qs-page" id="qs-content" tabindex="-1">
<div class="in">
<p><a href="${esc(p.page)}">← ${esc(t.back)}</a></p>
<h1>${esc(name)}</h1>
<p>${esc(t.about)}</p>
<p><a class="btn dolu" href="${safeLink(p.web)}">${esc(t.open)} ↗</a></p>

<section><h2>${esc(t.status)}</h2>
<ul><li><strong>${esc(t.web)}</strong> · <time datetime="${p.webSince}">${esc(dateText(lang,p))}</time></li>
${p.channels.map(ch => '<li><strong>'+esc(statusText(lang,ch))+'</strong>'+(ch.detail?.[lang]?'<p>'+esc(ch.detail[lang])+'</p>':'')+'<p>'+(safeLink(ch.url)?'<a href="'+safeLink(ch.url)+'">'+esc(t.store)+' ↗</a>':esc(t.noStore))+'</p>'+(ch.state==='test'?'<p>'+(safeLink(ch.testUrl)?'<a href="'+safeLink(ch.testUrl)+'">'+esc(t.join)+' ↗</a>':esc(t.noTest))+'</p>':'')+'</li>').join('\n')}
</ul><p><a href="iletisim.html">${esc(t.contact)}</a></p></section>
<section><h2>${esc(t.notes)}</h2>
${p.notes[lang].map(([head,copy])=>'<article><h3>'+esc(head)+'</h3><p>'+esc(copy)+'</p></article>').join('\n')}
</section></div></main>
<script src="/js/site.js?v=261221b"></script>
<script src="/js/veri${lang === "tr" ? "" : "."+lang}.js?v=261221a"></script>
</body></html>
`;
};
function writeReleases(root=path.resolve(__dirname,'..')) {
 for(const lang of langs) for (const id of Object.keys(products)) fs.writeFileSync(path.join(root,locale(lang),releasePath(id)),releasePage(lang,id));
}
module.exports={langs,locale,products,i18n,releasePath,productData,rozetler,ticker,roadmap,releasePage,writeReleases};
if (require.main===module) writeReleases();
