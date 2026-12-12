/* Central academy knowledge audit (v159 onwards).
 * The v158 lesson map, keys, image boards, navigation and progress writer stay unchanged.
 * All subsequent releases add records to academy-audit-data.js, not renderer layers.
 */
(function () {
  'use strict';
  const records = HENDAM_ACADEMY_AUDIT;
  const original = h119LessonMarkup;
  const valid = new Map();
  for (const [key, record] of Object.entries(records.lessons)) {
    const [i,j] = key.split(':').map(Number);
    if (hdGuides[i]?.[2]?.[j]?.[0] !== record.title || h158Map[key]) {
      console.error('HENDAM: academy audit key mismatch', key);
      continue;
    }
    valid.set(key, record);
  }
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  // Existing illustration boards sit between a heading and its final text paragraph.
  // Update only the last paragraph; do not replace or discard the board or its caption.
  function replaceParagraph(section, heading, text) {
    const header = [...section.querySelectorAll('h3')].find(h => h.textContent === heading);
    if (!header) {
      section.append(element('h3','',heading),element('p','',text));
      return;
    }
    let paragraph = null;
    for (let node=header.nextElementSibling; node && node.tagName!=='H3'; node=node.nextElementSibling)
      if (node.tagName==='P') paragraph=node;
    if (paragraph) paragraph.textContent=text;
    else header.after(element('p','',text));
  }
  function removeOldSummary(section) {
    const header=[...section.querySelectorAll('h3')].find(h=>h.textContent==='الخلاصة');
    if (!header) return;
    const next=header.nextElementSibling;
    if (next?.tagName==='P') next.remove();
    header.remove();
  }
  h119LessonMarkup = function(i,j) {
    const markup=original(i,j), key=i+':'+j, record=valid.get(key);
    if (!record) return markup;
    const wrapper=element('div');
    wrapper.innerHTML=markup;
    const section=wrapper.querySelector('.h119-lesson-text');
    const complete=wrapper.querySelector('[data-h142-complete]');
    if (!section || !complete) return markup;
    replaceParagraph(section,'الفكرة الأساسية',record.body);
    replaceParagraph(section,'مثال عملي',record.example);
    replaceParagraph(section,'خلي بالك',record.tip);
    removeOldSummary(section);
    const details=element('details','hd-item-section h150-audit h-audit-lesson');
    details.dataset.auditKey=key;
    details.dataset.auditBatch=String(record.batch);
    details.append(element('summary','','مراجعة معرفية · توضيح إضافي'),element('p','',record.note));
    if (record.items.length) {
      details.append(element('h3','h-audit-subtitle','القطع في مكتبة هندام'));
      const chips=element('div','h-audit-pieces');
      for (const id of record.items) {
        const item=h119Item(id);
        if (!item) continue;
        const chip=element('button','',item.ar);
        chip.type='button';
        chip.dataset.h119Item=String(item.id);
        chip.title=item.en;
        chips.append(chip);
      }
      details.append(chips);
    }
    if (record.action === 'fragrance:finder') {
      const shortcut=element('button','h-audit-fragrance','طبّق في دليل العطور ‹');
      shortcut.type='button';
      shortcut.dataset.h119Apply=record.action;
      details.append(shortcut);
    }
    if (record.refs.length) {
      const refs=element('details','h146-refs');
      refs.append(element('summary','','المراجع والمصادر'));
      for (const [id,scope] of record.refs) {
        const source=records.sources[id];
        if (!source || !source.url.startsWith('https://')) continue;
        const link=element('a','',source.title);
        link.href=source.url;
        link.target='_blank';
        link.rel='noopener noreferrer';
        refs.append(link,element('small','h-audit-scope',scope));
      }
      refs.append(element('small','','المراجع تدعم النقاط المحددة؛ الأمثلة والتطبيق على الجو من هندام. المراجعة ليست توثيقًا شاملًا لكل معلومة.'));
      details.append(refs);
    } else details.append(element('p','hd-muted','مراجعة تحريرية؛ المرجع المباشر قيد التدقيق.'));
    complete.before(details);
    return wrapper.innerHTML;
  };
})();
