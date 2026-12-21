/* Kırçıl Berber 3B giriş salonu. three.js r128 ile. */
(function(){
const T=window.THREE;
const K={};
const reduce=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- ortak yardımcılar ---------- */
function rr(w,h,r){const s=new T.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
function cushion(w,h,d,r,mat){
 const g=new T.ExtrudeGeometry(rr(w,h,r),{depth:d,bevelEnabled:true,bevelThickness:r*.6,bevelSize:r*.6,bevelSegments:5,curveSegments:10});
 g.translate(0,0,-d/2);const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;return m;
}
function mesh(geo,mat,cast=true){const m=new T.Mesh(geo,mat);m.castShadow=cast;m.receiveShadow=true;return m}
function tex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t}
function renderer(canvas,alpha){
 const r=new T.WebGLRenderer({canvas,antialias:true,alpha:!!alpha,preserveDrawingBuffer:false});
 r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.outputEncoding=T.sRGBEncoding;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;return r;
}
const M={
 chrome:()=>new T.MeshStandardMaterial({color:0xe9ebef,metalness:1,roughness:.18}),
 leather:()=>new T.MeshStandardMaterial({color:0x1d1719,roughness:.36,metalness:.08}),
 dark:()=>new T.MeshStandardMaterial({color:0x1b1114,roughness:.6}),
 brass:()=>new T.MeshStandardMaterial({color:0xd4af37,metalness:.9,roughness:.3})
};
/* krom yansıması için basit ortam haritası */
function envMap(r){
 const pm=new T.PMREMGenerator(r);const sc=new T.Scene();
 const g=new T.SphereGeometry(10,32,16);
 const m=new T.MeshBasicMaterial({side:T.BackSide,map:tex(512,256,(c,w,h)=>{const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#fff2dc');gr.addColorStop(.45,'#2a2824');gr.addColorStop(.55,'#1a1416');gr.addColorStop(1,'#0e0b0c');c.fillStyle=gr;c.fillRect(0,0,w,h);c.fillStyle='#fff6e0';for(let i=0;i<6;i++){c.beginPath();c.ellipse(40+i*86,60,26,12,0,0,7);c.fill()}})});
 sc.add(new T.Mesh(g,m));const rt=pm.fromScene(sc,.04);pm.dispose();return rt.texture;
}

/* ---------- berber koltuğu ---------- */
function chair(){
 const g=new T.Group(),ch=M.chrome(),le=M.leather(),dk=M.dark();
 const base=mesh(new T.CylinderGeometry(.62,.7,.08,48),ch);base.position.y=.04;g.add(base);
 const ring=mesh(new T.TorusGeometry(.66,.025,12,48),ch);ring.rotation.x=Math.PI/2;ring.position.y=.08;g.add(ring);
 const col=mesh(new T.CylinderGeometry(.13,.16,.62,32),ch);col.position.y=.39;g.add(col);
 const boot=mesh(new T.CylinderGeometry(.2,.2,.12,32),dk);boot.position.y=.72;g.add(boot);
 const pedal=mesh(new T.BoxGeometry(.18,.03,.26),ch);pedal.position.set(.34,.1,.4);pedal.rotation.y=-.5;g.add(pedal);
 const seat=cushion(.92,.9,.18,.08,le);seat.rotation.x=-Math.PI/2;seat.position.set(0,.88,.02);g.add(seat);
 const frame=mesh(new T.BoxGeometry(1.02,.06,.96),ch);frame.position.set(0,.78,.02);g.add(frame);
 const back=cushion(.86,1.08,.16,.1,le);back.position.set(0,1.5,-.42);back.rotation.x=-.18;g.add(back);
 for(let i=-1;i<=1;i++){const st=mesh(new T.BoxGeometry(.012,.9,.02),new T.MeshStandardMaterial({color:0x2b2326,roughness:.6}));st.position.set(i*.24,1.5,-.32);st.rotation.x=-.18;g.add(st)}
 const head=cushion(.42,.2,.12,.06,le);head.position.set(0,2.18,-.55);head.rotation.x=-.18;g.add(head);
 const hb=mesh(new T.CylinderGeometry(.018,.018,.24,12),ch);hb.position.set(0,2.02,-.56);hb.rotation.x=-.18;g.add(hb);
 [-1,1].forEach(s=>{
  const tube=new T.CatmullRomCurve3([new T.Vector3(s*.5,.8,-.36),new T.Vector3(s*.56,1.16,-.3),new T.Vector3(s*.56,1.18,.3),new T.Vector3(s*.52,.82,.42)]);
  g.add(mesh(new T.TubeGeometry(tube,40,.028,12),ch));
  const pad=cushion(.13,.62,.06,.04,le);pad.rotation.x=-Math.PI/2;pad.position.set(s*.56,1.22,0);g.add(pad);
 });
 const fr=mesh(new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(-.3,.8,.44),new T.Vector3(-.3,.5,.72),new T.Vector3(.3,.5,.72),new T.Vector3(.3,.8,.44)]),40,.024,10),ch);g.add(fr);
 const foot=mesh(new T.BoxGeometry(.66,.03,.24),ch);foot.position.set(0,.47,.78);g.add(foot);
 for(let i=0;i<5;i++){const b=mesh(new T.BoxGeometry(.6,.008,.02),dk,false);b.position.set(0,.49,.69+i*.04);g.add(b)}
 return g;
}

/* ---------- berber direği ---------- */
function pole(){
 const g=new T.Group(),ch=M.chrome();
 const st=tex(256,512,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);const band=(col,off)=>{c.fillStyle=col;for(let y=-h;y<h*2;y+=128){c.beginPath();c.moveTo(0,y+off);c.lineTo(w,y+off-110);c.lineTo(w,y+off-70);c.lineTo(0,y+off+40);c.fill()}};band('#121212',0);band('#d4af37',64)});
 st.wrapS=st.wrapT=T.RepeatWrapping;st.repeat.set(1,1.5);
 const core=mesh(new T.CylinderGeometry(.1,.1,1,48,1,true),new T.MeshStandardMaterial({map:st,roughness:.35,emissive:0x1a1416,emissiveMap:st,emissiveIntensity:.35}));core.position.y=.5;g.add(core);
 const glass=new T.Mesh(new T.CylinderGeometry(.13,.13,1.02,48,1,true),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.18,roughness:.02,metalness:0,clearcoat:1}));glass.position.y=.5;g.add(glass);
 const cap1=mesh(new T.CylinderGeometry(.16,.15,.12,40),ch);cap1.position.y=1.06;g.add(cap1);
 const dome=mesh(new T.SphereGeometry(.16,40,16,0,Math.PI*2,0,Math.PI/2),ch);dome.position.y=1.12;g.add(dome);
 const knob=mesh(new T.SphereGeometry(.04,20,12),ch);knob.position.y=1.29;g.add(knob);
 const cap2=mesh(new T.CylinderGeometry(.15,.16,.12,40),ch);cap2.position.y=-.06;g.add(cap2);
 const arm=mesh(new T.BoxGeometry(.06,.06,.32),ch);arm.position.set(0,.5,-.24);g.add(arm);
 g.userData.tex=st;return g;
}

