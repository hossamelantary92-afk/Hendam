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
function hpNote(n){return '<span class="hp-note">'+hpImage(n)+'<span>'+hpEsc(n)+'</span></span>'}
function hpPyramid(x){
  const p=hpProfile(x),known=p.stages.some(a=>a.length);
  return '<div class="hp-pyramid" dir="rtl" aria-label="الهرم العطري">'+
    (known?p.stages.map((a,i)=>'<div class="hp-layer hp-layer-'+i+'">'+hpShape(i)+'<div class="hp-layer-content"><header><b>'+hpStages[i][1]+'</b><small>'+hpStages[i][2]+'</small></header><div class="hp-notes">'+(a.length?a.map(hpNote).join(''):'<span class="hp-missing">غير متاحة من المصدر</span>')+'</div></div></div>').join(''):'<p class="hp-missing">الترتيب الهرمي غير موثق لهذا الإصدار.</p>')+
    (p.unplaced.length?'<div class="hp-unplaced"><h5>نوتات معلنة دون ترتيب مؤكد</h5><div class="hp-notes">'+p.unplaced.map(hpNote).join('')+'</div></div>':'')+
    (p.remarks.length?'<details class="hp-evidence"><summary>ملاحظات المصدر</summary><p>'+p.remarks.map(hpEsc).join(' · ')+'</p><p>'+hpEsc(p.raw)+'</p></details>':'')+'</div>';
}
