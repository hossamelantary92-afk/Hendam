/* Daily dashboard uses manual context and actual wardrobe data, never invented weather. */
const HD_HOME='hendam-home-v2';
function hdHomeRead(){try{return JSON.parse(localStorage.getItem(HD_HOME))||{}}catch{return {}}}
let hdHome={occasion:'يومي',weather:'معتدل',offset:0,...hdHomeRead()};
const hdDay=()=>new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Riyadh'});
const hdDailyIndex=()=>Math.abs(Math.floor(Date.now()/86400000));
function hdHomeCfg(){return {...hdOutCfg,occasion:hdHome.occasion,weather:hdHome.weather,formal:hdHome.occasion==='مناسبة رسمية'?'رسمي':hdHome.occasion==='يومي'?'كاجوال':'شبه رسمي',style:styleProfile.style||'Smart Casual',color:styleProfile.color||'',only:'all'}}
// Manually checked against the 70 original catalogue photos used on the home board.
const hdHomeVisualColors={"001":["أبيض"],"002":["كحلي"],"003":["زيتي"],"004":["بيج"],"005":["كحلي","كريمي"],"006":["أبيض"],"007":["أزرق فاتح"],"008":["بيج"],"009":["كريمي"],"010":["أزرق"],"011":["كحلي"],"012":["بني","كحلي"],"013":["نبيتي"],"014":["رمادي"],"015":["كريمي"],"016":["كحلي"],"017":["بيج"],"018":["بني"],"019":["فحمي"],"020":["كريمي"],"021":["كريمي"],"022":["زيتي"],"023":["كحلي"],"024":["رمادي"],"025":["فحمي"],"201":["فحمي"],"202":["رمادي"],"203":["بيج"],"204":["كحلي"],"205":["أسود"],"206":["بيج"],"207":["بني"],"208":["زيتي"],"209":["رمادي"],"210":["كريمي"],"211":["كحلي"],"212":["أزرق فاتح"],"213":["أسود"],"214":["زيتي"],"215":["رمادي"],"216":["كريمي"],"217":["أزرق فاتح"],"218":["بيج"],"219":["كريمي"],"220":["كحلي"],"301":["أسود"],"302":["بني"],"303":["جملي"],"304":["بني"],"305":["بني"],"306":["أسود"],"307":["نبيتي"],"308":["بني"],"309":["أسود"],"310":["جملي"],"311":["كحلي"],"312":["بني"],"313":["بني"],"314":["رملي"],"315":["أسود"],"316":["بني"],"317":["أسود"],"318":["أبيض"],"319":["رمادي","كحلي","أبيض"],"320":["أسود","أبيض"],"321":["فحمي","أبيض"],"322":["كحلي","كريمي"],"323":["كحلي"],"324":["بني"],"325":["أسود"]};
const hdHomePhotoZoom={"313":1.45,"314":1.82,"315":1.8,"316":1.68,"317":1.95,"318":1.42,"319":1.42,"320":1.45,"321":1.62,"322":1.37,"323":1.35,"324":1.38,"325":1.22};
const hdHomePhotoId=r=>!r||hdPhotoData(r.photo)?'':(String(hdImageMap[r.key]||'').match(/^(\d{3})-/)?.[1]||'');
function hdHomeColorsFor(r){
  if(!r)return [];
  const visual=hdHomeVisualColors[hdHomePhotoId(r)];
  return visual||String(r.color||'').split(/[،,]/).map(v=>v.trim()).filter(Boolean);
}
function hdTodayOutfit(){
  const o=hdGenerate(hdHomeCfg(),{},new Set(),(hdDailyIndex()+(Number(hdHome.offset)||0))%4);
  // On displayed catalogue pieces, keep the outfit and its saved colour consistent
  // with the reference photo. Never rewrite a personally owned garment's colour.
  for(const k of ['top','bottom','shoe']){
    const r=o[k],visual=hdHomeVisualColors[hdHomePhotoId(r)];
    if(r&&!r.owned&&visual?.length)o[k]={...r,color:visual[0]};
  }
  return o;
}
function hdDailyMini(label,r,k){
  const x=r?.scent?scentAll().find(x=>x[0]===r.id):null;
  const attr=x?' data-hd-scent="'+hdEsc(x[0])+'"':r?.key?' data-hd-item="'+hdEsc(r.key)+'"':'';
  const tag=attr?'button':'div',zoom=hdHomePhotoZoom[hdHomePhotoId(r)]||1;
  const media=(r?(r.scent?(x?catalogPhoto(x):scentIcon()):hdPersonalPhoto(r)):'<div class="hd-placeholder">'+hdCategoryIcon(hdOutSlots.find(a=>a[0]===k)?.[2])+'</div>').replace('loading="lazy"','loading="eager"');
  return '<'+tag+attr+' class="hd-daily-mini" data-hd-slot="'+k+'" aria-label="'+hdEsc(label+(r?.name?' — '+r.name:''))+'"><div class="hd-mini-media" style="--hd-photo-zoom:'+zoom+'">'+media+'</div></'+tag+'>';
}
const hdPaletteHex={'أبيض':'#f4f1e9','أسود':'#202124','رمادي':'#85888c','فحمي':'#41434a','كحلي':'#23334e','بيج':'#c6ad89','كريمي':'#e9dfc8','بني':'#795139','جملي':'#b28a55','نيلي غامق':'#273d61','رملي':'#c4ab87','زيتي':'#646b43','أزرق':'#466994','أزرق فاتح':'#9abbd4','أخضر':'#42634b','نبيتي':'#702e40','أحمر':'#a33b39','فضي':'#b9bec5','ذهبي':'#c6a35e'};
function hdHomePalette(o){
  const colors=[...new Set(['top','bottom','shoe'].flatMap(k=>hdHomeColorsFor(o[k])))];
  const swatches=colors.map(c=>{const hex=Object.hasOwn(hdPaletteHex,c)?hdPaletteHex[c]:'';return '<span class="hd-palette-entry'+(hex?'':' hd-unknown-swatch')+'" role="img" aria-label="'+hdEsc(c)+'" title="'+hdEsc(c)+'"'+(hex?' style="--swatch:'+hex+'"':'')+'></span>'}).join('');
  return colors.length?'<div class="hd-home-palette" aria-label="ألوان القطع الظاهرة؛ قد تختلف الصور المرجعية عن مقتنياتك"><span>ألوان الإطلالة</span><div class="hd-palette-swatches">'+swatches+'</div></div>':'';
}
function hdHomeField(name,label,values,selected){return '<label class="hd-home-field"><span>'+label+'</span><select name="'+name+'" aria-label="'+label+'">'+values.map(value=>'<option value="'+hdEsc(value)+'"'+(selected===value?' selected':'')+'>'+hdEsc(value)+'</option>').join('')+'</select></label>'}
function hdHomeButton(attr,label,i,count){
  const icon=i===6?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 7h16l1 14H3zM8 8V5a4 4 0 0 1 8 0v3"/></svg>':hdArt(i);
  return '<button '+attr+' class="hd-personal-stat" aria-label="'+hdEsc(label+' '+count)+'"><span class="hd-personal-icon" aria-hidden="true">'+icon+'</span><strong>'+count+'</strong><span>'+label+'</span></button>';
}
const hdDiscoveryIcons={garment:'<path d="m8 3-5 3-2 5 5 3 2-3v10h8V11l2 3 5-3-2-5-5-3-2 3h-4z"/>',scent:'<rect x="6" y="9" width="12" height="13" rx="3"/><path d="M9 9V5h6v4M12 5V2h5M9 14h6"/>',note:'<path d="M12 9c-5-9-11 1-4 3-8 2-2 11 4 4 6 7 12-2 4-4 7-2 1-12-4-3Z"/><circle cx="12" cy="12" r="2.2"/>',lesson:'<path d="M12 5C8 2 4 2 2 4v15c4-2 7-1 10 1 3-2 6-3 10-1V4c-2-2-6-2-10 1Zm0 0v15"/>'};
const hdDiscoveryIcon=k=>'<span class="hd-icon"><svg viewBox="-1 -1 26 26" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+hdDiscoveryIcons[k]+'</svg></span>';
function hdDiscover(attr,label,name,media){return '<button '+attr+' class="hd-discover" aria-label="'+hdEsc(label+' — '+name)+'"><div class="hd-discover-media" aria-hidden="true">'+media+'</div><span><b>'+hdEsc(label)+'</b></span></button>'}
home=()=>{const date=new Intl.DateTimeFormat('ar-SA-u-ca-gregory-nu-latn',{weekday:'long',day:'numeric',month:'long',timeZone:'Asia/Riyadh'}).format(new Date()).replace('،',' ·'),o=hdTodayOutfit(),day=hdDailyIndex(),t=hdItems[day%hdItems.length],s=scentAll()[day%scentAll().length],n=scentNotes[day%scentNotes.length];return '<div class="hd-dashboard"><div class="hd-home-title"><h2>اختياراتك اليوم</h2><span class="hd-muted">'+date+'</span></div><section class="hd-card hd-today"><div class="section-head"><h2>إطلالة اليوم</h2><span class="hd-badge">'+hdEsc(hdHomeCfg().style)+'</span></div><form id="hdHomeContext" class="hd-form"><div class="hd-grid">'+hdHomeField('weather','الطقس',['حار','معتدل','بارد'],hdHome.weather)+hdHomeField('occasion','المناسبة',['يومي','شغل','مناسبة رسمية','مساء'],hdHome.occasion)+'</div></form><div class="hd-daily-board">'+[['top','القطعة العلوية'],['bottom','البنطلون'],['shoe','الحذاء'],['scent','العطر']].map(([k,l])=>hdDailyMini(l,o[k],k)).join('')+'</div>'+hdHomePalette(o)+'<div class="row-actions"><button data-hd-home-change>غيّر</button><button data-hd-home-save class="hd-gold">حفظ</button><button data-hd-home-studio>التفاصيل</button></div><p id="hdHomeStatus" role="status"></p></section><h2>اكتشف اليوم</h2><div class="hd-discovery-grid">'+hdDiscover('data-hd-item="'+hdEsc(t.key)+'"','قطعة اليوم',t.ar,hdDiscoveryIcon('garment'))+hdDiscover('data-hd-scent="'+hdEsc(s[0])+'"','عطر اليوم',scentLabel(s),hdDiscoveryIcon('scent'))+hdDiscover('data-hd-home-note','نوتة اليوم',n[0],hdDiscoveryIcon('note'))+hdDiscover('data-hd-home-learn','درس اليوم','استكمل الأكاديمية',hdDiscoveryIcon('lesson'))+'</div><section class="hd-card hd-tip"><h3>نصيحة هندام</h3><p>'+hdEsc(dailyTips[new Date().getDay()])+'</p></section><section class="hd-card hd-personal-space"><h2>مساحتي الشخصية</h2><div class="hd-personal-grid">'+hdHomeButton('data-hd-home-owned','مقتنياتي',4,hdOwned().length)+hdHomeButton('data-hd-home-outfits','إطلالاتي',2,hdRead(HD_OUT).length+lookSaved.length)+hdHomeButton('data-hd-home-wish','المشتريات',6,hdWishlist().length)+'</div></section></div>'};
const hdBeforeHomeRender=render;render=function(){hdBeforeHomeRender();if(page===0){const f=app.querySelector('#hdHomeContext');f?.querySelectorAll('select').forEach(s=>s.onchange=()=>{hdHome[s.name]=s.value;try{localStorage.setItem(HD_HOME,JSON.stringify(hdHome))}catch{}render()})}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(!Object.keys(d).some(k=>k.startsWith('hdHome')))return;e.stopImmediatePropagation();if('hdHomeChange'in d){hdHome.offset=(Number(hdHome.offset)||0)+1;try{localStorage.setItem(HD_HOME,JSON.stringify(hdHome))}catch{}render()}else if('hdHomeSave'in d){hdOutCfg=hdHomeCfg();hdOutfit=hdTodayOutfit();if(hdOutSave())app.querySelector('#hdHomeStatus').textContent='تم حفظ الإطلالة'}else if('hdHomeStudio'in d){const o=hdTodayOutfit();page=2;render();hdOpenOutfit(hdHomeCfg());hdOutfit=o;hdOutPaint()}else if('hdHomeOwned'in d||'hdHomeWish'in d){hdWardTab='hdHomeWish'in d?'wishlist':'owned';page=4;render();window.scrollTo(0,0)}else if('hdHomeOutfits'in d){page=2;render();app.querySelector('[data-hd-out-saved]').click()}else if('hdHomeLearn'in d){page=3;render();app.querySelector('[data-hd-acad-next]').click()}else if('hdHomeNote'in d){page=5;scentTab='notes';render();const q=document.querySelector('#scentSearch');if(q){q.value=scentNotes[hdDailyIndex()%scentNotes.length][0];q.dispatchEvent(new Event('input'))}}},true);
render();