/* ---------- salon sahnesi ---------- */
K.hero=function(canvas){
 const r=renderer(canvas,false);const sc=new T.Scene();sc.background=new T.Color(0x0b0b0b);sc.fog=new T.Fog(0x0b0b0b,9,20);
 sc.environment=envMap(r);
 const cam=new T.PerspectiveCamera(36,1,.1,60);
 // zemin: siyah beyaz karo
 const floorT=tex(512,512,(c,w,h)=>{const n=8,s=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){c.fillStyle=(i+j)%2?'#141012':'#efe9e4';c.fillRect(i*s,j*s,s,s)}});
 floorT.wrapS=floorT.wrapT=T.RepeatWrapping;floorT.repeat.set(5,5);floorT.rotation=Math.PI/4;
 const floor=mesh(new T.PlaneGeometry(20,20),new T.MeshStandardMaterial({map:floorT,roughness:.28,metalness:.05}),false);floor.rotation.x=-Math.PI/2;sc.add(floor);
 // arka duvar ve lambri
 const wall=mesh(new T.PlaneGeometry(20,8),new T.MeshStandardMaterial({color:0x171614,roughness:.9}),false);wall.position.set(0,4,-2.2);sc.add(wall);
 const wain=mesh(new T.BoxGeometry(20,1.2,.08),new T.MeshStandardMaterial({color:0x1f1d19,roughness:.6}));wain.position.set(0,.6,-2.16);sc.add(wain);
 const rail=mesh(new T.BoxGeometry(20,.06,.14),M.brass());rail.position.set(0,1.22,-2.12);sc.add(rail);
 for(let i=-9;i<=9;i++){const p=mesh(new T.BoxGeometry(.9,.8,.02),new T.MeshStandardMaterial({color:0x2a2722,roughness:.5}),false);p.position.set(i*1.05,.6,-2.11);sc.add(p)}
 // ayna
 const mg=new T.Group();
 const frame=mesh(new T.TorusGeometry(.95,.07,20,80),M.brass());mg.add(frame);
 const glass=mesh(new T.CircleGeometry(.92,64),new T.MeshStandardMaterial({color:0xcfd6dc,metalness:1,roughness:.06}),false);glass.position.z=-.01;mg.add(glass);
 mg.position.set(0,2.55,-2.12);sc.add(mg);
 // raf ve şişeler
 const shelf=mesh(new T.BoxGeometry(1.6,.05,.28),M.brass());shelf.position.set(1.9,1.75,-2.02);sc.add(shelf);
 const shelf2=shelf.clone();shelf2.position.set(-1.9,1.75,-2.02);sc.add(shelf2);
 const bc=[0xd4af37,0x121212,0xe9e2da,0x2a2722,0xb8892b,0xf3eee2];
 [[1.4,2.4],[-2.4,-1.4]].forEach(([a,b],si)=>{for(let i=0;i<5;i++){const hgt=.18+((i*37+si*11)%5)*.05;const bt=mesh(new T.CylinderGeometry(.06,.07,hgt,24),new T.MeshStandardMaterial({color:bc[(i+si*2)%bc.length],roughness:.25,metalness:.1}));bt.position.set(a+(b-a)*i/4,1.775+hgt/2,-2.0);sc.add(bt);const cp=mesh(new T.CylinderGeometry(.03,.03,.05,16),M.chrome());cp.position.set(bt.position.x,1.775+hgt+.025,-2.0);sc.add(cp)}});
 // aplik lambalar
 [-1.35,1.35].forEach(x=>{const arm=mesh(new T.CylinderGeometry(.02,.02,.3,12),M.brass());arm.rotation.x=Math.PI/2;arm.position.set(x,3.05,-2.0);sc.add(arm);
  const bulb=new T.Mesh(new T.SphereGeometry(.1,24,16),new T.MeshStandardMaterial({color:0xfff2d0,emissive:0xffd9a0,emissiveIntensity:2.2}));bulb.position.set(x,3.05,-1.84);sc.add(bulb);
  const pl=new T.PointLight(0xffc98a,.9,6,2);pl.position.copy(bulb.position);sc.add(pl)});
 // koltuk ve direk
 const c=chair();c.position.set(0,0,-.2);c.rotation.y=-.35;sc.add(c);
 const p=pole();p.position.set(2.4,1.6,-1.85);sc.add(p);
 const p2=pole();p2.position.set(-2.4,1.6,-1.85);sc.add(p2);
 // önlük asılı tabure gibi küçük detay: tezgâh
 const counter=mesh(new T.BoxGeometry(1.4,.9,.5),new T.MeshStandardMaterial({color:0x1b1114,roughness:.5}));counter.position.set(-2.1,.45,-1.8);sc.add(counter);
 const top=mesh(new T.BoxGeometry(1.46,.05,.56),new T.MeshStandardMaterial({color:0xefe9e4,roughness:.2}));top.position.set(-2.1,.92,-1.8);sc.add(top);
 const scis=new T.Group();[-1,1].forEach(s=>{const bl=mesh(new T.BoxGeometry(.32,.012,.04),M.chrome());bl.rotation.y=s*.25;bl.position.x=.12;scis.add(bl);const ring=mesh(new T.TorusGeometry(.04,.01,8,24),M.dark());ring.rotation.x=Math.PI/2;ring.position.set(-.08,0,s*.05);scis.add(ring)});scis.position.set(-2.0,.96,-1.7);scis.rotation.y=.6;sc.add(scis);
 // ışıklar
 sc.add(new T.HemisphereLight(0xfff0dc,0x1a1416,.5));
 const key=new T.SpotLight(0xfff0dc,1.8,18,Math.PI/6,.45,1.2);key.position.set(2.6,5.2,3.2);key.target=c;key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.bias=-.0004;sc.add(key);
 const rim=new T.DirectionalLight(0xffe2b8,.4);rim.position.set(-4,3,-1);sc.add(rim);
 // kamera kontrolü: sürükle döndür, fare ile hafif hareket
 const RM=reduce();
 let az=.5,el=.22,taz=.5,tel=.22,drag=null,auto=true,last=0;const R=6.1,tgt=new T.Vector3(0,1.25,-.6);
 const size=()=>{const w=canvas.clientWidth||600,h=canvas.clientHeight||520;r.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<1?46:36;cam.updateProjectionMatrix()};
 canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,az:taz,el:tel};auto=false;canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(drag){taz=Math.max(-1,Math.min(1.25,drag.az-(e.clientX-drag.x)*.006));tel=Math.max(.05,Math.min(.6,drag.el+(e.clientY-drag.y)*.004))}});
 const up=()=>{drag=null;clearTimeout(up.t);up.t=setTimeout(()=>auto=true,4000)};canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
 let vis=true;const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting});io.observe(canvas);
 const ro=new ResizeObserver(size);ro.observe(canvas);size();
 let rafId=0;
 const tick=t=>{rafId=requestAnimationFrame(tick);if(!vis||document.hidden)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;
  if(auto&&!RM)taz=.5+Math.sin(t*.00018)*.55;
  az+=(taz-az)*.06;el+=(tel-el)*.06;
  cam.position.set(tgt.x+R*Math.sin(az)*Math.cos(el),tgt.y+R*Math.sin(el)+.4,tgt.z+R*Math.cos(az)*Math.cos(el));cam.lookAt(tgt);
  if(!RM){p.userData.tex.offset.y-=dt*.35;p2.userData.tex.offset.y-=dt*.35}
  r.render(sc,cam)};
 return {scene:sc,setActive(on){if(on&&!rafId){last=0;rafId=requestAnimationFrame(tick)}else if(!on&&rafId){cancelAnimationFrame(rafId);rafId=0}}};
};


window.K3D=K;
})();
