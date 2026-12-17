(()=>{
  const by=id=>document.getElementById(id);
  const lang=document.documentElement.lang;
  const t=(tr,en,de)=>lang==='en'?en:lang==='de'?de:tr;
  const range=by('limit');
  if(range){
    const rows=[['Ada',95],['Can',80],['Ece',60],['Emre',45]];
    function show(){
      by('number').textContent=range.value;
      by('results').textContent=rows.filter(r=>r[1]>=Number(range.value)).map(r=>r.join(' · ')).join('  /  ')||t('Sonuç yok','No results','Keine Treffer');
    }
    range.addEventListener('input',show);show();
  }
  if(!by('draft'))return;
  function draft(){
    const subject=[by('product').value,by('topic').value].join(' – ');
    by('draft').href='mailto:iletisim@quatrostudios.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(by('message').value.trim());
  }
  document.querySelector('.qs-help').addEventListener('input',draft);draft();
  for(const row of window.QSV.YOL.filter(v=>v.durum==='tamam').reverse()){
    const p=document.createElement('p');
    p.textContent=[row.tarih,row.urun,row.baslik].join(' · ');by('versions').append(p);
  }
  by('check').addEventListener('click',async()=>{
    by('check').disabled=true;
    await Promise.all(Array.from(document.querySelectorAll('[data-check]'),async link=>{
      const out=link.nextElementSibling;out.textContent='…';
      try{
        const res=await fetch(link.href,{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(6500)});
        if(!res.ok)throw Error();
        out.textContent=t('Sayfa yanıt verdi','Page responded','Seite erreichbar')+' · '+res.status;
      }catch{out.textContent=t('Doğrulanamadı. Bağlantıyı açarak dene.','Unverified. Open link to check.','Nicht bestätigt. Link direkt öffnen.')}
    }));
    by('check').disabled=false;
  });
})();
