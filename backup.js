/* Explicit, portable, local-only backup. Existing storage identifiers are never renamed. */
const HendamBackup=(()=>{
  const keys={
    'hendam-theme':'theme','hendam-wardrobe-v1':'wardrobe','hendam-profile-v1':'object','hendam-looks-v1':'numbers',
    'hendam-scent-collection':'records','hendam-scent-analysis':'records','hendam-scent-lessons-v1':'numbers',
    'hendam-scent-profile-v1':'object','hendam-year-wardrobes-v1':'records',
    'hendam-wardrobe-v2':'records','hendam-wishlist-v2':'records','hendam-outfits-v2':'records',
    'hendam-fragrance-journal-v2':'records','hendam-academy-v2':'object','hendam-home-v2':'object','hendam-fit-reference-v1':'object','hendam-brand-sizes-v1':'records','hendam-color-lab-saved-v1':'records'
  };
  const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const safe=(x,depth=0)=>{if(depth>16)return false;if(typeof x==='string')return x.length<=4000000;if(x===null||typeof x==='boolean'||Number.isFinite(x))return true;if(Array.isArray(x))return x.length<=10000&&x.every(v=>safe(v,depth+1));return plain(x)&&Object.keys(x).length<=10000&&Object.entries(x).every(([k,v])=>!['__proto__','constructor','prototype'].includes(k)&&safe(v,depth+1))};
  function valid(k,v){if(!safe(v))return false;switch(keys[k]){
    case 'theme':return v==='dark'||v==='light';
    case 'wardrobe':return plain(v)&&['owned','favorites','wishlist'].every(p=>Array.isArray(v[p])&&v[p].every(x=>typeof x==='string'));
    case 'object':return plain(v);
    case 'numbers':return Array.isArray(v)&&v.every(Number.isInteger);
    case 'records':return Array.isArray(v)&&v.every(r=>plain(r)&&(!k.endsWith('-v2')||typeof r.id==='string'));
    default:return false;
  }}
  function read(storage,k){const r=storage.getItem(k);if(r===null)return undefined;return keys[k]==='theme'?r:JSON.parse(r)}
  function exportData(storage){const data={};for(const k of Object.keys(keys)){const v=read(storage,k);if(v!==undefined){if(!valid(k,v))throw Error('بيانات غير سليمة: '+k);data[k]=v}}return {app:'Hendam',schemaVersion:2,createdAt:new Date().toISOString(),data}}
  function parse(raw){if(typeof raw!=='string'||raw.length>20000000)throw Error('حجم الملف غير مدعوم');let x;try{x=JSON.parse(raw)}catch{throw Error('الملف ليس JSON صالحًا')}if(!plain(x)||x.app!=='Hendam'||x.schemaVersion!==2||typeof x.createdAt!=='string'||!Number.isFinite(Date.parse(x.createdAt))||!plain(x.data))throw Error('صيغة نسخة هندام غير مدعومة');for(const [k,v] of Object.entries(x.data))if(!Object.hasOwn(keys,k)||!valid(k,v))throw Error('بيانات غير صالحة: '+k);return x}
  const signature=v=>{if(Array.isArray(v))return '['+v.map(signature).join(',')+']';if(plain(v))return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+signature(v[k])).join(',')+'}';return JSON.stringify(v)};
  function identity(k,x){if(!plain(x))return signature(x);if(x.id!=null)return 'id:'+x.id;if(k==='hendam-scent-collection')return 'scent:'+(x.catalogId||String(x.brand||'')+'|'+String(x.name||''));return signature(x)}
  function merge(k,a,b){if(a===undefined)return b;if(Array.isArray(a)&&Array.isArray(b)){const seen=new Set(a.map(x=>identity(k,x)));return a.concat(b.filter(x=>{const id=identity(k,x);if(seen.has(id))return false;seen.add(id);return true}))}if(plain(a)&&plain(b)){const result={...a};for(const [p,v] of Object.entries(b))result[p]=Object.hasOwn(a,p)?merge(k,a[p],v):v;return result}return a}
  function prepare(storage,backup){const rows=[],next={};for(const [k,b] of Object.entries(backup.data)){if(!valid(k,b))throw Error('بيانات غير صالحة');const a=read(storage,k);if(a!==undefined&&!valid(k,a))throw Error('البيانات الحالية تحتاج مراجعة: '+k);const v=merge(k,a,b);next[k]=v;rows.push({key:k,incoming:Array.isArray(b)?b.length:plain(b)?Object.keys(b).length:1,changed:signature(a)!==signature(v),conflict:a!==undefined&&signature(a)!==signature(b)&&signature(v)!==signature(b)})}return {rows,next}}
  function apply(storage,backup){const {next,rows}=prepare(storage,backup),old=new Map();for(const k of Object.keys(next))old.set(k,storage.getItem(k));try{for(const [k,v] of Object.entries(next))storage.setItem(k,keys[k]==='theme'?v:JSON.stringify(v));for(const [k,v] of Object.entries(next))if(signature(read(storage,k))!==signature(v))throw Error('تعذر التحقق')}catch(e){let rollback=true;for(const [k,v] of old)try{if(v===null)storage.removeItem(k);else storage.setItem(k,v)}catch{rollback=false}throw Error(rollback?'تعذر الاستيراد وتمت استعادة البيانات السابقة':'تعذر الاستيراد والاسترجاع الكامل؛ احتفظ بملف النسخة السابقة')}return rows}
  return {keys,exportData,parse,prepare,apply};
})();
if(typeof module!=='undefined')module.exports=HendamBackup;
if(typeof document!=='undefined'){
  const trigger=document.createElement('button');trigger.id='backupButton';trigger.setAttribute('aria-label','النسخ الاحتياطي');trigger.title='النسخ الاحتياطي';trigger.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3v12m-4-4 4 4 4-4M4 14v6h16v-6"/></svg>';document.querySelector('header').append(trigger);
  const d=document.createElement('dialog');d.id='backupDialog';d.innerHTML='<div class="row-actions"><h2>حماية بياناتي</h2><button data-close-backup aria-label="إغلاق">إغلاق</button></div><p class="hd-muted">بياناتك محفوظة على هذا الجهاز فقط. انقلها بين GitHub Pages وVercel بملف JSON. الملف قد يحتوي على صورك وملاحظاتك الخاصة؛ لا تشاركه علنًا.</p><button id="backupExport" class="hd-gold">تصدير نسخة احتياطية</button><label class="studio-field">استيراد نسخة هندام<input type="file" id="backupFile" accept=".json,application/json"></label><div id="backupPreview" aria-live="polite"></div><button id="backupApply" hidden>دمج واستعادة البيانات</button><p id="backupStatus" role="status"></p>';document.body.append(d);
  const $=s=>d.querySelector(s);let selected=null;
  trigger.onclick=()=>d.open?d.close():d.showModal();$('[data-close-backup]').onclick=()=>d.close();
  $('#backupExport').onclick=()=>{try{const data=HendamBackup.exportData(localStorage);const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='Hendam-backup-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);$('#backupStatus').textContent='تم تجهيز النسخة للتنزيل.'}catch(e){$('#backupStatus').textContent=e.message}};
  $('#backupFile').onchange=async e=>{selected=null;$('#backupApply').hidden=true;$('#backupPreview').textContent='';try{const f=e.target.files[0];if(!f)return;if(f.size>20000000)throw Error('حجم الملف غير مدعوم');const data=HendamBackup.parse(await f.text());const plan=HendamBackup.prepare(localStorage,data);const out=$('#backupPreview');const heading=document.createElement('p');heading.textContent='تاريخ النسخة: '+new Date(data.createdAt).toLocaleDateString('ar-SA')+' · '+plan.rows.length+' أقسام';out.append(heading);for(const row of plan.rows){const p=document.createElement('p');p.className='hd-muted';p.textContent=row.key+' · '+row.incoming+(row.conflict?' · تعارض: الأولوية للبيانات الحالية':'');out.append(p)}selected=data;$('#backupApply').hidden=false;$('#backupStatus').textContent='لن تُحذف أي بيانات حالية. التكرارات تُدمج والقيم الحالية لها الأولوية.'}catch(err){$('#backupStatus').textContent=err.message}};
  $('#backupApply').onclick=()=>{if(!selected)return;try{HendamBackup.apply(localStorage,selected);$('#backupStatus').textContent='تمت الاستعادة والتحقق. سيتم تحديث التطبيق.';setTimeout(()=>location.reload(),600)}catch(e){$('#backupStatus').textContent=e.message}};
}
