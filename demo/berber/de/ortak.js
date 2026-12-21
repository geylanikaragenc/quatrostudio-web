/* QuaTro Berber · ortak veri katmanı
   Buchungsseite ve sahip paneli bu dosyayı paylaşır. Demo olduğu için
   veriler tarayıcının localStorage alanında tutulur; iki sayfa aynı adreste
   açıldığında randevular anında birbirine düşer. */

/* tema: aydınlık = beyaz + altın, karanlık = siyah + altın */
const TKEY='quatro-theme';
function themeNow(){const t=document.documentElement.dataset.theme;return t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}
function applyTheme(t){if(t)document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;
 document.querySelectorAll('[data-theme-btn]').forEach(b=>{const d=themeNow()==='dark';b.setAttribute('aria-pressed',d);b.setAttribute('aria-label',d?'Zum hellen Design wechseln':'Zum dunklen Design wechseln');b.title=b.getAttribute('aria-label');b.innerHTML=d?'<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></svg>':'<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" fill="currentColor"/></svg>'});
 document.dispatchEvent(new CustomEvent('quatro:theme'))}
(()=>{let t=null;try{t=localStorage.getItem(TKEY)}catch(e){}if(t==='light'||t==='dark')document.documentElement.dataset.theme=t})();
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-theme-btn]');if(!b)return;const n=themeNow()==='dark'?'light':'dark';try{localStorage.setItem(TKEY,n)}catch(_){}applyTheme(n)});
document.addEventListener('DOMContentLoaded',()=>applyTheme(document.documentElement.dataset.theme||null));

/* yardımcılar */
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tl=n=>Math.round(n).toLocaleString('de-DE')+' ₺';
const hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const dk=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pd=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d)};
const fmtD=(k,o)=>pd(k).toLocaleDateString('de-DE',o||{weekday:'long',day:'numeric',month:'long'});
const ntel=t=>String(t||'').replace(/\D/g,'').slice(-10);
const ftel=t=>{const d=ntel(t);return d.length===10?'0'+d.slice(0,3)+' '+d.slice(3,6)+' '+d.slice(6,8)+' '+d.slice(8):(t||'')};
const nname=n=>String(n||'').toLocaleLowerCase('tr-TR').replace(/\s+/g,' ').trim();
const reduceMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const nowMin=()=>{const n=new Date();return n.getHours()*60+n.getMinutes()};
const todayK=()=>dk(new Date());
const OPEN=600,CLOSE=1260;
const DAYN=['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'];

const CATS=[['sac','Haare'],['sakal','Bart und Rasur'],['paket','Pakete'],['bakim','Pflege']];
const S=[
 {id:'kesim',cat:'sac',n:'Haarschnitt',d:'Waschen, Schneiden und Stylen.',m:40,p:750},
 {id:'fade',cat:'sac',n:'Skin fade',d:'Skin Fade mit klaren Linien und sanftem Übergang.',m:45,p:850},
 {id:'makas',cat:'sac',n:'Scherenschnitt',d:'Reiner Scherenschnitt für mittellanges und langes Haar.',m:50,p:900},
 {id:'cocuk',cat:'sac',n:'Kinderhaarschnitt',d:'Ein zügiger, geduldiger Schnitt für Kinder unter zwölf Jahren.',m:30,p:500},
 {id:'sakal',cat:'sakal',n:'Bartformung',d:'Konturen, Trimmen und Bartöl.',m:25,p:450},
 {id:'ustura',cat:'sakal',n:'Rasur mit heißem Handtuch',d:'Gedämpftes Handtuch, Schaum und klassisches Rasiermesser.',m:35,p:600},
 {id:'ikili',cat:'paket',n:'Haare und Bart',d:'Haarschnitt und Bartformung in einem Termin.',m:60,p:1100},
 {id:'damat',cat:'paket',n:'Bräutigam-Paket',d:'Haarschnitt, Rasiermesserrasur, Hautpflege und Föhnen.',m:120,p:3500},
 {id:'cilt',cat:'bakim',n:'Hautpflege',d:'Reinigen, Gesichtsmaske und Feuchtigkeitspflege.',m:30,p:700},
 {id:'boya',cat:'bakim',n:'Grauabdeckung',d:'Grauabdeckung in einem natürlichen Farbton für Haare oder Bart.',m:45,p:900},
 {id:'agda',cat:'bakim',n:'Nasen- und Ohrhaarwaxing',d:'Schnell und hygienisch.',m:10,p:200}
];
const B=[
 {id:'kemal',n:'Kemal',r:'Gründer und Friseur · 25 Jahre',t:['Rasiermesser','Klassischer Schnitt','Bräutigam'],off:1},
 {id:'deniz',n:'Deniz',r:'Fade-Spezialist · 8 Jahre',t:['Skin fade','Haarmuster','Bart'],off:2},
 {id:'arda',n:'Arda',r:'Scherenschnitt-Spezialist · 11 Jahre',t:['Scherenschnitt','Langes Haar','Kinder'],off:3},
 {id:'selin',n:'Selin',r:'Farbe und Pflege · 6 Jahre',t:['Grauabdeckung','Hautpflege','Haarschnitt'],off:4}
];
const svcN=s=>s.svc.map(id=>S.find(x=>x.id===id)?.n||id).join(' + ');
const brN=id=>B.find(b=>b.id===id)?.n||id;
const PAYN={online:'Online (demo)',nakit:'Bar',kart:'Karte'};

