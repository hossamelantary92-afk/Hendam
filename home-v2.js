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