/* Studio 2.5: six entry points, existing tools retained in focused views. */
const hdStudioSections=[
 ['data-hd-out-open','استوديو الإطلالات','تنسيق ذكي للمناسبة والطقس',0],
 ['data-hd-color','معمل الألوان','تناغم الألوان والدرجات',1],
 ['data-hd-studio-compare','المقارنات','القطع ومدارس الأناقة',2],
 ['data-tool="0"','تنسيق الإكسسوارات','الأحذية والأحزمة والساعات',3],
 ['data-lookbook','موسوعة الإطلالات',looks.length+' إطلالة مقترحة',4],
 ['data-hd-out-saved','إطلالاتي المحفوظة','تنسيقاتك الشخصية',5]
];
const hdStudioIcons=['<path d="m8 3-5 3-2 5 5 3 2-3v10h8V11l2 3 5-3-2-5-5-3-2 3h-4z"/>','<path d="M12 3a9 9 0 1 0 0 18h2a2 2 0 0 0 1-4c-2-1-1-3 1-3h2a3 3 0 0 0 3-3c0-5-4-8-9-8Z"/><circle cx="7" cy="10" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="8" r="1"/>','<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16M6 9h3m6 0h3M6 14h3m6 0h3"/>','<rect x="7" y="7" width="10" height="10" rx="4"/><path d="M9 7V2h6v5M9 17v5h6v-5m-3-7v3l2 1"/>','<path d="M12 5C8 2 4 2 2 4v15c4-2 7-1 10 1 3-2 6-3 10-1V4c-4-2-7-1-10 1Zm0 0v15"/>','<path d="M6 3h12v18l-6-4-6 4z"/>'];
studio=()=>'<div class="hd-studio-shell"><div class="hd-studio-menu"><h2>استوديو الإطلالات</h2><p class="hd-muted">اختار الأداة المناسبة وابدأ التنسيق.</p><div class="hd-studio-grid">'+hdStudioSections.map(([attr,title,desc,i])=>'<button '+attr+' class="hd-studio-tile"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+hdStudioIcons[i]+'</svg><b>'+title+'</b><span>'+desc+'</span></button>').join('')+'</div></div><button class="hd-studio-back" data-hd-studio-back>‹ رجوع للاستوديو</button><div id="studioPanel"></div></div>';
const hdStudioCSS=document.createElement('style');
hdStudioCSS.textContent='.hd-studio-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.hd-studio-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:118px;padding:14px 7px;background:var(--surface);border:1px solid #c5a05966;border-radius:16px;text-align:center;color:var(--ink)}.hd-studio-tile svg{width:32px;height:32px;color:var(--gold)}.hd-studio-tile b{font-size:15px;line-height:1.4}.hd-studio-tile span{font-size:11px;color:var(--muted);line-height:1.5}.hd-studio-back{display:none;margin:0 0 10px;padding:8px 12px;font-size:12px;color:var(--gold)}.hd-studio-shell:has(#studioPanel:not(:empty)) .hd-studio-menu{display:none}.hd-studio-shell:has(#studioPanel:not(:empty)) .hd-studio-back{display:inline-block}.hd-studio-shell #studioPanel>h2{margin-top:4px}.hd-studio-shell #studioPanel>.studio-panel{margin-top:0}.hd-studio-options{margin:10px 0}.hd-studio-options summary{cursor:pointer;color:var(--gold);padding:8px 0}.hd-studio-extra{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.hd-studio-legacy{margin-top:10px;width:100%;font-size:12px}';
document.head.append(hdStudioCSS);
const hdStudioOriginalForm=hdOutForm;
hdOutForm=function(){const holder=document.createElement('div');holder.innerHTML=hdStudioOriginalForm();const form=holder.querySelector('form'),grid=form?.querySelector('.hd-grid');if(grid){const advanced=document.createElement('details');advanced.className='hd-studio-options';advanced.innerHTML='<summary>خيارات إضافية</summary><div class="hd-studio-extra"></div>';const target=advanced.querySelector('div');for(const field of [...grid.children])if(field.querySelector('[name="season"],[name="color"],[name="budget"],[name="only"]'))target.append(field);grid.after(advanced)}return holder.innerHTML};
const hdStudioOriginalOutfit=hdOpenOutfit;
hdOpenOutfit=function(initial=null){hdStudioOriginalOutfit(initial);const p=app.querySelector('#studioPanel');if(p?.querySelector('#hdOutForm')){const b=document.createElement('button');b.className='hd-studio-legacy';b.dataset.tool='3';b.textContent='تنسيق سريع حسب المناسبة';p.append(b)}};
const hdStudioOriginalColor=hdColorTool;
hdColorTool=function(){hdStudioOriginalColor();const p=app.querySelector('#studioPanel');if(p?.querySelector('[name=hdColorBase]')){const b=document.createElement('button');b.className='hd-studio-legacy';b.dataset.tool='1';b.textContent='دليل توافق الألوان الأساسي';p.append(b)}};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const p=app.querySelector('#studioPanel');if(!p)return;if('hdStudioBack'in b.dataset){e.stopImmediatePropagation();p.innerHTML='';window.scrollTo(0,0)}else if('hdStudioCompare'in b.dataset){e.stopImmediatePropagation();p.innerHTML='<h2>المقارنات</h2><button class="studio-link" data-tool="2"><b>مقارنة القطع</b><span>←</span></button><button class="studio-link" data-hd-style><b>مقارنة مدارس الأناقة</b><span>←</span></button>';window.scrollTo(0,0)}},true);
render();