/* kayıt */
const KEY='quatro-berber-v1',OLDKEY='kircil-bookings-v1';
let saved=[];
function norm(s){
 if(!s.pay)s.pay={state:s.status==='iptal'?'yok':'bekliyor',method:null,amount:s.price,at:null};
 if(s.status===undefined)s.status=null;
 return s;
}
function loadSaved(){
 let v=null;try{v=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){v=null}
 if(!Array.isArray(v)){try{v=JSON.parse(localStorage.getItem(OLDKEY)||'[]')}catch(e){v=[]}if(!Array.isArray(v))v=[]}
 saved=v.map(norm);return saved;
}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(e){}};
const byCode=c=>saved.find(s=>s.code===String(c||'').trim().toUpperCase());
const live=s=>s.status!=='iptal';
loadSaved();

/* randevu kodu: karışan harfler (0/O, 1/I) yok, her kayıt için tekil */
const CA='ABCDEFGHJKLMNPRSTUVYZ23456789';
function newCode(){let c;do{c='QT-';const a=new Uint32Array(6);(crypto.getRandomValues?crypto.getRandomValues(a):a.forEach((_,i)=>a[i]=Math.random()*1e9));a.forEach(x=>c+=CA[x%CA.length])}while(saved.some(s=>s.code===c));return c}

/* Beispiel doluluk: diğer kanallardan gelmiş gibi gri bloklar, her gün aynı */
const rnd=seed=>{let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const sampleCache={};
function sample(bid,k){
 const id=bid+k;if(sampleCache[id])return sampleCache[id];
 const r=rnd(id),out=[[840,870,'Pause']];let t=OPEN;
 while(t<CLOSE-30){t+=Math.floor(r()*4)*15;const len=[30,40,45,60,60][Math.floor(r()*5)];if(t+len>CLOSE)break;if(r()<.28&&!(t<870&&t+len>840))out.push([t,t+len,'Belegt']);t+=len}
 return sampleCache[id]=out;
}
const isOff=(bid,k)=>{const wd=pd(k).getDay();return wd===0||B.find(b=>b.id===bid).off===wd};
function busy(bid,k,skip){
 if(isOff(bid,k))return[[OPEN,CLOSE,'Frei']];
 const own=saved.filter(s=>live(s)&&s.barber===bid&&s.date===k&&s.code!==skip).map(s=>[s.time,s.time+s.dur,s.name,s.code]);
 return sample(bid,k).concat(own);
}
const clash=(bid,k,st,dur,skip)=>busy(bid,k,skip).some(([a,b])=>st<b&&st+dur>a);
function free(bid,k,st,dur,skip){
 if(st<OPEN||st+dur>CLOSE)return false;
 if(k===todayK()&&st<nowMin()+30)return false;
 return !clash(bid,k,st,dur,skip);
}
const who=(bid,k,st,dur,skip)=>bid==='any'?B.filter(b=>free(b.id,k,st,dur,skip)).map(b=>b.id):(free(bid,k,st,dur,skip)?[bid]:[]);
function firstFree(bid,k,dur,skip){for(let t=OPEN;t+dur<=CLOSE;t+=15)if(who(bid,k,t,dur,skip).length)return t;return null}
function days(n,from){const out=[],d=from?pd(from):new Date();d.setHours(0,0,0,0);for(let i=0;i<n;i++){out.push(dk(d));d.setDate(d.getDate()+1)}return out}
const workDays=(n,from)=>{const out=[];let k=from||todayK();for(let i=0;out.length<n&&i<30;i++){const d=pd(k);d.setDate(d.getDate()+(i?1:0));k=dk(d);if(d.getDay()!==0)out.push(k)}return out};

/* aynı gün aynı isimde başka aktive Termine var mı: varsa yalnız kodla eşleştirilir */
/* aynı gün aynı isim ama farklı telefon = farklı kişi; aynı telefonla iki randevu aynı kişidir */
const twins=s=>saved.filter(x=>x!==s&&live(x)&&x.date===s.date&&nname(x.name)===nname(s.name)&&(!ntel(s.tel)||ntel(x.tel)!==ntel(s.tel)));

/* takvim dosyası */
function icsFor(r){
 const d=pd(r.date),z=n=>String(n).padStart(2,'0');
 const f=(m)=>`${d.getFullYear()}${z(d.getMonth()+1)}${z(d.getDate())}T${z(Math.floor(m/60))}${z(m%60)}00`;
 return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//QuaTro Berber demo//TR','BEGIN:VEVENT','UID:'+r.code+'@quatro-berber-demo',
  'DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART:'+f(r.time),'DTEND:'+f(r.time+r.dur),
  'SUMMARY:QuaTro Berber · '+svcN(r),'DESCRIPTION:Friseur: '+brN(r.barber)+'\\nBuchungscode: '+r.code+'\\nDemo-Termin.',
  'LOCATION:QuaTro Berber (Demo-Adresse)','END:VEVENT','END:VCALENDAR'].join('\r\n');
}
function downloadICS(r){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([icsFor(r)],{type:'text/calendar'}));a.download='quatro-berber-'+r.code+'.ics';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}

