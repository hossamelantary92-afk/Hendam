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
    (known?p.stages.map((a,i)=>'<div class="hp-layer hp-layer-'+i+(a.length>6?' hp-dense':'')+'">'+hpShape(i)+'<div class="hp-layer-content"><header><b>'+hpStages[i][1]+'</b><small>'+hpStages[i][2]+'</small></header><div class="hp-notes">'+(a.length?a.map(n=>hpNote(n,shared,x[0])).join(''):'<span class="hp-missing">غير متاحة من المصدر</span>')+'</div></div></div>').join(''):'<p class="hp-missing">الترتيب الهرمي غير موثق لهذا الإصدار.</p>')+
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
 (!img?'<small>الصورة الفردية غير متاحة بعد.</small>':hpImages[id]?.[5]?'<small>الصورة تمثيلية للانطباع العطري؛ لا تؤكد وجود مادة طبيعية في التركيبة.</small>':'')+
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
 const selected=!panel.hidden&&(b.getAttribute('aria-expanded')==='true'||(host.classList.contains('hp-directory')&&hpDirectoryId===b.dataset.hpNote));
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
 if(b.dataset.hpExport){hpExport(b);return true}
 if(b.hasAttribute("data-hp-share")){if(hpExportFile&&navigator.share)navigator.share({files:[hpExportFile],title:"Hendam | Fragrance Pyramid"}).catch(()=>{});return true}
 if(hpExplorerClick(b))return true;
 if(b.dataset.hpCompare){const [a,c]=b.dataset.hpCompare.split('|');hpOpenCompare(a,c||'');return true}
 if(b.dataset.hpNote!==undefined){hpToggle(b);return true}
 if(b.dataset.hpOpen){hpOpenFragrance(b.dataset.hpOpen);return true}
 if(b.dataset.hpDirectory){hpDirectoryId=b.dataset.hpDirectory;hpDirQuery=hpEntry(hpDirectoryId).ar;scentTab='notes';noteOpen=-1;render();document.querySelector('.hp-directory')?.scrollIntoView({block:'start'});return true}
 if(b.dataset.hpExplore!==undefined&&typeof hpOpenExplorer==='function'){hpOpenExplorer(b.dataset.hpExplore);return true}
 return false;
}
let hpCompareSelection=['',''];
function hpShared(x,y){const b=new Set(hpAllIds(y));return new Set(hpAllIds(x).filter(id=>b.has(id)))}
function hpStageNames(x,id){const p=hpProfile(x);return [...p.stages.map((arr,i)=>arr.map(hpId).includes(id)?hpStages[i][1]:null).filter(Boolean),...(p.unplaced.map(hpId).includes(id)?['بدون ترتيب']:[])]}
function hpPrice(x){
 const p=smartUnitPrice(x);
 return p===null?'غير موثق':Math.round(x[10])+' ر.س / '+x[11]+' مل · '+Math.round(p)+' ر.س لكل 100 مل'+(x[13]?' · '+x[13]:'');
}
function hpCompare(a,b){
 const x=scentAll().find(v=>v[0]===a),y=scentAll().find(v=>v[0]===b);
 if(!x||!y)return scentCard('ابدأ المقارنة','اختر عطرين مختلفين.');
 if(a===b)return scentCard('العطران متطابقان','اختر إصدارًا مختلفًا للمقارنة.');
 const shared=hpShared(x,y);
 const cross=[...shared].filter(id=>{const l=hpStageNames(x,id),r=hpStageNames(y,id);return l.join('|')!==r.join('|')});
 const rows=[['التركيز',x[3],y[3]],['العائلة العطرية',x[4],y[4]],['الطقس المقترح',x[6],y[6]],['المناسبة',x[7],y[7]],['السعر المرجعي والحجم',hpPrice(x),hpPrice(y)],['الفئة السعرية',smartTier(x),smartTier(y)]];
 const pair=scentAltPairs.find(p=>(p[0]===a&&p[1]===b)||(p[0]===b&&p[1]===a));
 return '<section class="hp-compare"><div class="hp-compare-head"><h3>Fragrance Pyramid</h3><span class="hp-common-label">نوتة مشتركة</span></div><div class="hp-duo">'+[x,y].map(v=>'<div class="hp-compare-col"><h4 dir="auto">'+hpEsc(v[2])+'</h4><small>'+hpEsc(v[1])+'</small>'+hpPyramid(v,shared)+'<a href="'+hpEsc(v[8])+'" target="_blank" rel="noopener noreferrer">مصدر النوتات ↗</a></div>').join('')+'</div>'+
 '<p class="note">المشتركة: '+(shared.size?[...shared].map(id=>hpEsc(hpEntry(id).ar)).join('، '):'لا توجد نوتات مشتركة مؤكدة من البيانات المتاحة.')+' · مشاركة النوتات لا تثبت تشابه الرائحة.</p>'+
 (cross.length?'<div class="hp-diff"><h4>نوتات مشتركة بمواضع مختلفة أو دون ترتيب</h4>'+cross.map(id=>'<div><b>'+hpEsc(hpEntry(id).ar)+'</b><span>'+hpEsc(hpStageNames(x,id).join('، '))+' ↔ '+hpEsc(hpStageNames(y,id).join('، '))+'</span></div>').join('')+'</div>':'')+
 '<div class="hp-comparison-table">'+rows.map(([label,l,r])=>'<div><small>'+label+'</small><div><span>'+hpEsc(l)+'</span><span>'+hpEsc(r)+'</span></div></div>').join('')+'</div>'+
 '<div class="hp-diff"><h4>الشخصية العطرية</h4><p>'+hpEsc(x[2]+' — '+x[4])+'</p><p>'+hpEsc(y[2]+' — '+y[4])+'</p><p>النوتات الخاصة بالأول: '+(hpAllIds(x).filter(id=>!shared.has(id)).map(id=>hpEsc(hpEntry(id).ar)).join('، ')||'غير متاحة')+'</p><p>النوتات الخاصة بالثاني: '+(hpAllIds(y).filter(id=>!shared.has(id)).map(id=>hpEsc(hpEntry(id).ar)).join('، ')||'غير متاحة')+'</p></div>'+
 (pair?scentCard('مقارنة تحريرية: '+pair[2],pair[3]+'؛ '+pair[4])+'<a href="'+hpEsc(pair[5])+'" target="_blank" rel="noopener noreferrer">مرجع المقارنة ↗</a>':'<p class="note">لا يوجد تقييم تشابه منشور لهذا الزوج.</p>')+
 '<p class="note">المواسم والمناسبات اقتراحات تحريرية. الثبات والفوحان غير مقاسين بصورة موحدة. الأسعار مرجعية وليست أسعارًا لحظية.</p><div class="hp-duo">'+[x,y].map(v=>'<div><button data-scent-global-save="'+hpEsc(v[0])+'">حفظ العطر</button>'+(Number.isFinite(v[10])?'<a class="fc-source" href="'+hpEsc(v[12]||v[8])+'" target="_blank" rel="noopener noreferrer">مرجع السعر ↗</a>':'')+'</div>').join('')+'</div></section>';
}
function hpOpenCompare(a,b=''){hpCompareSelection=[a,b];scentTab='compare';catalogOpen='';render();window.scrollTo(0,0)}
function hpAlternativeCandidates(x){
 const documented=scentAltPairs.filter(p=>p[0]===x[0]||p[1]===x[0]).map(p=>({pair:p,y:scentAll().find(v=>v[0]===(p[0]===x[0]?p[1]:p[0]))})).filter(v=>v.y);
 const price=smartUnitPrice(x),ids=new Set(documented.map(v=>v.y[0]));
 // Functional options only: an editorial match by use and climate, not a smell similarity score.
 const extra=price!==null&&price>=350?scentAll().filter(y=>y!==x&&!ids.has(y[0])&&['اقتصادية','متوسطة'].includes(smartTier(y))&&x[6]===y[6]&&x[7].split('،').some(o=>y[7].split('،').map(s=>s.trim()).includes(o.trim()))).sort((a,b)=>Number(b[4]===x[4])-Number(a[4]===x[4])||smartUnitPrice(a)-smartUnitPrice(b)).slice(0,6).map(y=>({y,pair:null})):[];
 return [...documented,...extra];
}
function hpAlternatives(x){
 const candidates=hpAlternativeCandidates(x);
 if(!candidates.length)return '';
 return '<section class="hp-alternatives"><h4>البدائل والمقارنات</h4><p class="note">ترشيحات من الدور العربية والعالمية. التشابه الشمي والأداء لا يُضمنان؛ جرّب عينة.</p>'+candidates.map(({pair,y})=>{
  const shared=hpShared(x,y),a=smartUnitPrice(x),b=smartUnitPrice(y),delta=a!==null&&b!==null?a-b:null;
  const commonUse=x[7].split('،').map(s=>s.trim()).filter(s=>y[7].split('،').map(o=>o.trim()).includes(s));
  const kind=pair?({'طابع متقارب':'طابع عطري متقارب','بديل وظيفي':'بديل وظيفي لنفس المناسبة'}[pair[2]]||pair[2]):'بديل وظيفي لنفس المناسبة';
  return '<details class="hp-alt"><summary><div><b dir="auto">'+hpEsc(y[2])+'</b><small>'+hpEsc(y[1]+' · '+smartTier(y))+'</small></div><span>'+hpEsc(kind)+'</span></summary><p><b>سبب الترشيح:</b> '+hpEsc(pair?pair[3]:'مناسب لـ '+commonUse.join('، ')+' وفي طقس '+x[6]+'؛ ينتمي إلى فئة اقتصادية أو متوسطة.')+'</p><p><b>النوتات المشتركة المسجلة:</b> '+([...shared].map(id=>hpEsc(hpEntry(id).ar)).join('، ')||'لا توجد نوتات مشتركة مؤكدة')+'</p><p><b>الاختلاف:</b> '+hpEsc(pair?pair[4]:'الطابع المعلن '+x[4]+' مقابل '+y[4]+'؛ لا توجد مقارنة شمية مباشرة.')+'</p><p>'+hpEsc(hpPrice(y))+(delta===null?' · الفارق غير متاح':delta>0?' · أوفر بنحو '+Math.round(delta)+' ر.س / 100 مل':delta<0?' · أعلى بنحو '+Math.round(-delta)+' ر.س / 100 مل':' · نفس السعر المرجعي لكل 100 مل')+'</p>'+
 (pair&&pair[5]?'<a href="'+hpEsc(pair[5])+'" target="_blank" rel="noopener noreferrer">مصدر الترشيح ↗</a>':'<small>ترشيح تحريري حسب المناسبة والطقس.</small>')+
 '<div class="fc-actions"><button data-hp-open="'+hpEsc(y[0])+'">تفاصيل العطر</button><button data-hp-compare="'+hpEsc(x[0]+'|'+y[0])+'">قارن الهرمين</button></div></details>';
 }).join('')+'<button data-scent="alternatives">موسوعة البدائل الاقتصادية ←</button></section>';
}
let hpExplorer={required:[],excluded:[],family:'',origin:'',tier:'',budget:'',weather:'',occasion:'',strength:'',query:''},hpExplorerLimit=24;
function hpOpenExplorer(id=''){
 if(id){hpExplorer.required=[id];hpExplorer.excluded=hpExplorer.excluded.filter(v=>v!==id)}
 hpExplorerLimit=24;scentTab='explorer';catalogOpen='';render();window.scrollTo(0,0);
}
function hpExplorerOptions(label,values,key){
 return '<label class="studio-field">'+label+'<select data-hp-filter="'+key+'"><option value="">الكل</option>'+values.map(v=>'<option value="'+hpEsc(v)+'" '+(hpExplorer[key]===v?'selected':'')+'>'+hpEsc(v)+'</option>').join('')+'</select></label>';
}
function hpExplorerUI(){
 const all=scentAll(),unique=f=>[...new Set(all.flatMap(f).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'ar'));
 return '<section class="hp-explorer"><p class="note">ابحث بالنوتات المعلنة، مع إمكانية استبعاد نوتات. عدم إدراج النوتة لا يثبت غيابها من التركيبة.</p><div class="hp-explorer-pick"><label class="studio-field">ابحث عن نوتة<input type="search" id="hpExplorerQuery" value="'+hpEsc(hpExplorer.query)+'" placeholder="برغموت / Bergamot"></label><div id="hpExplorerOptions">'+hpExplorerNoteOptions()+'</div><div id="hpExplorerChips">'+hpExplorerChips()+'</div></div><div class="hp-explorer-filters">'+
 hpExplorerOptions('العائلة',unique(x=>[x[4]]),'family')+hpExplorerOptions('النوع',['عربي','عالمي'],'origin')+hpExplorerOptions('الفئة السعرية',smartTiers,'tier')+hpExplorerOptions('الطقس / الموسم',['حار','معتدل','بارد','غير محدد'],'weather')+hpExplorerOptions('المناسبة',unique(x=>x[7].split('،').map(t=>t.trim())),'occasion')+hpExplorerOptions('التركيز',unique(x=>[x[3]]),'strength')+'<label class="studio-field">ميزانية الزجاجة (ر.س)<input id="hpExplorerBudget" type="number" min="0" inputmode="decimal" placeholder="بدون حد" value="'+hpEsc(hpExplorer.budget)+'"></label><button type="button" class="hp-outline" data-hp-reset-explorer>مسح الفلاتر</button></div><div id="hpExplorerResults" aria-live="polite">'+hpExplorerResults()+'</div></section>';
}
function hpExplorerNoteOptions(){
 const q=hpNorm(hpExplorer.query),ids=[...hpIndex.keys()].filter(id=>{const n=hpEntry(id);return !q||hpNorm(n.ar+' '+n.en+' '+(hpAliases[id]||[]).join(' ')).includes(q)}).sort((a,b)=>(hpIndex.get(b)?.length||0)-(hpIndex.get(a)?.length||0));
 return '<div class="hp-explorer-picklist">'+ids.slice(0,12).map(id=>'<div><span>'+hpEsc(hpEntry(id).ar)+'<small dir="ltr">'+hpEsc(hpEntry(id).en)+'</small></span><button aria-label="أضف '+hpEsc(hpEntry(id).ar)+'" data-hp-add-required="'+hpEsc(id)+'">مطلوبة</button><button aria-label="استبعد '+hpEsc(hpEntry(id).ar)+'" data-hp-add-excluded="'+hpEsc(id)+'">استبعاد</button></div>').join('')+'</div>'+(ids.length>12?'<small>ابحث لعرض نوتات أكثر · '+ids.length+' نوتة</small>':'');
}
function hpExplorerChips(){return [['required','مطلوبة'],['excluded','مستبعدة']].map(([k,label])=>'<div class="hp-chip-row"><b>'+label+'</b>'+(hpExplorer[k].map(id=>'<button class="hp-filter-chip" data-hp-remove="'+k+'|'+hpEsc(id)+'" aria-label="حذف '+hpEsc(hpEntry(id).ar)+'">'+hpEsc(hpEntry(id).ar)+' <span aria-hidden="true">×</span></button>').join('')||'<small>لا يوجد</small>')+'</div>').join('')}
function hpExplorerMatches(x,f=hpExplorer){
 const ids=new Set(hpAllIds(x));
 if(!f.required.every(id=>ids.has(id))||f.excluded.some(id=>ids.has(id)))return false;
 if(f.excluded.length&&!ids.size)return false;
 if(f.family&&x[4]!==f.family||f.origin&&hpOrigin(x)!==f.origin||f.tier&&smartTier(x)!==f.tier||f.weather&&x[6]!==f.weather||f.occasion&&!x[7].split('،').map(v=>v.trim()).includes(f.occasion)||f.strength&&x[3]!==f.strength)return false;
 return f.budget===''||(Number.isFinite(x[10])&&x[10]<=Number(f.budget));
}
function hpExplorerReason(x){
 const f=hpExplorer,out=[];
 if(f.required.length)out.push('النوتات المطلوبة: '+f.required.map(id=>hpEntry(id).ar).join('، '));
 if(f.excluded.length)out.push('لا تظهر النوتات المستبعدة في القائمة المعلنة');
 if(f.family)out.push(x[4]);if(f.origin)out.push(hpOrigin(x));if(f.tier)out.push(smartTier(x));
 if(f.weather)out.push('طقس '+x[6]);if(f.occasion)out.push(f.occasion);if(f.strength)out.push(x[3]);if(f.budget!=='')out.push('سعر مرجعي ضمن الميزانية');
 return out.join(' · ')||'لم تحدد فلاتر بعد';
}
function hpExplorerResults(){
 const a=scentAll().filter(x=>hpExplorerMatches(x));
 return '<p class="result-count">'+a.length+' عطرًا مطابقًا</p>'+(a.length?'<div class="hp-explorer-list">'+a.slice(0,hpExplorerLimit).map(x=>'<article>'+hpFragranceLink(x)+'<p>'+hpEsc(hpExplorerReason(x))+'</p><small>'+hpEsc(scentPrice(x))+'</small></article>').join('')+'</div>':'<p class="empty">لا توجد نتائج مطابقة لكل الفلاتر. جرّب إزالة أحد الخيارات.</p>')+(a.length>hpExplorerLimit?'<button data-hp-more>عرض المزيد ('+Math.min(24,a.length-hpExplorerLimit)+')</button>':'');
}
function hpExplorerPaint(){const c=document.querySelector('#hpExplorerChips'),r=document.querySelector('#hpExplorerResults');if(c)c.innerHTML=hpExplorerChips();if(r)r.innerHTML=hpExplorerResults()}
function hpExplorerBind(){
 const q=document.querySelector('#hpExplorerQuery'),budget=document.querySelector('#hpExplorerBudget');if(!q)return;
 q.oninput=()=>{hpExplorer.query=q.value;document.querySelector('#hpExplorerOptions').innerHTML=hpExplorerNoteOptions()};
 budget.oninput=()=>{hpExplorer.budget=budget.value;hpExplorerLimit=24;hpExplorerPaint()};
 document.querySelectorAll('[data-hp-filter]').forEach(s=>s.onchange=()=>{hpExplorer[s.dataset.hpFilter]=s.value;hpExplorerLimit=24;hpExplorerPaint()});
}
function hpExplorerClick(b){
 const d=b.dataset;let id=d.hpAddRequired||d.hpAddExcluded;
 if(id){const k=d.hpAddRequired?'required':'excluded',other=k==='required'?'excluded':'required';hpExplorer[k]=[...new Set([...hpExplorer[k],id])];hpExplorer[other]=hpExplorer[other].filter(v=>v!==id);hpExplorerLimit=24;hpExplorerPaint();return true}
 if(d.hpRemove){const [k,id]=d.hpRemove.split('|');hpExplorer[k]=hpExplorer[k].filter(v=>v!==id);hpExplorerLimit=24;hpExplorerPaint();return true}
 if(b.hasAttribute('data-hp-more')){hpExplorerLimit+=24;hpExplorerPaint();return true}
 if(b.hasAttribute('data-hp-reset-explorer')){hpExplorer={required:[],excluded:[],family:'',origin:'',tier:'',budget:'',weather:'',occasion:'',strength:'',query:''};hpExplorerLimit=24;render();return true}
 return false;
}
let hpExportURL='',hpExportFile=null;
function hpLoadLocalImage(src){
 return new Promise(resolve=>{try{
 const url=new URL(src,location.href);if(url.origin!==location.origin){resolve(null);return}
 const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>resolve(null);im.src=url.href;
 }catch(e){resolve(null)}});
}
function hpWrapText(ctx,value,max){
 const result=[];let current='';
 for(const word of String(value).split(/\s+/)){
  if(current&&ctx.measureText(current+' '+word).width>max){result.push(current);current=word}else current=current?current+' '+word:word;
  if(ctx.measureText(current).width>max){let part='';for(const char of current){if(part&&ctx.measureText(part+char).width>max){result.push(part);part=char}else part+=char}current=part}
 }
 if(current)result.push(current);return result;
}
async function hpExportCanvas(x){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas unavailable');
 const w=1080,p=hpProfile(x),font='HendamArabic, Arial, sans-serif',gold='#dfbd79',cream='#f6e8ce';
 if(document.fonts?.load)await Promise.allSettled([document.fonts.load('400 30px HendamArabic','الهرم العطري'),document.fonts.load('700 30px HendamArabic','هندام')]);
 const logo=await hpLoadLocalImage('./icon.svg'),bottle=catalogBottleImages[x[0]]?await hpLoadLocalImage(catalogBottleImages[x[0]]):null;
 ctx.font='bold 32px '+font;
 const label=x[2]+' · '+x[1],name=hpWrapText(ctx,label,850);
 ctx.font='27px '+font;
 const rows=p.stages.map((arr,i)=>{
  const content=arr.length?arr.join('  ·  '):'غير متاحة من المصدر';
  const lines=hpWrapText(ctx,content,[400,610,760][i]);
  return {lines,height:i===0?Math.max(250,120+lines.length*80):Math.max(158,115+lines.length*42)};
 });
 const loose=p.unplaced.length?hpWrapText(ctx,p.unplaced.join('  ·  '),870):[];
 const showPyramid=p.stages.some(a=>a.length);
 const h=390+name.length*44+(bottle?175:0)+(showPyramid?rows.reduce((s,v)=>s+v.height+10,0):90)+(loose.length?105+loose.length*40:0)+110;
 canvas.width=w;canvas.height=h;ctx.fillStyle='#0e0d0c';ctx.fillRect(0,0,w,h);
 const gl=ctx.createRadialGradient(w/2,180,0,w/2,180,w);gl.addColorStop(0,'#352717');gl.addColorStop(1,'#0c0c0d');ctx.fillStyle=gl;ctx.fillRect(0,0,w,h);
 ctx.strokeStyle='#917040';ctx.lineWidth=3;ctx.strokeRect(26,26,w-52,h-52);
 function text(t,x,y,size=30,fill=cream,weight='normal'){ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=fill;ctx.font=weight+' '+size+'px '+font;ctx.direction='rtl';ctx.fillText(t,x,y)}
 if(logo)ctx.drawImage(logo,w/2-32,55,64,64);
 text('هِندام | HENDAM',w/2,151,32,gold,'bold');
 text('الهرم العطري',w/2,208,49,gold,'bold');
 let y=272;for(const line of name){text(line,w/2,y,32,cream,'bold');y+=44}
 text(x[3]+'  ·  '+x[4],w/2,y+5,26,cream);y+=61;
 if(bottle){const scale=Math.min(135/bottle.width,155/bottle.height);ctx.drawImage(bottle,w/2-bottle.width*scale/2,y,bottle.width*scale,bottle.height*scale);y+=175}
 if(showPyramid){
  rows.forEach((row,i)=>{
   const width=[760,900,1000][i],l=(w-width)/2,r=w-l,t=y,b=y+row.height,topInset=i===0?width/2:[0,160,125][i];
   ctx.beginPath();ctx.moveTo(l+topInset,t);ctx.lineTo(r-topInset,t);ctx.lineTo(r,b);ctx.lineTo(l,b);ctx.closePath();
   const gradient=ctx.createLinearGradient(0,t,0,b);gradient.addColorStop(0,'#7a582b');gradient.addColorStop(.55,'#16120e');gradient.addColorStop(1,'#292012');ctx.fillStyle=gradient;ctx.fill();ctx.strokeStyle=gold;ctx.lineWidth=3;ctx.stroke();
   const body=row.lines.length*40,head=i===0?b-body-82:t+44;
   text(hpStages[i][1],w/2,head,36,gold,'bold');text(hpStages[i][2],w/2,head+34,18,gold);
   row.lines.forEach((line,j)=>text(line,w/2,head+73+j*39,27));
   y=b+10;
  });
 }else{text('الترتيب الهرمي غير موثق',w/2,y+26,29,gold);y+=90}
 if(loose.length){text('نوتات معلنة دون ترتيب مؤكد',w/2,y+34,30,gold,'bold');y+=78;loose.forEach(line=>{text(line,w/2,y,27);y+=40});y+=27}
 text('النوتات المعلنة وفق المصدر المتاح · لا تمثل قياسًا للأداء',w/2,h-65,20,'#c9b48a');
 return canvas;
}
async function hpExport(b){
 const x=scentAll().find(x=>x[0]===b.dataset.hpExport),panel=b.closest('.fc-detail')?.querySelector('.hp-export-panel');if(!x||!panel)return;
 if(!panel.hidden){panel.hidden=true;panel.innerHTML='';return}
 panel.hidden=false;panel.innerHTML='<p role="status">جارٍ إنشاء الصورة...</p>';b.disabled=true;
 try{
  const canvas=await hpExportCanvas(x);
  const blob=await new Promise((resolve,reject)=>canvas.toBlob(v=>v?resolve(v):reject(Error('PNG unavailable')),'image/png'));
  if(hpExportURL)URL.revokeObjectURL(hpExportURL);
  hpExportURL=URL.createObjectURL(blob);hpExportFile=typeof File==='function'?new File([blob],'Hendam-'+x[0]+'.png',{type:'image/png'}):null;
  panel.innerHTML='<img src="'+hpExportURL+'" alt="صورة الهرم العطري للتصدير"><a class="hp-download" download="Hendam-'+hpEsc(x[0])+'.png" href="'+hpExportURL+'">تنزيل PNG</a>'+
  (hpExportFile&&navigator.canShare?.({files:[hpExportFile]})?'<button data-hp-share>مشاركة / حفظ في الصور</button>':'')+'<small>على الآيفون يمكنك فتح الصورة أو الضغط المطول لحفظها.</small>';
 }catch(e){panel.innerHTML='<p role="alert">تعذر إنشاء الصورة. أعد المحاولة.</p>'}finally{b.disabled=false}
}
function hpReviewEvidence(x){
 const m=typeof scentReviewMeta!=='undefined'?scentReviewMeta[x[0]]:null;if(!m)return '';
 const labels={official:'مصدر رسمي',secondary:'مصدر ثانوي',conflict:'تعارض موثق'};
 return '<details class="hp-review"><summary>'+labels[m.quality]+' · مراجعة '+m.date.split('-').reverse().join('/')+'</summary><p>'+hpEsc(m.comment)+'</p>'+
 '<a href="'+hpEsc(x[8])+'" target="_blank" rel="noopener noreferrer">المصدر الأساسي ↗</a>'+
 (m.additionalSources||[]).map((url,i)=>'<a href="'+hpEsc(url)+'" target="_blank" rel="noopener noreferrer">مرجع مقارن '+(i+1)+' ↗</a>').join('')+
 '<p>السجل السابق: '+hpEsc(m.previousNotes)+'</p><a href="'+hpEsc(m.previousSource)+'" target="_blank" rel="noopener noreferrer">المصدر السابق ↗</a></details>';
}