/* 2.6 visual studio refinement */
const hd26CSS=document.createElement('style');
hd26CSS.textContent=`
.hd-studio-menu h2{margin:4px 0 5px}.hd-studio-menu>p{margin:0 0 12px}.hd-studio-shell #studioPanel h2{font-size:20px;margin:6px 0 12px}.hd-studio-shell #studioPanel .hd-card{padding:10px}.hd-studio-shell #studioPanel .hd-form label{gap:4px;margin:0}.hd-studio-shell #studioPanel select{min-width:0;width:100%;min-height:38px;font-size:14px}.hd-studio-shell #hdOutForm .hd-grid{gap:8px}.hd-studio-shell #hdOutForm .hd-muted{font-size:11px;line-height:1.5;margin:5px 0}.hd-studio-shell #hdOutForm .hd-studio-options{margin:5px 0}.hd-studio-shell #hdOutForm button{min-height:42px;padding:8px}.hd-studio-shell #hdOutBoard .hd-grid{gap:8px}.hd-studio-shell #hdOutBoard h3{font-size:14px;margin:6px 0}.hd-studio-shell #hdOutBoard .hd-muted{font-size:11px;line-height:1.45;margin:4px 0}.hd-studio-shell #hdOutBoard .row-actions{gap:5px}.hd-studio-shell #hdOutBoard button{font-size:12px;padding:6px 5px;min-height:32px}.hd-studio-shell #hdOutBoard .studio-field{margin:6px 0}.hd26-color-line{display:flex;align-items:center;gap:6px;margin:5px 0;font-size:11px;color:var(--muted)}.hd26-dot{width:16px;height:16px;border:1px solid #c5a05988;border-radius:50%;flex:none}.hd26-colors{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;margin:10px 0 14px}.hd26-colors button{min-width:0;display:grid;justify-items:center;gap:4px;border:1px solid transparent;background:transparent;padding:5px 1px;font-size:11px;line-height:1.4}.hd26-colors button[aria-pressed=true]{border-color:var(--gold);background:#c5a05918}.hd26-colors i{display:block;width:36px;height:36px;border-radius:50%;border:1px solid #c5a05988}.hd26-modes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:8px 0 14px}.hd26-modes button{font-size:12px;padding:8px 4px}.hd26-palette{display:grid;grid-template-columns:6fr 3fr 2fr;gap:4px;min-height:78px;margin:10px 0}.hd26-palette div{display:flex;align-items:end;justify-content:center;padding:5px;border-radius:8px;border:1px solid #c5a05944;min-width:0}.hd26-palette span{font-size:10px;color:white;background:#0009;border-radius:4px;padding:4px;text-align:center;overflow-wrap:anywhere}.hd26-caption{font-size:12px;color:var(--muted);margin:5px 0}.hd-studio-shell #studioPanel .hd26-label{display:block;color:var(--gold);font-size:13px;margin:8px 0}.hd-studio-shell .hd-studio-back{margin-bottom:5px}.hd-studio-shell #studioPanel .hd26-guide{padding:8px;font-size:12px;width:100%;margin-top:8px}
`;
document.head.append(hd26CSS);
const hd26Studio=studio;
studio=()=>hd26Studio().replace('<h2>استوديو الإطلالات</h2>','<h2>عالم الإطلالات</h2>');
const hd26Hex=n=>hdColors.find(c=>c[0]===n)?.[1]||hdPaletteHex[n]||'';
function hd26OutColors(){
 const board=app.querySelector('#hdOutBoard');if(!board)return;
 [...board.querySelectorAll('.hd-grid>article')].forEach((card,i)=>{
 const slot=hdOutSlots[i]?.[0],r=hdOutfit[slot];if(!r||r.scent)return;
 const visual=hdHomeVisualColors[hdHomePhotoId(r)]||[];
 const proposed=r.color;const note=card.querySelector('.hd-muted');
 if(!note)return;
 const line=(label,n)=>'<div class="hd26-color-line">'+(hd26Hex(n)?'<i class="hd26-dot" style="background:'+hd26Hex(n)+'"></i>':'')+hdEsc(label+': '+n)+'</div>';
 if(!r.owned&&visual.length){note.outerHTML=visual.map((n,i)=>line(i===0?'لون الصورة المرجعية':'لون إضافي بالصورة',n)).join('')+(proposed&&!visual.includes(proposed)?line('اللون المقترح',proposed):'')}
 else if(proposed){note.outerHTML=line(r.owned?'لون القطعة':'اللون المقترح (الصورة مرجعية)',proposed)}
 });
}
const hd26Paint=hdOutPaint;hdOutPaint=function(){hd26Paint();hd26OutColors()};
const hd26Form=hdOutForm;hdOutForm=function(){const h=document.createElement('div');h.innerHTML=hd26Form();const note=h.querySelector('.hd-muted'),extra=h.querySelector('.hd-studio-options');if(note&&extra)extra.append(note);return h.innerHTML};
const hd26Open=hdOpenOutfit;hdOpenOutfit=function(initial=null){hd26Open(initial);window.scrollTo(0,0)};
const hd26LookOpen=openLookbook;openLookbook=function(){hd26LookOpen();window.scrollTo(0,0)};
hdColorTool=function(){
 const p=app.querySelector('#studioPanel');if(!p)return;
 const colors=[...new Map(hdColors).entries()];let base='كحلي',mode='neutral';
 const modes=[['neutral','محايد'],['monochrome','درجات اللون'],['complementary','متباين'],['analogous','متقارب']];
 p.innerHTML='<section class="hd-card"><h2>معمل الألوان</h2><span class="hd26-label">اختار اللون الأساسي</span><div class="hd26-colors"></div><span class="hd26-label">طريقة التنسيق</span><div class="hd26-modes"></div><div id="hd26ColorResult" aria-live="polite"></div></section><button class="hd26-guide" data-tool="1">دليل توافق الألوان الأساسي ←</button>';
 const paint=()=>{
 p.querySelector('.hd26-colors').innerHTML=colors.map(([n,h])=>'<button type="button" data-hd26-base="'+hdEsc(n)+'" aria-pressed="'+(n===base)+'"><i style="background:'+h+'"></i>'+hdEsc(n)+'</button>').join('');
 p.querySelector('.hd26-modes').innerHTML=modes.map(([k,n])=>'<button type="button" data-hd26-mode="'+k+'" aria-pressed="'+(k===mode)+'" class="'+(k===mode?'active':'')+'">'+n+'</button>').join('');
 let seq=hdColorPalette(base,mode);
 if(mode==='neutral')seq=[base,...['بيج','رمادي','كحلي','أبيض'].filter(n=>n!==base).slice(0,2)];
 const hex=hd26Hex(base)||'#777777';
 const sw=seq.map((n,i)=>'<div style="background:'+(n.startsWith('درجة أفتح')?hdTone(hex,.4):n.startsWith('درجة أغمق')?hdTone(hex,-.35):hd26Hex(n)||'#777')+'"><span>'+hdEsc(n)+'</span></div>').join('');
 p.querySelector('#hd26ColorResult').innerHTML='<span class="hd26-label">لوحة التنسيق المقترحة</span><div class="hd26-palette">'+sw+'</div><p class="hd26-caption">60% أساسي · 30% مساعد · 10% لمسة لونية (نسبة تقريبية)</p><p>قطعة علوية '+hdEsc(seq[0])+'، بنطلون '+hdEsc(seq[1])+'، وإكسسوار '+hdEsc(seq[2])+'.</p>';
 p.querySelectorAll('[data-hd26-base]').forEach(b=>b.onclick=()=>{base=b.dataset.hd26Base;paint()});
 p.querySelectorAll('[data-hd26-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.hd26Mode;paint()});
 };paint();window.scrollTo(0,0)
};
render();


/* 2.7: compact visual comparisons and accessory coordination */
const hd27Style=document.createElement('style');
hd27Style.textContent=`
.hd27-selects{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:8px 0 12px}.hd27-selects label{display:grid;gap:5px;min-width:0;font-size:12px}.hd27-table{width:100%;table-layout:fixed;border-collapse:collapse;font-size:12px;line-height:1.6}.hd27-table th,.hd27-table td{padding:8px 5px;border-bottom:1px solid #c5a05933;overflow-wrap:anywhere;vertical-align:top;text-align:start}.hd27-table th{color:var(--gold);font-weight:600}.hd27-table th:first-child{width:23%}.hd27-table img,.hd27-access img{width:100%;aspect-ratio:1;object-fit:contain;background:#f3eadc;border-radius:8px;display:block;margin:0 0 5px}.hd27-table thead th{vertical-align:bottom}.hd27-table tbody tr:nth-child(odd){background:#c5a05909}.hd27-access{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:12px 0}.hd27-access>div{min-width:0;text-align:center;border:1px solid #c5a05944;border-radius:10px;padding:6px}.hd27-access b{font-size:12px;display:block}.hd27-access small{font-size:10px;line-height:1.4;display:block;color:var(--muted);margin:4px 0}.hd27-subnav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-bottom:10px}.hd27-subnav button{font-size:12px;padding:9px 4px}.hd27-subnav .active{background:var(--gold);color:#101722}.hd27-info{font-size:12px;color:var(--muted);line-height:1.6}.hd27-tone{display:flex;gap:5px;align-items:center;justify-content:center;flex-wrap:wrap;margin:5px 0}.hd27-tone i{width:17px;height:17px;border:1px solid #c5a05977;border-radius:50%}
`;
document.head.append(hd27Style);
function hd27Photo(t){const src=t&&hdImageMap[t.key];return src?'<img src="'+hdEsc(src)+'" alt="'+hdEsc(t.ar||t.name||'صورة مرجعية')+'" loading="lazy">':''}
function hd27Nav(active){return '<div class="hd27-subnav"><button data-tool="2" class="'+(active===0?'active':'')+'">مقارنة القطع</button><button data-hd-style class="'+(active===1?'active':'')+'">مدارس الأناقة</button></div>'}
function hd27Table(a,b,rows,media=false){return '<table class="hd27-table"><thead><tr><th scope="col">المعيار</th><th scope="col">'+(media?hd27Photo(a):'')+hdEsc(a.ar||a[0])+'</th><th scope="col">'+(media?hd27Photo(b):'')+hdEsc(b.ar||b[0])+'</th></tr></thead><tbody>'+rows.map(([label,key])=>'<tr><th scope="row">'+label+'</th><td>'+hdEsc(a[key]||'غير محدد')+'</td><td>'+hdEsc(b[key]||'غير محدد')+'</td></tr>').join('')+'</tbody></table>'}
function hd27Compare(){const p=app.querySelector('#studioPanel');if(!p)return;const all=hdItems.filter(t=>t.category!=='العطور');if(!all.length)return;const shoes=all.filter(t=>t.category==='الأحذية');let first=shoes[0]?.key||all[0].key,second=shoes[1]?.key||all[1]?.key||first;const options=all.map(t=>'<option value="'+hdEsc(t.key)+'">'+hdEsc(t.ar+' · '+t.en)+'</option>').join('');p.innerHTML='<section class="hd-card"><h2>المقارنات</h2>'+hd27Nav(0)+'<div class="hd27-selects"><label>القطعة الأولى<select id="hd27First">'+options+'</select></label><label>القطعة الثانية<select id="hd27Second">'+options+'</select></label></div><div id="hd27Result"></div></section>';const x=p.querySelector('#hd27First'),y=p.querySelector('#hd27Second');x.value=first;y.value=second;const paint=()=>{const a=all.find(t=>t.key===x.value),b=all.find(t=>t.key===y.value);if(a&&b)p.querySelector('#hd27Result').innerHTML=hd27Table(a,b,[['الخامة','material'],['الموسم','season'],['الرسمية','code'],['التنسيق','pairs']],true)};x.onchange=y.onchange=paint;paint();window.scrollTo(0,0)}
hdCompareStyles=function(){const p=app.querySelector('#studioPanel');if(!p)return;const names=hdStyleData.map(x=>x[0]);p.innerHTML='<section class="hd-card"><h2>المقارنات</h2>'+hd27Nav(1)+'<div class="hd27-selects">'+hdSelect('styleA','الأسلوب الأول',names,'Classic')+hdSelect('styleB','الأسلوب الثاني',names,'Old Money')+'</div><div id="hdStyleResult"></div></section>';const paint=()=>{const a=hdStyleData.find(r=>r[0]===p.querySelector('[name=styleA]').value),b=hdStyleData.find(r=>r[0]===p.querySelector('[name=styleB]').value);if(a&&b)p.querySelector('#hdStyleResult').innerHTML=hd27Table(a,b,['الملابس','الألوان','الخامات','المناسبات','الرسمية','الأحذية','الساعات','العطر المقترح'].map((n,i)=>[n,i+1]))};p.querySelectorAll('select').forEach(s=>s.onchange=paint);paint();window.scrollTo(0,0)};
const hd27OriginalTool=openTool;
openTool=function(i){if(i===2){hd27Compare();return}hd27OriginalTool(i);if(i!==0){window.scrollTo(0,0);return}const p=app.querySelector('#studioPanel');if(!p)return;const title=p.querySelector('h2');if(title)title.textContent='تنسيق الإكسسوارات';const labels=[...p.querySelectorAll('.studio-field')];if(labels.length>=2){const grid=document.createElement('div');grid.className='hd27-selects';labels[0].before(grid);labels.forEach(x=>grid.append(x))}const shoe=p.querySelector('#shoe'),tone=p.querySelector('#tone'),result=p.querySelector('#studioResult');if(!shoe||!tone||!result)return;const original=shoe.onchange;const paint=()=>{original?.();const t=FOOTWEAR[Number(shoe.value)],c=Number(tone.value);if(!t)return;const items=hdItems;const find=(cat,id)=>items.find(x=>x.category===cat&&Number(x.id)===id);const footwear=items.find(x=>x.category==='الأحذية'&&x.en===t.en);const belt=find('الإكسسوارات',c===0?1:c===1||c===2?2:4)||items.find(x=>x.category==='الإكسسوارات'&&x.group==='Belts');const watch=find('الساعات',1)||items.find(x=>x.category==='الساعات');const hex=['#202124','#513629','#a77745','#f4f1e9','#8b8b8b'][c];const card=(label,item,desc,sw)=>'<div>'+hd27Photo(item)+'<b>'+label+'</b><small>'+desc+'</small>'+(sw?'<div class="hd27-tone"><i style="background:'+sw+'"></i></div>':'')+'</div>';result.insertAdjacentHTML('afterbegin','<div class="hd27-access">'+card('الحذاء',footwear,hdEsc(t.ar),hex)+card('الحزام',belt,c===0?'جلد أسود':c===1?'بني غامق':c===2?'بني فاتح':'لون محايد',c<3?hex:'')+card('الساعة',watch,c===0?'معدني أو أسود':c<3?'معدني أو بني':'معدني أو قماش','')+'</div><p class="hd27-info">الصور مراجع للأنواع؛ الدوائر تمثل الألوان المقترحة.</p>')};shoe.onchange=tone.onchange=paint;paint();window.scrollTo(0,0)};
render();


/* 2.8: visual lookbook and unified saved outfit library */
const hd28CSS=document.createElement('style');
hd28CSS.textContent=`
.hd28-filters{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:8px 0}.hd28-filters .studio-field{min-width:0;margin:0;font-size:12px}.hd28-filters .studio-field:first-child{grid-column:1/-1}.hd28-favfilter{display:flex;align-items:center;gap:6px;font-size:12px;margin:8px 0}.hd28-favfilter input{width:auto;margin:0;accent-color:var(--gold)}#lookResults.hd28-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;align-items:start}.hd28-grid>.result-count,.hd28-grid>.empty{grid-column:1/-1;margin:2px 0}.hd28-grid .look-card{padding:0;margin:0;min-width:0;overflow:hidden;background:var(--surface)}.hd28-grid .look-card summary{display:block;list-style:none;padding:0;margin:0;color:var(--ink)}.hd28-grid .look-card summary::-webkit-details-marker{display:none}.hd28-cover{aspect-ratio:1.2;display:grid;grid-template-columns:2fr 1fr;background:#f3eadc;overflow:hidden}.hd28-cover img{width:100%;height:100%;object-fit:contain;min-width:0;min-height:0}.hd28-cover-palette{display:flex;flex-direction:column;gap:2px;padding:6px 6px 6px 0}.hd28-cover-palette i{flex:1;min-height:0;border-radius:5px;border:1px solid #0001}.hd28-summary{padding:8px}.hd28-summary b{display:block;font-size:13px;line-height:1.4;overflow-wrap:anywhere}.hd28-summary small{display:block;color:var(--muted);font-size:11px;margin-top:4px;line-height:1.4}.hd28-body{padding:0 8px 8px}.hd28-body p{font-size:12px;margin:5px 0;line-height:1.55}.hd28-body button{width:100%;font-size:11px;margin-top:5px;padding:7px 3px}.hd28-pieces{display:grid;gap:5px;margin:8px 0}.hd28-pieces div{border-bottom:1px solid #c5a05922;padding:4px 0;font-size:12px;line-height:1.5}.hd28-pieces small{display:block;font-size:10px;color:var(--gold)}.hd28-tabs{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:10px 0}.hd28-tabs button{font-size:12px;padding:8px 3px}.hd28-empty{text-align:center;border:1px dashed #c5a05955;border-radius:14px;padding:22px 12px;margin:12px 0}.hd28-empty svg{width:44px;height:44px;color:var(--gold);margin:0 auto 8px}.hd28-empty p{font-size:13px;color:var(--muted)}.hd28-empty button{font-size:12px;padding:9px 12px}.hd28-saved-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.hd28-saved-card{min-width:0;border:1px solid #c5a05944;border-radius:12px;background:var(--surface);overflow:hidden;padding:8px}.hd28-saved-card h3{font-size:13px;margin:6px 0}.hd28-saved-card p{font-size:11px;color:var(--muted);margin:4px 0}.hd28-saved-card button{width:100%;padding:7px 4px;font-size:12px;margin-top:6px}.hd28-saved-media{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px;aspect-ratio:1.25;background:#f3eadc;border-radius:8px;overflow:hidden}.hd28-saved-media img{width:100%;height:100%;min-height:0;object-fit:contain;display:block}.hd28-saved-media span{display:grid;place-items:center;color:#645846;font-size:11px;padding:3px;text-align:center;overflow:hidden}.hd28-legend{font-size:11px;color:var(--muted);line-height:1.5;margin:7px 0}.hd28-saved-card .hd28-saved-media{grid-template-rows:repeat(2,minmax(0,1fr))}.hd28-saved-card .hd28-saved-media>*{min-height:0;min-width:0}
`;
document.head.append(hd28CSS);
const hd28StyleName=l=>hdLookAliases[l.style]||l.style;
const hd28Tabs=active=>'<div class="hd28-tabs"><button data-hd-out-saved class="'+(active==='personal'?'active':'')+'">إطلالاتي · '+hdRead(HD_OUT).length+'</button><button data-hd28-favourites class="'+(active==='fav'?'active':'')+'">المفضلة · '+lookSaved.length+'</button></div>';
const hd28Empty=(title,desc,attr,cta)=>'<div class="hd28-empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4z"/></svg><h3>'+title+'</h3><p>'+desc+'</p><button class="hd-gold" '+attr+'>'+cta+'</button></div>';
function hd28LookCard(l){
 const fav=lookSaved.includes(l.id);
 const colors=l.colors||[];
 const sw=colors.map(n=>'<i title="'+hdEsc(n)+'" style="background:'+(hd26Hex(n)||'#777777')+'"></i>').join('');
 const media=l.photo?'<img src="'+hdEsc(l.photo)+'" alt="مرجع للقطعة العلوية" loading="lazy">':'<span>مرجع غير متاح</span>';
 const scent=hdScentOptions({...hdOutCfg,weather:l.season,occasion:l.occasion,only:'all'})[0];
 const pieces=[['القطعة العلوية',l.top],['البنطلون',l.bottom],['الحذاء',l.shoe],['الإكسسوارات',l.accessory]];
 return '<details class="detail-section look-card"><summary><div class="hd28-cover">'+media+'<div class="hd28-cover-palette">'+sw+'</div></div><div class="hd28-summary"><b>'+hdEsc(hd28StyleName(l))+(fav?' ♡':'')+'</b><small>'+hdEsc(l.occasion+' · '+l.season)+'</small><small>'+hdEsc(colors.join(' / '))+'</small></div></summary><div class="hd28-body"><div class="hd28-pieces">'+pieces.map(([k,v])=>'<div><small>'+k+'</small>'+hdEsc(v||'غير محدد')+'</div>').join('')+'</div><p class="hd28-legend">الصورة مرجع للقطعة العلوية فقط.</p><p>بديل: درجة محايدة قريبة مع الحفاظ على الرسمية.</p>'+(scent?'<button data-hd-scent="'+hdEsc(scent.id)+'">عطر: '+hdEsc(scent.name)+'</button>':'')+'<button data-look-save="'+l.id+'" class="'+(fav?'saved':'')+'">'+(fav?'✓ محفوظة':'♡ حفظ الإطلالة')+'</button><button data-hd-rebuild="'+l.id+'">نسّق من خزانتي</button></div></details>';
}
renderLooks=function(){
 const p=app.querySelector('#lookResults');if(!p)return;
 const s=Number(document.querySelector('#lookStyle').value),w=Number(document.querySelector('#lookSeason').value),o=Number(document.querySelector('#lookOccasion').value),fav=document.querySelector('#onlySaved').checked;
 const list=looks.filter(l=>(!s||l.style===lookBases[s-1]?.[0])&&(!w||l.season===['','حار','معتدل','بارد'][w])&&(!o||l.occasion===['','يومي','شبه رسمي','رسمي','شغل'][o])&&(!fav||lookSaved.includes(l.id)));
 p.className='hd28-grid';
 p.innerHTML='<p class="result-count">'+list.length+' إطلالة</p>'+list.map(hd28LookCard).join('')+(!list.length?'<div class="empty">لا توجد إطلالات مطابقة. جرّب تغيير الفلاتر.</div>':'');
};
function hd28Lookbook(fav=false){
 const p=app.querySelector('#studioPanel');if(!p)return;
 p.innerHTML='<section class="hd-card"><h2>'+(fav?'إطلالاتي المحفوظة':'موسوعة الإطلالات')+'</h2>'+(fav?hd28Tabs('fav'):'')+'<p class="hd28-legend">'+looks.length+' تنسيقًا مقترحًا · الصور مراجع للقطع العلوية وليست صورًا للإطلالات الكاملة.</p><div class="hd28-filters">'+selectTool('lookStyle','مدرسة الأناقة',['الكل',...lookBases.map(b=>hdLookAliases[b[0]]||b[0])])+selectTool('lookSeason','الجو',['الكل','حار','معتدل','بارد'])+selectTool('lookOccasion','المناسبة',['الكل','يومي','شبه رسمي','رسمي','شغل'])+'</div><label class="hd28-favfilter"><input type="checkbox" id="onlySaved" '+(fav?'checked':'')+'> المفضلة فقط</label><div id="lookResults"></div></section>';
 p.querySelectorAll('select,input').forEach(x=>x.onchange=renderLooks);
 if(fav&&!lookSaved.length){p.querySelector('#lookResults').innerHTML=hd28Empty('المفضلة فارغة','احفظ التنسيقات التي تعجبك من الموسوعة.','data-lookbook','استكشف الموسوعة')}else renderLooks();
 window.scrollTo(0,0)
}
openLookbook=function(){hd28Lookbook(false)};
function hd28Saved(){
 const p=app.querySelector('#studioPanel');if(!p)return;
 const records=hdRead(HD_OUT).slice().reverse();
 const cards=records.map(r=>{
 const pieces=['top','bottom','shoe','outer'].map(k=>r.items?.[k]);
 const media=pieces.map(x=>{const src=x&&hdImageMap[x.key];return src?'<img src="'+hdEsc(src)+'" alt="'+hdEsc(x.name||'قطعة')+'" loading="lazy">':'<span>'+hdEsc(x?.name||'—')+'</span>'}).join('');
 return '<article class="hd28-saved-card"><div class="hd28-saved-media">'+media+'</div><h3>'+hdEsc(r.config?.style||'إطلالة')+'</h3><p>'+hdEsc([r.config?.occasion,r.config?.weather].filter(Boolean).join(' · '))+'</p><p>مرات الارتداء: '+(Number(r.wears)||0)+'</p>'+(r.lastWorn?'<p>آخر ارتداء: '+hdEsc(r.lastWorn)+'</p>':'')+'<button data-hd-out-load="'+hdEsc(r.id)+'" class="hd-gold">فتح الإطلالة</button></article>'
 }).join('');
 p.innerHTML='<section class="hd-card"><h2>إطلالاتي المحفوظة</h2>'+hd28Tabs('personal')+(records.length?'<p class="hd28-legend">الصور مراجع للقطع المحفوظة في المكتبة.</p><div class="hd28-saved-grid">'+cards+'</div>':hd28Empty('لسه مفيش إطلالات محفوظة','نسّق إطلالتك الأولى واحفظها للرجوع إليها وتسجيل ارتدائها.','data-hd-out-open','نسّق إطلالتي'))+'</section>';
 window.scrollTo(0,0)
}
window.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||page!==2||!app.querySelector('#studioPanel'))return;if('hdOutSaved'in b.dataset){e.stopImmediatePropagation();hd28Saved()}else if('hd28Favourites'in b.dataset){e.stopImmediatePropagation();hd28Lookbook(true)}},true);
render();
