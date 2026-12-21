'use strict';
// Run after editing data/product-status.json, from the source checkout.
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const crypto=require('node:crypto');
const {langs,locale,products,i18n,rozetler,ticker,roadmap,releasePath,writeReleases}=require('./sync-product-status.cjs');
const root=path.resolve(__dirname,'..');
const check=process.argv.includes('--check');
const pending=new Map();
const read=file=>pending.get(file)??fs.readFileSync(path.join(root,file),'utf8');
const write=(file,value)=>pending.set(file,value);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const replace=(s,re,fn)=>{if(!re.test(s))throw new Error('Missing generated target: '+re);re.lastIndex=0;return s.replace(re,fn);};
const button=(lang,id)=>'<a class="btn" data-release="'+id+'" href="'+releasePath(id)+'">'+esc(i18n[lang].release)+'</a>';
function htmlHash(before,after){
 const blocks=s=>[...s.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].filter(m=>!/^<script[^>]*\bsrc\s*=/i.test(m[0])).map(m=>m[1]);
 const old=blocks(before), now=blocks(after);
 const hash=s=>"sha256-"+crypto.createHash('sha256').update(s).digest('base64');
 if(old.length!==now.length)throw Error('Inline script count changed');
 for(let i=0;i<old.length;i++)if(old[i]!==now[i]) after=after.replace(hash(old[i]),hash(now[i]));
 return after;
}
const roadMarkup=(lang,rows)=>rows.map(y=>'<li class="'+esc(y.durum)+' gorundu" style="--c:'+({tamam:'var(--n1)',sirada:'var(--n3)',plan:'var(--n2)'})[y.durum]+'" data-urun="'+esc(y.urun)+'"><div class="z-kart"><div class="z-ust"><span>'+esc(y.tarih)+'</span><span>'+esc(y.urun)+'</span><b class="z-durum">'+esc(i18n[lang][{tamam:'done',sirada:'next',plan:'planned'}[y.durum]])+'</b></div><h3>'+(y.href?'<a href="'+esc(y.href)+'">'+esc(y.baslik)+'</a>':esc(y.baslik))+'</h3><p>'+esc(y.metin)+'</p></div></li>').join('\n');
let tickerSrc=read('js/site.js');
for (const lang of langs) {
 const prefix=locale(lang), script='js/veri'+(lang==='tr'?'':'.'+lang)+'.js', source=read(script);
 const context={window:{}};vm.runInNewContext(source,context,{timeout:100});
 const rows=roadmap(lang,context.window.QSV.YOL);
 write(script,replace(source,/(["']?YOL["']?\s*:\s*)\[[\s\S]*?\n\s*\],\s*(["']?QUATRO["']?\s*:)/,(_,a,b)=>a+JSON.stringify(rows,null,2)+',\n  '+b));
 tickerSrc=replace(tickerSrc,new RegExp('(\\b'+lang+':\\s*\\{[^\\n]*\\n[^\\n]*\\bduyurular:\\s*)\\[.*?\\](?=,\\s*tanim:)'),(_,a)=>a+JSON.stringify(ticker(lang)));

 const file=prefix+'index.html', before=read(file); let home=before;
 for(const [id,p] of Object.entries(products)) {
   home=replace(home,new RegExp('(ad:\\s*"'+p.name+'"[^\\n]*?rozet:\\s*)\\[[^\\n]*?\\]'),(_,a)=>a+JSON.stringify(rozetler(lang,id)));
 }
 if(!fs.existsSync(path.join(root,'scripts/roadmap-html.cjs'))) home=replace(home,/(<ol\b[^>]*\bid="zaman"[^>]*>)[\s\S]*?(<\/ol>)/,(_,a,b)=>a+'\n'+roadMarkup(lang,rows)+'\n'+b);
 // The static markup is the same content read by the enhancement; filtering no longer rebuilds it.
 if(!fs.existsSync(path.join(root,'scripts/roadmap-html.cjs'))) home=home.replace(/^[ \t]*zaman\.innerHTML = QSV\.YOL\.map\([^\n]*\n/m,'');
 write(file,htmlHash(before,home));

 for(const [id,p] of Object.entries(products)) {
   const file=prefix+p.page;
   let product=read(file).replace(new RegExp(' ?<a class="btn" data-release="'+id+'".*?<\\/a>','g'),'');
   const badges=rozetler(lang,id);
   const badgesMarkup = badges.map((s,i)=>'<span class="etiket '+['canli','yakin','plan'][i]+'">'+esc(s)+'</span>').join('');
   if(id==='cyber') {
     product=replace(product,/(<div class="rozetler">).*?(<span class="etiket">13\+<\/span><\/div>)/,(_,a,b)=>a+badgesMarkup+b);
     product=replace(product,/(data-oyun href=")[^"]+/,(_,a)=>a+p.web);
     product=replace(product,/(<a class="btn" href="#sss">[^<]*<\/a>)/,m=>m+' '+button(lang,id));
   } else {
     product=replace(product,/(<a class="btn" href="#sql">[^<]*<\/a>)/,m=>m+' '+button(lang,id));
     product=replace(product,/(<p>)[^<]*Google Play[^<]*App Store[^<]*(<\/p>)(?=<div class="qs-gallery">)/,(_,a,b)=>a+badges.map(esc).join(' · ')+b);
   }
   write(file,product);
   const appsPath=prefix+'oyunlar.html';
   const apps=replace(read(appsPath),new RegExp('<article class="oyun"[^>]*>[\\s\\S]*?<\\/article>','g'),article=>{
     if(!article.includes('>'+p.name+'</h2>'))return article;
     article=article.replace(new RegExp(' ?<a class="btn" data-release="'+id+'".*?<\\/a>','g'),'');
     article=replace(article,/(<div class="rozetler">)([\s\S]*?)(<\/div>)/,(_,a,b,c)=>a+[...b.matchAll(/<span class="etiket">[^<]*<\/span>/g)].map(m=>m[0]).join('')+badgesMarkup+c);
     if(id==='cyber')article=replace(article,/(data-oyun href=")[^"]+/,(_,a)=>a+p.web);
     return article.replace('</div></article>',' '+button(lang,id)+'</div></article>');
   });
   write(appsPath,apps);
 }
 const press=prefix+'basin.html';
 write(press,replace(read(press),/(<tr><td>(?:Platformlar|Platforms|Plattformen)<\/td><td>)[^<]*(<\/td><\/tr>)/,(_,a,b)=>a+rozetler(lang,'cyber').map(esc).join(' · ')+b));
}
write('js/site.js',tickerSrc);
let sitemap=read('sitemap.xml').replace(/ *<!-- product releases:start -->[\s\S]*?<!-- product releases:end -->\n?/,'');
const urls=Object.keys(products).flatMap(id=>{
 const url=l=>'https://quatrostudios.com/'+locale(l)+releasePath(id);
 const alt=[...langs.map(l=>[l,url(l)]),['x-default',url('tr')]].map(([l,u])=>'<xhtml:link rel="alternate" hreflang="'+l+'" href="'+u+'"/>').join('');
 return langs.map(lang=>'  <url><loc>'+url(lang)+'</loc>'+alt+'</url>');
});
sitemap=replace(sitemap,/<\/urlset>/,m=>'  <!-- product releases:start -->\n'+urls.join('\n')+'\n  <!-- product releases:end -->\n'+m);
write('sitemap.xml',sitemap);
if (!check) writeReleases();
for (const [file,content] of pending) {
 const p=path.join(root,file);
 if(check && fs.readFileSync(p,'utf8')!==content){process.exitCode=1;console.error('Catalog output is out of date:',file);}
 else if(!check)fs.writeFileSync(p,content);
}
