/* Dynamic fragrance presentation. Never infer stage from a note's usual role. */
const hpStages=[['مقدمة','المقدمة','TOP NOTES'],['قلب','القلب','HEART NOTES'],['قاعدة','القاعدة','BASE NOTES']];
function hpProfile(x){
  const stages=[[],[],[]], unplaced=[], remarks=[];
  const raw=String(x[5]||'');
  for(const part of raw.split('|')){
    const label=part.trim().match(/^(?:ال)?(مقدمة|قلب|قاعدة)\s*[:：]\s*(.*)$/s);
    const target=label?stages[hpStages.findIndex(s=>s[0]===label[1])]:unplaced;
    let value=label?label[2]:part.trim();
    // Editorial qualifiers are preserved separately, not indexed as ingredients.
    if(/^(?:النوتات (?:التفصيلية )?قيد|تعارض|غير متوفر|غير موثق|طابع تصنيف)/.test(value)){remarks.push(value);continue}
    value=value.replace(/\(([^()]*)\)/g,(_,t)=>{remarks.push(t);return ''});
    const extra=value.indexOf('؛');
    if(extra>=0){remarks.push(value.slice(extra+1).trim());value=value.slice(0,extra)}
    for(const n of value.split(/[،,]/).map(v=>v.trim()).filter(Boolean)){
      if(/الهرم|قيد التحقق|غير مستكمل|غير متاح|غير محدد|غير موثق/.test(n)){remarks.push(n);continue}
      if(!target.includes(n))target.push(n);
    }
  }
  return {stages,unplaced,remarks:[...new Set(remarks)],raw};
}
const hpEsc=scentEsc;
function hpShape(i){
  const points=['50,1 99,99 1,99','18,1 82,1 99,99 1,99','13,1 87,1 99,99 1,99'][i];
  return '<svg class="hp-shape" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polygon points="'+points+'" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>';
}
function hpNote(n,shared=new Set(),context=''){
 const id=hpId(n),entry=hpEntry(id);
 return '<button type="button" class="hp-note'+(shared.has(id)?' hp-shared':'')+'" data-hp-note="'+hpEsc(id)+'" data-hp-context="'+hpEsc(context)+'" aria-expanded="false" title="'+hpEsc(entry.en==='غير متاح'?n:entry.en)+'">'+hpImage(n)+'<span>'+hpEsc(n)+'</span></button>';
}
function hpPyramid(x,shared=new Set()){
  const p=hpProfile(x),known=p.stages.some(a=>a.length);
  return '<div class="hp-pyramid" dir="rtl" aria-label="الهرم العطري">'+
    (known?p.stages.map((a,i)=>'<div class="hp-layer hp-layer-'+i+'">'+hpShape(i)+'<div class="hp-layer-content"><header><b>'+hpStages[i][1]+'</b><small>'+hpStages[i][2]+'</small></header><div class="hp-notes">'+(a.length?a.map(n=>hpNote(n,shared,x[0])).join(''):'<span class="hp-missing">غير متاحة من المصدر</span>')+'</div></div></div>').join(''):'<p class="hp-missing">الترتيب الهرمي غير موثق لهذا الإصدار.</p>')+
    (p.unplaced.length?'<div class="hp-unplaced"><h5>نوتات معلنة دون ترتيب مؤكد</h5><div class="hp-notes">'+p.unplaced.map(n=>hpNote(n,shared,x[0])).join('')+'</div></div>':'')+
    (p.remarks.length?'<details class="hp-evidence"><summary>ملاحظات المصدر</summary><p>'+p.remarks.map(hpEsc).join(' · ')+'</p><p>'+hpEsc(p.raw)+'</p></details>':'')+'<div class="hp-note-panel" hidden></div></div>';
}
function hpAllIds(x){const p=hpProfile(x);return [...new Set([...p.stages.flat(),...p.unplaced].map(hpId))]}
const hpIndex=new Map();
function hpBuildIndex(){
 hpIndex.clear();
 for(const x of scentAll()){
  for(const id of hpAllIds(x)){
   if(!hpIndex.has(id))hpIndex.set(id,[]);
   hpIndex.get(id).push(x);
  }
 }
}
hpBuildIndex();
const hpOrigin=x=>scentLocal.includes(x)?'عربي':'عالمي';
function hpFragranceLink(x){return '<button type="button" class="hp-fragrance-link" data-hp-open="'+hpEsc(x[0])+'"><b dir="auto">'+hpEsc(x[2])+'</b><small>'+hpEsc(x[1]+' · '+hpOrigin(x)+' · '+smartTier(x))+'</small></button>'}
function hpNoteCard(id,context=''){
 const n=hpEntry(id),all=(hpIndex.get(id)||[]).filter(x=>x[0]!==context),img=hpImage(n.ar,true);
 const sections=[['عطور عربية',all.filter(x=>scentLocal.includes(x))],['عطور عالمية',all.filter(x=>scentGlobal.includes(x))],['اقتصادية',all.filter(x=>smartTier(x)==='اقتصادية')],['متوسطة',all.filter(x=>smartTier(x)==='متوسطة')],['راقية وفاخرة',all.filter(x=>['راقية','فاخرة'].includes(smartTier(x)))]];
 return '<article class="hp-note-card"><div class="hp-card-heading">'+img+'<div><h4>'+hpEsc(n.ar)+'</h4><small dir="ltr">'+hpEsc(n.en)+'</small><p>'+hpEsc(n.family)+'</p></div></div>'+
 (hpImages[id]?.[5]?'<small>الصورة تمثيلية للانطباع العطري، وليست مكوّنًا طبيعيًا محددًا.</small>':'')+
 '<p><b>الرائحة:</b> '+hpEsc(n.description)+'</p><p><b>التأثير:</b> '+hpEsc(n.effect)+'</p><p class="hp-card-count">'+all.length+' عطرًا آخر يحمل النوتة المعلنة</p>'+
 sections.filter(([,a])=>a.length).map(([l,a])=>'<details class="hp-note-list"><summary>'+l+' ('+a.length+')</summary>'+a.slice(0,5).map(hpFragranceLink).join('')+(a.length>5?'<small>5 أمثلة من '+a.length+'</small>':'')+'</details>').join('')+
 '<button class="hp-outline" data-hp-directory="'+hpEsc(id)+'">فتح النوتة في الموسوعة</button><button class="hp-outline" data-hp-explore="'+hpEsc(id)+'">كل العطور بهذه النوتة</button></article>';
}
let hpDirectoryId='',hpDirQuery='';
function hpNoteDirectory(){
 return '<section class="hp-directory"><h3>مكتبة المكونات الفردية</h3><p class="note">'+hpAtlas.size+' نوتة وأكورد بوصف تعليمي، بالإضافة إلى الأسماء المسجلة في العطور.</p><label class="studio-field">بحث بنوتة محددة<input type="search" id="hpDirectorySearch" placeholder="برغموت / Bergamot" value="'+hpEsc(hpDirQuery)+'"></label><div id="hpDirectoryResults">'+hpDirectoryResults()+'</div><div class="hp-note-panel" '+(hpDirectoryId?'':'hidden')+'>'+(hpDirectoryId?hpNoteCard(hpDirectoryId):'')+'</div></section>';
}
function hpDirectoryResults(){
 const q=hpNorm(hpDirQuery),keys=[...new Set([...hpAtlas.keys(),...hpIndex.keys()])];
 const matches=keys.filter(id=>{const n=hpEntry(id);return !q||hpNorm(n.ar+' '+n.en+' '+(hpAliases[id]||[]).join(' ')).includes(q)});
 return '<div class="hp-directory-grid">'+matches.slice(0,q?100:24).map(id=>hpNote(hpEntry(id).ar)).join('')+'</div><small>'+matches.length+' نوتة'+(matches.length>24&&!q?' · ابحث بالاسم لعرض المزيد':'')+'</small>';
}
function hpOpenFragrance(id){const x=scentAll().find(x=>x[0]===id);if(!x)return;smartOpen='';scentTab=scentLocal.includes(x)?'local':'global';catalogOpen=id;render();document.querySelector('.fc-detail')?.scrollIntoView({block:'start'})}
function hpToggle(b){
 const host=b.closest('.hp-pyramid,.hp-directory,.nv-notes');if(!host)return;
 const panel=host.querySelector('.hp-note-panel');if(!panel)return;
 const selected=b.getAttribute('aria-expanded')==='true'&&!panel.hidden;
 host.querySelectorAll('[data-hp-note]').forEach(e=>e.setAttribute('aria-expanded','false'));
 if(selected){panel.hidden=true;panel.innerHTML='';if(host.classList.contains('hp-directory'))hpDirectoryId='';return}
 b.setAttribute('aria-expanded','true');panel.hidden=false;panel.innerHTML=hpNoteCard(b.dataset.hpNote,b.dataset.hpContext||'');
 if(host.classList.contains('hp-directory'))hpDirectoryId=b.dataset.hpNote;
 panel.scrollIntoView({block:'nearest'});
}
function hpBind(){
 const search=document.querySelector('#hpDirectorySearch');
 if(search)search.oninput=()=>{hpDirQuery=search.value;document.querySelector('#hpDirectoryResults').innerHTML=hpDirectoryResults()};
 if(typeof hpExplorerBind==='function')hpExplorerBind();
}
function hpClick(b){
 if(b.dataset.hpNote!==undefined){hpToggle(b);return true}
 if(b.dataset.hpOpen){hpOpenFragrance(b.dataset.hpOpen);return true}
 if(b.dataset.hpDirectory){hpDirectoryId=b.dataset.hpDirectory;hpDirQuery=hpEntry(hpDirectoryId).ar;scentTab='notes';noteOpen=-1;render();document.querySelector('.hp-directory')?.scrollIntoView({block:'start'});return true}
 if(b.dataset.hpExplore!==undefined&&typeof hpOpenExplorer==='function'){hpOpenExplorer(b.dataset.hpExplore);return true}
 return false;
}
