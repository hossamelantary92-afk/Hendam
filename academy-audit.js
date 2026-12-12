/* HENDAM Academy v163 — reading-first lessons, not a fold of short advice.
 * A single renderer uses the original stable lesson ID, v158 legacy map, the
 * verified audit registry and authored teaching sections. The original lesson
 * route, illustrations and progress writer remain untouched. */
(function () {
  'use strict';
  const records=HENDAM_ACADEMY_AUDIT;
  const depth=HENDAM_LESSON_DEPTH;
  const original=h119LessonMarkup;
  const valid=new Map();
  for (const [key, record] of Object.entries(records.lessons)) {
    const [i,j]=key.split(':').map(Number);
    if (hdGuides[i]?.[2]?.[j]?.[0]!==record.title || h158Map[key]) {
      console.error('HENDAM: academy audit key mismatch',key);
      continue;
    }
    valid.set(key,record);
  }
  const element=(tag, className, text)=>{
    const node=document.createElement(tag);
    if(className)node.className=className;
    if(text!==undefined)node.textContent=text;
    return node;
  };
  function following(section,heading){
    const header=[...section.querySelectorAll('h3')].find(h=>h.textContent===heading);
    const result=[];
    for(let node=header?.nextElementSibling;node&&node.tagName!=='H3';node=node.nextElementSibling)result.push(node);
    return result;
  }
  const paragraph=nodes=>nodes.filter(n=>n.tagName==='P'&&!n.classList.contains('hd-muted')).at(-1)?.textContent||'';
  function block(heading,body,className='h-lesson-section'){
    const part=element('section',className);
    part.append(element('h3','',heading),element('p','',body));
    return part;
  }
  function referenceFold(key,record,lesson){
    const details=element('details','hd-item-section h150-audit h-audit-lesson');
    details.dataset.auditKey=key;
    details.dataset.auditBatch=String(record.batch);
    details.append(element('summary','','المصادر والقطع المرتبطة'));
    if(record.items.length){
      details.append(element('h3','h-audit-subtitle','القطع في مكتبة هندام'));
      const chips=element('div','h-audit-pieces');
      for(const id of record.items){
        const item=h119Item(id);
        if(!item)continue;
        const chip=element('button','',item.ar);
        chip.type='button';chip.dataset.h119Item=String(item.id);chip.title=item.en;
        chips.append(chip);
      }
      details.append(chips);
    }
    if(record.action==='fragrance:finder'){
      const shortcut=element('button','h-audit-fragrance','طبّق في دليل العطور ‹');
      shortcut.type='button';shortcut.dataset.h119Apply=record.action;details.append(shortcut);
    }
    if(record.refs.length){
      const refs=element('details','h146-refs');
      refs.append(element('summary','','المراجع والمصادر'));
      for(const [id,scope] of record.refs){
        const source=records.sources[id];
        if(!source||source.http!==200||!source.url.startsWith('https://'))continue;
        const link=element('a','',source.title);
        link.href=source.url;link.target='_blank';link.rel='noopener noreferrer';
        refs.append(link,element('small','h-audit-scope',scope));
      }
      refs.append(element('small','','المراجع تدعم النقاط الموضحة؛ تحليل الأمثلة والتطبيق على الجو من هندام. المراجعة ليست توثيقًا شاملًا لكل معلومة.'));
      details.append(refs);
    }else details.append(element('p','hd-muted','مراجعة تحريرية؛ المرجع المباشر قيد التدقيق.'));
    return details;
  }
  h119LessonMarkup=function(i,j){
    const markup=original(i,j), key=i+':'+j, teaching=depth[key];
    if(!teaching)return markup;
    const wrapper=element('div');wrapper.innerHTML=markup;
    const section=wrapper.querySelector('.h119-lesson-text');
    const complete=wrapper.querySelector('[data-h142-complete]');
    if(!section||!complete)return markup;
    const exampleNodes=following(section,'مثال عملي');
    const legacy=h158Map[key];
    const record=valid.get(key)|| (legacy?{
      batch:158,
      body:paragraph(following(section,'الفكرة الأساسية'))||hdGuides[i][2][j][1],
      example:paragraph(exampleNodes),
      tip:paragraph(following(section,'خلي بالك')),
      note:legacy[0],
      items:teaching.legacyItems||[],
      refs:teaching.legacyRefs||[]
    }:null);
    if(!record)return markup;
    // Save the exact original educational illustrations and caption, then
    // move those nodes into the worked example rather than regenerating art.
    const visuals=exampleNodes.filter(n=>n.tagName!=='P'||n.classList.contains('hd-muted'));
    section.classList.add('h-full-lesson');
    section.dataset.lessonKey=key;
    const goal=element('div','h-lesson-goal');
    goal.append(element('span','h-lesson-label','هدف الدرس'),element('p','',teaching.goal));
    section.replaceChildren(goal,block('الفكرة الأساسية',record.body));
    for(const [heading,explanation] of teaching.sections)
      section.append(block(heading,explanation,'h-lesson-section h-lesson-explanation'));
    const example=element('section','h-lesson-worked');
    example.append(element('h3','','مثال عملي'));
    for(const visual of visuals)example.append(visual);
    if(record.example)example.append(element('p','h-lesson-example-text',record.example));
    example.append(element('h4','','ليه المثال ده بيشتغل؟'),element('p','h-lesson-analysis',teaching.analysis));
    section.append(example);
    const exceptions=element('section','h-lesson-section h-lesson-exceptions');
    exceptions.append(element('h3','','إمتى الاختيار أو القاعدة تتغير؟'));
    if(record.tip)exceptions.append(element('p','',record.tip));
    if(record.note)exceptions.append(element('p','',record.note));
    section.append(exceptions);
    const summary=element('section','h-lesson-summary');
    summary.append(element('span','h-lesson-label','الخلاصة'),element('p','',teaching.summary));
    section.append(summary);
    // Expand the original 20 v158 notes as part of the lesson; retain their
    // original data and IDs, replace only their obsolete collapsed presentation.
    for(const old of wrapper.querySelectorAll('.h150-audit'))old.remove();
    complete.before(referenceFold(key,record,teaching));
    return wrapper.innerHTML;
  };
})();