/* Beispiel müşteriler: panel boş görünmesin diye bir kez eklenir.
   Heute iki ayrı "Ahmet Yılmaz" var; panel onları kodla ayırır. */
const SEEDK='quatro-berber-seed-v4';
function seedDemo(){
 let done=null;try{done=localStorage.getItem(SEEDK)}catch(e){}
 if(done)return false;
 saved=saved.filter(s=>!s.demo);
 const ws=workDays(3),plan=[
  [0,'kemal',600,['ikili'],'Ahmet Yılmaz','05321118844','odendi','online','geldi'],
  [0,'deniz',660,['fade'],'Ahmet Yılmaz','05447654321','bekliyor',null,null],
  [0,'arda',720,['makas'],'Murat Kaya','05055550101','bekliyor',null,null],
  [0,'selin',900,['cilt'],'Elif Demir','05339990011','odendi','online',null],
  [0,'kemal',990,['ustura'],'Hakan Şahin','05427778899','bekliyor',null,null],
  [0,'deniz',1080,['kesim'],'Burak Aydın','05358887766','iade','online','iptal'],
  [1,'arda',630,['cocuk'],'Zeynep Arslan','05061234567','bekliyor',null,null],
  [1,'kemal',780,['damat'],'Emre Koç','05312223344','odendi','online',null],
  [1,'selin',1020,['boya'],'Ayşe Polat','05543332211','bekliyor',null,null],
  [2,'deniz',690,['ikili'],'Can Öztürk','05309998877','bekliyor',null,null],
  [2,'arda',960,['kesim'],'Ahmet Yılmaz','05321118844','bekliyor',null,null]
 ];
 plan.forEach(([di,bid,want,sv,name,tel,pst,pm,status])=>{
  const k=ws[di];if(!k)return;
  const dur=sv.reduce((a,id)=>a+S.find(s=>s.id===id).m,0),price=sv.reduce((a,id)=>a+S.find(s=>s.id===id).p,0);
  let bb=bid;if(isOff(bb,k))bb=B.find(b=>!isOff(b.id,k)).id;
  let t=null;for(let d=0;d<=600&&t==null;d+=15){for(const c of[want+d,want-d])if(c>=OPEN&&c+dur<=CLOSE&&!clash(bb,k,c,dur)){t=c;break}}
  if(t==null)return;
  if(status==='geldi'&&(k>todayK()||(k===todayK()&&t+dur>nowMin())))status=null;
  saved.push({code:newCode(),svc:sv,barber:bb,date:k,time:t,dur,price,name,tel,note:'',rem:'whatsapp',status,demo:1,
   pay:{state:pst,method:pm,amount:price,at:pst==='bekliyor'?null:Date.now()},cancelBy:status==='iptal'?'musteri':null,at:Date.now()-3600e3*(di+2)});
 });
 store();try{localStorage.setItem(SEEDK,'1')}catch(e){}
 return true;
}
function resetDemo(){try{localStorage.removeItem(KEY);localStorage.removeItem(OLDKEY);localStorage.removeItem(SEEDK);localStorage.removeItem('quatro-berber-seed-v2');localStorage.removeItem('kircil-user-v1');localStorage.removeItem('quatro-user-v1')}catch(e){}saved=[];seedDemo()}

/* başka sekmede (ör. panel) yapılan değişiklikleri al */
function onSync(cb){addEventListener('storage',e=>{if(e.key===KEY||e.key===null){loadSaved();cb(e)}})}
