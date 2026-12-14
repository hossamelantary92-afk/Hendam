/* Hendam v119: compact, visual, integrated education.
 * Uses the existing catalogue, compatibility rules, palettes, photo engine,
 * personal galleries and academy progress. No storage migration, observers,
 * network dependency or duplicate navigation tab.
 */
const h119E = value => hdEsc(String(value ?? ''));
const h119ItemMap=new Map(hdItems.map(t=>[Number(t.id),t]));
const h119Item = id => h119ItemMap.get(Number(id));
const h119Role = id => id < 100 ? 'top' : id < 200 ? 'outer' : id < 300 ? 'bottom' : id < 400 ? 'shoe' : id < 500 ? 'watch' : id < 600 ? 'extra' : id < 610 ? 'suit' : 'detail';
const h119Ref = id => {
  const t=h119Item(id);
  const name=t ? hd90Reference({key:t.key,t}) : '';
  return h114Palette(t).includes(name)?name:({'نبيتي':'خمري','أزرق فاتح':'لبني','بني فاتح':'عسلي'}[name]||name);
};
const h119ToneMap=new Map(hdItems.map(t=>[Number(t.id),h114Palette(t)]));
/* v227: exact catalogue variants take priority over illustrative colors. */
const h227Aliases={'نبيتي':'خمري','أخضر غامق':'أخضر داكن','بني فاتح':'عسلي','بني غامق':'بني داكن','كحلي غامق':'كحلي داكن','أبيض × لبني':'لبني مخطط'};
const h236Variants=new Map();function h227Variants(id){id=Number(id);if(!h236Variants.has(id))h236Variants.set(id,h180Essentials.filter(r=>r.id===id&&h185Photo(r)));return h236Variants.get(id)}
function h227Label(r){return r.color==='أبيض × لبني'?'لبني مخطط':h224Color(r)}
function h227Exact(id,tone){const v=h227Variants(id);return v.find(r=>h227Label(r)===tone)||v.find(r=>r.color===tone||h227Aliases[r.color]===tone)}
let h236PaletteReady=false;function h227PaletteSync(){if(h236PaletteReady)return;for(const r of h180Essentials){const color=h227Label(r),hex=h224Swatch(r);if(hex)hcPalette[color]=hex}hcPalette['لبني مخطط']='linear-gradient(90deg,#fff 50%,#a9c8df 50%)';h236PaletteReady=true}
function h227Normalize(tone){return h226Family(tone==='لبني مخطط'?'لبني':tone==='أخضر داكن'?'أخضر غامق':tone==='خمري'?'نبيتي':tone)}
const h119Tones=id=>{h227PaletteSync();const v=h227Variants(id),base=h119ToneMap.get(Number(id))||[];const exact=v.map(h227Label);return [...new Set([...exact,...base.filter(c=>!v.some(r=>r.color===c||h227Aliases[r.color]===c)&&hcPalette[c])])]};
function h227Tone(id,tone){const v=h227Exact(id,tone);return v?h227Label(v):tone}
function h227Rank(a,b){if(!a)return 1;const x=h227Normalize(a),y=h227Normalize(b);const original=h114Rank(x==='نبيتي'?'خمري':x==='أخضر غامق'?'أخضر داكن':x,y==='نبيتي'?'خمري':y==='أخضر غامق'?'أخضر داكن':y);const match=h226Pairs.find(([u,v])=>u===a&&v===b||u===b&&v===a);return original+(match?match[2]/2:0)}
function h227Matches(tone,id){return h119Tones(id).filter(c=>h227Rank(tone,c)>0).sort((x,y)=>h227Rank(tone,y)-h227Rank(tone,x))}
const h119Swatch=name=>'<span class="h119-color-pill"><i style="background:'+(hcPalette[name]||'#888')+'"></i>'+h119E(name)+'</span>';
const h119OutfitParts = parts => parts.map(([id,c])=>(h119Item(id)?.ar||'')+' '+c).join(' · ');
const h119FitOptions=[['straight','Straight'],['slim','Slim'],['regular','Regular'],['relaxed','Relaxed'],['tapered','Tapered'],['wide','Wide Leg']];
const h119Denim=id=>[211,212,213].includes(id);
const h119PairCache=new Map();
const h119SummerPairs=[[[216],[3,7,8,9,21,310,311,318,320,322,323]],[[217],[3,7,8,9,21,310,311,318,320,322,323]]];
function h119RawPairs(id,fit='straight'){
  const cacheKey=id+':'+(h119Denim(id)?fit:'all');
  if(h119PairCache.has(cacheKey))return h119PairCache.get(cacheKey);
  const ids=[];
  for(const [a,b] of [...h107Rules,...h119SummerPairs]){if(a.includes(id))ids.push(...b);if(b.includes(id))ids.push(...a);}
  if(h119Denim(id)){
    const alias={regular:'straight',relaxed:'wide',tapered:'slim'}[fit]||fit;
    ids.splice(0,ids.length,...(h107Fits[alias]||h107Fits.straight));
    // The hoodies and sweatshirts approved in the piece guide still work with
    // denim; preserve these compatible tops when applying a fit preference.
    ids.push(23,24,25);
  }
  const own=h107Cats.find(([a,b])=>id>=a&&id<=b);
  const result=[...new Set(ids)].filter(n=>n!==id&&h119Item(n)&&!(own&&n>=own[0]&&n<=own[1]&&own[0]!==401));
  h119PairCache.set(cacheKey,result);return result;
}
/* v229: conservative material and pattern preferences; never infer a pattern from a color alone. */
function h229Traits(id,color,t){const v=h227Exact(id,color);const m=String(v?.material||t?.material||'');const name=String(t?.ar||'')+' '+String(t?.en||'');const pattern=/مخطط|striped|stripe/i.test(String(color))?'stripe':/كاروه|مربعات|check|plaid|gingham/i.test(name)?'check':/مخطط|striped|stripe/i.test(name)?'stripe':'plain';
const heavy=/صوف ثقيل|كشمير|فلانيل|كوردروي|فرو|flannel|corduroy|cashmere/i.test(m+' '+name)||[106,107,109,110,120].includes(Number(id));
const linen=/كتان|linen|seersucker/i.test(m+' '+name);const knit=/تريكو|knit|sweater|cardigan/i.test(m+' '+name);const sport=[215,321,408,409,410].includes(Number(id));return {pattern,heavy,linen,knit,sport}}
function h229Pair(a,b){let n=0;if(a.pattern!=='plain'&&b.pattern!=='plain')n-=7;else if(a.pattern!==b.pattern)n+=2;if(a.heavy&&b.linen||b.heavy&&a.linen)n-=6;if(a.linen&&b.linen)n+=2;if(a.knit&&b.heavy||b.knit&&a.heavy)n+=2;if(a.sport&&b.sport)n+=2;return n}
function h229Look(parts){const traits=parts.map(([id,c])=>h229Traits(id,c,h119Item(id)));let score=0;for(let i=0;i<traits.length;i++)for(let j=i+1;j<traits.length;j++)score+=h229Pair(traits[i],traits[j]);const notes=[];if(traits.some(x=>x.pattern!=='plain'))notes.push(traits.filter(x=>x.pattern!=='plain').length>1?'لو هتجمع نقشات، خليك مع مقاسات مختلفة وألوان هادية.':'خلّي باقي القطع السادة توازن النقشة.');if(traits.some(x=>x.heavy)&&traits.some(x=>x.linen))notes.push('راجع توافق وزن الخامات والجو قبل اللبس.');else if(traits.some(x=>x.linen))notes.push('الكتان الخفيف مناسب للجو الدافي.');else if(traits.some(x=>x.knit)&&traits.some(x=>x.heavy))notes.push('التريكو مع الخامات الأثقل مناسب للطبقات في البرد.');return {score,notes}}
/* v230: fit preferences apply to explicitly selected cuts, not presumed body measurements. */
function h230Fit(id,t,selected=''){if([211,212,213].includes(Number(id))&&selected)return selected;const name=(t?.ar||'')+' '+(t?.en||'')+' '+(t?.fit||'');if(/wide leg|baggy|loose|واسع|باجي/i.test(name))return 'wide';if(/relaxed|مريح/i.test(name))return 'relaxed';if(/slim|skinny|ضيق/i.test(name))return 'slim';if(/tapered|carrot/i.test(name))return 'tapered';if(/straight|regular/i.test(name))return 'straight';return ''}
function h230Pair(a,b,fit=''){const ra=h119Role(a),rb=h119Role(b);const bottom=ra==='bottom'?a:rb==='bottom'?b:null;if(bottom===null)return 0;const other=bottom===a?b:a,role=h119Role(other),cut=h230Fit(bottom,h119Item(bottom),fit);if(!cut)return 0;const wide=['wide','relaxed'].includes(cut),slim=['slim','tapered'].includes(cut);if(role==='shoe'){if(wide)return [319,316,317,312].includes(other)?4:[301,306,322].includes(other)?-3:0;if(slim)return [301,302,307,318,313].includes(other)?3:[317].includes(other)?-3:0;if(cut==='straight')return [318,307,312,313].includes(other)?2:0}if(role==='top'){if(wide&&[3,7,21].includes(other))return 3;if(slim&&[23,24,25].includes(other))return 2}return 0}
function h230Look(parts,anchor,fit){const bottom=parts.find(([id])=>h119Role(id)==='bottom');if(!bottom)return {score:0,note:''};const cut=h230Fit(bottom[0],h119Item(bottom[0]),bottom[0]===anchor?fit:'');const score=parts.reduce((n,[id])=>id===bottom[0]?n:n+h230Pair(bottom[0],id,bottom[0]===anchor?fit:''),0);const note=['wide','relaxed'].includes(cut)?'وازن وسع البنطلون بقطعة علوية مرتبة وحذاء بحجم مناسب؛ مش لازم كل القطع تكون ضيقة أو واسعة.':['slim','tapered'].includes(cut)?'اختار حذاء بحجم متوازن مع فتحة البنطلون، وراجع الراحة عند الحركة.':cut==='straight'?'القصة المستقيمة مرنة؛ راجع طول البنطلون وتناسقه مع الحذاء.':'';return {score,note}}
/* v231: dress-code preferences; an invitation or workplace policy takes precedence. */
function h231Code(cfg={}){if(cfg.occasion==='مناسبة رسمية'||cfg.formal==='رسمي')return 'formal';if(cfg.occasion==='شغل')return 'business';if(cfg.occasion==='مساء')return 'evening';if(cfg.style==='Business Casual')return 'business';if(cfg.style==='Formal')return 'formal';if(cfg.style==='Evening Style')return 'evening';return cfg.formal==='كاجوال'?'casual':'smart'}
function h231Piece(id,code){id=Number(id);const casual=[23,24,25,215,218,219,220,319,320,321,324,325,408,409,410,524],dress=[6,201,204,301,302,315,401,501,507],smart=[3,7,21,101,206,307,308,310,313,318];if(code==='formal')return casual.includes(id)?-20:dress.includes(id)?7:0;if(code==='business')return casual.includes(id)?-12:[6,7,101,201,202,204,206,301,302,307,401,501,502].includes(id)?6:0;if(code==='evening')return [220,321,324,325].includes(id)?-14:[6,13,101,204,301,302,401].includes(id)?4:0;if(code==='smart')return smart.includes(id)?5:[220,321,324,325].includes(id)?-8:0;if(code==='casual')return [1,3,23,24,25,206,211,212,215,318,319,320,321].includes(id)?4:0;return 0}
function h231GuideCode(profile){return ({formal:'formal',smart:'smart',casual:'casual',sport:'casual',summer:'casual',beach:'beach'})[profile]||'smart'}
function h231Note(code){return ({formal:'لو الدعوة رسمية ببدلة، القميص والحذاء وحدهم مش بديل عنها. راجع كود الدعوة.',business:'راعي سياسة اللبس في الشغل؛ الجينز والسنيكرز مش مناسبين لكل مكان.',evening:'لبس المساء حسب المكان والدعوة، ومش شرط يكون بلاك تاي.',smart:'خلي الإطلالة مرتبة من غير مبالغة في الرسمية.',casual:'الأولوية للراحة مع شكل مرتب.',beach:'اختار خامات خفيفة وحذاء مناسب للمصيف.'})[code]||''}
/* v232: layering rules favor compatible bulk, weather and occasion. */
function h232Layer(top,outer){top=Number(top);outer=Number(outer);if(!top||!outer)return 0;const tailored=[101,102,103,104,105],coats=[106,107,109,110,120,121,122],hood=[23,24,25];if(tailored.includes(outer))return hood.includes(top)?-12:[6,7,13,15,21].includes(top)?6:0;if(coats.includes(outer))return [13,15,17,20,23,24,25].includes(top)?5:[8,9].includes(top)?-6:0;if([111,112,113,114,115,116,117,118,119,123,124].includes(outer))return [1,3,7,13,15,21].includes(top)?4:hood.includes(top)?-2:0;return 0}
function h232Weather(outer,weather,code){outer=Number(outer);if(weather==='حار')return [106,107,109,110,120,121,122].includes(outer)?-30:[101,102,115].includes(outer)?0:-8;if(weather==='بارد')return [106,107,109,110,120,121,122,123].includes(outer)?8:[101,102,112,115,116].includes(outer)?-3:0;if(code==='formal'||code==='business')return [101,102,104,106,109].includes(outer)?5:0;return [111,112,115,113].includes(outer)?3:0}
function h232Look(parts){const top=parts.find(([id])=>h119Role(id)==='top'),outer=parts.find(([id])=>h119Role(id)==='outer');if(!top||!outer)return {score:0,note:''};const score=h232Layer(top[0],outer[0]);return {score,note:score<0?'راجع مساحة الجاكيت ووزن القطعة تحته عشان الطبقات متبقاش مكتومة.':'خلي الطبقة الخارجية أوسع بالقدر الكافي للحركة، وراجع وزن الخامات حسب الجو.'}}
function h119TypeScore(anchor,id,fit='straight'){
  const a=h119Item(anchor),b=h119Item(id);
  if(!a||!b)return 0;
  const ar=hdFormalityRank[a.code]??1,br=hdFormalityRank[b.code]??1;
  let score=18-6*Math.abs(ar-br);
  if(a.season===b.season||a.season==='طوال العام'||b.season==='طوال العام')score+=3;
  else score-=4;
  if([23,24,25].includes(anchor)){
    // Everyday hoodie: joggers and denim first; casual cargo is a streetwear option.
    if(id===215)score+=18;
    if([211,212,213].includes(id))score+=12;
    if(id===214)score+=1;
    if([319,320,321,318].includes(id))score+=8;
  }
  if(anchor===220&&[324,325,323,9,8].includes(id))score+=14;
  if(anchor===215&&[23,24,25,319,321,318].includes(id))score+=8;
  if(h119Denim(anchor)&&fit==='wide'&&[319,316,317,5,23,24].includes(id))score+=4;
  return score+h230Pair(anchor,id,h119Denim(anchor)?fit:'')+h231Piece(id,h231GuideCode(h119Profile(anchor)))+(h119Role(anchor)==='top'&&h119Role(id)==='outer'?h232Layer(anchor,id):h119Role(anchor)==='outer'&&h119Role(id)==='top'?h232Layer(id,anchor):0);
}
function h119Ranked(anchor,ids,tone,fit='straight'){
  return ids.map(id=>{
    const matches=h227Matches(tone,id),exact=matches.filter(c=>h227Exact(id,c));
    const colors=exact.length?[...exact,...matches.filter(c=>!h227Exact(id,c))]:matches;
    const anchorTraits=h229Traits(anchor,tone,h119Item(anchor));const type=h119TypeScore(anchor,id,fit)+(colors.length?Math.max(...colors.map(c=>h229Pair(anchorTraits,h229Traits(id,c,h119Item(id))))):0),rank=colors.length?Math.max(...colors.map(c=>h227Rank(tone,c))):0;
    return {id,colors,type,rank,score:type+rank*2+(exact.length?3:0)};
  }).sort((a,b)=>b.score-a.score||a.id-b.id);
}
const h119StylePools={
  formal:{top:[6,7],bottom:[201,204,203,202],shoe:[301,302,304,305,315],label:'رسمي',reason:'القطع متقاربة في الرسمية، والدرجات الهادية تخلي الطقم مرتب.'},
  smart:{top:[21,7,3,13,8,15],bottom:[206,203,201,204,207,216,211],shoe:[307,308,302,310,318,313],label:'كاجوال راقي',reason:'قصة مرتبة مع خامات متوافقة وحذاء مناسب لدرجة الكاجوال الراقي.'},
  casual:{top:[1,4,3,7,23,11,5,24],bottom:[211,212,213,209,206,214,215],shoe:[318,319,320,314,316,313],label:'يومي',reason:'قطع عملية من نفس الطابع، وفرق درجات الألوان يدي توازن.'},
  sport:{top:[24,23,25,1,4],bottom:[215,211,213,212,214],shoe:[319,321,318,320],label:'كاجوال رياضي',reason:'الراحة والقصة متقاربين، والحذاء الكاجوال يكمل الطابع.'},
  summer:{top:[8,9,3,1,21,7],bottom:[216,218,219,217,210,206],shoe:[323,320,311,310,322,318,324,325],label:'صيفي',reason:'الخامات الخفيفة والألوان المتناسقة تناسب الطابع الصيفي.'},
  beach:{top:[9,8,1],bottom:[220,219,218,210,216],shoe:[324,325,323,320],label:'بحر ومصيف',reason:'قميص خفيف وشورت أو بنطلون صيفي مع حذاء عملي للمصيف.'}
};
function h119Profile(id){
  if(id===220||[9,324,325].includes(id))return 'beach';
  if([8,216,217,218,219,210,311,322,323].includes(id))return 'summer';
  if([23,24,25,215,321,408,409,410,413,414,506,524].includes(id))return 'sport';
  if([6,201,204,205,301,306,315,401,501,507,509,511,512,520,610,611,612,614,615].includes(id)||(id>=601&&id<=609&&id!==604))return 'formal';
  return h119Item(id)?.code==='شبه رسمي'?'smart':'casual';
}
function h119PairOK(a,b,fit='straight'){
  if(a===b)return false;
  const ra=h119Role(a),rb=h119Role(b);
  if(ra===rb)return false;
  // Compatibility is semantic first. If the catalogue supplies a rule for
  // this category, that rule takes precedence; no color score bypasses it.
  const pairA=h119RawPairs(a,h119Denim(a)?fit:'straight').filter(x=>h119Role(x)===rb);
  const pairB=h119RawPairs(b,h119Denim(b)?fit:'straight').filter(x=>h119Role(x)===ra);
  // A watch/belt/bag list is positive guidance, not an exhaustive
  // prohibition inferred from a clothing item that did not list an accessory.
  if(['watch','extra'].includes(ra))return !pairA.length||pairA.includes(b);
  if(['watch','extra'].includes(rb))return !pairB.length||pairB.includes(a);
  if((ra==='bottom'&&rb==='shoe')||(ra==='shoe'&&rb==='bottom')){
    const bottom=ra==='bottom'?a:b,shoe=ra==='shoe'?a:b;
    if([215,220].includes(bottom)&&shoe>=301&&shoe<=317)return false;
    // Apply explicit seasonal/sport or denim fit rules on the bottom itself.
    // For classic trousers/chinos, the top and occasion determine formality.
    if([205,210,211,212,213,214,215,216,217,218,219,220].includes(bottom)){
      const allowed=h119RawPairs(bottom,fit).filter(x=>h119Role(x)==='shoe');
      if(allowed.length&&!allowed.includes(shoe))return false;
    }
    if([201,204,205].includes(bottom)&&shoe>=319)return false;
    return true;
  }
  if(pairA.length&&!pairA.includes(b))return false;
  if(pairB.length&&!pairB.includes(a))return false;
  return true;
}
const h119ColorChoiceCache=new Map();
function h119ChooseColor(id,tone,previous=[],option=0){
  const ck=id+':'+tone+':'+previous.join(',')+':'+option;
  if(h119ColorChoiceCache.has(ck))return h119ColorChoiceCache.get(ck);
  const ref=h119Ref(id),colors=h119Tones(id),candidates=h227Matches(tone,id);
  const photographed=candidates.filter(c=>h227Exact(id,c));
  const list=photographed.length?photographed:candidates.length?candidates:colors;
  if(!list.length)return ref||'';
  const score=c=>h227Rank(tone,c)*4+previous.reduce((n,p)=>n+h227Rank(p,c),0)*1.2-(/مخطط/.test(c)&&[tone,...previous].some(p=>/مخطط/.test(p))?8:0)+(h227Exact(id,c)?5:c===ref?2:0)+(c!==tone?1:0);
  const ordered=list.slice().sort((a,b)=>score(b)-score(a));
  const color=ordered[Math.min(option,ordered.length-1)]||ordered[0];
  if(h119ColorChoiceCache.size>2000)h119ColorChoiceCache.clear();
  h119ColorChoiceCache.set(ck,color);return color;
}
const h119LooksFlat=h119Schools.flatMap(s=>s.looks.map((look,i)=>({school:s,look,index:i,parts:look[2]})));
function h119Outfits(anchor,tone,fit='straight'){
  const role=h119Role(anchor),direct=h119RawPairs(anchor,fit),profile=h119Profile(anchor),pool=h119StylePools[profile],target=h119Item(anchor);
  if(!target)return [];
  const out=[],seen=new Set();
  const add=(parts,label,reason,score,full=null)=>{
    if(!parts.every(([id,c])=>h119Item(id)&&c)||!parts.some(([id,c])=>id===anchor&&c===tone))return;
    const ids=parts.map(x=>x[0]);if(new Set(ids).size!==ids.length)return;
    const key=ids.slice().sort((a,b)=>a-b).join('-');
    if(seen.has(key))return;
    const quality=h229Look(parts),proportion=h230Look(parts,anchor,fit),dress=h231GuideCode(profile),layering=h232Look(parts);seen.add(key);out.push({parts,label,reason:[reason,...quality.notes,proportion.note,layering.note,h231Note(dress)].filter(Boolean).join(' '),score:score+quality.score+proportion.score+layering.score+parts.reduce((n,[id,c])=>n+(h227Exact(id,c)?2:0),0)+parts.reduce((n,[id])=>n+(id===anchor?0:h231Piece(id,dress)),0),full});
  };
  // Exact visual examples: never pretend a differently colored photo matches.
  if(role!=='detail'){
    for(const info of h119LooksFlat.filter(x=>x.parts.some(([id,c])=>id===anchor&&c===tone))){
      if(h119Denim(anchor)&&!['straight','regular'].includes(fit)&&!(fit==='wide'&&info.school.slug==='streetwear'&&info.index===1))continue; // photos have fixed cuts
      add(info.parts,info.school.ar+' · '+info.look[1],info.look[3],200+([23,24,25].includes(anchor)&&info.parts.some(([id])=>id===215)?15:0),info);
    }
  }
  if([522,523].includes(anchor)){
    const winter=[[[106,13,211,312],'معطف وهاي كول'],[[106,20,201,313],'صوف وتريكو'],[[107,15,207,312],'طبقات شتوية']];
    for(const [items,label] of winter){const ids=[...items,anchor],used=[];const parts=ids.map(id=>{const color=id===anchor?tone:h119ChooseColor(id,tone,used);used.push(color);return [id,color]});add(parts,label,'الكوفية أو الجوانتي يكملوا الطبقات؛ فرق الدرجات والخامات مع مراعاة الدفا.',180);}
  }
  const get=(slot,choices)=>{
    if(role===slot)return [anchor];
    const own=direct.filter(x=>h119Role(x)===slot);
    const list=own.length?own:choices;
    return h119Ranked(anchor,list,tone,fit).map(x=>x.id).slice(0,7);
  };
  // Suit, lapel and strap exceptions retain the selected item in the board.
  if(role==='suit'||role==='detail'||[205,306,509].includes(anchor)){
    const tux=[205,306,509,606,607,608,615].includes(anchor);
    const suits=role==='suit'?[anchor]:tux?[606]:anchor===609?[609]:[601,602,605];
    for(const suit of suits){
      const tops=suit===604?[8,6,21]:[6];
      const shoes=[606,607,608].includes(suit)?[306,301]:suit===604?[307,310,302]:[301,302,315];
      for(const top of tops)for(const shoe of shoes){
        const ids=[suit,top,shoe,...(tux?[509]:[])];
        if(role!=='suit'&&!ids.includes(anchor))ids.push(anchor);
        if(role==='detail'&&suit===606&&anchor!==615)continue;
        const parts=[...new Set(ids)].map((id,i)=>[id,id===anchor?tone:h119ChooseColor(id,tone,[],i===1?1:0)]);
        add(parts,'طقم مناسب للمناسبة',tux?'خليك مع قواعد لبس السهرة التقليدي: قميص مناسب وبابيون وحذاء رسمي.':'اختار قميص وحذاء من نفس درجة الرسمية، وراجع تفاصيل الدعوة.',120);
      }
    }
  } else {
    const tops=get('top',pool.top);
    for(const top of tops){
      const bottomFromTop=h119RawPairs(top).filter(x=>h119Role(x)==='bottom');
      const bottoms=get('bottom',pool.bottom.filter(x=>!bottomFromTop.length||bottomFromTop.includes(x)));
      for(const bottom of bottoms){
        if(!h119PairOK(top,bottom,fit))continue;
        const shoesFromTop=h119RawPairs(top).filter(x=>h119Role(x)==='shoe');
        const shoes=get('shoe',pool.shoe.filter(x=>!shoesFromTop.length||shoesFromTop.includes(x)));
        for(const shoe of shoes){
          if(!h119PairOK(top,shoe,fit)||!h119PairOK(bottom,shoe,fit))continue;
          const core=[top,bottom,shoe];
          if(!core.includes(anchor)&&!core.every(x=>h119PairOK(anchor,x,fit)))continue;
          // For straps, include a watch the strap is designed to complement.
          const strap=role==='watch'&&anchor>=411;
          const ids=[...core,...(!core.includes(anchor)?[anchor]:[]),...(strap?[anchor===411?401:anchor===414?403:407]:[])];
          const parts=[],used=[];
          for(const id of ids){const color=id===anchor?tone:h119ChooseColor(id,tone,used);parts.push([id,color]);used.push(color)}
          const score=core.reduce((n,x)=>n+(x===anchor?0:h119TypeScore(anchor,x,fit)),0)+core.reduce((n,x)=>n+(pool[h119Role(x)]?.indexOf(x)>=0?7:0),0);
          add(parts,pool.label,pool.reason,score);
          if(role==='top'&&!core.includes(220)){const layers=direct.filter(x=>h119Role(x)==='outer'&&h232Layer(top,x)>0&&h119PairOK(top,x,fit)&&h119PairOK(bottom,x,fit)).sort((a,b)=>h232Layer(top,b)-h232Layer(top,a));const layer=layers[0];if(layer){const color=h119ChooseColor(layer,tone,used);add([...parts,[layer,color]],pool.label+' · طبقات','لو الجو يسمح، الطبقة الخارجية تكمل الطقم.',score+1);}}
        }
      }
    }
  }
  // Different core silhouettes first; at most three sound educational suggestions.
  const sorted=out.sort((a,b)=>b.score-a.score);
  const selected=[],cores=new Set();
  for(const x of sorted){const core=x.parts.filter(([id])=>['top','bottom','shoe','suit','outer'].includes(h119Role(id))).map(([id])=>id).join('-');if(!cores.has(core)){selected.push(x);cores.add(core)}if(selected.length===3)break;}
  return selected;
}
const h119PreviewCache=new Map();
function h227Silhouette(id,tone){const role=h119Role(id),color=hcPalette[tone]||'#888';const fill=/^#[0-9a-f]{6}$/i.test(color)?color:tone==='لبني مخطط'?'#a9c8df':'#888';const shapes={top:'M35 12L21 18 5 40 19 51 28 39V88H72V39L81 51 95 40 79 18 65 12Q50 25 35 12Z',outer:'M35 9L19 17 8 83 24 88 31 48 30 93H70L69 48 76 88 92 83 81 17 65 9 50 29Z',bottom:'M24 8H76L82 92H57L50 39 43 92H18Z',shoe:'M8 58Q27 53 43 28L58 35 66 54 85 48Q94 52 94 76H8Z',watch:'M42 5H58V29H42ZM42 71H58V95H42ZM50 25A25 25 0 1 0 50 75A25 25 0 1 0 50 25',extra:'M20 40H80V60H20Z',suit:'M31 9L13 20 7 78 20 82 26 43V86H54V43L61 82 70 78 64 20 49 9 40 29ZM73 12H95L98 91H89L84 44 80 91H70Z',detail:'M15 28H85V72H15Z'};return '<svg viewBox="0 0 100 100" role="img" aria-label="'+h119E('رسم لوني: '+tone)+'" style="display:block;width:100%;height:auto;aspect-ratio:1;max-height:180px;background:#f1e8da;border-radius:8px"><path d="'+(shapes[role]||shapes.detail)+'" fill="'+fill+'" stroke="#81756a" stroke-width="1.4" stroke-linejoin="round"/></svg>'}
function h119Preview(id,tone){const t=h119Item(id);if(!t)return '';h227PaletteSync();const v=h227Exact(id,tone),ref=h119Ref(id),same=ref===tone&&!v&&!h227Variants(id).length;const label=v?'صورة مطابقة':same?'صورة مرجعية بنفس اللون':'رسم لوني · الصورة غير متوفرة';return '<div class="h119-preview" data-h119-id="'+id+'" data-h119-tone="'+h119E(tone)+'">'+(v?'<img src="'+h119E(h185Photo(v))+'" alt="'+h119E(t.ar+' · '+h227Label(v))+'" loading="lazy" decoding="async">':same?hdPhoto(t):h227Silhouette(id,tone))+'<span class="h119-preview-color">'+label+'</span></div>'}
async function h119PaintPreviews(root){/* Exact images and labelled illustrations require no asynchronous recoloring. */}
function h119OutfitCard(look,index){
  const full=look.full,parts=look.parts;
  return '<details class="h119-outfit-card" '+(index===0?'open':'')+'><summary><span class="h119-num">0'+(index+1)+'</span><div><b>'+h119E(look.label)+'</b><small>'+h119E(parts.slice(0,3).map(([id,c])=>c).join(' × '))+'</small></div><span class="h119-tier">'+(index===0?'اختيار مقترح':'بديل')+'</span></summary><div class="h119-outfit-body">'+(full?'<div class="h119-exact-look"><img src="'+h119SchoolImage(full.school,full.index)+'" alt="'+h119E(full.look[0])+'" width="500" height="625" loading="'+(index===0?'eager':'lazy')+'" decoding="async"><div><b>'+h119E(full.look[0])+'</b><p>'+h119E(full.look[4])+'</p><small>مثال تعليمي كامل</small></div></div>':'')+'<div class="h119-outfit-board">'+parts.map(([id,c])=>'<button type="button" data-h119-item="'+id+'">'+h119Preview(id,c)+'<b>'+h119E(h119Item(id).ar)+'</b>'+h119Swatch(c)+'</button>').join('')+'</div><p class="h119-reason"><b>ليه مناسب؟</b> '+h119E(look.reason)+'</p></div></details>';
}
function h119Guide(seed=null,chosenTone=null){
  const panel=hePanel();if(!panel)return;
  hbClearUrls();
  let id=h119Item(Number(seed))?Number(seed):3,category=Math.max(0,h107Cats.findIndex(([a,b])=>id>=a&&id<=b)),tone='',fit='straight',pickerOpen=!seed;
  function initialTone(){
    const pal=h119Tones(id),ref=h119Ref(id);
    const selected=h227Tone(id,chosenTone),reference=h227Tone(id,ref);return pal.includes(selected)?selected:pal.includes(reference)?reference:pal[0]||'';
  }
  tone=initialTone();chosenTone=null;
  panel.innerHTML='<section class="hd-card he-article h119-guide"><h2>ألبسها مع إيه؟</h2><div id="h119Anchor"></div><section class="h119-picker" '+(pickerOpen?'':'hidden')+'><input type="search" id="h119Query" placeholder="ابحث عن قطعة" aria-label="ابحث عن قطعة"><div class="h119-tabs">'+h107Cats.map((x,i)=>'<button type="button" data-h119-cat="'+i+'" aria-pressed="'+(i===category)+'">'+h119E(x[2])+'</button>').join('')+'</div><p class="h119-count" role="status"></p><div class="h119-pick-grid"></div></section><div id="h119Results"></div></section>';
  const root=panel.querySelector('.h119-guide'),anchor=root.querySelector('#h119Anchor'),picker=root.querySelector('.h119-picker'),q=root.querySelector('#h119Query'),result=root.querySelector('#h119Results');
  function paintPicker(){
    const term=q.value,[a,b]=h107Cats[category],list=hdItems.filter(t=>term?hdLibQuery(t.ar+' '+t.en,term):Number(t.id)>=a&&Number(t.id)<=b);
    root.querySelectorAll('[data-h119-cat]').forEach(x=>x.setAttribute('aria-pressed',String(!term&&Number(x.dataset.h119Cat)===category)));
    picker.querySelector('[role=status]').textContent=list.length?list.length+' قطعة':'مفيش قطع مطابقة';
    picker.querySelector('.h119-pick-grid').innerHTML=list.map(t=>'<button type="button" data-h119-select="'+t.id+'" aria-pressed="'+(Number(t.id)===id)+'">'+hdPhoto(t)+'<b>'+h119E(t.ar)+'</b></button>').join('');
  }
  function paintAnchor(){
    const t=h119Item(id);anchor.innerHTML='<div class="h119-anchor-row">'+h119Preview(id,tone)+'<div><b>'+h119E(t.ar)+'</b><small dir="ltr">'+h119E(t.en)+'</small></div><button type="button" class="h119-change" data-h119-toggle aria-expanded="'+pickerOpen+'" aria-label="غيّر القطعة">↔ غيّر القطعة</button></div>';
  }
  function paintResult(){
    const pal=h119Tones(id),groups=h107Cats.map(([a,b,name])=>({name,items:h119Ranked(id,h119RawPairs(id,fit).filter(x=>x>=a&&x<=b),tone,fit)})).filter(g=>g.items.length),looks=h119Outfits(id,tone,fit);
    result.innerHTML='<section class="h119-tone-box"><h3>اختار لون القطعة</h3><div class="h119-tones">'+pal.map(c=>'<button type="button" data-h119-tone-pick="'+h119E(c)+'" aria-pressed="'+(c===tone)+'"><i style="background:'+hcPalette[c]+'"></i><small>'+h119E(c)+'</small></button>').join('')+'</div><p class="h119-note">الصور المطابقة بتتغير مع اللون؛ الرسم اللوني للدرجات اللي ملهاش صورة.</p></section>'+
      (h119Denim(id)?'<label class="h119-fit-label">قصة الجينز<select id="h119Fit">'+h119FitOptions.map(([k,l])=>'<option value="'+k+'" '+(fit===k?'selected':'')+'>'+l+'</option>').join('')+'</select></label>':'')+
      (id>=301&&id<=325?'<button class="h119-sock-inline" data-h119-socks="'+id+'"><b>الشراب المناسب</b><span>'+h119E(h111Sock(id))+' ‹</span></button>':'')+
      '<div class="h119-section-head"><h3>أطقم مقترحة</h3><small>'+looks.length+' اختيارات</small></div>'+
      (looks.length?looks.map(h119OutfitCard).join(''):'<p class="h119-empty">لسه مفيش طقم كامل موثوق للقطعة دي. اختار من ترشيحات القطع تحت بدل ما نعرض تنسيق مش دقيق.</p>')+
      '<div class="h119-section-head"><h3>قطع تمشي معاها</h3><small>مرتبة حسب النوع واللون</small></div>'+
      groups.map(g=>{const cs=[...new Set(g.items.flatMap(x=>x.colors))].sort((a,b)=>h227Rank(tone,b)-h227Rank(tone,a));return '<details class="h119-piece-group"><summary><div><b>'+h119E(g.name)+'</b><small>'+g.items.length+' قطعة</small></div><span class="h119-summary-colors">'+cs.slice(0,4).map(c=>'<i title="'+h119E(c)+'" style="background:'+hcPalette[c]+'"></i>').join('')+(cs.length>4?'<small>+'+(cs.length-4)+'</small>':'')+'</span></summary><div class="h119-related-grid">'+g.items.map((r,i)=>{const t=h119Item(r.id);return '<button type="button" data-h119-item="'+r.id+'">'+h119Preview(r.id,r.colors[0]||h119Tones(r.id)[0])+'<b>'+h119E(t.ar)+'</b><small class="h119-tier" data-level="'+(i<2?'best':'other')+'">'+(i<2?'اختيار قوي':'ينفع')+'</small><div class="h119-card-tones">'+r.colors.slice(0,4).map(h119Swatch).join('')+(!r.colors.length?'<small>جرّب درجة محايدة</small>':'')+'</div></button>'}).join('')+'</div></details>'}).join('')+
      '<p class="h119-avoid"><b>خلي بالك:</b> '+h119E(h119Item(id)?.avoid||'راجع الخامة والقصة والمناسبة؛ توافق الألوان لوحده مش كفاية.')+'</p>'+
      (hcGuides.some(g=>g[0]===id)?'<button type="button" data-h107-looks="'+id+'">شوف الأنماط اللونية للقطعة ‹</button>':'');
    h119PaintPreviews(root);
  }
  function refresh(){paintAnchor();paintResult();if(pickerOpen)paintPicker();}
  function toggle(show){pickerOpen=show;picker.hidden=!show;anchor.querySelector('[data-h119-toggle]').setAttribute('aria-expanded',String(show));if(show)paintPicker();}
  q.addEventListener('input',paintPicker);
  root.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if('h119Toggle'in d){toggle(!pickerOpen);return}
    if('h119Cat'in d){category=Number(d.h119Cat);q.value='';paintPicker();return}
    if('h119Select'in d){id=Number(d.h119Select);category=Math.max(0,h107Cats.findIndex(([a,b])=>id>=a&&id<=b));tone=initialTone();chosenTone=null;fit='straight';pickerOpen=false;picker.hidden=true;refresh();anchor.querySelector('[data-h119-toggle]')?.focus({preventScroll:true});return}
    if('h119TonePick'in d&&h119Tones(id).includes(d.h119TonePick)){tone=d.h119TonePick;paintAnchor();paintResult();return}
  });
  root.addEventListener('change',e=>{if(e.target.id==='h119Fit'){fit=e.target.value;paintResult()}});
  root.addEventListener('toggle',e=>{if(e.target.classList.contains('h119-outfit-card')&&e.target.open){root.querySelectorAll('.h119-outfit-card[open]').forEach(x=>{if(x!==e.target)x.open=false});h119PaintPreviews(e.target)}if(e.target.classList.contains('h119-piece-group')&&e.target.open){root.querySelectorAll('.h119-piece-group[open]').forEach(x=>{if(x!==e.target)x.open=false})}},true);
  refresh();window.scrollTo(0,0);
}
h107Guide=h119Guide;hbMenu=()=>h119Guide();hbOpen=id=>h119Guide(id);

/* Ready-made schools and inspiration. Personal IndexedDB album is unchanged. */
const h119PersonalAlbum=h109Open;
function h119SchoolCard(s){
  const desc=h110Schools[s.name];
  return '<button class="h119-school-card" data-h119-school="'+s.slug+'"><div class="h119-school-pics">'+s.looks.map((l,i)=>'<img src="'+h119SchoolImage(s,i)+'" alt="'+h119E(l[0])+'" loading="lazy" decoding="async" width="500" height="625">').join('')+'</div><div><b lang="en" dir="ltr">'+h119E(s.name)+'</b><span>'+h119E(s.ar)+'</span><small>مثالين عمليين ‹</small></div></button>';
}
heSchools=function(){
  const p=hePanel();if(!p)return;hbClearUrls();
  p.innerHTML='<section class="h119-schools"><div class="h119-pagehead"><div><h2>مدارس الأناقة</h2><p>اتعلّم الستايل من إطلالات كاملة.</p></div><span class="h119-tag">14 مدرسة</span></div><div class="h119-school-grid">'+h119Schools.map(h119SchoolCard).join('')+'</div></section>';
  window.scrollTo(0,0);
};
function h119SchoolLook(s,l,i){
  return '<article class="h119-learning-look"><div class="h119-learning-image"><img src="'+h119SchoolImage(s,i)+'" alt="'+h119E(l[0]+' · '+s.name)+'" width="500" height="625" loading="lazy" decoding="async"><span>'+h119E(l[1])+'</span></div><div class="h119-learning-copy"><h3>'+h119E(l[0])+'</h3><div class="h119-look-swatches">'+[...new Set(l[2].map(x=>x[1]))].map(h119Swatch).join('')+'</div><div class="h119-look-pieces">'+l[2].map(([id,c])=>'<button type="button" data-h119-guide-item="'+id+'" data-h119-guide-tone="'+h119E(c)+'">'+h119E(h119Item(id)?.ar)+' <span>'+h119E(c)+'</span> ‹</button>').join('')+'</div><p><b>الخامات:</b> '+h119E(l[4])+'</p><p><b>ليه مناسب؟</b> '+h119E(l[3])+'</p></div></article>';
}
function h119SchoolOpen(slug){
  const p=hePanel(),s=h119Schools.find(x=>x.slug===slug);if(!p||!s)return;hbClearUrls();
  const d=h110Schools[s.name];
  p.innerHTML='<section class="h119-school-detail"><div class="h119-pagehead"><div><h2 lang="en" dir="ltr">'+h119E(s.name)+'</h2><p>'+h119E(s.ar)+'</p></div><button type="button" data-h119-schools>‹ المدارس</button></div><p class="h119-intro">'+h119E(d[0])+'</p><div class="h119-look-swatches">'+d[2].split('|').map(h119Swatch).join('')+'</div><div class="h119-look-grid">'+s.looks.map((l,i)=>h119SchoolLook(s,l,i)).join('')+'</div><p class="h119-note">صور تعليمية أصلية مولّدة لهندام. أمثلة توضح الستايل، مش منتجات أو ماركات بعينها.</p><button class="h119-personal-link" data-h119-personal-album="'+h119E(s.name)+'">♡ صوري في المدرسة دي · ضيف إلهامك</button></section>';
  window.scrollTo(0,0);
}
function h119Inspiration(){
  const p=hePanel();if(!p)return;hbClearUrls();
  p.innerHTML='<section class="h119-inspiration"><div class="h119-pagehead"><div><h2>إلهام الإطلالات</h2><p>28 إطلالة جاهزة، اتعلّم من تفاصيلها.</p></div><button data-h119-personal-album="">＋ صوري وإلهامي</button></div><div class="h119-inspiration-filters">'+['الكل','كاجوال','شبه رسمي','رسمي','صيفي','شتوي','مصيف','مساء'].map((x,i)=>'<button data-h119-inspire-filter="'+h119E(x)+'" aria-pressed="'+(!i)+'">'+h119E(x)+'</button>').join('')+'</div><div class="h119-inspiration-grid"></div><p class="h119-note">الأمثلة تعليمية؛ صورك الشخصية منفصلة ومحفوظة على جهازك.</p></section>';
  const r=p.querySelector('.h119-inspiration'),grid=r.querySelector('.h119-inspiration-grid');
  function paint(tag){r.querySelectorAll('[data-h119-inspire-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.h119InspireFilter===tag)));grid.innerHTML=h119LooksFlat.filter(x=>tag==='الكل'||x.school.tag===tag).map(x=>'<button class="h119-inspire-card" data-h119-school="'+x.school.slug+'"><img src="'+h119SchoolImage(x.school,x.index)+'" alt="'+h119E(x.look[0])+'" width="500" height="625" loading="lazy" decoding="async"><b>'+h119E(x.look[0])+'</b><small>'+h119E(x.school.name)+'</small></button>').join('')}
  r.addEventListener('click',e=>{const b=e.target.closest('[data-h119-inspire-filter]');if(b)paint(b.dataset.h119InspireFilter)});
  paint('الكل');window.scrollTo(0,0);
}
h109Open=function(school=''){if(!school)h119Inspiration();else{const s=h119Schools.find(x=>x.name===school);if(s)h119SchoolOpen(s.slug);else h119PersonalAlbum(school)}};

/* Six clear sock-length illustrations, categories and per-shoe guidance. */
const h119SockTypes=[
 ['no-show','No-show','مخفي','مفيش حافة ظاهرة',91],
 ['ankle','Ankle','عند الكاحل','يغطي الكاحل',78],
 ['quarter','Quarter','فوق الكاحل','أعلى الكاحل بشوية',63],
 ['crew','Crew','متوسط','يغطي جزء من الساق',44],
 ['mid-calf','Mid-calf','كلاسيكي','لنص الساق تقريبًا',26],
 ['over-calf','Over-the-calf','طويل','لحد تحت الركبة',7]
];
function h119SockDrawing(type){
  const y=type[4],left=y>=75?43:40,right=y>=75?72:74;
  return '<svg class="h119-sock-drawing" viewBox="0 0 100 132" aria-label="'+h119E(type[1]+' '+type[2])+'" role="img"><path d="M40 3 H76 L72 78 Q72 95 81 111 L81 124 Q65 132 26 127 Q12 123 16 113 Q20 105 34 103 L43 96 L39 76Z" fill="#e9dbc5" stroke="#92785b" stroke-width="1.2"/><path d="M'+left+' '+y+' L43 96 L33 104 Q17 105 15 115 Q14 126 29 127 L80 127 Q87 121 82 111 L72 92 L'+right+' '+y+' Z" fill="#243950" stroke="#122234" stroke-width="1.1"/><path d="M40 '+y+' H74" stroke="#c5a059" stroke-width="3"/><path d="M12 '+y+' H32" stroke="#b69b71" stroke-dasharray="3 3" stroke-width="1.3"/></svg>';
}
function h119SockInfo(id){
  if(id<=306)return {types:['mid-calf','over-calf'],color:'قريب من لون البنطلون، خصوصًا مع البدلة. مثال: بنطلون كحلي + شراب كحلي.',avoid:'بلاش شراب قصير يكشف الجلد في الرسميات.'};
  if(id<=311)return {types:['no-show','mid-calf'],color:'مخفي مع الشورت أو الكاجوال الصيفي؛ مع بنطلون مفصل اختار لون قريب منه.',avoid:'بلاش رياضي سميك مع لوفر ضيق أو بدلة.'};
  if(id<=317)return {types:['crew','mid-calf','over-calf'],color:'درجة من لون البنطلون أو البوت؛ اختار السمك اللي يناسب مقاس البوت.',avoid:'الشراب لازم يغطي مكان احتكاك حافة البوت.'};
  if(id===318)return {types:['no-show','ankle','crew'],color:'أبيض مع السنيكرز الأبيض في الكاجوال، أو درجة هادية من البنطلون.',avoid:'مع طقم أشيك اختار مخفي أو شراب سادة.'};
  if(id===319)return {types:['ankle','quarter','crew'],color:'أبيض أو رمادي أو لون بيتكرر في الإطلالة الرياضية.',avoid:'بلاش نقشة قوية لو الحذاء لافت بالفعل.'};
  if(id===320)return {types:['no-show','ankle','crew'],color:'مخفي أو أبيض بسيط، خصوصًا مع شورت.',avoid:'اختار طول مريح وما يظهرش بالصدفة.'};
  if(id===321)return {types:['ankle','quarter','crew'],color:'شراب رياضي مناسب للمقاس وخامة تساعد على إدارة الرطوبة.',avoid:'مش ضروري تطابق الشراب مع لون الحذاء؛ الراحة أهم.'};
  if(id<=323)return {types:['no-show'],color:'مخفي أو من غير شراب حسب الراحة والتهوية.',avoid:'بلاش شراب كلاسيكي طويل مع شورت المصيف.'};
  return {types:[],color:'غالبًا من غير شراب. Crew رياضي ممكن لو ستايل Streetwear مقصود.',avoid:'مش اختيار تقليدي للرسمية.'};
}
const h119SockCatalogGroups=[['الكل',301,325],['رسمي',301,306],['لوفر',307,311],['بوت',312,317],['سنيكرز',318,321],['صيفي',322,325]];
function h119SockDetail(id){const t=h119Item(id),s=h119SockInfo(id);return '<div class="h119-sock-detail"><div class="h119-sock-selected">'+hdPhoto(t)+'<div><h3>'+h119E(t.ar)+'</h3><p>'+h119E(h111Sock(id))+'</p></div></div><div class="h119-sock-type-row">'+(s.types.length?h119SockTypes.filter(x=>s.types.includes(x[0])).map(x=>'<div>'+h119SockDrawing(x)+'<b>'+h119E(x[2])+'</b><small>'+x[1]+'</small></div>').join(''):'<div class="h119-sock-without">بدون شراب غالبًا</div>')+'</div><p><b>اللون:</b> '+h119E(s.color)+'</p><p class="h119-avoid"><b>خلي بالك:</b> '+h119E(s.avoid)+'</p></div>'}
function h119Socks(seed=301){
  const p=hePanel();if(!p)return;const selected=h119Item(seed)&&seed>=301&&seed<=325?Number(seed):301;let group=Math.max(0,h119SockCatalogGroups.findIndex((x,i)=>i>0&&selected>=x[1]&&selected<=x[2])),id=selected;
  p.innerHTML='<section class="h119-socks"><div class="h119-pagehead"><div><h2>دليل الشرابات</h2><p>الطول واللون المناسبين لكل حذاء.</p></div><button data-h119-finishing>‹ التفاصيل</button></div><div class="h119-socks-length">'+h119SockTypes.map(x=>'<div>'+h119SockDrawing(x)+'<b>'+h119E(x[2])+'</b><small>'+x[1]+'</small></div>').join('')+'</div><p class="h119-note">الرسم يوضّح الفرق التقريبي في طول الشراب، مش مقاسات ثابتة.</p><h3>اختار الحذاء</h3><div class="h119-inspiration-filters">'+h119SockCatalogGroups.map((x,i)=>'<button data-h119-sock-cat="'+i+'" aria-pressed="'+(i===group)+'">'+x[0]+'</button>').join('')+'</div><div class="h119-sock-shoes"></div><div class="h119-sock-result"></div><h3>تنسيق اللون</h3><div class="h119-sock-examples">'+[['كحلي','كحلي','بني'],['رمادي','فحمي','أسود'],['أزرق داكن','أبيض','أبيض'],['بيج','خمري','بني']].map(cs=>'<div>'+cs.map((c,i)=>'<span><i style="background:'+hcPalette[c]+'"></i><small>'+['البنطلون','الشراب','الحذاء'][i]+'</small></span>').join('')+'</div>').join('')+'</div><p class="h119-note">في الرسمي قرب الشراب من البنطلون. في الكاجوال ممكن تكرر لون الحذاء أو تضيف لمسة محسوبة.</p></section>';
  const r=p.querySelector('.h119-socks');function paint(){const [,a,b]=h119SockCatalogGroups[group];r.querySelectorAll('[data-h119-sock-cat]').forEach(btn=>btn.setAttribute('aria-pressed',String(+btn.dataset.h119SockCat===group)));r.querySelector('.h119-sock-shoes').innerHTML=hdItems.filter(t=>Number(t.id)>=a&&Number(t.id)<=b).map(t=>'<button data-h119-sock-select="'+t.id+'" aria-pressed="'+(Number(t.id)===id)+'">'+hdPhoto(t)+'<b>'+h119E(t.ar)+'</b></button>').join('');r.querySelector('.h119-sock-result').innerHTML=h119SockDetail(id)}
  r.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if('h119SockCat'in b.dataset){group=Number(b.dataset.h119SockCat);const [,a,z]=h119SockCatalogGroups[group];if(id<a||id>z)id=a;paint()}else if('h119SockSelect'in b.dataset){id=Number(b.dataset.h119SockSelect);paint()}});
  paint();window.scrollTo(0,0);
}
h111Socks=h119Socks;
heAccessories=function(){
  const p=hePanel();if(!p)return;
  p.innerHTML='<section class="hm-page h119-finishing"><h2>كمّل إطلالتك</h2><p class="hm-intro">التفاصيل اللي بتفرق في الطقم.</p><div class="h119-finishing-grid">'+heLessons.slice(5).map(l=>'<button data-he-article="'+l[0]+'" class="h119-finish-card">'+(l[4].length?heBoard(l[4]):'<div class="h119-scent-icon">'+scentIcon()+'</div>')+'<b>'+h119E(l[1])+'</b><small>الدليل ‹</small></button>').join('')+'<button class="h119-finish-card" data-h119-socks="301"><div class="h119-sock-3">'+[h119SockTypes[0],h119SockTypes[2],h119SockTypes[4]].map(h119SockDrawing).join('')+'</div><b>دليل الشرابات</b><small>اختار حسب الحذاء ‹</small></button></div></section>';
  window.scrollTo(0,0);
};
// Preserve the interactive shoe/belt tool inside its single lesson, rather
// than repeating it in the finishing menu.
const h119ArticleBase=heArticle;
heArticle=function(id){h119ArticleBase(id);if(id==='belt'){hePanel()?.querySelector('.he-article')?.insertAdjacentHTML('beforeend','<button class="h119-personal-link" data-tool="0">جرّب تنسيق الحذاء والحزام ‹</button>')}};
const h119ItemBase=hdOpenItem;
hdOpenItem=function(key){h119ItemBase(key);const t=hdGet(key),d=document.querySelector('#itemDialog');if(t&&d&&Number(t.id)>=301&&Number(t.id)<=325){const after=d.querySelector('.hd-item-overview');after?.insertAdjacentHTML('afterend','<section class="hd-item-section h119-item-sock"><h3>الشراب المناسب</h3><p>'+h119E(h111Sock(t.id))+'</p><button data-h119-socks="'+Number(t.id)+'">شوف الطول واللون ‹</button></section>')}};

/* Color wheel links to the exact closest palette shade for real catalogue pieces. */
function h119Nearest(hex){
  if(!/^#[0-9a-f]{6}$/i.test(hex||''))return 'كحلي';
  const rgb=s=>s.slice(1).match(/../g).map(x=>parseInt(x,16));
  const v=rgb(hex);return Object.entries(hcPalette).filter(([k,h])=>/^#[0-9a-f]{6}$/i.test(h)&&!['شفاف','ذهبي','فضي','روز جولد'].includes(k)).map(([k,h])=>[k,rgb(h).reduce((n,x,i)=>n+(x-v[i])**2,0)]).sort((a,b)=>a[1]-b[1])[0][0];
}
function h119WheelExamples(palette,mode){
  h227PaletteSync();if(!palette.length)return '';
  const tone=h119Nearest(palette[0].hex);
  const match=palette.map(x=>h119Nearest(x.hex));
  const rgb=h=>h.slice(1).match(/../g).map(x=>parseInt(x,16));
  const distance=(a,b)=>rgb(a).reduce((n,x,i)=>n+(x-rgb(b)[i])**2,0);
  const available=h180Essentials.filter(r=>h185Photo(r)&&/^#[0-9a-f]{6}$/i.test(h224Swatch(r)||'')&&['top','bottom','outer','shoe','suit'].includes(h119Role(r.id)));
  const chosenRows=[],used=new Set();
  for(const target of palette.slice(0,4)){if(!/^#[0-9a-f]{6}$/i.test(target.hex||''))continue;const sorted=available.filter(r=>!used.has(r.id)).sort((a,b)=>distance(h224Swatch(a),target.hex)-distance(h224Swatch(b),target.hex));if(sorted.length){chosenRows.push(sorted[0]);used.add(sorted[0].id)}}
  const samples=chosenRows.map(r=>{
    const id=r.id,chosen=h227Label(r);
    return '<button data-h119-guide-item="'+id+'" data-h119-guide-tone="'+h119E(chosen)+'">'+h119Preview(id,chosen)+'<b>'+h119E(h119Item(id).ar)+'</b>'+h119Swatch(chosen)+'</button>'
  }).join('');
  const examples=h119LooksFlat.map(x=>({x,score:x.parts.filter(([,c])=>match.includes(c)).length})).filter(x=>x.score>=2).sort((a,b)=>b.score-a.score).slice(0,2);
  return '<section class="h119-wheel-practice"><h3>طبّق الألوان على لبسك</h3><p>أقرب درجات عملية في المكتبة: '+match.map(h119E).join(' · ')+' (تقريب بصري)</p><div class="h119-wheel-pieces">'+samples+'</div>'+(examples.length?'<div class="h119-wheel-looks">'+examples.map(({x})=>'<button data-h119-school="'+x.school.slug+'"><img src="'+h119SchoolImage(x.school,x.index)+'" alt="'+h119E(x.look[0])+'" loading="lazy" width="500" height="625"><span>'+h119E(x.look[0])+'</span></button>').join('')+'</div>':'')+'</section>';
}
hpOutfit=function(colors){
  const arr=colors.length?colors:['#c6af8c'];
  const c=i=>arr[i]||arr[arr.length-1];
  // Clear garment silhouettes are digital examples, not catalogue photos.
  return '<div class="h119-color-outfit" aria-label="توزيع الألوان المقترح على الملابس"><div><svg viewBox="0 0 80 85" aria-hidden="true"><path d="M28 8 L17 13 3 31 15 42 22 34 22 76 58 76 58 34 65 42 77 31 63 13 52 8 Q40 20 28 8Z" fill="'+c(0)+'" stroke="#907f6a"/><path d="M28 8 Q40 22 52 8" fill="none" stroke="#907f6a"/></svg><small>قطعة علوية</small></div><div><svg viewBox="0 0 80 85" aria-hidden="true"><path d="M18 6H62L66 77H45L40 27 35 77H14Z" fill="'+c(1)+'" stroke="#907f6a"/><path d="M18 12H62M40 8V25" stroke="#907f6a" fill="none"/></svg><small>بنطلون</small></div><div><svg viewBox="0 0 80 85" aria-hidden="true"><path d="M4 52Q13 48 28 39L44 29Q53 31 58 44L69 40Q75 43 77 64L75 72H6Q0 65 4 52Z" fill="'+c(2)+'" stroke="#907f6a"/><path d="M6 63H75" stroke="#907f6a" fill="none"/></svg><small>حذاء</small></div><div><svg viewBox="0 0 80 85" aria-hidden="true"><rect x="8" y="29" width="64" height="25" rx="9" fill="'+c(3)+'" stroke="#907f6a"/><rect x="8" y="31" width="22" height="21" rx="3" stroke="#c5a059" fill="none" stroke-width="3"/></svg><small>إكسسوار</small></div></div>';
};

/* Academy: 41 existing lessons, stable progress, new applied assessments. */
const h119LevelNames=['مبتدئ','متوسط','متقدم'];
const h119LevelSub=['القطع الأساسية والألوان','الخامات والقصات والتنسيق','مدارس الأناقة والرسمية'];
let h119AcLevel=0,h119AcCurrent=null;
const h119LessonKeys=()=>[0,1,2].flatMap(level=>hdPathOrder.flatMap(i=>hdGuides[i][2].map((_,j)=>[i,j]).filter(([a,b])=>h119Levels[a][b]===level)));
const h119LessonDone=(i,j)=>!!hdProgress()[i+':'+j]?.completed;
function h119Question(i,j){
  const q=h119Questions[i+':'+j];if(!q)return null;
  const choices=q[1].map(([text,visual],k)=>({text,visual,ok:k===0}));
  const rotate=(i+j)%choices.length;
  return {prompt:q[0],choices:choices.slice(rotate).concat(choices.slice(0,rotate)),explain:q[2]};
}
function h119QuizVisual(v){
  if(Array.isArray(v))return '<div class="h119-quiz-board">'+v.map(id=>'<div>'+hePhoto(id)+'</div>').join('')+'</div>';
  const parts=typeof v==='string'&&v.match(/^(.+)-(1|2)$/);
  if(parts&&h119Schools.some(s=>s.slug===parts[1]))return '<img class="h119-quiz-look" src="assets/schools/'+h119E(v)+'.webp" alt="" width="500" height="625" loading="lazy">';
  if(typeof v==='string'&&/^[a-z-]+\.webp$/.test(v))return '<img class="h119-quiz-look h119-quiz-note" src="./'+h119E(v)+'" alt="" loading="lazy">';
  const symbol={scent:'زجاجة عطر',storage:'دولاب',sun:'ضوء الشمس',heat:'حرارة'};
  const art={scent:'<path d="M27 12h16v12H27zM22 25h26l8 10v32H14V35z"/><path d="M23 43h24v14H23z"/>',storage:'<rect x="12" y="10" width="46" height="58" rx="3"/><path d="M35 10v58m-6-30v8m12-8v8"/>',sun:'<circle cx="35" cy="36" r="14"/><path d="M35 5v12m0 38v12M4 36h12m38 0h12M13 14l9 9m26 26 9 9m0-44-9 9M22 49l-9 9"/>',heat:'<path d="M29 12a6 6 0 0 1 12 0v34a13 13 0 1 1-12 0zM35 27v24"/><circle cx="35" cy="58" r="5" fill="currentColor"/>'};
  return '<div class="h119-quiz-symbol"><svg viewBox="0 0 70 78" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-label="'+(symbol[v]||'اختيار')+'">'+(art[v]||art.scent)+'</svg></div>';
}
function h119ProgressMarkup(){
  const keys=h119LessonKeys(),done=keys.filter(([i,j])=>h119LessonDone(i,j)).length,percent=Math.round(done*100/keys.length);
  return '<div class="h119-progress-line"><b>رحلة التعلّم</b><span>'+done+' / '+keys.length+' درس</span></div><div class="h119-progress-track" role="progressbar" aria-label="تقدم الأكاديمية" aria-valuenow="'+percent+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+percent+'%"></i></div>';
}
function h119AcRows(keys){
  return keys.map(([i,j])=>{const g=hdGuides[i],l=g[2][j],done=h119LessonDone(i,j);return '<button class="h119-lesson-row" data-h119-lesson="'+i+':'+j+'"><span class="h119-lesson-icon '+(done?'done':'')+'">'+(done?'✓':String(j+1).padStart(2,'0'))+'</span><div><b>'+h119E(l[0])+'</b><small>'+h119E(g[0])+'</small></div><span>'+(done?'اتراجع ‹':'ابدأ ‹')+'</span></button>'}).join('');
}
function h119LevelCards(){
  const keys=h119LessonKeys();return h119LevelNames.map((n,l)=>{const all=keys.filter(([i,j])=>h119Levels[i][j]===l),done=all.filter(([i,j])=>h119LessonDone(i,j)).length;return '<button class="h119-level" data-h119-ac-level="'+l+'" aria-pressed="'+(h119AcLevel===l)+'"><small>'+String(l+1).padStart(2,'0')+'</small><b>'+n+'</b><span>'+done+' / '+all.length+'</span><small>'+h119LevelSub[l]+'</small></button>'}).join('');
}
function h119AcademyHub(){
  const keys=h119LessonKeys().filter(([i,j])=>h119Levels[i][j]===h119AcLevel);
  return '<div class="h119-academy-hub">'+hnBanner('academy','أكاديمية الأناقة')+'<div class="h119-pagehead"><div><h2>أكاديمية الأناقة</h2><p>اتعلّم، اختبر نفسك، وطبّق على لبسك.</p></div><span class="h119-tag">41 درس</span></div><section class="hd-card h119-ac-progress">'+h119ProgressMarkup()+'<div class="h119-ac-actions"><button class="hd-gold" data-h119-ac-next>كمّل التعلّم ‹</button><button data-h119-ac-review>راجع أخطائي</button></div></section><div class="h119-levels">'+h119LevelCards()+'</div><div class="h119-section-head"><h3>'+h119LevelNames[h119AcLevel]+'</h3><small>'+keys.length+' درس</small></div><div class="h119-ac-list">'+h119AcRows(keys)+'</div><details class="h119-editorial-lessons"><summary>الأدلة المصوّرة · 5</summary><div class="he-grid">'+heLessons.slice(0,5).map(l=>heCard('data-h119-ac-article="'+l[0]+'"',l[1],'دليل عملي',l[4])).join('')+'</div></details></div><div id="academyPanel" hidden></div>';
}
academy=h119AcademyHub;
function h119ApplyBtn(i,j){
  const targets=[
    ['fragrance:families','fragrance:learn','fragrance:finder','fragrance:learn'],
    ['article:texture','article:texture','article:texture','article:texture','article:texture','article:texture'],
    ['colors','colors','colors','colors','colors'],
    ['article:fit','article:fit','article:fit','article:fit','article:fit'],
    ['school:classic','school:old-money','school:minimalist','school:streetwear','school:workwear-denim'],
    ['school:casual','school:smart-casual','school:business-casual','school:formal','school:formal'],
    ['library:item:6','library:item:15','library:item:8','library:item:310','library:item:601'],
    ['guide:7','article:fit','guide:21'],
    ['socks:301','article:watch','article:belt']
  ];
  return '<button class="hd-gold h119-apply" data-h119-apply="'+targets[i][j]+'">طبّق اللي اتعلمته ‹</button>';
}
function h119LessonMarkup(i,j){
  const g=hdGuides[i],l=g[2][j],question=h119Question(i,j),done=h119LessonDone(i,j);
  return '<section class="h119-lesson-detail"><div class="h119-pagehead"><div><h2>'+h119E(l[0])+'</h2><p>'+h119E(g[0])+' · '+h119LevelNames[h119Levels[i][j]]+'</p></div><button data-h119-ac-back>‹ الدروس</button></div><section class="hd-card h119-lesson-text"><span class="h119-tag">'+(done?'✓ درس مكتمل':'القاعدة')+'</span><p>'+h119E(l[1])+'</p></section><section class="hd-card h119-quiz"><h3>جرّب تطبّق</h3><p>'+h119E(question.prompt)+'</p><div class="h119-quiz-options">'+question.choices.map((x,k)=>'<button data-h119-answer="'+i+':'+j+':'+k+'" aria-pressed="false">'+h119QuizVisual(x.visual)+'<span>'+h119E(x.text)+'</span></button>').join('')+'</div><p class="h119-quiz-status" role="status" aria-live="polite"></p></section>'+h119ApplyBtn(i,j)+'<button class="h119-ac-next-in" data-h119-lesson-next="'+i+':'+j+'">الدرس اللي بعده ‹</button></section>';
}
function h119AcademyPanel(){
  const panel=app.querySelector('#academyPanel'),hub=app.querySelector('.h119-academy-hub');if(!panel||!hub)return null;
  hub.hidden=true;panel.hidden=false;return panel;
}
function h119OpenLesson(i,j){
  if(!hdGuides[i]?.[2]?.[j]||!h119Question(i,j))return;
  if(page!==3){page=3;render()}
  const p=h119AcademyPanel();if(!p)return;
  h119AcCurrent=i+':'+j;h119AcLevel=h119Levels[i][j];p.innerHTML=h119LessonMarkup(i,j);window.scrollTo(0,0);
}
function h119AcBack(){h119AcCurrent=null;if(page!==3)page=3;render();window.scrollTo(0,0)}
function h119Review(){
  const p=h119AcademyPanel();if(!p)return;
  const prog=hdProgress(),wrong=h119LessonKeys().filter(([i,j])=>prog[i+':'+j]?.wrong>0&&!prog[i+':'+j]?.lastCorrect);
  p.innerHTML='<section class="h119-review"><div class="h119-pagehead"><h2>راجع أخطائي</h2><button data-h119-ac-back>‹ الدروس</button></div>'+(wrong.length?h119AcRows(wrong):'<p class="h119-empty">مفيش أخطاء محتاجة مراجعة دلوقتي.</p>')+'</section>';window.scrollTo(0,0);
}
// Legacy shortcuts from lessons or other parts of Hendam lead to the same route.
openGuide=function(i){
  if(!hdGuides[i])return;if(page!==3){page=3;render()}
  const p=h119AcademyPanel();if(!p)return;
  p.innerHTML='<div class="h119-pagehead"><h2>'+h119E(hdGuides[i][0])+'</h2><button data-h119-ac-back>‹ الدروس</button></div>'+h119AcRows(hdGuides[i][2].map((_,j)=>[i,j]));window.scrollTo(0,0);
};
const h119ColorBase=hwOpen;
hwOpen=function(){
  h119ColorBase();const p=hePanel(),shell=p?.querySelector('.hp-shell');if(!shell||!shell.parentElement)return;
  const siblings=[...shell.parentElement.children],start=siblings.indexOf(shell);
  const following=siblings.slice(start+1).filter(el=>el.tagName!=='BUTTON');
  if(following.length){const fold=document.createElement('details');fold.className='h119-advanced-colors';fold.innerHTML='<summary>القواعد والأمثلة المتقدمة</summary>';shell.after(fold);following.forEach(el=>fold.append(el))}
};

/* Global routes use the existing navigation and modal stack. No observer and
 * no synthetic looping clicks. Original personal gallery and tools remain. */
function h119GoToStudio(){
  if(page!==2){document.querySelector('#itemDialog')?.close();page=2;topsOpen=false;render()}
}
function h119Go(target){
  const [action,a,b]=target.split(':');
  if(action==='guide'){h119GoToStudio();h119Guide(Number(a));return}
  if(action==='school'){h119GoToStudio();h119SchoolOpen(a);return}
  if(action==='socks'){h119GoToStudio();h119Socks(Number(a));return}
  if(action==='article'){if(a==='texture'){page=6;render();heArticle(a)}else{h119GoToStudio();heArticle(a)}return}
  if(action==='colors'){page=6;topsOpen=false;render();hwOpen();return}
  if(action==='fragrance'){page=5;topsOpen=false;scentTab=a||'home';catalogOpen='';render();window.scrollTo(0,0);return}
  if(action==='library'){page=1;topsOpen=false;render();if(a==='item'&&h119Item(b))hdOpenItem(h119Item(b).key);return}
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  const d=b.dataset;
  if(!Object.keys(d).some(k=>/^h119(?:Item|GuideItem|School|Schools|PersonalAlbum|Socks|Finishing|AcLevel|AcNext|AcReview|AcBack|AcArticle|Lesson|Answer|Apply)$/.test(k)||k==='h119LessonNext'))return;
  e.stopImmediatePropagation();
  if('h119Item'in d){const t=h119Item(d.h119Item);if(t)hdOpenItem(t.key);return}
  if('h119GuideItem'in d){document.querySelector('#itemDialog')?.close();h119GoToStudio();h119Guide(Number(d.h119GuideItem),d.h119GuideTone);return}
  if('h119School'in d){h119GoToStudio();h119SchoolOpen(d.h119School);return}
  if('h119Schools'in d){h119GoToStudio();heSchools();return}
  if('h119PersonalAlbum'in d){
    h119GoToStudio();const school=d.h119PersonalAlbum;h119PersonalAlbum(school);const gallery=hePanel()?.querySelector('.h109-gallery');
    if(gallery)gallery.insertAdjacentHTML('afterbegin',school?'<button data-h119-school="'+h119E(h119Schools.find(s=>s.name===school)?.slug||'')+'">‹ أمثلة المدرسة</button>':'<button data-h119-inspiration-back>‹ الإطلالات التعليمية</button>');
    gallery?.querySelector('[data-h119-inspiration-back]')?.addEventListener('click',h119Inspiration);return;
  }
  if('h119Socks'in d){document.querySelector('#itemDialog')?.close();h119GoToStudio();h119Socks(Number(d.h119Socks));return}
  if('h119Finishing'in d){h119GoToStudio();heAccessories();return}
  if('h119AcLevel'in d){h119AcLevel=Number(d.h119AcLevel);h119AcBack();return}
  if('h119AcNext'in d){const keys=h119LessonKeys();const next=keys.find(([i,j])=>!h119LessonDone(i,j))||keys[0];h119OpenLesson(...next);return}
  if('h119AcReview'in d){h119Review();return}
  if('h119AcBack'in d){h119AcBack();return}
  if('h119AcArticle'in d){h119Go('article:'+d.h119AcArticle);return}
  if('h119Lesson'in d){h119OpenLesson(...d.h119Lesson.split(':').map(Number));return}
  if('h119LessonNext'in d){
    const keys=h119LessonKeys(),i=keys.findIndex(x=>x.join(':')===d.h119LessonNext);if(i>=0&&i+1<keys.length)h119OpenLesson(...keys[i+1]);else h119AcBack();return
  }
  if('h119Answer'in d){
    const [i,j,k]=d.h119Answer.split(':').map(Number),q=h119Question(i,j),option=q?.choices[k];if(!option)return;
    const section=b.closest('.h119-quiz');if(!section)return;
    if(hdAcadSave(i+':'+j,!!option.ok)){
      section.querySelectorAll('[data-h119-answer]').forEach(x=>{x.classList.remove('h119-correct','h119-wrong');x.setAttribute('aria-pressed','false')});
      b.classList.add(option.ok?'h119-correct':'h119-wrong');b.setAttribute('aria-pressed','true');
      section.querySelector('[role=status]').textContent=(option.ok?'إجابة صح! ':'جرّب تاني. ')+q.explain;
      const badge=app.querySelector('.h119-lesson-text .h119-tag');if(option.ok&&badge)badge.textContent='✓ درس مكتمل';
    }
    return
  }
  if('h119Apply'in d){h119Go(d.h119Apply);return}
},true);

/* The outfit menu uses actual educational cover images; no extra tabs. */
const h119StudioBase=studio;
studio=function(){
  return h119StudioBase().replace(heBoard([601,301,401]),'<div class="h119-menu-look"><img src="assets/schools/old-money-1.webp" alt="" width="500" height="625" loading="lazy"><img src="assets/schools/formal-1.webp" alt="" width="500" height="625" loading="lazy"><img src="assets/schools/streetwear-1.webp" alt="" width="500" height="625" loading="lazy"></div>').replace(heBoard([3,211,318]),'<div class="h119-menu-look"><img src="assets/schools/casual-1.webp" alt="" width="500" height="625" loading="lazy"><img src="assets/schools/smart-casual-1.webp" alt="" width="500" height="625" loading="lazy"><img src="assets/schools/beach-resort-1.webp" alt="" width="500" height="625" loading="lazy"></div>');
};

/* A unified compact catalogue on all discovery routes; preserve exact
 * concentration, existing source links, notes, alternatives and price evidence. */
const h119FrTabs={
 all2:'كل العطور',global:'العطور العالمية',local:'العطور العربية والمحلية',affordable:'العالمية الاقتصادية والمتوسطة',luxury2:'العطور الفاخرة'
};
const h119FrBlank=()=>({q:'',brand:'',family:'',subfamily:'',tier:'',season:'',strength:'',occasion:'',note:'',category:'',country:'',sort:'match',limit:24,opened:false,scroll:0});
const h119FrStates={};
const h119FrState=tab=>h119FrStates[tab]||(h119FrStates[tab]=h119FrBlank());
function h119FrBaseList(tab){
  if(tab==='all2')return scentAll();
  if(tab==='luxury2')return scentAll().filter(x=>smartTier(x)==='فاخرة');
  return catalogList(tab);
}
const h119Norm=s=>hdNorm(String(s||'')).replace(/[-_ـ/–—]+/g,' ').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();
function h119FrMatches(x,f){
  const q=h119Norm(f.q),hay=h119Norm(x.slice(1,8).join(' ')),brand=h119Norm(f.brand);
  return (!q||q.split(' ').every(w=>hay.includes(w)))&&(!brand||h119Norm(x[1]).includes(brand))&&
    h119FamilyMatch(x[4],f.family)&&(!f.subfamily||x[4]===f.subfamily)&&(!f.tier||smartTier(x)===f.tier)&&(!f.season||x[6]===f.season)&&(!f.strength||x[3]===f.strength)&&
    (!f.occasion||hdTerms(x[7]).includes(f.occasion))&&(!f.note||hpAllIds(x).includes(f.note))&&(!f.category||smartCats(x).includes(f.category))&&(!f.country||x[9]===f.country);
}
function h119FrResults(tab){
  const f=h119FrState(tab),rows=h119FrBaseList(tab).filter(x=>h119FrMatches(x,f));
  if(f.sort!=='match')rows.sort((a,b)=>{const p=smartUnitPrice(a),q=smartUnitPrice(b);return p===null?q===null?0:1:q===null?-1:f.sort==='high'?q-p:p-q});
  return '<div class="h119-fr-result-head"><b>'+rows.length+' إصدار</b><small>عرض '+Math.min(rows.length,f.limit)+' من '+rows.length+'</small></div><div class="fc-grid h119-fr-grid">'+rows.slice(0,f.limit).map(x=>'<button class="fc-card" data-h119-fr-id="'+h119E(x[0])+'">'+catalogPhoto(x)+'<div class="fc-card-copy"><small>'+h119E(x[1])+'</small><b dir="auto">'+h119E(x[2])+'</b><span>'+h119E(x[3]+' · '+x[4])+'</span><span class="h119-fr-tier">'+h119E(smartTier(x)==='غير محددة'?'السعر أو الحجم غير موثق':smartTier(x))+'</span><small>'+h119E(scentPrice(x).replace(/ \(نطاق من سعر مرجعي.*\)$/,''))+'</small></div></button>').join('')+'</div>'+(rows.length?'':'<p class="h119-empty">مفيش عطور مطابقة. جرّب فلتر أوسع.</p>')+(rows.length>f.limit?'<button class="h119-more" data-h119-fr-more>عرض '+Math.min(24,rows.length-f.limit)+' عطر كمان ‹</button>':'');
}
function h119Options(label,values,key,value){
  const arr=values.map(v=>Array.isArray(v)?v:[v,v]);
  return '<label>'+h119E(label)+'<select data-h119-fr-filter="'+key+'" aria-label="'+h119E(label)+'"><option value="">الكل</option>'+arr.map(([v,l])=>'<option value="'+h119E(v)+'" '+(v===value?'selected':'')+'>'+h119E(l)+'</option>').join('')+'</select></label>';
}
function h119FrSubOptions(base,f){
  if(!f.family)return '<label hidden></label>';
  const sub=[...new Set(base.filter(x=>h119FamilyMatch(x[4],f.family)).map(x=>x[4]).filter(Boolean))].sort();
  return h119Options('الطابع الفرعي (اختياري)',sub,'subfamily',f.subfamily);
}
function h119FrCatalog(tab){
  const base=h119FrBaseList(tab),f=h119FrState(tab),uniq=i=>[...new Set(base.map(x=>x[i]).filter(Boolean))].sort();
  const documented=base.filter(x=>smartUnitPrice(x)!==null).length,unknown=base.length-documented;
  const details=catalogOpen&&scentAll().find(x=>x[0]===catalogOpen);
  if(details){
    return '<div class="h119-fr-detail"><button class="scent-back" data-scent="home">‹ عالم العطور</button><div class="h119-fr-detail-caption">'+h119E(h119FrTabs[tab])+'</div>'+catalogDetail(details).replace('data-fc-back','data-h119-fr-back').replace('← الموسوعة','‹ رجوع لنتائج البحث')+'</div>';
  }
  return '<section class="h119-fr-catalog"><button class="scent-back" data-scent="home">‹ عالم العطور</button><h2>'+h119E(h119FrTabs[tab])+'</h2><div class="h119-fr-stats"><span>'+base.length+' إصدار</span><span>'+documented+' سعر وحجم موثق</span><span>'+unknown+' بدون تصنيف سعري</span></div><details class="h119-price-info"><summary>إزاي بنحدد الفئة السعرية؟</summary><p>التصنيف بسعر مرجعي محسوب لكل 100 مل للمقارنة: اقتصادية أقل من 150، متوسطة من 150 لأقل من 350، راقية من 350 إلى 700، وفاخرة فوق 700 ريال. ده مش سعر زجاجة 100 مل الفعلي. لو السعر أو الحجم مش موثق مش بنخمّن التصنيف.</p></details><div class="h119-fr-search"><input type="search" id="h119FrSearch" placeholder="ابحث عن العطر أو الدار أو النوتة" value="'+h119E(f.q)+'" aria-label="ابحث في العطور"><button data-h119-fr-reset aria-label="مسح الفلاتر">إعادة ضبط</button></div><div class="h119-fr-primary">'+h119Options('العيلة العطرية',h119FrFamilies.map(x=>x.slice(0,2)).concat([['unknown','غير موثقة']]),'family',f.family)+h119Options('الفئة السعرية',smartTiers.map(t=>[t,t==='غير محددة'?'سعر أو حجم غير موثق':t]),'tier',f.tier)+'</div><div id="h119FrSub">'+h119FrSubOptions(base,f)+'</div><details class="h119-fr-morefilters" '+(f.opened?'open':'')+'><summary>فلاتر إضافية</summary><div class="h119-fr-fields"><label>الدار<input type="search" data-h119-fr-filter="brand" list="h119Brands" placeholder="اكتب اسم الدار" value="'+h119E(f.brand)+'"><datalist id="h119Brands">'+uniq(1).map(v=>'<option value="'+h119E(v)+'"></option>').join('')+'</datalist></label>'+h119Options('الجو',uniq(6),'season',f.season)+h119Options('التركيز',uniq(3),'strength',f.strength)+h119Options('المناسبة',[...new Set(base.flatMap(x=>hdTerms(x[7])))].sort(),'occasion',f.occasion)+h119Options('النوتة',scentNotes.map(n=>[hpId(n[0]),n[0]+' · '+n[1]]),'note',f.note)+h119Options('نوع الدار',smartCategories,'category',f.category)+(tab==='local'?h119Options('الدولة',uniq(9),'country',f.country):'')+h119Options('الترتيب',[['low','السعر الأقل / 100 مل'],['high','السعر الأعلى / 100 مل']],'sort',f.sort)+'</div></details><div id="h119FrResults">'+h119FrResults(tab)+'</div></section>';
}
const h119ScentPageBase=scentPage;
scentPage=function(){return h119FrTabs[scentTab]?h119FrCatalog(scentTab):h119ScentPageBase()};
const h119ScentBindBase=scentBind;
scentBind=function(){
  h119ScentBindBase();
  if(page!==5||!h119FrTabs[scentTab])return;
  const root=app.querySelector('.h119-fr-catalog'),q=root?.querySelector('#h119FrSearch');if(!root||!q)return;
  const tab=scentTab,f=h119FrState(tab),paint=()=>{if(root.isConnected)root.querySelector('#h119FrResults').innerHTML=h119FrResults(tab)};
  q.oninput=()=>{f.q=q.value;f.limit=24;paint()};
  root.addEventListener('input',e=>{if(e.target.dataset.h119FrFilter==='brand'){f.brand=e.target.value;f.limit=24;paint()}});
  root.addEventListener('change',e=>{
    const k=e.target.dataset.h119FrFilter;if(!k||k==='brand')return;f[k]=e.target.value;f.limit=24;
    if(k==='family'){f.subfamily='';root.querySelector('#h119FrSub').innerHTML=h119FrSubOptions(h119FrBaseList(tab),f)}
    paint();
  });
  const fold=root.querySelector('.h119-fr-morefilters');fold?.addEventListener('toggle',()=>{f.opened=fold.open});
};
scentHome=function(){
  const list=scentAll(),count=list.filter(x=>smartUnitPrice(x)!==null).length;
  const groups=[['اتعلّم',['learn','culture','notes','families']],['اكتشف العطور',['all2','global','local','affordable','luxury2']],['قارن واختار',['compare','alternatives','explorer','finder']],['عالمي العطري',['collection','profile','journal2','analyze','yearwardrobe']]];
  const names={all2:'كل العطور',luxury2:'الفاخرة · سعر موثق',journal2:'سجل تجاربي',affordable:'العالمية الاقتصادية والمتوسطة',global:'العالمية',local:'العربية والمحلية'};
  return '<section class="hd-card h119-scent-hero"><div class="fragrance-home">'+scentIcon()+'<div><h2>عالم العطور</h2><p>'+list.length+' إصدار · '+count+' سعر وحجم موثق</p></div></div><div class="h119-progress-line"><small>أكاديمية العطور</small><span>'+scentDone.length+' / '+scentLessons.length+' درس</span></div><div class="h119-progress-track"><i style="width:'+Math.min(100,100*scentDone.length/scentLessons.length)+'%"></i></div></section>'+groups.map(([title,keys])=>'<section class="h119-scent-group"><h3>'+title+'</h3><div class="h119-scent-grid">'+keys.map(k=>{const original=hdScentExtra[k]||scentSections.find(x=>x[0]===k)?.slice(1,3)||[k,''];const count=hdCountScent(k);return '<button data-scent="'+k+'"><div><b>'+h119E(names[k]||original[0])+'</b><small>'+h119E(original[1]||'')+'</small></div><span>'+(count===''?'‹':h119E(count)+' ‹')+'</span></button>'}).join('')+'</div></section>').join('');
};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!h119FrTabs[scentTab]||page!==5)return;const d=b.dataset;
  if(!Object.keys(d).some(k=>['h119FrId','h119FrBack','h119FrReset','h119FrMore'].includes(k)))return;
  e.stopImmediatePropagation();const f=h119FrState(scentTab);
  if('h119FrId'in d){f.scroll=window.scrollY;catalogOpen=d.h119FrId;render();window.scrollTo(0,0);return}
  if('h119FrBack'in d){catalogOpen='';render();requestAnimationFrame(()=>window.scrollTo(0,f.scroll||0));return}
  if('h119FrReset'in d){h119FrStates[scentTab]=h119FrBlank();catalogOpen='';render();window.scrollTo(0,0);return}
  if('h119FrMore'in d){f.limit+=24;const p=app.querySelector('#h119FrResults');if(p)p.innerHTML=h119FrResults(scentTab)}
},true);

/* HENDAM Signature integration — editorial category covers, not product substitutions. */
const hSigCats={'العطور':'fragrance','القطع العلوية':'tops','الجواكت والمعاطف':'outerwear','البناطيل':'bottoms','الأحذية':'footwear','الساعات':'watches','الإكسسوارات':'accessories','البدل':'suits'};
const hSigSchools=new Set(['athleisure','beach-resort','business-casual','casual','classic','evening-style','formal','minimalist','old-money','smart-casual','streetwear','summer-style','winter-style','workwear-denim']);
function hSigImage(src,alt=''){const im=document.createElement('img');im.className='hsig-image';im.src='./'+src;im.alt=alt;im.loading='lazy';im.decoding='async';return im}
const hSigTilesBase=tiles;
tiles=function(list){const h=document.createElement('div');h.innerHTML=hSigTilesBase(list);h.querySelectorAll('.hd-category[data-category]').forEach(b=>{const key=hSigCats[b.dataset.category],art=b.querySelector('.hd-cat-visual');if(!key||!art)return;const count=art.querySelector('.hd-cat-count');art.replaceChildren(hSigImage('category-'+key+'.webp'));if(count)art.append(count);art.classList.add('hsig-cover')});return h.innerHTML};
const hSigSchoolBase=h119SchoolCard;
h119SchoolCard=function(s){const h=document.createElement('div');h.innerHTML=hSigSchoolBase(s);const art=h.querySelector('.h119-school-pics');if(art&&hSigSchools.has(s.slug)){art.replaceChildren(hSigImage('school-'+s.slug+'.webp'));art.classList.add('hsig-cover')}return h.innerHTML};
const hSigStudioBase=studio;
studio=function(){const h=document.createElement('div');h.innerHTML=hSigStudioBase();for(const [sel,file] of [['[data-hb-menu]','hero-tops.webp'],['[data-he="schools"]','school-old-money.webp'],['[data-he="accessories"]','category-accessories.webp'],['[data-h109-inspiration]','school-smart-casual.webp']]){const art=h.querySelector(sel+' .hq-art');if(art){art.replaceChildren(hSigImage(file));art.classList.add('hsig-cover')}}return h.innerHTML};
const hSigScentBase=scentHome;
scentHome=function(){const h=document.createElement('div');h.innerHTML=hSigScentBase();const hero=h.querySelector('.h119-scent-hero');if(hero){const art=document.createElement('div');art.className='hsig-cover hsig-scent-cover';art.append(hSigImage('category-fragrance.webp'));hero.prepend(art)}return h.innerHTML};
const hSigStyle=document.createElement('style');hSigStyle.textContent=`
#app .hsig-cover{position:relative;display:block!important;overflow:hidden;background:#162334!important;padding:0!important;isolation:isolate}
#app .hsig-cover>.hsig-image{display:block;width:100%!important;height:100%!important;aspect-ratio:auto!important;object-fit:cover!important;object-position:center!important;margin:0!important;border-radius:0!important;transform:none!important}
#app .hd-cat-visual.hsig-cover,#app .hq-art.hsig-cover{aspect-ratio:1.15!important;height:auto!important;max-height:none!important}
#app .h119-school-pics.hsig-cover{aspect-ratio:4/5}
#app .hsig-scent-cover{aspect-ratio:1.7;max-height:220px;border-radius:10px;margin:0 0 10px}
#app .hd-category:has(.hsig-cover),#app .h119-school-card:has(.hsig-cover),#app .hq-tile:has(.hsig-cover){border-radius:12px!important;box-shadow:0 4px 14px #0002;overflow:hidden}
`;document.head.append(hSigStyle);

/* Signature product-card previews. Exact catalogue IDs; original detail and outfit photos retained. */
const hSigGarmentMap=Object.freeze({"1":"tops-tshirt","3":"tops-polo","6":"tops-shirt","20":"tops-knitwear","23":"tops-sweatshirt","24":"tops-hoodie","101":"outerwear-blazer","106":"outerwear-overcoat","108":"outerwear-trench-coat","111":"outerwear-bomber","113":"outerwear-denim-jacket","117":"outerwear-leather-jacket","201":"bottoms-dress-trousers","206":"bottoms-chinos","211":"bottoms-jeans","214":"bottoms-cargo","215":"bottoms-joggers","220":"bottoms-swim-shorts","301":"footwear-oxford","302":"footwear-derby","305":"footwear-double-monk","309":"footwear-horsebit-loafer","312":"footwear-chelsea","318":"footwear-sneakers","401":"watch-dress","402":"watch-chronograph","403":"watch-diver","405":"watch-pilot","407":"watch-minimalist","409":"watch-sport","501":"accessory-belts","507":"accessory-ties","510":"accessory-pocket-squares","514":"accessory-sunglasses","518":"accessory-wallets","520":"accessory-bags","601":"suit-single-breasted","602":"suit-double-breasted","603":"suit-three-piece","604":"suit-linen","605":"suit-business","606":"suit-tuxedo"});
const hSigGarmentBase=hdGarmentCard;
hdGarmentCard=function(t){
 const h=document.createElement('div');h.innerHTML=hSigGarmentBase(t);
 const card=h.firstElementChild,art=card?.querySelector('.hd-garment-photo');
 if(!card||!art)return h.innerHTML;
 card.classList.add('hsig-garment');
 const file=hSigGarmentMap[Number(t.id)];
 if(file){art.replaceChildren(hSigImage(file+'.webp',t.ar));art.classList.add('hsig-cover','hsig-product-cover')}
 return h.innerHTML;
};
const hSigProductStyle=document.createElement('style');
hSigProductStyle.textContent=`
#app .hsig-garment,#itemDialog .hsig-garment{border-radius:12px!important;overflow:hidden;border:1px solid rgba(197,160,89,.38)!important;padding:0!important;min-width:0;box-shadow:0 3px 12px #0002}
#app .hsig-garment .hd-garment-photo,#itemDialog .hsig-garment .hd-garment-photo{width:100%;aspect-ratio:1;min-height:0!important;height:auto!important;overflow:hidden}
#app .hsig-product-cover>img,#itemDialog .hsig-product-cover>img{display:block;width:100%!important;height:100%!important;object-fit:contain!important;object-position:center!important;transform:none!important;max-height:none!important;margin:0!important;border-radius:0!important;background:#162334}
#app .hsig-garment .hd-garment-caption,#itemDialog .hsig-garment .hd-garment-caption{padding:8px!important;min-width:0;overflow-wrap:anywhere;gap:3px}
#app .hsig-garment:focus-visible,#itemDialog .hsig-garment:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
`;document.head.append(hSigProductStyle);

/* v123: respect portrait editorial artwork; no destructive image cropping. */
const hSigFitStyle=document.createElement('style');
hSigFitStyle.textContent=`
#app .hd-cat-visual.hsig-cover,#app .hq-art.hsig-cover,#app .h119-school-pics.hsig-cover,#app .hsig-product-cover,#itemDialog .hsig-product-cover{aspect-ratio:2/3!important;height:auto!important;max-height:none!important;min-height:0!important;width:100%!important}
#app .hsig-cover>.hsig-image,#itemDialog .hsig-cover>.hsig-image{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:contain!important;object-position:center!important;box-sizing:border-box!important;padding:0!important}
#app .hsig-scent-cover{aspect-ratio:2/3!important;width:min(100%,240px)!important;max-height:none!important;margin:0 auto 10px!important}
#app .hn-banner{height:auto!important;aspect-ratio:2.1!important;min-height:0!important;max-height:none!important;background:var(--surface)!important}
#app .hn-banner img{display:block;width:100%!important;height:100%!important;object-fit:contain!important;object-position:center!important}
#app .hq-tile:has(.hsig-cover),#app .hd-category:has(.hsig-cover){align-self:stretch}
`;document.head.append(hSigFitStyle);

/* v124 Signature banners and compact editorial cards */
for(const key of ['library','outfits','colors','academy'])hnCovers[key]='signature-banner-'+key+'.webp';
hnBanner=function(key,title){return '<figure class="hn-banner hsig-wide" aria-label="'+heEsc(title)+'"><img class="hn-cover" src="./signature-banner-'+key+'.webp" alt="" width="1440" height="810" decoding="async"></figure>'};
const hSig124Home=home;
home=function(){const h=document.createElement('div');h.innerHTML=hSig124Home();const existing=h.querySelector('.hn-banner');if(existing)existing.outerHTML=hnBanner('home','هندام');else h.insertAdjacentHTML('afterbegin',hnBanner('home','هندام'));return h.innerHTML};
const hSig124Academy=academy;
academy=function(){const h=document.createElement('div');h.innerHTML=hSig124Academy();const existing=h.querySelector('.hn-banner');if(existing)existing.outerHTML=hnBanner('academy','أكاديمية الأناقة');else h.insertAdjacentHTML('afterbegin',hnBanner('academy','أكاديمية الأناقة'));return h.innerHTML};
const hSig124Style=document.createElement('style');
hSig124Style.textContent=`
#app .hn-banner.hsig-wide{aspect-ratio:16/9!important;width:100%!important;height:auto!important;margin:0 0 10px!important;overflow:hidden;border-radius:12px!important}
#app .hn-banner.hsig-wide>img{width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important}
#app .hd-cat-visual.hsig-cover,#app .hq-art.hsig-cover,#app .h119-school-pics.hsig-cover,#app .hsig-product-cover,#itemDialog .hsig-product-cover{aspect-ratio:3/4!important}
#app .hsig-cover>.hsig-image,#itemDialog .hsig-cover>.hsig-image{object-fit:contain!important;background:#111b29!important}
#app .hd-category:has(.hsig-cover),#app .hq-tile:has(.hsig-cover),#app .h119-school-card:has(.hsig-cover){border-color:rgba(197,160,89,.28)!important;border-radius:12px!important}
#app .hd-cat-count.ho-count{font-size:10px!important;padding:2px 5px!important;top:5px!important;left:5px!important}
#app .hd-cat-caption,#app .hq-copy{padding:7px 9px!important;min-height:48px!important}
#app .hd-category-copy b,#app .hq-copy b{font-size:14px!important;font-weight:600!important}
`;document.head.append(hSig124Style);

/* v125: consistent library cards and reliable editorial lesson image. */
const hSig125Home=home;
home=function(){const h=document.createElement('div');h.innerHTML=hSig125Home();const art=h.querySelector('.hk-example-art');if(art){art.replaceChildren(hSigImage('signature-banner-colors.webp','خامات وألوان محايدة دافئة'));art.classList.add('hsig-lesson-art')}return h.innerHTML};
const hSig125Style=document.createElement('style');
hSig125Style.textContent=`
#app .hd-library-grid .hsig-garment,.hd-item-related .hsig-garment{display:flex!important;flex-direction:column!important;justify-content:flex-start!important;align-items:stretch!important;gap:0!important}
#app .hd-library-grid .hsig-garment .hd-garment-photo,.hd-item-related .hsig-garment .hd-garment-photo{position:relative!important;aspect-ratio:3/4!important;width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;flex:none!important;overflow:hidden!important;border-radius:0!important}
#app .hd-library-grid .hsig-garment .hd-garment-photo:not(.hsig-cover),.hd-item-related .hsig-garment .hd-garment-photo:not(.hsig-cover){background:#f8f2e6!important}
#app .hd-library-grid .hsig-garment .hd-garment-photo:not(.hsig-cover) img,.hd-item-related .hsig-garment .hd-garment-photo:not(.hsig-cover) img{width:100%!important;height:100%!important;max-height:none!important;object-fit:contain!important;transform:none!important;aspect-ratio:auto!important}
#app .hd-library-grid .hsig-garment .hd-garment-caption,.hd-item-related .hsig-garment .hd-garment-caption{flex:1;display:flex!important;flex-direction:column!important;justify-content:flex-start!important;gap:4px!important;min-height:88px!important;box-sizing:border-box!important}
#app .hsig-lesson-art{position:relative;min-height:130px;overflow:hidden;background:#162334!important}
#app .hsig-lesson-art>img{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:cover!important;aspect-ratio:auto!important}
#app .hk-intro h2,#app .hk-cover-copy b,#app .hk-example-copy b{color:var(--gold)!important}
#app .hk-home{gap:9px!important}
`;document.head.append(hSig125Style);

/* v126: dedicated Signature educational imagery */
const hSig126Colors=hdEducationColors;
hdEducationColors=function(){const h=document.createElement('div');h.innerHTML=hSig126Colors();for(const [sel,file] of [['[data-hw-guide]','signature-color-basics.webp'],['[data-h116-shades]','signature-color-shades.webp'],['[data-h116-texture]','signature-fabric-mixing.webp']]){const art=h.querySelector(sel+' .h116-art');if(art){art.replaceChildren(hSigImage(file));art.classList.add('hsig-education-art')}}return h.innerHTML};
const hSig126Studio=studio;
studio=function(){const h=document.createElement('div');h.innerHTML=hSig126Studio();const art=h.querySelector('[data-he="accessories"] .hq-art');if(art){art.replaceChildren(hSigImage('signature-finishing-touches.webp'));art.classList.remove('hsig-cover');art.classList.add('hsig-finishing-art')}return h.innerHTML};
const hSig126Style=document.createElement('style');
hSig126Style.textContent=`
#app .h116-art.hsig-education-art,#app .hq-art.hsig-finishing-art{position:relative!important;overflow:hidden!important;padding:0!important;background:#111b29!important;min-width:0!important}
#app .h116-art.hsig-education-art>img,#app .hq-art.hsig-finishing-art>img{display:block!important;width:100%!important;height:100%!important;object-fit:contain!important;object-position:center!important;max-height:none!important;transform:none!important;margin:0!important}
#app .h116-art.hsig-education-art{aspect-ratio:3/2!important;height:auto!important;align-self:center!important}
#app .hq-art.hsig-finishing-art{aspect-ratio:3/4!important;height:auto!important;max-height:none!important;display:grid!important;place-items:center}
#app .hq-art.hsig-finishing-art>img{position:absolute!important;inset:0!important}
`;document.head.append(hSig126Style);

/* v127: improve existing artwork presentation without replacing image files. */
const hSig127Style=document.createElement('style');
hSig127Style.textContent=`
#app .hd-cat-visual.hsig-cover,#app .hq-art.hsig-cover{aspect-ratio:3/4!important;border-radius:10px 10px 0 0!important}
#app .hd-cat-visual.hsig-cover>.hsig-image,#app .hq-art.hsig-cover>.hsig-image{object-fit:cover!important;object-position:center 43%!important}
#app .hd-cat-visual.hsig-cover>.hsig-image[src$="category-tops.webp"],#app .hd-cat-visual.hsig-cover>.hsig-image[src$="category-outerwear.webp"],#app .hd-cat-visual.hsig-cover>.hsig-image[src$="category-bottoms.webp"],#app .hsig-product-cover>.hsig-image[src$="tops-tshirt.webp"],#app .hsig-product-cover>.hsig-image[src$="tops-polo.webp"],#app .hsig-product-cover>.hsig-image[src$="tops-shirt.webp"]{object-fit:cover!important;object-position:center 30%!important}
#app .hq-grid>.hq-tile[data-he="accessories"]{grid-column:1/-1!important}
#app .hq-grid>.hq-tile[data-h109-inspiration]{grid-column:1/-1!important}
#app .hq-grid>.hq-tile[data-he="accessories"] .hsig-finishing-art{aspect-ratio:3/2!important;width:100%!important;height:auto!important;max-height:none!important}
#app .hq-grid>.hq-tile[data-he="accessories"] .hsig-finishing-art>img{object-fit:contain!important}
#app .hq-grid>.hq-tile[data-h109-inspiration]{display:grid!important;grid-template-columns:38% minmax(0,1fr)!important;grid-template-rows:auto!important;align-items:center!important}
#app .hq-grid>.hq-tile[data-h109-inspiration] .hq-art{aspect-ratio:4/3!important;border-radius:0!important}
#app .hq-grid>.hq-tile[data-h109-inspiration] .hq-art>img{object-position:center 25%!important}
#app .hd-category,#app .hq-tile{border-color:rgba(197,160,89,.25)!important;overflow:hidden}
#app .hd-cat-caption,#app .hq-copy{min-height:46px!important;padding:7px 9px!important}
`;document.head.append(hSig127Style);

/* v128: compact, balanced outfits landing page; preserve all navigation. */
const hSig128Style=document.createElement('style');
hSig128Style.textContent=`
#app .hq-menu{gap:8px!important}
#app .hq-menu>.hn-banner.hsig-wide{margin-bottom:4px!important}
#app .hq-menu>.he-heading{margin:4px 0 0!important}
#app .hq-menu>.hd-muted{margin:2px 0 5px!important}
#app .hq-menu .hq-grid{gap:8px!important;grid-template-columns:repeat(2,minmax(0,1fr))!important}
#app .hq-grid>.hq-tile:not([data-he="accessories"]):not([data-h109-inspiration]) .hq-art.hsig-cover{aspect-ratio:4/3!important}
#app .hq-grid>.hq-tile:not([data-he="accessories"]):not([data-h109-inspiration]) .hq-art.hsig-cover>img{object-position:center 23%!important}
#app .hq-grid>.hq-tile[data-he="accessories"],#app .hq-grid>.hq-tile[data-h109-inspiration]{grid-column:1/-1!important;display:grid!important;grid-template-columns:43% minmax(0,1fr)!important;grid-template-rows:auto!important;align-items:stretch!important;gap:0!important}
#app .hq-grid>.hq-tile[data-he="accessories"] .hsig-finishing-art,#app .hq-grid>.hq-tile[data-h109-inspiration] .hq-art{aspect-ratio:3/2!important;height:auto!important;width:100%!important;min-height:0!important;border-radius:0!important}
#app .hq-grid>.hq-tile[data-he="accessories"] .hsig-finishing-art>img{object-fit:contain!important}
#app .hq-grid>.hq-tile[data-h109-inspiration] .hq-art>img{object-fit:cover!important;object-position:center 20%!important}
#app .hq-grid>.hq-tile[data-he="accessories"] .hq-copy,#app .hq-grid>.hq-tile[data-h109-inspiration] .hq-copy{justify-content:center!important;min-width:0!important;padding:8px 10px 8px 22px!important;text-align:start}
#app .hq-grid>.hq-tile[data-he="accessories"] .hq-copy i,#app .hq-grid>.hq-tile[data-h109-inspiration] .hq-copy i{top:50%!important;transform:translateY(-50%)}
`;document.head.append(hSig128Style);

/* v129: clean replacement outfit artwork, compact square previews. */
const hSig129Studio=studio;
studio=function(){const h=document.createElement('div');h.innerHTML=hSig129Studio();for(const im of h.querySelectorAll('.hq-grid .hq-art img')){const src=im.getAttribute('src');if(src&&/\b(hero-tops|school-old-money|school-smart-casual|signature-finishing-touches)\.webp$/.test(src))im.setAttribute('src',src+'?v=129')}return h.innerHTML};
const hSig129School=h119SchoolCard;
h119SchoolCard=function(s){const h=document.createElement('div');h.innerHTML=hSig129School(s);for(const im of h.querySelectorAll('img.hsig-image')){const src=im.getAttribute('src');if(src&&/school-(old-money|smart-casual)\.webp$/.test(src))im.setAttribute('src',src+'?v=129')}return h.innerHTML};
const hSig129Style=document.createElement('style');
hSig129Style.textContent=`
#app .hq-menu>.hn-banner.hsig-wide{aspect-ratio:2.08!important}
#app .hq-menu>.hn-banner.hsig-wide>img{object-position:center 56%!important}
#app .hq-grid>.hq-tile:not([data-he="accessories"]):not([data-h109-inspiration]) .hq-art.hsig-cover{aspect-ratio:1!important;border-radius:0!important;background:#111b29!important}
#app .hq-grid>.hq-tile:not([data-he="accessories"]):not([data-h109-inspiration]) .hq-art.hsig-cover>img{object-fit:cover!important;object-position:center 42%!important}
#app .hq-grid>.hq-tile[data-he="schools"] .hq-art.hsig-cover>img{object-position:center top!important}
#app .hq-grid>.hq-tile[data-h109-inspiration] .hq-art>img{object-position:center!important}
#app .hq-grid>.hq-tile{border-radius:11px!important;overflow:hidden!important}
`;document.head.append(hSig129Style);

/* v130: clean library category artwork, native 3:4 aspect ratio. */
const hSig130Image=hSigImage;
hSigImage=function(src,alt=''){return hSig130Image(/^category-(accessories|bottoms|footwear|fragrance|outerwear|suits|tops|watches)\.webp$/.test(src)?src+'?v=130':src,alt)};
const hSig130Style=document.createElement('style');
hSig130Style.textContent=`
#app .hd-category .hd-cat-visual.hsig-cover{aspect-ratio:3/4!important;width:100%!important;height:auto!important;max-height:none!important;border-radius:0!important;padding:0!important}
#app .hd-category .hd-cat-visual.hsig-cover>.hsig-image{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center!important;transform:none!important;border-radius:0!important;padding:0!important}
#app .hd-category:has(.hsig-cover){border-radius:11px!important;overflow:hidden!important;border:1px solid rgba(197,160,89,.28)!important}
#app .hd-category .hd-cat-count{z-index:2!important}
`;document.head.append(hSig130Style);

/* v131: first six individual tops, exact catalogue ID mapping. */
const hSig131Tops=Object.freeze({"1":"luxury_white_t_shirt_studio_display.png","2":"premium_navy_t_shirt_with_gold_halo.png","3":"فخامة_القميص_البحري_الداكن.png","4":"luxury_beige_henley_on_marble_podium.png","5":"navy_and_cream_rugby_shirt_display.png","6":"luxury_blue_shirt_display.png"});
const hSig131Garment=hdGarmentCard;
hdGarmentCard=function(t){
 const html=hSig131Garment(t),file=hSig131Tops[Number(t.id)];
 if(!file)return html;
 const h=document.createElement('div');h.innerHTML=html;
 const art=h.querySelector('.hd-garment-photo');
 if(art){art.replaceChildren(hSigImage(encodeURIComponent(file)+'?v=131',t.ar));art.classList.add('hsig-cover','hsig-product-cover','hsig-clean-top')}
 return h.innerHTML;
};
const hSig131Style=document.createElement('style');hSig131Style.textContent=`
#app .hsig-garment .hsig-clean-top,#itemDialog .hsig-garment .hsig-clean-top{position:relative!important;aspect-ratio:3/4!important;width:100%!important;height:auto!important;overflow:hidden!important;border-radius:0!important}
#app .hsig-garment .hsig-clean-top>.hsig-image,#itemDialog .hsig-garment .hsig-clean-top>.hsig-image{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:contain!important;object-position:center!important;padding:0!important;transform:none!important}
`;document.head.append(hSig131Style);

/* v132: six individual shirts, WebP artwork. */
const hSig132Tops=Object.freeze({"7":"signature-tops-07-oxford.webp","8":"signature-tops-08-linen.webp","9":"signature-tops-09-camp-collar.webp","10":"signature-tops-10-chambray.webp","11":"signature-tops-11-denim.webp","12":"signature-tops-12-flannel.webp"});
const hSig132Garment=hdGarmentCard;
hdGarmentCard=function(t){
 const html=hSig132Garment(t),file=hSig132Tops[Number(t.id)];
 if(!file)return html;
 const h=document.createElement('div');h.innerHTML=html;
 const art=h.querySelector('.hd-garment-photo');
 if(art){art.replaceChildren(hSigImage(file+'?v=132',t.ar));art.classList.add('hsig-cover','hsig-product-cover','hsig-clean-top')}
 return h.innerHTML;
};

/* v133: ten individual knitwear images. */
const hSig133Tops=Object.freeze({"13":"signature-tops-13-turtleneck.webp","14":"signature-tops-14-mock-neck.webp","15":"signature-tops-15-crewneck-sweater.webp","16":"signature-tops-16-v-neck-sweater.webp","17":"signature-tops-17-cardigan.webp","18":"signature-tops-18-shawl-cardigan.webp","19":"signature-tops-19-sweater-vest.webp","20":"signature-tops-20-cable-knit.webp","21":"signature-tops-21-knit-polo.webp","22":"signature-tops-22-quarter-zip.webp"});
const hSig133Garment=hdGarmentCard;
hdGarmentCard=function(t){
 const html=hSig133Garment(t),file=hSig133Tops[Number(t.id)];
 if(!file)return html;
 const h=document.createElement('div');h.innerHTML=html;
 const art=h.querySelector('.hd-garment-photo');
 if(art){art.replaceChildren(hSigImage(file+'?v=133',t.ar));art.classList.add('hsig-cover','hsig-product-cover','hsig-clean-top')}
 return h.innerHTML;
};

/* v134: complete tops and begin outerwear. */
const hSig134Map=Object.freeze({"23":"signature-tops-23-sweatshirt.webp","24":"signature-tops-24-hoodie.webp","25":"signature-tops-25-zip-hoodie.webp","106":"signature-outerwear-106-overcoat.webp","108":"signature-outerwear-108-trench.webp","111":"signature-outerwear-111-bomber.webp","113":"signature-outerwear-113-denim-trucker.webp","118":"signature-outerwear-118-cafe-racer.webp","119":"signature-outerwear-119-suede.webp","124":"signature-outerwear-124-field.webp"});
const hSig134Garment=hdGarmentCard;
hdGarmentCard=function(t){
 const html=hSig134Garment(t),file=hSig134Map[Number(t.id)];
 if(!file)return html;
 const h=document.createElement('div');h.innerHTML=html;
 const art=h.querySelector('.hd-garment-photo');
 if(art){art.replaceChildren(hSigImage(file+'?v=134',t.ar));art.classList.add('hsig-cover','hsig-product-cover','hsig-clean-top')}
 return h.innerHTML;
};

/* v135: five individual outerwear images. */
const hSig135Map=Object.freeze({"107":"signature-outerwear-107-peacoat.webp","110":"signature-outerwear-110-duffle.webp","117":"signature-outerwear-117-leather-biker.webp","121":"signature-outerwear-121-puffer.webp","122":"signature-outerwear-122-parka.webp"});
const hSig135Garment=hdGarmentCard;
hdGarmentCard=function(t){
 const html=hSig135Garment(t),file=hSig135Map[Number(t.id)];
 if(!file)return html;
 const h=document.createElement('div');h.innerHTML=html;
 const art=h.querySelector('.hd-garment-photo');
 if(art){art.replaceChildren(hSigImage(file+'?v=135',t.ar));art.classList.add('hsig-cover','hsig-product-cover','hsig-clean-top')}
 return h.innerHTML;
};

/* v136: six classic outerwear images. */
const hSig136Map=Object.freeze({"101":"signature-outerwear-101-blazer.webp","102":"signature-outerwear-102-sport-coat.webp","103":"signature-outerwear-103-boucle.webp","104":"signature-outerwear-104-double-breasted-blazer.webp","105":"signature-outerwear-105-tweed.webp","109":"signature-outerwear-109-chesterfield.webp"});
const hSig136Garment=hdGarmentCard;
hdGarmentCard=function(t){
 const html=hSig136Garment(t),file=hSig136Map[Number(t.id)];
 if(!file)return html;
 const h=document.createElement('div');h.innerHTML=html;
 const art=h.querySelector('.hd-garment-photo');
 if(art){art.replaceChildren(hSigImage(file+'?v=136',t.ar));art.classList.add('hsig-cover','hsig-product-cover','hsig-clean-top')}
 return h.innerHTML;
};

/* v137: complete Signature outerwear. */
const hSig137Map=Object.freeze({"112":"signature-outerwear-112-harrington.webp","114":"signature-outerwear-114-chore.webp","115":"signature-outerwear-115-overshirt.webp","116":"signature-outerwear-116-coach.webp","120":"signature-outerwear-120-shearling.webp","123":"signature-outerwear-123-quilted.webp","125":"signature-outerwear-125-rain.webp"});
const hSig137Garment=hdGarmentCard;
hdGarmentCard=function(t){
 const html=hSig137Garment(t),file=hSig137Map[Number(t.id)];
 if(!file)return html;
 const h=document.createElement('div');h.innerHTML=html;
 const art=h.querySelector('.hd-garment-photo');
 if(art){art.replaceChildren(hSigImage(file+'?v=137',t.ar));art.classList.add('hsig-cover','hsig-product-cover','hsig-clean-top')}
 return h.innerHTML;
};

/* v138: first six Signature trousers. */
const hSig138Map=Object.freeze({"201":"signature-bottoms-201-wool.webp","202":"signature-bottoms-202-flannel.webp","203":"signature-bottoms-203-pleated.webp","204":"signature-bottoms-204-flat-front.webp","205":"signature-bottoms-205-tuxedo.webp","206":"signature-bottoms-206-chinos.webp"});
const hSig138Garment=hdGarmentCard;
hdGarmentCard=function(t){
 const html=hSig138Garment(t),file=hSig138Map[Number(t.id)];
 if(!file)return html;
 const h=document.createElement('div');h.innerHTML=html;
 const art=h.querySelector('.hd-garment-photo');
 if(art){art.replaceChildren(hSigImage(file+'?v=138',t.ar));art.classList.add('hsig-cover','hsig-product-cover','hsig-clean-top')}
 return h.innerHTML;
};

/* v139: six additional Signature trousers. */
const hSig139Map=Object.freeze({"207":"signature-bottoms-207-corduroy.webp","208":"signature-bottoms-208-moleskin.webp","209":"signature-bottoms-209-five-pocket.webp","210":"signature-bottoms-210-drawstring.webp","211":"signature-bottoms-211-dark-wash.webp","212":"signature-bottoms-212-light-wash.webp"});
const hSig139Garment=hdGarmentCard;
hdGarmentCard=function(t){
 const html=hSig139Garment(t),file=hSig139Map[Number(t.id)];
 if(!file)return html;
 const h=document.createElement('div');h.innerHTML=html;
 const art=h.querySelector('.hd-garment-photo');
 if(art){art.replaceChildren(hSigImage(file+'?v=139',t.ar));art.classList.add('hsig-cover','hsig-product-cover','hsig-clean-top')}
 return h.innerHTML;
};

/* v140: complete Signature trousers. */
const hSig140Map=Object.freeze({"213":"signature-bottoms-213-black-jeans.webp","214":"signature-bottoms-214-cargo.webp","215":"signature-bottoms-215-joggers.webp","216":"signature-bottoms-216-linen.webp","217":"signature-bottoms-217-seersucker.webp","218":"signature-bottoms-218-chino-shorts.webp","219":"signature-bottoms-219-linen-shorts.webp","220":"signature-bottoms-220-swim-shorts.webp"});
const hSig140Garment=hdGarmentCard;
hdGarmentCard=function(t){
 const html=hSig140Garment(t),file=hSig140Map[Number(t.id)];
 if(!file)return html;
 const h=document.createElement('div');h.innerHTML=html;
 const art=h.querySelector('.hd-garment-photo');
 if(art){art.replaceChildren(hSigImage(file+'?v=140',t.ar));art.classList.add('hsig-cover','hsig-product-cover','hsig-clean-top')}
 return h.innerHTML;
};

/* v141, v164, v165 and v166: Signature footwear, watches, accessories and tailoring; preserve earlier image cache keys. */
const hSig141Map=Object.freeze({"301":"signature-footwear-301-oxford.webp","302":"signature-footwear-302-derby.webp","303":"signature-footwear-303-brogues.webp","304":"signature-footwear-304-single-monk.webp","305":"signature-footwear-305-double-monk.webp","307":"signature-footwear-307-penny-loafer.webp","308":"signature-footwear-308-tassel-loafer.webp","309":"signature-footwear-309-horsebit-loafer.webp","311":"signature-footwear-311-driving-moccasin.webp","312":"signature-footwear-312-chelsea.webp","314":"signature-footwear-314-desert.webp","318":"signature-footwear-318-leather-sneakers.webp","322":"signature-footwear-322-boat-shoes.webp"});
const hSig164FootwearMap=Object.freeze({"306":"signature-footwear-306-patent-oxford.webp","310":"signature-footwear-310-suede-loafer.webp","313":"signature-footwear-313-chukka.webp","315":"signature-footwear-315-dress-boots.webp","316":"signature-footwear-316-service-boots.webp","317":"signature-footwear-317-combat-boots.webp","319":"signature-footwear-319-retro-sneakers.webp","320":"signature-footwear-320-canvas-sneakers.webp","321":"signature-footwear-321-running-shoes.webp","323":"signature-footwear-323-espadrilles.webp","324":"signature-footwear-324-leather-sandals.webp","325":"signature-footwear-325-fisherman-sandals.webp"});
const hSig165WatchMap=Object.freeze({"401":"signature-watches-401-dress-watch.webp","402":"signature-watches-402-chronograph.webp","403":"signature-watches-403-diver-watch.webp","404":"signature-watches-404-field-watch.webp","405":"signature-watches-405-pilot-watch.webp","406":"signature-watches-406-gmt-watch.webp","407":"signature-watches-407-minimalist-watch.webp","408":"signature-watches-408-digital-watch.webp","409":"signature-watches-409-sports-watch.webp","410":"signature-watches-410-smartwatch.webp","411":"signature-watches-411-leather-strap.webp","412":"signature-watches-412-metal-bracelet.webp","413":"signature-watches-413-nato-strap.webp","414":"signature-watches-414-rubber-strap.webp","415":"signature-watches-415-mesh-bracelet.webp"});
const hSig166AccessoryTailoringMap=Object.freeze({"501":"signature-accessories-501-dress-belt.webp","502":"signature-accessories-502-casual-leather-belt.webp","503":"signature-accessories-503-suede-belt.webp","504":"signature-accessories-504-braided-belt.webp","505":"signature-accessories-505-reversible-belt.webp","506":"signature-accessories-506-webbing-belt.webp","507":"signature-accessories-507-silk-tie.webp","508":"signature-accessories-508-knit-tie.webp","509":"signature-accessories-509-bow-tie.webp","510":"signature-accessories-510-pocket-square.webp","511":"signature-accessories-511-cufflinks.webp","512":"signature-accessories-512-tie-bar.webp","513":"signature-accessories-513-suspenders.webp","514":"signature-accessories-514-aviator-sunglasses.webp","515":"signature-accessories-515-wayfarer-sunglasses.webp","516":"signature-accessories-516-clubmaster-sunglasses.webp","517":"signature-accessories-517-round-sunglasses.webp","518":"signature-accessories-518-bifold-wallet.webp","519":"signature-accessories-519-cardholder.webp","520":"signature-accessories-520-leather-briefcase.webp","521":"signature-accessories-521-leather-weekender.webp","522":"signature-accessories-522-wool-scarf.webp","523":"signature-accessories-523-leather-gloves.webp","524":"signature-accessories-524-baseball-cap.webp","525":"signature-accessories-525-beanie.webp","601":"signature-tailoring-601-single-breasted-suit.webp","602":"signature-tailoring-602-double-breasted-suit.webp","603":"signature-tailoring-603-three-piece-suit.webp","604":"signature-tailoring-604-linen-suit.webp","605":"signature-tailoring-605-business-suit.webp","606":"signature-tailoring-606-tuxedo.webp","607":"signature-tailoring-607-dinner-jacket.webp","608":"signature-tailoring-608-tailcoat.webp","609":"signature-tailoring-609-morning-coat.webp","610":"signature-tailoring-610-classic-fit.webp","611":"signature-tailoring-611-slim-fit.webp","612":"signature-tailoring-612-modern-fit.webp","613":"signature-tailoring-613-notch-lapel.webp","614":"signature-tailoring-614-peak-lapel.webp","615":"signature-tailoring-615-shawl-lapel.webp"});
// v168: resolve detail photos from the same versioned maps as the 150 product cards.
const hSig168DetailBatches=[[131,hSig131Tops],[132,hSig132Tops],[133,hSig133Tops],[134,hSig134Map],[135,hSig135Map],[136,hSig136Map],[137,hSig137Map],[138,hSig138Map],[139,hSig139Map],[140,hSig140Map],[141,hSig141Map],[164,hSig164FootwearMap],[165,hSig165WatchMap],[166,hSig166AccessoryTailoringMap]];
const hSig167DetailPhoto=hdPhoto;
hdPhoto=function(t,detail=false){
 if(detail){
  const id=Number(t.id);
  for(const [version,map] of hSig168DetailBatches){
   const file=map[id];
   if(file){
    const src='./'+(version===131?encodeURIComponent(file):file)+'?v='+version;
    return '<img class="product-photo detail-photo" style="transform:none" src="'+hdEsc(src)+'" alt="'+hdEsc(t.en)+' — صورة تعليمية مرجعية" loading="lazy" decoding="async">';
   }
  }
 }
 return hSig167DetailPhoto(t,detail);
};
const hSig141Garment=hdGarmentCard;
hdGarmentCard=function(t){
 const html=hSig141Garment(t),id=Number(t.id),latestFile=hSig166AccessoryTailoringMap[id],watchFile=hSig165WatchMap[id],newFile=hSig164FootwearMap[id],file=latestFile||watchFile||newFile||hSig141Map[id];
 if(!file)return html;
 const h=document.createElement('div');h.innerHTML=html;
 const art=h.querySelector('.hd-garment-photo');
 if(art){art.replaceChildren(hSigImage(file+(latestFile?'?v=166':watchFile?'?v=165':newFile?'?v=164':'?v=141'),t.ar));art.classList.add('hsig-cover','hsig-product-cover','hsig-clean-top')}
 return h.innerHTML;
};

/* v142: educational depth, no new navigation or quizzes. */
const h142Fabrics=[["قطن","Cotton","ليف طبيعي؛ التهوية والوزن حسب النسيج.","تيشيرت وقميص وتشينو","كتان ودنيم وتريكو","ممكن ينكمش؛ اتبع البطاقة."],["كتان","Linen","ليف طبيعي خفيف غالبًا، وتجعده جزء من شكله.","قمصان وبناطيل صيفية","قطن وسويد خفيف","تجنب العصر العنيف."],["صوف","Wool","ليف طبيعي عازل؛ منه أوزان صيفية وشتوية.","بدل ومعاطف","قطن وحرير وجلد","الحرارة والاحتكاك ممكن يسببوا انكماش."],["كشمير","Cashmere","ليف ناعم ودافي وخفيف نسبيًا.","بلوفر وكوفية","صوف وقطن","اطويه بدل التعليق واتبع البطاقة."],["حرير","Silk","ليف ناعم بلمعة تختلف حسب النسيج.","كرافتة ومنديل","صوف وقميص قطني","حساس للاحتكاك وبعض المنظفات."],["بوليستر","Polyester","ليف صناعي سريع الجفاف نسبيًا ومقاوم للتجعد.","ملابس رياضية وخلطات","قطن وصوف حسب الاستخدام","التهوية حسب بناء القماش؛ تجنب الحرارة العالية."],["نايلون","Nylon","ليف صناعي متين وخفيف نسبيًا.","جاكيت مطر وملابس سباحة","قطن وخامات تقنية","راجع تعليمات الطلاء المقاوم للماء."],["فيسكوز","Viscose","ليف سليلوز مجدد بانسدال ناعم.","قميص صيفي وبطانة","كتان وقطن","قد يضعف وهو مبلول؛ اتبع البطاقة."],["ليوسيل","Lyocell","ليف سليلوز مجدد ناعم وانسداله واضح.","قمصان وبناطيل","قطن وكتان","غسيل لطيف حسب البطاقة."],["إيلاستين","Elastane","ليف مرن يضاف بنسب صغيرة عادةً.","جينز وتشينو رياضي","خلطات قطن أو نايلون","الحرارة العالية تضر المرونة."],["دنيم","Denim","نسيج تويل غالبًا من القطن، واضح الملمس.","جينز وجاكيت","قطن وتريكو","اغسل الداكن منفصلًا لتجنب انتقال الصبغة."],["تويل","Twill","بناء نسيجي بخطوط قطرية؛ مش اسم ليف.","تشينو وبناطيل","أكسفورد وتريكو","العناية حسب الألياف."],["أكسفورد","Oxford cloth","نسيج سلة بملمس واضح.","قمصان كاجوال راقي","تشينو وصوف خفيف","راجع بطاقة الغسيل."],["بوبلين","Poplin","نسيج سادة متماسك وناعم غالبًا.","قميص رسمي","صوف البدلة وحرير","الكي حسب تركيب الألياف."],["فلانيل","Flannel","قماش بسطح ناعم غالبًا ممشط.","قميص وبنطلون شتوي","دنيم وصوف","تجنب الاحتكاك الزائد."],["تويد","Tweed","قماش صوفي خشن نسبيًا ومتعدد الألوان غالبًا.","سبورت كوت","تريكو ودنيم","اتبع تعليمات التنظيف."],["كوردروي","Corduroy","قماش بأضلاع طولية بارزة.","بنطلون وجاكيت","قطن وصوف ناعم","اقلب القطعة قبل الغسيل إن سمحت البطاقة."],["مولسكين","Moleskin","قماش قطني كثيف بسطح ناعم ممشط.","بنطلون وجاكيت عملي","تريكو ودنيم","تجنب الحرارة الزائدة."],["سيرساكر","Seersucker","نسيج بسطح متموج يقلل ملامسة الجلد.","قميص وبنطلون صيفي","كتان وقطن سادة","لا تحاول تسطيح التموج الطبيعي بالكي."],["شامبراي","Chambray","نسيج سادة غالبًا بخيط ملون وآخر فاتح.","قميص يومي","تشينو ودنيم متباين","افصل الألوان الداكنة."],["بيكيه","Piqué","بناء نسيجي محبب شائع في البولو.","بولو","تشينو وكتان","حافظ على شكل الياقة أثناء التجفيف."],["جيرسي","Jersey","تريكو مرن غالبًا ناعم.","تيشيرت","دنيم وقطن تويل","تجنب تمديده وهو مبلول."],["فرنش تيري","French Terry","تريكو بحلقات داخلية.","سويت شيرت وجوجرز","جيرسي ودنيم","راجع الوزن والبطاقة."],["فليس","Fleece","سطح وبر ناعم للعزل؛ غالبًا صناعي.","هودي وطبقات","نايلون وقطن","تجنب الحرارة العالية."],["جبردين","Gabardine","تويل كثيف بخط قطري واضح.","ترنش وبناطيل","قطن وصوف","العناية حسب تركيب القماش."],["مخمل","Velvet","قماش بوبر قصير ولمعة تتغير مع الاتجاه.","جاكيت سهرة","صوف ناعم وحرير","تجنب ضغط الوبر والكي المباشر."],["ساتان","Satin","طريقة نسج بسطح لامع؛ مش بالضرورة حرير.","ياقة توكسيدو","صوف ناعم","تجنب الشد والاحتكاك."],["جلد ناعم","Smooth leather","خامة جلدية بسطح أملس نسبيًا.","حذاء وحزام وجاكيت","صوف ودنيم","منظف مناسب للنوع وتجفيف بعيد عن الحرارة."],["شامواه","Suede","جلد بسطح وبري من الناحية الداخلية غالبًا.","لوفر وبوت","كتان وتريكو","فرشاة مناسبة وتجنب البلل الشديد."],["نوبوك","Nubuck","جلد بسطح خارجي مصنفر ناعم.","بوت وأحذية","دنيم وتويل","استخدم عناية مخصصة للنوبوك."],["جلد لامع","Patent leather","جلد أو مادة بسطح مطلي شديد اللمعان.","أوكسفورد سهرة","توكسيدو","امسح بقطعة ناعمة حسب التعليمات."],["كانفاس","Canvas","نسيج سادة متين غالبًا قطني.","سنيكرز وشنط","دنيم وكتان","جفف بعيدًا عن الحرارة المباشرة."],["ريب ستوب","Ripstop","نسيج بتقوية شبكية تحد من امتداد التمزق.","ملابس عملية وتقنية","نايلون وقطن","اتبع تعليمات الطلاء."],["هوبساك","Hopsack","نسيج سلة مفتوح نسبيًا.","بليزر","أكسفورد وتشينو","قد يتعلق بالأسطح الخشنة."],["فريسكو","Fresco-style wool","صوف عالي البرم بنسيج مفتوح نسبيًا.","بدلة صيفية","بوبلين وجلد ناعم","اتبع بطاقة البدلة."]];
const h142Patterns=[["خطوط رفيعة","Pinstripe","خطوط دقيقة متباعدة؛ شائعة في البدل.","قميص سادة وكرافتة بسيطة"],["خطوط طباشيرية","Chalk stripe","خطوط أنعم وأعرض نسبيًا.","قميص أبيض وربطة سادة"],["خطوط بنكر","Bengal stripe","خطوط متبادلة متقاربة العرض.","بنطلون سادة"],["خطوط عريضة","Awning stripe","خطوط واسعة لافتة.","شورت أو بنطلون محايد"],["خطوط بريتون","Breton stripe","خطوط أفقية بطابع بحري.","تشينو سادة"],["خطوط ريجيمينتال","Regimental stripe","خطوط قطرية على الكرافتة.","قميص سادة"],["كاروه نافذة","Windowpane","مربعات كبيرة بخطوط رفيعة.","قميص بسيط وبنطلون سادة"],["جينجهام","Gingham","مربعات متساوية بلونين.","تشينو محايد"],["تارتان","Tartan","شبكة خطوط بألوان وعروض مختلفة.","دنيم سادة"],["جلين تشيك","Glen check","كاروه مركب من مربعات صغيرة وكبيرة.","قميص سادة"],["برنس أوف ويلز","Prince of Wales","جلين تشيك وقد يضاف له خط ملون.","كرافتة هادية"],["هاوندز توث","Houndstooth","وحدات مسننة متكررة.","بنطلون سادة"],["بيبِتا","Puppytooth","نسخة دقيقة من الهاوندز توث.","ألوان محايدة"],["هيرينجبون","Herringbone","بناء متعرج يشبه عظمة السمكة؛ قد يظهر كنمط.","قميص ناعم سادة"],["شيفرون","Chevron","زجزاج متصل برؤوس متقابلة.","قطعة سادة"],["بيردز آي","Birdseye","نقط نسيجية دقيقة تشبه العين.","قميص أبيض"],["نيل هيد","Nailhead","نقط دقيقة منتظمة في نسيج البدلة.","كرافتة سادة"],["بيزلي","Paisley","وحدات منحنية تشبه القطرة.","قميص سادة"],["بولكا دوت","Polka dot","دوائر واضحة متكررة.","بدلة وقميص سادة"],["مايكرو دوت","Micro dot","نقاط صغيرة قليلة التباين.","قميص سادة أو خطوط كبيرة هادية"],["فلورال","Floral","أشكال زهور بدرجات وأحجام مختلفة.","بنطلون بلون من النقشة"],["تروبيكال","Tropical","أوراق ونباتات كبيرة.","شورت سادة"],["جيو متريك","Geometric","أشكال هندسية متكررة.","قطع هادية"],["كاموفلاج","Camouflage","مساحات غير منتظمة بألوان متداخلة.","تيشيرت سادة"],["فير آيل","Fair Isle","صفوف زخرفية متعددة الألوان في التريكو.","دنيم داكن أو صوف سادة"]];
const h142Lessons=[[1,"الفرق بين الليف والنسيج","القطن والصوف ألياف، أما التويل والساتان فطرق بناء للقماش. اسم الخامة وحده مش كفاية للحكم على التهوية أو الرسمية.","قارن قميص بوبلين قطني بتشينو تويل قطني: نفس الليف لكن ملمس واستخدام مختلفين.","ما تعتبرش كل ساتان حرير أو كل تريكو صوف."],[1,"وزن القماش والجو","وزن القماش وكثافة النسيج والبطانة بيأثروا على الراحة. القماش الخفيف مش دايمًا أكثر تهوية.","في حر الرياض جرّب كتان مفتوح النسيج أو صوف صيفي خفيف بدل جاكيت مبطن ثقيل.","ما تعتمدش على اسم الليف وحده."],[1,"مزج الخامات حسب الملمس","اختار ملمس أساسي واضح وخلي باقي القطع تسانده. الفرق بين السطح المطفي والناعم يضيف عمق.","بولو تريكو كريمي وتشينو بيج ولوفر سويد بني.","تجنب جمع خامات خشنة كتير بنفس القوة لو عايز طقم هادي."],[1,"تنسيق نقشَتين","اختلاف حجم النقشة ووجود لون مشترك يساعدوا على تقليل التنافس.","قميص بخطوط رفيعة وكرافتة بنقشة أكبر وجاكيت سادة.","مش كل نقشَتين مختلفتين بالاسم متوازنتين في الحجم."],[0,"النقشة الواحدة","خلي القطعة المنقوشة نقطة التركيز، واختار لونًا منها لباقي القطع.","قميص كاروه كحلي وأبيض مع تشينو كحلي وحذاء بني.","ما تضيفش إكسسوار قوي لمجرد إن لونه موجود في النقشة."],[2,"نقشات البدل الرسمية","النقشات الصغيرة قليلة التباين غالبًا أكثر تحفظًا من الكاروه الكبير. قواعد المناسبة أهم من الموضة.","بدلة فحمية بخط رفيع وقميص أبيض وكرافتة كحلي.","الـBlack Tie مش مناسبة لتجربة بدلة كاروه بدل التوكسيدو."],[1,"التباين والتشبع","التباين هو الفرق المرئي بين الدرجات، والتشبع قوة اللون. ممكن لونين مختلفين يبقوا هاديين لو درجاتهم مطفية.","زيتي مطفي مع كريمي وبني بدل أخضر فاقع وبرتقالي قوي.","ما تخلطش بين درجة فاتحة ودرجة مشبعة."],[0,"الحياديات الدافية والباردة","الكريمي والجملي غالبًا دافيين، والفحمي والرمادي المزرق أبرد. الكحلي مرن حسب درجته.","كريمي وجملي وبني، أو أبيض ورمادي وكحلي.","البيج مش درجة واحدة؛ قارن القطع في ضوء النهار."],[1,"الجوارب مع الأحذية","الجورب يربط البنطلون بالحذاء ويخدم الرسمية والراحة. الرسمي غالبًا جورب طويل، والكاجوال يسمح بالمخفي.","أوكسفورد أسود وبنطلون فحمي مع جورب فحمي طويل؛ لوفر صيفي مع جورب مخفي.","تجنب ظهور جزء من الساق مع البدلة الرسمية عند الجلوس."],[1,"طول البنطلون والحذاء","الـBreak هو الثنية فوق الحذاء. اختار طولًا مناسبًا لعرض البنطلون وشكل الحذاء.","تشينو مستقيم بثنية بسيطة فوق الديربي، أو بنطلون مفصل بدون ثنية مع لوفر.","ما تقصرش كل البناطيل لنفس الطول بصرف النظر عن القصة."],[2,"اللمعان في لبس المساء","اللمعان المحسوب يبرز التفاصيل؛ في التوكسيدو الياقة اللامعة جزء من التصميم التقليدي.","توكسيدو صوف بياقة ساتان وبابيون وحذاء رسمي لامع.","تجنب تحويل كل القطع لأسطح لامعة متنافسة."],[0,"قراءة بطاقة الخامة","اقرأ نسب الألياف وبطاقة العناية معًا؛ الخلطات قد تجمع مزايا مختلفة.","تشينو قطن مع نسبة صغيرة إيلاستين للحركة، مع مراعاة تعليمات الغسيل.","النسبة الأعلى من خامة غالية مش ضمان لجودة التصنيع."]];
const h142Details={};
for(const [level,title,body,example,warning] of h142Lessons){
 const i=level===0?7:level===1?1:2,j=hdGuides[i][2].length;
 hdGuides[i][2].push([title,body]);h119Levels[i].push(level);h142Details[i+':'+j]=[example,warning];
}
const h169FabricVisuals=Object.freeze({"Cotton":"signature-academy-fabric-01-cotton.webp","Linen":"signature-academy-fabric-02-linen.webp","Wool":"signature-academy-fabric-03-wool.webp","Cashmere":"signature-academy-fabric-04-cashmere.webp","Silk":"signature-academy-fabric-05-silk.webp","Polyester":"signature-academy-fabric-06-polyester.webp","Nylon":"signature-academy-fabric-07-nylon.webp","Viscose":"signature-academy-fabric-08-viscose.webp","Lyocell":"signature-academy-fabric-09-lyocell.webp","Elastane":"signature-academy-fabric-10-elastane.webp","Denim":"signature-academy-fabric-11-denim.webp","Twill":"signature-academy-fabric-12-twill.webp","Oxford cloth":"signature-academy-fabric-13-oxford-cloth.webp","Poplin":"signature-academy-fabric-14-poplin.webp","Flannel":"signature-academy-fabric-15-flannel.webp","Tweed":"signature-academy-fabric-16-tweed.webp","Corduroy":"signature-academy-fabric-17-corduroy.webp","Moleskin":"signature-academy-fabric-18-moleskin.webp","Seersucker":"signature-academy-fabric-19-seersucker.webp","Chambray":"signature-academy-fabric-20-chambray.webp","Piqué":"signature-academy-fabric-21-pique.webp","Jersey":"signature-academy-fabric-22-jersey.webp","French Terry":"signature-academy-fabric-23-french-terry.webp","Fleece":"signature-academy-fabric-24-fleece.webp","Gabardine":"signature-academy-fabric-25-gabardine.webp","Velvet":"signature-academy-fabric-26-velvet.webp","Satin":"signature-academy-fabric-27-satin.webp","Smooth leather":"signature-academy-fabric-28-smooth-leather.webp","Suede":"signature-academy-fabric-29-suede.webp","Nubuck":"signature-academy-fabric-30-nubuck.webp","Patent leather":"signature-academy-fabric-31-patent-leather.webp","Canvas":"signature-academy-fabric-32-canvas.webp","Ripstop":"signature-academy-fabric-33-ripstop.webp","Hopsack":"signature-academy-fabric-34-hopsack.webp","Fresco-style wool":"signature-academy-fabric-35-fresco-style-wool.webp"});
const h172PatternVisuals=Object.freeze({"Pinstripe":"signature-academy-pattern-01-pinstripe.webp","Chalk stripe":"signature-academy-pattern-02-chalk-stripe.webp","Bengal stripe":"signature-academy-pattern-03-bengal-stripe.webp","Awning stripe":"signature-academy-pattern-04-awning-stripe.webp","Breton stripe":"signature-academy-pattern-05-breton-stripe.webp","Regimental stripe":"signature-academy-pattern-06-regimental-stripe.webp","Windowpane":"signature-academy-pattern-07-windowpane.webp","Gingham":"signature-academy-pattern-08-gingham.webp","Tartan":"signature-academy-pattern-09-tartan.webp","Glen check":"signature-academy-pattern-10-glen-check.webp","Prince of Wales":"signature-academy-pattern-11-prince-of-wales.webp","Houndstooth":"signature-academy-pattern-12-houndstooth.webp","Puppytooth":"signature-academy-pattern-13-puppytooth.webp","Herringbone":"signature-academy-pattern-14-herringbone.webp","Chevron":"signature-academy-pattern-15-chevron.webp","Birdseye":"signature-academy-pattern-16-birdseye.webp","Nailhead":"signature-academy-pattern-17-nailhead.webp","Paisley":"signature-academy-pattern-18-paisley.webp","Polka dot":"signature-academy-pattern-19-polka-dot.webp","Micro dot":"signature-academy-pattern-20-micro-dot.webp","Floral":"signature-academy-pattern-21-floral.webp","Tropical":"signature-academy-pattern-22-tropical.webp","Geometric":"signature-academy-pattern-23-geometric.webp","Camouflage":"signature-academy-pattern-24-camouflage.webp","Fair Isle":"signature-academy-pattern-25-fair-isle.webp"});
function h169FabricFigure(x,type){
 if(type==='pattern'){
  const file=h172PatternVisuals[x[1]];if(!file)return '';
  return '<figure class="h172-pattern-figure" style="margin:12px auto;max-width:260px;text-align:center"><img src="'+h119E('./'+file+(Object.keys(h172PatternVisuals).indexOf(x[1])<10?'?v=172':'?v=173'))+'" alt="'+h119E('مثال توضيحي لنقشة '+x[0])+'" width="750" height="1000" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:contain;border-radius:10px"><figcaption class="hd-muted" style="font-size:12px;margin-top:6px">مثال تعليمي لشكل النقشة؛ الحجم والألوان ممكن يختلفوا.</figcaption></figure>';
 }
 const file=type==='fabric'&&h169FabricVisuals[x[1]];
 if(!file)return '';
 return '<figure class="h169-fabric-figure" style="margin:12px auto;max-width:260px;text-align:center"><img src="'+h119E('./'+file+(Object.keys(h169FabricVisuals).indexOf(x[1])<10?'?v=169':Object.keys(h169FabricVisuals).indexOf(x[1])<20?'?v=170':'?v=171'))+'" alt="'+h119E('مثال توضيحي لملمس '+x[0])+'" width="750" height="1000" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:contain;border-radius:10px"><figcaption class="hd-muted" style="font-size:12px;margin-top:6px">'+(x[1]==='Elastane'?'مثال لنسيج مرن مخلوط بالإيلاستين، مش ليف منفرد.':'مثال تعليمي للملمس والنسيج؛ نوع الليف مش بيتحدد من الشكل وحده.')+'</figcaption></figure>';
}
const h142OldTexture=h117Show;
h117Show=function(kind){
 h142OldTexture(kind);if(kind!=='texture')return;
 const p=hePanel(),a=p?.querySelector('.h117');if(!a)return;
 a.querySelector('h2').textContent='الخامات والنقشات';
 const entries=(list,type)=>list.map(x=>'<details class="h142-entry"><summary><b>'+h119E(x[0])+'</b><small dir="ltr">'+h119E(x[1])+'</small></summary>'+h169FabricFigure(x,type)+'<p>'+h119E(x[2])+'</p>'+(type==='fabric'?'<p><b>استخدامها:</b> '+h119E(x[3])+'</p><p><b>تتنسيق مع:</b> '+h119E(x[4])+'</p><p><b>العناية:</b> '+h119E(x[5])+'</p>':'<p><b>جرّب:</b> '+h119E(x[3])+'</p>')+'</details>').join('');
 a.insertAdjacentHTML('beforeend','<section><h3>دليل الخامات · '+h142Fabrics.length+'</h3><p>فرّق بين الألياف وطريقة النسج والتشطيب؛ الوزن والبطانة بيغيروا الاستخدام.</p><input class="h142-search" type="search" placeholder="ابحث عن خامة أو نقشة" aria-label="ابحث عن خامة أو نقشة">'+entries(h142Fabrics,'fabric')+'<h3>دليل النقشات · '+h142Patterns.length+'</h3><p>ابدأ بنقشة واحدة، أو اجمع نقشَتين مختلفتين في الحجم مع لون مشترك وقطعة سادة.</p>'+entries(h142Patterns,'pattern')+'</section>');
 a.querySelector('.h142-search').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();a.querySelectorAll('.h142-entry').forEach(el=>el.hidden=!el.textContent.toLowerCase().includes(q))});
};
const h142Colors=hdEducationColors;
hdEducationColors=function(){return h142Colors().replace('مزج الخامات','الخامات والنقشات')};
const h142Academy=academy;
academy=function(){return h142Academy().replace('اتعلّم، اختبر نفسك، وطبّق على لبسك.','اتعلّم وطبّق على لبسك.').replace('41 درس',h119LessonKeys().length+' درس').replace(/<button data-h119-ac-review>[^<]*<\/button>/,'')};
h119LessonMarkup=function(i,j){
 const g=hdGuides[i],l=g[2][j],q=h119Questions[i+':'+j],extra=h142Details[i+':'+j],done=h119LessonDone(i,j);
 const example=extra?.[0]||q?.[1]?.[0]?.[0]||'',warning=extra?.[1]||q?.[1]?.[1]?.[0]||'';
 const visual=q?.[1]?.[0]?.[1];
 return '<section class="h119-lesson-detail"><div class="h119-pagehead"><div><h2>'+h119E(l[0])+'</h2><p>'+h119E(g[0])+' · '+h119LevelNames[h119Levels[i][j]]+'</p></div><button data-h119-ac-back>‹ الدروس</button></div><section class="hd-card h119-lesson-text"><h3>الفكرة الأساسية</h3><p>'+h119E(l[1])+'</p>'+(example?'<h3>مثال عملي</h3>'+(visual?h119QuizVisual(visual):'')+'<p>'+h119E(example)+'</p>':'')+(warning?'<h3>خلي بالك</h3><p>'+h119E(extra?warning:'تجنب: '+warning)+'</p>':'')+(q?.[2]?'<h3>الخلاصة</h3><p>'+h119E(q[2])+'</p>':'')+'</section>'+(extra?'':h119ApplyBtn(i,j))+'<button class="hd-gold" data-h142-complete="'+i+':'+j+'">'+(done?'✓ درس مكتمل':'تمت القراءة')+'</button><button class="h119-ac-next-in" data-h119-lesson-next="'+i+':'+j+'">الدرس اللي بعده ‹</button></section>';
};
h119OpenLesson=function(i,j){if(!hdGuides[i]?.[2]?.[j])return;if(page!==3){page=3;render()}const p=h119AcademyPanel();if(!p)return;h119AcCurrent=i+':'+j;h119AcLevel=h119Levels[i][j];p.innerHTML=h119LessonMarkup(i,j);window.scrollTo(0,0)};
document.addEventListener('click',e=>{const b=e.target.closest('[data-h142-complete]');if(!b)return;e.stopImmediatePropagation();const key=b.dataset.h142Complete,p=hdProgress();p[key]={...p[key],completed:true,date:new Date().toISOString()};try{localStorage.setItem(HD_ACAD,JSON.stringify(p));b.textContent='✓ درس مكتمل'}catch{alert('تعذر حفظ التقدم')}},true);
const h142Css=document.createElement('style');h142Css.textContent='.h142-entry{border:1px solid #c5a05944;border-radius:9px;padding:10px;margin:7px 0}.h142-entry[hidden]{display:none}.h142-entry summary{cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px}.h142-entry summary b{color:var(--gold)}.h142-entry summary small{color:var(--muted);font-size:11px}.h142-search{width:100%;box-sizing:border-box;padding:10px;border:1px solid #c5a05966;border-radius:9px;background:transparent;color:inherit}.h119-lesson-text h3{color:var(--gold);margin-top:15px}.h119-lesson-text p{line-height:1.85}';document.head.append(h142Css);

/* v143: deeper color and academy content; stable existing lesson IDs. */
const h143Lessons=[[0,2,"اللون الأساسي والمساعد","ابدأ بأكبر مساحة في الطقم، غالبًا البنطلون أو الجاكيت، وحدد دور باقي الألوان. النسب تقريبية ومش قانون حسابي.","بليزر كحلي وبنطلون رمادي وقميص أبيض ومنديل خمري صغير.","ما تخليش كل قطعة بنفس القوة البصرية."],[1,2,"درجات البيج والجملي والرملي","البيج اسم واسع، والرملي غالبًا فاتح مطفي، والجملي أدفى وأغنى. قارن الدرجة الفعلية بدل الاسم التجاري.","معطف جملي فوق تريكو كريمي وبنطلون رملي؛ الحذاء البني يربط الدرجات.","تجنب درجات شبه متطابقة لو الخامات كمان متشابهة."],[1,2,"الكحلي والأسود مع بعض","ممكن ينسجموا لما يبقى الفرق في الدرجة أو الملمس مقصود. في البدلة الكحلية الحذاء الأسود اختيار كلاسيكي.","بليزر كحلي واضح مع هاي كول أسود وبنطلون رمادي.","لو اللونين شبه بعض جدًا تحت إضاءة ضعيفة، زود فرق الملمس أو درجة فاتحة."],[1,2,"الألوان الموسمية","اللون مش محصور في فصل؛ الوزن والخامة أهم للراحة. الدرجات الفاتحة شائعة صيفًا والداكنة شائعة شتاءً.","كتان كحلي خفيف مع بنطلون كريمي في الصيف؛ صوف كريمي مع معطف بني في الشتاء.","ما تختارش قطعة تقيلة لمجرد إن لونها صيفي."],[1,1,"الملمس واللمعان","السطح الأملس يعكس الضوء بشكل مختلف عن الخشن أو الوبري، وده بيغير اللون الظاهر ودرجة الرسمية.","بليزر صوف مطفي مع قميص بوبلين ناعم ولوفر شامواه.","ما تجمعش ساتان وجلد شديد اللمعان وإكسسوارات لامعة من غير مناسبة."],[1,1,"النسيج المفتوح والمغلق","المسافات بين الخيوط وكثافة النسيج والبطانة بتأثر على مرور الهوا. افحص القماش نفسه بدل الاعتماد على اسم الليف.","بليزر هوبساك غير مبطن بالكامل ممكن يناسب جو دافئ أكتر من جاكيت كثيف.","ما تعتبرش كل قطن أو كتان مناسب لأي حرارة."],[1,1,"التريكو الناعم والسميك","التريكو الرفيع يدخل بسهولة تحت بليزر، والتريكو السميك يحتاج مساحة ويضيف حجمًا بصريًا.","هاي كول ناعم تحت بليزر مقابل بلوفر ضفاير مع معطف أوسع.","تجنب شد كم الجاكيت فوق تريكو تقيل."],[2,1,"مزج ثلاث خامات","اختار خامة تقود الإطلالة وخامتين تكملوها في الملمس والوزن. خلي المناسبة معيار الاختيار الأول.","سبورت كوت تويد وتريكو ناعم وتشينو تويل مع حذاء جلد.","ما تجمعش خامات شتوية تقيلة في جو حار."],[1,2,"الفرق بين الخطوط والكاروهات","الخطوط اتجاهية بينما الكاروهات بتتقاطع؛ حجم الوحدة والتباين هما اللي بيحددوا حضور النقشة.","قميص خطوط دقيقة مع بليزر سادة؛ كاروه نافذة كبير مع قميص أبيض.","ما تحكمش على رسمية النقشة من اسمها بس."],[2,2,"نقشة صغيرة مع نقشة كبيرة","اختلاف المقياس يقلل التنافس، واللون المشترك يعمل رابط. استخدم سطح سادة يفصل بينهم.","قميص خطوط دقيقة وكرافتة بيزلي كبيرة بألوان كحلي وخمري مع جاكيت سادة.","تجنب ثلاث نقشات قوية لو لسه بتتعلم التنسيق."],[1,3,"مكان درزة الكتف","في الجاكيت التقليدي الدرزة غالبًا قريبة من نهاية الكتف الطبيعي. القصات المنسدلة استثناء مقصود.","جرب بليزر واقفل الزر وحرك دراعك؛ راقب الكتف وأي شد.","ما تختارش كتف أصغر لمجرد إنك عايز قصة ضيقة."],[1,3,"طول كم القميص والجاكيت","كم القميص غالبًا ينتهي قرب الرسغ، وظهور جزء صغير منه تحت الجاكيت تفصيلة كلاسيكية.","بليزر رسمي مع ظهور حوالي نصف إلى سنتيمتر ونصف من كم القميص حسب القصة.","ما تعتبرش الرقم إلزامي مع كل تصميم أو وضعية حركة."],[2,3,"توازن عرض البنطلون والحذاء","فتحة البنطلون وحجم الحذاء بيأثروا على التوازن. الحذاء الضخم يحتاج قصة تسمح بظهوره بشكل طبيعي.","جينز مستقيم مع بوت عملي؛ بنطلون مفصل معتدل مع أوكسفورد.","ما تخليش الحافة تتجمع بكثافة فوق الحذاء."],[2,5,"الياقة Notch وPeak وShawl","Notch فيها زاوية مفتوحة، وPeak أطرافها طالعة لفوق، وShawl مستديرة متصلة. كل واحدة لها حضور بصري واستخدامات معتادة.","بليزر Notch للشغل، Double-breasted Peak، وتوكسيدو Shawl أو Peak.","مش كل Peak رسمي بنفس الدرجة؛ القماش والتصميم والمناسبة مهمين."],[2,5,"أزرار البليزر والبدلة","في الجاكيت التقليدي بزرارين اقفل العلوي عند الوقوف وسيب السفلي. افتح عند الجلوس لو التصميم يسمح.","بدلة بزرارين وقميص رسمي؛ راقب إن الزر يقفل من غير شد.","الجاكيت مزدوج الأزرار له ترتيب مختلف حسب تصميمه."],[1,8,"الأوكسفورد والديربي","الأوكسفورد رباطه مغلق والديربي مفتوح. الشكل والخامة والتخريم يغيروا الرسمية.","أوكسفورد أسود سادة مع بدلة رسمية؛ ديربي بني مع بنطلون صوف وبليزر.","ما تعتبرش كل حذاء برباط أوكسفورد."],[1,8,"أنواع اللوفر","Penny بشريط وفتحة، Tassel بشراشيب، Horsebit بحلية معدنية، وDriving بنعل مرن ذي نتوءات غالبًا.","Penny جلد مع تشينو، وDriving شامواه مع لبس صيفي مريح.","اللوفر مش بديل تلقائي للأوكسفورد في كل مناسبة رسمية."],[1,8,"الجوارب مع السنيكرز والشورت","الجورب المخفي يحافظ على شكل الحذاء المنخفض، والجورب الرياضي الطويل ممكن يبقى جزء من تنسيق رياضي مقصود.","سنيكرز أبيض وشورت تشينو مع جورب مخفي؛ جوجرز وحذاء رياضي مع جورب مناسب للنشاط.","اختار جورب مريح وثابت بدل التضحية بالراحة عشان الشكل."],[1,6,"العناية بالقطع المنقوشة","حافظ على الألوان والملمس بقراءة البطاقة، وفصل الألوان، وتقليل الاحتكاك غير الضروري.","اغسل قميص كاروه حسب تعليماته وافرده أو علّقه بالطريقة المناسبة.","ما تستخدمش مبيض لمجرد إن جزء من النقشة أبيض."],[0,7,"شراء قطعة جديدة بذكاء","قبل الشراء فكر في الاستخدام الحقيقي، والمقاس، وثلاث تنسيقات ممكنة مع اللي موجود عندك.","تشينو بيج يشتغل مع بولو كحلي وقميص أبيض وأوفرشيرت زيتي.","ما تشتريش لمجرد الخصم لو القطعة مش هتدخل في لبسك."]];
for(const [level,i,title,body,example,warning] of h143Lessons){
 const j=hdGuides[i][2].length;hdGuides[i][2].push([title,body]);h119Levels[i].push(level);h142Details[i+':'+j]=[example,warning];
}
const h143Examples=[["حياديات بالكامل",["#e9dfcc","#ad9778","#513a2a"],"بولو كريمي + بنطلون رملي + لوفر بني","اختلاف الفاتح والداكن مع الملمس يمنع الرتابة."],["درجات لون واحد",["#a3bed4","#53769a","#20324c"],"قميص لبني + بنطلون أزرق متوسط + جاكيت كحلي","درجات نفس العيلة بتربط القطع من غير تطابق كامل."],["محايد + لون صريح",["#6f3948","#d6c4a6","#65482f"],"بولو خمري + تشينو بيج + حذاء بني","الخمري هو البطل والمحايدات بتسانده."],["ألوان متقاربة",["#345d79","#426b6d","#71805a"],"قميص أزرق + أوفرشيرت بترولي + لمسة زيتي","الألوان المتجاورة بتدي انتقال هادي، ودرجة محايدة ممكن تهدي الطقم."],["ألوان متقابلة",["#23354e","#b66b35","#d6c4a6"],"بليزر كحلي + تشينو بيج + منديل برتقالي محروق","اللون المقابل في مساحة صغيرة يضيف تباين محسوب."],["محايد + لونين",["#91aec9","#c6af8c","#703344"],"قميص لبني + تشينو بيج + لوفر خمري","المحايد بيفصل بين اللونين وبيخلي واحد منهم لمسة."],["متقابلة منقسمة",["#436cb0","#a6523c","#bd9852"],"جاكيت أزرق مع لمسة طوبي وعسلي وقاعدة محايدة","على عجلة RYB اللونين على جانبي المقابل؛ استخدمهم بدرجات مطفية."],["ثلاثية",["#923e42","#bba557","#436cb0"],"كحلي غالب مع لمسات أحمر مطفي وخردلي","ثلاث عائلات متباعدة على عجلة RYB؛ خلي واحد غالب."],["رباعية",["#923e42","#b66b35","#527052","#436cb0"],"كحلي وأخضر مطفي مع لمسات خمري وبرتقالي","زوجان متقابلان على العجلة؛ قلل مساحة الألوان المميزة."],["مربعة",["#923e42","#bd9852","#527052","#555779"],"قاعدة محايدة مع أخضر داكن ولمسات طوبي وعسلي ونيلي بنفسجي","أربع عائلات متساوية المسافة؛ مثال متقدم مش لازم تستخدمهم كلهم بقوة متساوية."],["تنسيق حر",["#23354e","#795139","#e8dfce","#68734d"],"بولو كحلي + تشينو كريمي + لوفر بني + جاكيت زيتي","ابدأ بالمناسبة ثم وزع الأدوار؛ مش كل تنسيق لازم يتبع شكل هندسي."]];
const h143ColorGuide=hwOpen;
hwOpen=function(){h143ColorGuide();const p=hePanel(),a=p?.querySelector('.hw-guide')||p?.querySelector('article');if(!a)return;const fold=document.createElement('details');fold.className='h119-advanced-colors';fold.innerHTML='<summary>11 مثال عملي لتنسيق الألوان</summary>'+h143Examples.map(x=>'<section><h3>'+h119E(x[0])+'</h3>'+heSwatches(x[1])+'<p><b>جرّب:</b> '+h119E(x[2])+'</p><p>'+h119E(x[3])+'</p></section>').join('');a.append(fold)};
const h143Shades=h116Article;
h116Article=function(kind){h143Shades(kind);if(kind!=='shades')return;const a=hePanel()?.querySelector('.h116-article');if(!a)return;const rows=[['الفاتحية والقتامة','Value',['#d4e0eb','#7997b5','#243751'],'نفس العيلة ممكن تكون فاتحة أو غامقة؛ الفرق بينهم يوضح حدود القطع.'],['التشبع','Saturation',['#2971bb','#52789c','#78828d'],'اللون الصريح بيشد النظر أكتر من الدرجة المطفية، حتى لو الفاتحية متقاربة.'],['الدفء والبرودة','Temperature',['#e5cfad','#b68e59','#a0b1c7'],'الكريمي والجملي غالبًا دافيين، والرمادي المزرق أبرد؛ قارن في ضوء طبيعي.'],['تباين هادي أو قوي','Contrast',['#f2e7d4','#c6af8c','#232e3c'],'قميص كريمي مع بيج تباين هادي، ومع كحلي تباين أقوى.']];a.insertAdjacentHTML('beforeend',rows.map(x=>'<section><h3>'+h119E(x[0])+' <small dir="ltr">'+h119E(x[1])+'</small></h3>'+heSwatches(x[2])+'<p>'+h119E(x[3])+'</p></section>').join(''))};

/* v144: practical casual, seasonal, wardrobe and care lessons. */
const h144Lessons=[[0,5,"التيشيرت السادة في اللبس اليومي","اختار قطن متماسك وقصة مريحة، والياقة تفضل محافظة على شكلها. التيشيرت البسيط أساس مرن للكاجوال.","تيشيرت أبيض وجينز غامق وسنيكرز أبيض؛ أو تيشيرت كريمي وتشينو زيتي.","تجنب القماش الشفاف والياقة المترهلة.",[1,211,318]],[0,5,"البولو بدل التيشيرت","الياقة والتقفيل بيرفعوا رسمية البولو نسبيًا. البيكيه مناسب لليومي والتريكو الناعم مناسب للكاجوال الراقي.","بولو كحلي وتشينو بيج ولوفر بني؛ افتح زر أو اتنين حسب التصميم.","ما تعتبرش البولو بديل للقميص في كل مناسبة رسمية.",[3,206,307]],[1,5,"الجينز الغامق والفاتح والأسود","الغسيل الغامق السادة عادةً أسهل مع البليزر، والفاتح أكثر كاجوال، والأسود مرن في إطلالات المساء غير الرسمية.","جينز غامق وأكسفورد وبليزر خفيف؛ جينز فاتح وتيشيرت أبيض؛ أسود مع جاكيت جلد.","التمزيق والبهتان القوي بيقللوا الرسمية.",[211,212,213]],[1,5,"الكارغو من غير زحمة","الجيوب الجانبية بتضيف حجم وطابع عملي. اختار جيوب مسطحة نسبيًا وقصة تناسب حجم الحذاء.","كارغو زيتي وتيشيرت كريمي وبومبر وسنيكرز.","تجنب تحميل الجيوب أو جمع تفاصيل عسكرية كتير في نفس الطقم.",[214,1,111,318]],[1,5,"الجوجرز والسويت شيرت","الجوجرز الرياضي أو القطني يحتاج قصة مرتبة وحافة مريحة. السويت شيرت أو الهودي بيكملوا الطابع اليومي الرياضي.","جوجرز فحمي وسويت شيرت رمادي وسنيكرز؛ أو هودي كحلي مع جوجرز بيج.","مش مناسب تلقائيًا لمكان عمل أو دعوة رسمية.",[215,23,318]],[1,5,"شورت التشينو والكتان","الشورت المفصل بيدي شكل أرتب، والكتان مناسب للجو الحار. اختار طولًا مناسبًا ومريحًا قرب الركبة أو فوقها.","شورت تشينو بيج وبولو كحلي وحذاء بحري؛ شورت كتان وقميص مفتوح الياقة.","تجنب الشورت الضيق أو الطويل بشكل يقيّد الحركة.",[218,219,322]],[0,5,"لبس البحر والمصيف","شورت السباحة مختلف عن شورت الخروج في الخامة والاستخدام. اختار قماش سريع الجفاف ومريح.","شورت سباحة كحلي وقميص خفيف وصندل مناسب للمياه؛ غيّر لشورت كتان بعد البحر.","ما تعتمدش على صندل جلد عادي للمياه المالحة.",[220,9,324]],[1,1,"الكتان في الحر","الكتان غالبًا جيد التهوية، لكن كثافة القماش والبطانة بتفرق. التجعد الطبيعي جزء من مظهره.","قميص كتان أبيض وبنطلون كتان رملي ولوفر شامواه في جو جاف.","اختبر الشفافية في ضوء النهار قبل الشراء.",[8,216,310]],[1,1,"السيرساكر للصيف","النسيج المتموج يقلل مساحة التلامس مع الجلد. الخطوط السماوية والبيضاء شائعة لكن مش شرط.","بنطلون سيرساكر مع بولو كحلي سادة وحذاء قماش بسيط.","تجنب الكي اللي يسطح التموج الطبيعي.",[217,3,320]],[1,1,"الطبقات في الشتاء","ابدأ بطبقة داخلية مريحة، وبعدها عازل زي التريكو، ثم طبقة خارجية حسب الرياح والمطر. الوزن والتهوية أهم من عدد الطبقات.","تيشيرت قطني في جو جاف معتدل وبلوفر صوف ومعطف جملي؛ أو طبقة تقنية في النشاط والبرد.","ما تضغطش الطبقات لدرجة تعيق الحركة؛ القطن المبلول مش مثالي للبرد.",[1,15,106]],[1,5,"اختيار الجاكيت حسب الطقس","البومبر والهيرينجتون مناسبين للجو المعتدل، والمعطف للبرد، وجاكيت المطر للمياه حسب مواصفاته.","هيرينجتون مع أكسفورد وتشينو في يوم معتدل؛ جاكيت مطر مع طبقة خفيفة عند المطر.","مش كل جاكيت نايلون مقاوم للمياه بنفس الدرجة.",[111,112,125]],[2,4,"الفرق بين Classic وOld Money","الكلاسيكي يعتمد على قطع خالدة وقصات متوازنة؛ Old Money يميل لحياديات هادية وخامات وتفاصيل قليلة الشعارات. الاتنين بيتقاطعوا.","بليزر كحلي وبنطلون رمادي للكلاسيكي؛ بولو تريكو كريمي وتشينو ولوفر للطابع الهادي.","مش محتاج ماركات غالية عشان تحقق أي من الأسلوبين.",[101,201,21,307]],[2,4,"Smart Casual وBusiness Casual","الأول مرن للخروجات المرتبة، والتاني يخضع لثقافة مكان العمل. نفس القطعة ممكن تنفع للاتنين حسب التنسيق.","بولو وتشينو ولوفر لخروجة؛ أكسفورد وبنطلون مفصل وديربي للمكتب المرن.","راجع قواعد مكان العمل قبل اعتبار الجينز أو السنيكرز مناسبين.",[7,204,302]],[2,4,"Minimalism من غير ملل","البساطة مش معناها لون واحد دائمًا؛ فرق الملمس والدرجات والقصة بيدي شخصية من غير تفاصيل زائدة.","تيشيرت كريمي وبنطلون فحمي وسنيكرز أبيض، أو تريكو كحلي وتشينو رملي.","تجنب القطع الباهتة أو غير المناسبة في المقاس لمجرد إنها سادة.",[1,204,318]],[2,4,"Streetwear وتوازن الحجم","القصة الواسعة اختيار مقصود، ويفضل يكون فيه توازن بين طول القطعة وعرض البنطلون وحجم الحذاء.","هودي واسع نسبيًا وكارغو مستقيم وسنيكرز ريترو.","الوسع المبالغ فيه في كل القطع مش شرط يحقق التوازن.",[24,214,319]],[2,4,"Workwear والدنيم","الأسلوب مستوحى من الملابس العملية: دنيم وتويل وجيوب وظيفية وبوت. المتانة والملمس هما العنصر الأساسي.","تشور جاكيت بني وتيشيرت كريمي وجينز غامق وبوت عملي.","خلي تفاصيل العمل متناسبة مع المناسبة مش زي موحد إلزامي.",[114,211,316]],[1,7,"خزانة صغيرة لاحتياجاتك","ابدأ بالمناسبات المتكررة في حياتك، وبعدين اختار قطعًا مرنة في المقاس واللون والخامة. العدد مش هدف في حد ذاته.","قميص أبيض وأكسفورد لبني وبولو كحلي وتشينو بيج وجينز غامق وحذاءين مختلفين.","ما تشتريش قطع رسمية نادرة قبل ما تغطي احتياجاتك اليومية.",[6,7,3,206,211]],[1,7,"تكرار القطعة بأكثر من إطلالة","غيّر درجة الرسمية باستخدام الحذاء والطبقة الخارجية بدل شراء طقم كامل كل مرة.","تشينو بيج مع تيشيرت وسنيكرز نهارًا، ومع أكسفورد ولوفر لخروجة مرتبة.","مش كل قطعة تصلح لكل المناسبات مهما غيرت الإكسسوارات.",[206,1,318,7,307]],[0,6,"فرز الغسيل قبل البداية","اقرأ بطاقة العناية وافصل الألوان الداكنة والجديدة عن الفاتحة عند الحاجة. اختار دورة مناسبة للخامة.","جينز نيلي جديد منفصل عن قميص أبيض؛ تريكو حساس حسب البطاقة.","ما تعتمدش على حرارة واحدة لكل الملابس.",[211,6,15]],[1,6,"العناية بالجلد والشامواه","الجلد الناعم يحتاج تنظيفًا ومنتج عناية مناسبين، والشامواه يحتاج فرشاة خاصة. سيب الحذاء يجف طبيعيًا.","نظف الديربي بقطعة ناعمة، واستخدم فرشاة شامواه جافة للّوفر بعد ما ينشف.","تجنب المجفف والحرارة المباشرة والغمر في المياه.",[302,310]],[1,6,"تخزين الملابس بين المواسم","نظف القطع وجففها قبل التخزين. استخدم علاقة عريضة للجاكيت، واطوِ التريكو، واحفظها بعيد عن الرطوبة والشمس.","معطف على علاقة مناسبة وبلوفر مطوي وشنطة تخزين قابلة للتهوية.","ما تخزنش قطعة رطبة أو متسخة في كيس محكم.",[106,15]],[1,8,"الحذاء المناسب للشورت","الحذاء البحري واللوفر الخفيف والإسبادريل والسنيكرز البسيط ممكن يناسبوا الشورت حسب المكان. الصندل مناسب للأجواء المريحة.","شورت تشينو مع Boat Shoes؛ شورت كتان مع Espadrilles؛ شورت سباحة مع صندل مناسب.","تجنب الحذاء الرسمي الثقيل لو عايز طابع صيفي مريح.",[218,322,219,323]],[1,8,"الجورب مع اللوفر والبوت","الجورب المخفي خيار مع اللوفر في الكاجوال، والطويل مناسب مع البنطلون الرسمي أو البوت حسب الجو.","لوفر مع تشينو وجورب مخفي؛ تشيلسي مع بنطلون صوف وجورب طويل.","ما تخليش الجورب قصير لدرجة يحتك الحذاء بالكاحل.",[307,206,312,201]],[2,5,"إطلالة المساء من غير بدلة كاملة","لو الدعوة مش بتطلب Dress Code رسمي، ممكن بليزر داكن وبنطلون مفصل وحذاء جلد يعملوا إطلالة مرتبة.","بليزر كحلي وهاي كول فحمي وبنطلون رمادي وديربي.","لو الدعوة Black Tie أو Business Formal التزم بالمطلوب.",[101,13,201,302]]];
const h144Visuals={};
for(const [level,i,title,body,example,warning,ids] of h144Lessons){
 const j=hdGuides[i][2].length;hdGuides[i][2].push([title,body]);h119Levels[i].push(level);h142Details[i+':'+j]=[example,warning];h144Visuals[i+':'+j]=ids;
}
const h144LessonMarkup=h119LessonMarkup;
h119LessonMarkup=function(i,j){
 const html=h144LessonMarkup(i,j),ids=h144Visuals[i+':'+j];if(!ids)return html;
 const h=document.createElement('div');h.innerHTML=html;const p=h.querySelector('.h119-lesson-text');if(p){const headers=[...p.querySelectorAll('h3')],target=headers.find(x=>x.textContent==='مثال عملي');if(target)target.insertAdjacentHTML('afterend',heBoard(ids)+'<p class="hd-muted">صور مرجعية لأنواع القطع؛ الألوان ممكن تختلف عن المثال.</p>')}return h.innerHTML;
};

/* v145: complete the 120-lesson reading-first academy, with advanced tailoring and finishing. */
const h145Lessons=[[2,5,"البدلة والبليزر والسبورت كوت","البدلة جاكيت وبنطلون من نفس القماش، والبليزر قطعة مستقلة، والسبورت كوت غالبًا أكثر مرونة في الخامة والنقشة. الفرق مهم عند اختيار البنطلون.","بدلة كحلي كاملة للاجتماع الرسمي؛ بليزر كحلي مع صوف رمادي للقاء أقل رسمية.","ما تستخدمش جاكيت البدلة كبليزر تلقائيًا؛ القماش والتفاصيل ممكن يوضحوا إنه جزء من بدلة.",[601,101,102]],[2,5,"البدلة السنجل والدبل","السنجل بريستد صف واحد من الأزرار، والدبل صفان مع تداخل أكبر في الأمام. الدبل له حضور بصري أقوى غالبًا، لكنه مش بالضرورة أكثر رسمية في كل تصميم.","سنجل كحلي بزرارين للشغل، ودبل رمادي بقصة متوازنة لمناسبة مرتبة.","اختار القصة المناسبة للكتف والصدر بدل الاعتماد على عدد الأزرار.",[601,602]],[2,5,"البدلة الثلاث قطع","الصديري بيضيف طبقة رسمية ويغطي منطقة الوسط. لازم أطوال القطع تتوافق عشان القميص ما يظهرش بين الصديري والبنطلون في الوقوف الطبيعي.","بدلة فحمية ثلاث قطع وقميص أبيض وكرافتة خمري وأوكسفورد أسود.","ما تختارش صديري ضيق أو قصير لمجرد إبراز الخصر.",[603,6,507,301]],[2,5,"البدلة الصيفية","النسيج المفتوح والوزن والبطانة عوامل مهمة. الكتان مناسب للمناسبات المرنة، والصوف الصيفي ممكن يكون أنسب لمكتب رسمي.","بدلة كتان بيج مع قميص أبيض ولوفر لمناسبة نهارية غير رسمية؛ صوف خفيف كحلي للاجتماع.","مش كل بدلة فاتحة خفيفة، ومش كل صوف شتوي.",[604,605,307]],[2,5,"اختيار لون البدلة الأولى","الكحلي والفحمي السادة اختيارات مرنة للمناسبات المهنية والرسمية التقليدية. راعِ الاستخدام المتكرر قبل شراء نقشات أو ألوان خاصة.","بدلة كحلي مع قميص أبيض وكرافتة خمري؛ أو قميص لبني وكرافتة كحلي هادية.","البدلة السوداء مش بالضرورة أفضل اختيار أول للشغل النهاري.",[601,6,507]],[2,5,"التوكسيدو وBlack Tie","التوكسيدو مختلف عن البدلة العادية في تفاصيل زي الياقة المواجهة بالحرير أو الساتان، والبنطلون المتوافق، والبابيون. التزم بصيغة الدعوة.","توكسيدو أسود وقميص مساء أبيض وبابيون أسود وحذاء رسمي ملائم.","ما تستبدلش التوكسيدو ببدلة سوداء عادية لو قواعد الدعوة بتطلب Black Tie.",[606,509,306]],[2,5,"White Tie والملابس الاحتفالية","White Tie من أكثر أنماط اللبس المسائي رسمية، ويرتبط بالفراك والصديري والبابيون الأبيضين وتفاصيل محددة. Morning Dress لباس نهاري مختلف.","فراك رسمي للمساء وفق قواعد الدعوة، أو Morning Coat لحفل نهاري تقليدي يتطلبه.","ما تخلطش بين الفراك المسائي والـMorning Coat أو التوكسيدو.",[608,609]],[2,3,"فتحات ظهر الجاكيت","الفتحتان الجانبيتان تسمحان بالحركة والوصول للجيوب غالبًا، والفتحة الواحدة تصميم شائع، والظهر بدون فتحات يعطي خطًا متصلًا لكن قد يقيّد الحركة.","جرّب الجاكيت وأنت واقف وقاعد، وراقب إن الفتحات تفضل مستقرة مش مشدودة.","ما تختارش الجاكيت من شكل الظهر على العلاقة بس.",[101,601]],[2,3,"Classic وSlim وModern Fit","الأسماء مش معيار ثابت بين الماركات. Classic غالبًا أوسع، وSlim أقرب للجسم، وModern بينهما حسب الشركة. المهم الحركة والخطوط النظيفة.","جرّب نفس المقاس في قصتين وراجع الصدر والوسط والفخذ عند الجلوس.","ما تشتريش Slim أصغر من مقاسك على أمل إن الشكل يبقى أشيك.",[610,611,612]],[1,8,"عرض الكرافتة وطولها","عرض الكرافتة بيتوازن عادة مع عرض ياقة الجاكيت وبنية الجسم. الطرف العريض غالبًا يوصل قرب حزام البنطلون في اللبس التقليدي.","كرافتة حرير متوسطة العرض مع بليزر بياقة متوسطة وقميص مناسب.","تجنب عقدة ضخمة مع ياقة قميص صغيرة، أو طول متطرف من غير قصد.",[507,6,101]],[1,8,"منديل الجيب والكرافتة","المنديل يكمل الكرافتة من غير تطابق حرفي. لون مشترك أو اختلاف خامة ونقشة بيدي شكل طبيعي.","كرافتة كحلي بنقط صغيرة ومنديل أبيض؛ أو كرافتة خمري ومنديل فيه لمسة خمري.","ما تعتبرش الطقم الجاهز المتطابق شرط للأناقة.",[507,510]],[1,8,"ربطة عنق تريكو ولا حرير","التريكو ملمسه أوضح وطابعه غالبًا أقل رسمية، والحرير المنسوج الناعم مرن للبدل الرسمية. الشكل واللمعان بيغيروا الانطباع.","كرافتة تريكو مع سبورت كوت، وحرير كحلي هادي مع بدلة فحمية.","تجنب الكرافتة الكاجوال لو الدعوة بتحدد لبس مساء رسمي.",[508,507,102]],[1,8,"الكبك ومشبك الكرافتة","الكبك مناسب للأكمام المصممة له، ومشبك الكرافتة يثبتها في القميص. التفاصيل الصغيرة تكفي من غير مبالغة.","كبك فضي بسيط مع قميص French cuff؛ مشبك أضيق من الكرافتة بين أزرار القميص المناسبة.","ما تستخدمش مشبك أعرض من الكرافتة أو كبك في كم غير مخصص له.",[511,512,507]],[1,8,"الحزام والحمالات","الحزام والحمالات بيؤدوا وظيفة تثبيت البنطلون بطريقتين مختلفتين. في التنسيق الكلاسيكي غالبًا تختار واحد منهم.","حزام جلد بسيط مع تشينو، أو حمالات مناسبة لبنطلون بدلة مصمم لها.","تجنب الجمع بينهم كقاعدة كلاسيكية إلا لو اختيار مقصود في تصميم خاص.",[501,513]],[1,8,"اختيار إطار النظارة","ركز على عرض الإطار وراحة الأنف والودنين وتناسبه مع الاستخدام. أشكال الوجه ممكن تساعد في التجربة، لكنها مش قوانين.","جرّب Aviator وWayfarer وClubmaster، وقارن الراحة والعرض في المراية.","ما تعتمدش على لون العدسة للحماية من الأشعة؛ راجع مواصفات UV.",[514,515,516]],[1,8,"الساعة وسوارها","حجم الساعة وسمكها وطابع السوار بيأثروا على التنسيق. الجلد الناعم غالبًا هادي مع الرسمي، والمعدن والـNATO والمطاط مرنين حسب التصميم.","Dress Watch بسوار جلد مع بدلة؛ Field Watch مع NATO ولبس يومي؛ Diver مع سوار مناسب للنشاط.","ما تعتبرش كل ساعة مقاومة للمياه مناسبة للغوص؛ راجع تصنيفها.",[401,404,403,411,413]],[1,8,"اختيار الشنطة الرجالي","شكل الشنطة يتبع احتياجك ودرجة الرسمية. البريف كيس المنظم مناسب للشغل، والويكندر مناسب للسفر القصير.","شنطة جلد بسيطة مع بليزر، وويكندر مع جينز وجاكيت عملي.","ما تختارش شنطة تقيلة أو صغيرة لمجرد شكلها لو مش بتخدم استخدامك.",[520,521]],[2,2,"تنسيق النقشات الدقيقة","النقشة الدقيقة قليلة التباين ممكن تقرأ من بعيد كأنها خامة سادة تقريبًا. ده بيسمح بإضافة تفصيلة أكبر من غير زحمة.","بليزر Herringbone هادي وقميص أبيض وكرافتة بنقشة كبيرة نسبيًا.","افحص الطقم من مسافة طبيعية؛ النقشات الدقيقة ممكن تتنافس لو قريبة في الحجم.",[102,6,507]],[2,2,"تكرار اللون من غير تطابق","تكرار لون مساعد في تفصيلتين بعيدتين بصريًا بيربط الطقم، لكن مش لازم نفس الدرجة بالضبط.","كرافتة خمري ومنديل فيه نقطة خمري، مع بدلة كحلي وقميص أبيض.","تجنب تحويل كل الإكسسوارات لنفس اللون الصريح.",[507,510,601]],[2,2,"إدارة الألوان القوية","اللون المشبع في مساحة صغيرة يلفت النظر، وفي مساحة كبيرة بيحدد شخصية الطقم. استخدم محايدات وفرق تشبع مناسب للمناسبة.","بولو برتقالي محروق مع تشينو كريمي وحذاء بني؛ أو لمسة خردلي في منديل.","ما تجمعش ألوان قوية متساوية المساحة لو هدفك طقم هادي.",[3,206,510]],[2,1,"ملمس البدلة مع الإكسسوارات","القماش الناعم يناسب تفاصيل أكثر نعومة في الرسمي، والتويد والفلانيل ينسجموا مع خامات ذات ملمس واضح في التنسيق المرن.","بدلة صوف ناعم مع حرير وجلد مصقول؛ سبورت كوت تويد مع كرافتة تريكو وشامواه.","الملمس مش بديل لقواعد المناسبة؛ راعِ الطقس والرسمية.",[601,105,508,310]],[1,0,"العطر مع اللبس والمكان","اختيار العطر يرتبط بالجو والمكان والذوق أكتر من لون الملابس. في الأماكن المقفولة ابدأ بكمية قليلة، وجرّب الأداء على جلدك.","عطر حمضي أو عطري خفيف للشغل لو مناسب ليك؛ وعطر خشبي دافي لمساء بارد حسب ذوقك.","ما تحكمش على الأداء من التركيز المكتوب أو عدد الرشات وحده.",[]],[2,7,"مراجعة الإطلالة قبل الخروج","راجع المناسبة والمقاس والألوان والخامة والحذاء ونظافة القطع. المراية بإضاءة طبيعية بتساعدك تلاحظ التفاصيل.","قبل اجتماع: بدلة مناسبة للمكان، قميص مرتب، حذاء نظيف، وجورب يغطي الساق عند الجلوس.","ما تضيفش إكسسوار لمجرد ملء فراغ؛ أحيانًا حذف تفصيلة يحسن الطقم.",[601,6,301]]];
for(const [level,i,title,body,example,warning,ids] of h145Lessons){
 const j=hdGuides[i][2].length;hdGuides[i][2].push([title,body]);h119Levels[i].push(level);h142Details[i+':'+j]=[example,warning];if(ids.length)h144Visuals[i+':'+j]=ids;
}

/* v146: first fabric knowledge audit; citations limited to reviewed entries. */
const h146Sources={"shirt":["Proper Cloth — Dress Shirt Fabrics","https://propercloth.com/reference/dress-shirt-fabrics/"],"weight":["Proper Cloth — Fabric Thickness and Weight","https://propercloth.com/reference/fabric-thickness-weight/"],"weave":["CottonWorks — Basic Woven Fabric Designs","https://cottonworks.com/learning-hub/weaving/basic-woven-fabric-designs/"],"wool":["Woolmark — Wool Fibre Properties","https://www.woolmark.com/fibre"],"care":["Woolmark — Caring for Wool","https://www.woolmark.com/care/care-for-wool"],"denim":["CottonWorks — Denim Basics","https://cottonworks.com/learning-hub/denim/denim-basics/"],"hopsack":["Permanent Style — Guide to Hopsack","https://www.permanentstyle.com/2023/07/the-guide-to-hopsack-and-mesh-mock-leno-basket-weave.html"],"summer":["Permanent Style — Summer Jacket Cloths","https://www.permanentstyle.com/2017/07/the-guide-to-summer-jacket-cloths.html"],"oxford":["Proper Cloth — Oxford Cloth","https://propercloth.com/reference/oxford-cloth/"],"poplin":["Proper Cloth — Broadcloth","https://propercloth.com/reference/broadcloth/"],"twil":["Proper Cloth — Twill","https://propercloth.com/reference/twill/"]};
const h146Audit={"Cotton":["ليف طبيعي نباتي","مش كل قماش قطني بنفس السمك أو الملمس: البوبلين والتويل والأكسفورد أمثلة لبناء مختلف. عند شراء قميص للحر قارن السمك والشفافية، مش اسم الليف وحده.","قميص بوبلين قطني للشغل وتشينو تويل للمشاوير. دي أمثلة تنسيق من هندام.",["shirt","weight","weave"]],"Linen":["ليف طبيعي من الكتان","قماش القمصان الكتاني غالبًا ملمسه جاف نسبيًا ويتجعد بسهولة. خلط القطن والكتان ممكن يقلل التجعد مقارنة بكتان خالص حسب البناء.","للرياض اختار قميص كتان خفيف بعد تجربة الشفافية في ضوء النهار.",["shirt","weight"]],"Wool":["ليف طبيعي حيواني","الصوف الميرينو له خصائص مرتبطة بإدارة الرطوبة واستعادة الشكل. الصوف مش مرادف لقماش شتوي؛ نوع الغزل وبناء النسيج ووزنه والبطانة بيفرقوا.","بدلة صوف عالية البرم بنسيج مناسب للحر، أو معطف صوف كثيف للبرد. اتبع بطاقة العناية.",["wool","care","summer"]],"Denim":["قماش منسوج؛ غالبًا تويل","الدنيم التقليدي فيه خيوط طولية مصبوغة بالنيلي وخيوط عرضية فاتحة، لكن مش كل دنيم بنفس اللون أو التركيب. تويل 3/1 بناء شائع في أقمشة البناطيل.","جينز غامق سادة مع أكسفورد، أو جاكيت دنيم مع تشينو مختلف في اللون.",["weave","denim"]],"Twill":["طريقة نسج","الخط القطري هو العلامة الأساسية للتويل. اتجاه الخط ونظام تعاشق الخيوط بيتغيروا بين الأنواع؛ التويل مش اسم ليف ولا ضمان للسمك.","قميص تويل خفيف للشغل، وتشينو تويل أثقل للمشاوير.",["weave","twil","weight"]],"Oxford cloth":["نسيج قمصان من عائلة نسج السلة","الأكسفورد التقليدي ملمسه واضح وأقل رسمية غالبًا من البوبلين. الـPinpoint والـRoyal Oxford لهم بناء ومظهر مختلفين، فلا تحكم عليهم من الاسم وحده.","أكسفورد مع تشينو ولوفر للكاجوال الراقي.",["shirt","oxford"]],"Poplin":["نسيج سادة","البوبلين والبروادكلوث متشابهين جدًا في القمصان؛ تقنيًا قد تختلف سماكة خيوط السدى واللحمة في البوبلين. سطحه غالبًا أملس ومناسب لقميص رسمي.","قميص أبيض بوبلين مع بدلة كحلي؛ راجع الشفافية قبل الشراء.",["shirt","poplin","weight"]],"Flannel":["قماش بتشطيب ممشط غالبًا","فلانيل القمصان ممكن يكون قطن أو خليط؛ مش شرط صوف. سمك القماش ونوع الألياف يحددوا دفاه، والملمس الوبري شائع.","قميص فلانيل كاروه مع جينز سادة في الجو البارد.",["shirt","weight"]],"Seersucker":["قماش بسطح متموج","التموج بيساعد على تقليل التلامس مع الجلد وتوفير مساحات للهواء. اللون الأبيض واللبني شائعين، لكن النقشة مش شرط لتعريف القماش.","قميص سيرساكر مع شورت سادة؛ اتبع بطاقة العناية عشان تحافظ على التموج.",["shirt"]],"Chambray":["قماش منسوج بنسيج سادة","الشامبراي مش دنيم بالضرورة؛ القماش ممكن يشبهه في اللون، لكن بناء النسيج السادة مختلف عن التويل الشائع في الدنيم.","قميص شامبراي مع تشينو بيج أو جينز بدرجة متباينة.",["shirt","weight","weave"]],"Gabardine":["نسيج تويل متماسك","الجبردين من الأقمشة المرتبطة ببناء التويل، والخط القطري يساعد في تمييزه. اسم النسيج وحده لا يحدد نوع الألياف.","ترنش جبردين مع قميص وبنطلون مفصل؛ راجع بطاقة التركيب والعناية.",["weave"]],"Satin":["طريقة نسج وتشطيب بصري","سطح الساتان اللامع مرتبط ببنية النسج وطول أجزاء الخيوط الظاهرة. في اصطلاح CottonWorks الفني يُفرّق بين satin الحريري وsateen من ألياف أخرى، وفي السوق كلمة ساتان تُستخدم بشكل أوسع؛ اقرأ بطاقة التركيب.","ياقة توكسيدو لامعة مع صوف مطفي؛ تجنب الاحتكاك والخطافات.",["weave"]],"Hopsack":["نسيج سلة","الهوبساك مش نوع ليف؛ فيه أقمشة صوفية مناسبة لبليزر الصيف، لكن درجة انفتاحها ووزنها بتختلف بين الأقمشة.","بليزر هوبساك كحلي مع بنطلون رمادي وقميص فاتح.",["hopsack","summer"]],"Fresco-style wool":["غزل عالي البرم وقماش صوفي مناسب للحر في بعض التركيبات","البرم العالي يصف الغزل، والهوبساك يصف النسيج؛ الاتنين مش مترادفين. اختار قماش مخصص للبدلة أو الجاكيت حسب الاستخدام، وقارن الوزن وانفتاح النسج.","بدلة صوف عالية البرم مع بطانة مناسبة للجو الحار. كلمة Fresco مش اسم عام لكل صوف صيفي.",["summer","hopsack"]]};
const h146Texture=h117Show;
h117Show=function(kind){
 h146Texture(kind);if(kind!=='texture')return;
 const a=hePanel()?.querySelector('.h117');if(!a)return;
 const entries=[...a.querySelectorAll('.h142-entry')].slice(0,h142Fabrics.length);
 entries.forEach((el,i)=>{
  const key=h142Fabrics[i][1],r=h146Audit[key];if(!r)return;
  const summary=el.querySelector('summary');const badge=document.createElement('span');badge.className='h146-reviewed';badge.textContent='موثق جزئيًا';summary.append(badge);
  const p=el.querySelector('p');if(p)p.textContent=r[1];
  const extra=document.createElement('div');extra.className='h146-notes';
  extra.innerHTML='<p><b>التصنيف الفني:</b> '+h119E(r[0])+'</p><p><b>تطبيق من هندام:</b> '+h119E(r[2])+'</p><details class="h146-refs"><summary>المراجع والمصادر</summary>'+r[3].map(k=>{const s=h146Sources[k];return '<a href="'+h119E(s[1])+'" target="_blank" rel="noopener noreferrer">'+h119E(s[0])+' ↗</a>'}).join('')+'<small>مراجعة المعلومات الفنية الأساسية؛ أمثلة التنسيق إرشادية، والعناية حسب بطاقة القطعة.</small></details>';el.append(extra);
 });
 const intro=a.querySelector('.h142-search');if(intro)intro.insertAdjacentHTML('beforebegin','<p class="hd-muted">المراجعة المرجعية: '+Object.keys(h146Audit).length+' من '+h142Fabrics.length+' خامة. باقي الخامات في انتظار التدقيق.</p>');
};
const h146Css=document.createElement('style');h146Css.textContent='.h146-reviewed{font-size:10px;color:var(--gold);border:1px solid #c5a05955;border-radius:5px;padding:2px 5px;white-space:nowrap}.h146-refs{border-top:1px solid #c5a05944;padding:7px 0;margin-top:8px}.h146-refs a{display:block;direction:ltr;text-align:left;overflow-wrap:anywhere;color:var(--gold);font-size:12px;padding:7px 0}.h146-refs small{display:block;color:var(--muted);font-size:11px;line-height:1.6}.h142-entry>summary{flex-wrap:wrap}';document.head.append(h146Css);

/* v147: second fabric reference pass; partial source review, not full certification. */
Object.assign(h146Sources,{"fib":["Coats — Know About Textile Fibres","https://www.coats.com/en-us/info-hub/know-about-textile-fibres/"],"ly":["Textile Index — Fiber Index","https://www.textileindex.org/en/materials/fibers/"],"cash":["FTC — Cachet of Cashmere","https://www.ftc.gov/business-guidance/resources/cachet-cashmere-complying-wool-products-labeling-act"],"silk":["Textile Index — Silk Fiber","https://www.textileindex.org/en/materials/fibers/silk/"],"cord":["Permanent Style — Guide to Corduroy","https://www.permanentstyle.com/2022/11/a-guide-to-corduroy-colours-wales-fibres-bunches.html"],"trouser":["Permanent Style — Guide to Trouser Cloths","https://www.permanentstyle.com/2019/09/the-guide-to-trouser-cloths.html"],"knit":["CottonWorks — Knit Basics","https://cottonworks.com/learning-hub/knitting/knit-basics/"],"single":["CottonWorks — Single & Double Knits","https://cottonworks.com/learning-hub/knitting/single-and-double-knits/"],"library":["CottonWorks — Material Library","https://cottonworks.com/product-innovation/material-library/"],"leather":["TL San Martín — Types of Leather","https://tlsanmartin.com/en/guides/types-of-leather/"],"shoe":["Kirby Allison — Leather Type Guide","https://help.kirbyallison.com/en-US/leather-type-guide-7523529"],"care2":["Xsensible — Leather Care","https://www.xsensible.com/en/guide/care/leather-care"],"rip":["Bientech — Ripstop Fabrics","https://www.bientech.com.tr/products-detail/ripstop-fabrics"]});
Object.assign(h146Audit,{"Cashmere":["ليف حيواني من ماعز الكشمير","الكشمير اسم لليف محدد، مش وصف لأي تريكو ناعم؛ ملمس المنتج لوحده مش وسيلة مؤكدة لتحديد تركيب الألياف.","بلوفر كشمير مع بنطلون صوف؛ اقرأ بطاقة التركيب والعناية.",["cash"]],"Silk":["ليف بروتيني طبيعي","الحرير ممكن يكون خيوط مستمرة أو ألياف قصيرة مغزولة؛ خواص القماش بتتغير حسب الغزل والنسج والتشطيب، مش كل حرير لامع.","كرافتة حرير مع بدلة صوف؛ اتبع تعليمات العناية الخاصة بالقطعة.",["silk"]],"Polyester":["ليف صناعي","البوليستر عائلة ألياف صناعية؛ خواص القماش النهائي تعتمد على تركيب الخيوط والنسيج والتشطيب، مش اسم الليف وحده.","في اللبس الرياضي قارن التهوية وإدارة العرق بدل الاعتماد على نسبة البوليستر فقط.",["fib","ly"]],"Nylon":["ليف صناعي من البولي أميد","النايلون ينتمي لعائلة البولي أميد. وجوده في جاكيت لا يعني تلقائيًا إن الجاكيت مضاد للمياه.","جاكيت خفيف للرياح؛ افحص مواصفات مقاومة المطر والبطانة.",["fib","rip"]],"Viscose":["ليف سليلوز مجدد","الفيسكوز من الألياف المصنعة من السليلوز، مش من نفس فئة البوليستر. الأنواع تختلف في خواصها، خصوصًا وهي مبلولة.","قميص صيفي بانسدال مريح؛ راجع البطاقة قبل الغسيل.",["fib","ly"]],"Lyocell":["ليف سليلوز مجدد","الليوسيل له مسار تصنيع مختلف عن الفيسكوز التقليدي؛ خصائص القطعة تعتمد أيضًا على النسيج والتشطيب.","قميص أو بنطلون بانسدال ناعم؛ جرّب الملمس والحركة.",["ly"]],"Elastane":["ليف صناعي مرن","الإيلاستين أو Spandex يستخدم لإضافة المرونة؛ نسبته مش مقياس مستقل لراحة القطعة، لأن البناء والقصة مهمين.","تشينو بخليط مرن للمشاوير؛ تجنب الحرارة المخالفة للبطاقة.",["ly"]],"Tweed":["قماش تقليدي ذو ملمس واضح","التويد له درجات مختلفة في الملمس والوزن؛ قماش الجاكيت مش بالضرورة مناسب لبنطلون حتى لو الاسم واحد.","سبورت كوت تويد مع تريكو وبنطلون سادة.",["cord","trouser"]],"Corduroy":["قماش وبري بأضلاع طولية","عرض الأضلاع وكثافة النسيج يغيروا المظهر والوزن. الكوردروي من عائلة الأقمشة الوبرية، مش مجرد أي نسيج مخطط.","كوردروي بني مع قميص أكسفورد أو تريكو ناعم.",["cord"]],"Moleskin":["قماش قطني كثيف غالبًا","المولسكين خيار للبناطيل الكاجوال الشتوية، وملمسه مختلف عن الأضلاع البارزة للكوردروي؛ اسم القماش لا يعني إنه جلد حيوان.","بنطلون مولسكين مع أوفرشيرت وبوت؛ افحص الوزن قبل الشراء.",["cord","trouser"]],"Piqué":["بناء نسيجي محبب؛ شائع في التريكو","في البيكيه المحبوك بتساهم غرز التَك في تكوين الملمس، وفيه أنواع مختلفة من البيكيه مش كلها بنفس التركيب.","بولو بيكيه مع تشينو؛ راجع بطاقة الألياف والوزن.",["knit","single"]],"Jersey":["بناء تريكو","الجيرسي يعتمد على حلقات محبوكة؛ مش اسم ليف. يمكن تصنيعه من القطن أو خلطات أخرى.","تيشيرت جيرسي متماسك مع جينز أو تشينو.",["knit","single"]],"French Terry":["تريكو بسطح داخلي حلقي غالبًا","الفرنش تيري بيتميز بحلقات على الجانب الداخلي في البناء الشائع، وهو مختلف عن الفليس الممشط.","سويت شيرت فرنش تيري في جو معتدل؛ اختار الوزن المناسب.",["single"]],"Fleece":["قماش أو تريكو بسطح وبري","الفليس مش بالضرورة بوليستر: بعض الأقمشة القطنية المحبوكة تتحول لسطح وبري بالتمشيط. التركيب والوزن يغيروا الدفا.","هودي فليس للبرد المعتدل؛ اقرأ نسبة الألياف.",["knit","single","library"]],"Velvet":["قماش بسطح وبري","الكوردروي مرتبط بعائلة المخمل، لكن سطحه مقسم لأضلاع. المخمل السادة له مظهر مختلف؛ اتجاه الوبر يؤثر على الشكل.","جاكيت مخمل للمساء غير الرسمي حسب الدعوة؛ تجنب الضغط على الوبر.",["cord"]],"Smooth leather":["جلد بتشطيب أملس","الجلد الناعم يحتاج طريقة عناية مختلفة عن السويد والنوبوك؛ منتجات التنظيف والتلميع لازم تناسب نوع التشطيب.","أوكسفورد جلد ناعم مع بدلة، ونظفه بمنتج مخصص.",["leather","shoe","care2"]],"Suede":["جلد بسطح وبري","السويد يرتبط بسطح داخلي أو طبقة مشقوقة ذات وبر، ويختلف عن النوبوك المصنفر من جهة الحبيبات الخارجية.","لوفر شامواه مع تشينو؛ استخدم فرشاة مناسبة بعد الجفاف.",["leather","shoe","care2"]],"Nubuck":["جلد بسطح حبيبات خارجي مصنفر","النوبوك والشمواه متشابهين في الملمس، لكن مصدر السطح الوبري مختلف. العناية بمنتجات ملائمة للنوبوك.","بوت نوبوك مع جينز؛ تجنب كريم التلميع العادي.",["leather","care2"]],"Patent leather":["جلد بتشطيب مطلي لامع","اللمعة ناتجة عن التشطيب السطحي؛ وفي السوق فيه مواد صناعية بتقلد المظهر. راجع وصف المنتج بدل الحكم بالعين.","أوكسفورد لامع مع توكسيدو حسب قواعد الدعوة؛ استخدم عناية خاصة بالطلاء.",["leather","shoe","care2"]],"Canvas":["نسيج متين غالبًا سادة","الكانفاس ممكن يتصنع من القطن كما في نماذج CottonWorks، لكن اسم القماش مش ضمان لتركيب واحد أو مقاومة المياه.","سنيكرز كانفاس مع شورت تشينو؛ اقرأ تعليمات العناية.",["library"]],"Ripstop":["نسيج بتقوية شبكية","خيوط تقوية موزعة في شبكة تحد من انتشار التمزق؛ ده مش معناه إن القماش لا يتمزق أو إنه مقاوم للماء تلقائيًا.","جاكيت أو كارغو عملي؛ راجع مواصفات الطلاء لو محتاج مقاومة المطر.",["rip"]]});

/* v148: pattern reference pass; editorial examples kept separate. */
const h148Sources=[["Gentleman's Gazette — Stripes","https://www.gentlemansgazette.com/stripes-menswear-different-types/"],["Gentleman's Gazette — Checks","https://www.gentlemansgazette.com/grids-plaids-windowpanes/"],["Permanent Style — Weaves and designs","https://www.permanentstyle.com/2017/01/the-guide-to-cloth-weaves-and-designs.html"],["Gentleman's Gazette — Color & Pattern Matching","https://www.gentlemansgazette.com/how-match-colors-patterns/"],["Artlandia — Pattern Design Glossary","https://artlandia.com/wonderland/glossary/"],["Apparel Search — Motifs","https://www.apparelsearch.com/print_design/motif_styles_vocabulary.html"],["Fibers of Earth — Weaves & patterns","https://www.hendrickresearch.com/fibers/weaves/index.html"],["Tailor Guide — Suit Weaves and Patterns","https://tailorguide.net/guide/fabrics/suit-weaves-and-patterns"]];
const h148Patterns=[["Pinstripe","خطوط رفيعة منفصلة، تختلف عن الخط الطباشيري الأعرض والأقل حدة.","بدلة كحلي وقميص سادة؛ مناسبة للشغل الرسمي حسب السياق.",[0,2,3]],["Chalk stripe","خطوط بحواف ناعمة تشبه أثر الطباشير؛ تظهر خصوصًا في بعض أقمشة الصوف.","بدلة فحمية وقميص أبيض وربطة هادية.",[0,2]],["Bengal stripe","خطوط متبادلة متقاربة العرض في القمصان.","قميص لبني مخطط مع تشينو كحلي.",[0]],["Awning stripe","خطوط عريضة ذات حضور قوي؛ عرض الخط هو الفارق المهم.","قميص صيفي مع شورت سادة.",[0]],["Breton stripe","خطوط أفقية بطابع بحري؛ ليست كل الخطوط الأفقية بريتون بالمعنى التاريخي.","تيشيرت مخطط وتشينو رملي.",[0]],["Regimental stripe","خطوط قطرية في ربطات العنق؛ بعض التركيبات لها دلالات مؤسسية تاريخية.","كرافتة مخططة وقميص سادة؛ راعِ دلالات ألوان النوادي.",[0]],["Windowpane","شبكة مربعات واسعة بخطوط واضحة؛ أكثر بروزًا عادةً من الكاروه الدقيق.","بليزر كاروه نافذة وبنطلون رمادي سادة.",[1,2]],["Gingham","مربعات ناتجة عن تقاطع خطوط متساوية عادةً، وتظهر درجات مختلفة عند التقاطع.","قميص جينجهام مع تشينو سادة.",[1]],["Tartan","ترتيب متكرر من خطوط متقاطعة مختلفة العرض واللون؛ مش كل كاروه تارتان.","قميص تارتان وجينز داكن.",[1,4]],["Glen check","نمط مركب من وحدات كاروه صغيرة وكبيرة وقد يتضمن وحدات مسننة.","بدلة جلين هادية مع قميص سادة.",[1,2]],["Prince of Wales","الاسم يُستخدم كثيرًا بالتبادل مع Glen check، وقد يشير في بعض الاستخدامات إلى نسخة بخط إضافي ملون؛ الفرق مش ثابت تجاريًا.","كرر لون الخط الإضافي في إكسسوار صغير لو موجود.",[2,7]],["Houndstooth","وحدات مسننة مميزة بدل المربعات المنتظمة.","سبورت كوت بنقشة صغيرة وبنطلون سادة.",[1,2,6]],["Puppytooth","تسمية شائعة للهاوندز توث الدقيق؛ حجم النقشة يغير ظهورها من بعيد.","جاكيت دقيق النقشة مع قميص سادة.",[1,7]],["Herringbone","تغيير اتجاه خطوط التويل على فترات يعطي شكل عظمة السمكة؛ قد يكون بناء نسيجي مش طباعة.","بليزر صوف هيرينجبون وتريكو ناعم.",[2,7]],["Chevron","شكل زجزاج متكرر برؤوس واضحة؛ يختلف بصريًا عن الانقطاعات المعتادة في الهيرينجبون.","قطعة واحدة بنقشة واضحة وباقي الطقم سادة.",[4,6]],["Birdseye","نمط نسيجي صغير يشبه العين؛ قد يبدو قريبًا من السادة من بعيد.","بدلة بيردز آي داكنة وقميص أبيض.",[7]],["Nailhead","وحدات دقيقة منتظمة تعطي ملمسًا بصريًا قريبًا من السادة.","بدلة نيل هيد وكرافتة هادية.",[7]],["Paisley","وحدات زخرفية منحنية تشبه القطرة، وقد تُنسج أو تُطبع.","كرافتة بيزلي مع قميص سادة أو خطوط مختلفة الحجم.",[3,4,5]],["Polka dot","دوائر متكررة على خلفية؛ الحجم والتباين يحددان حضورها.","كرافتة بنقط متوسطة مع بدلة سادة.",[4,5,6]],["Micro dot","نقط صغيرة جدًا؛ وصف للحجم أكثر من كونه عائلة مستقلة.","كرافتة بنقط دقيقة مع قميص سادة.",[5]],["Floral","زخارف مستوحاة من الزهور؛ ممكن تكون دقيقة أو كبيرة.","قميص صيفي بنقشة زهور وبنطلون محايد.",[4,5,6]],["Tropical","طابع نباتي أو استوائي، وقد يتداخل مع Floral؛ مش تصنيفًا حصريًا.","قميص أوراق استوائية وشورت سادة.",[4,6]],["Geometric","عائلة واسعة من الأشكال الهندسية المتكررة؛ تشمل أنماطًا فرعية متعددة.","كرافتة هندسية صغيرة مع قميص بسيط.",[4,5]],["Camouflage","أشكال متداخلة تكسر الحدود البصرية؛ مش لازم تكون خضراء.","كارغو كاموفلاج مع تيشيرت سادة.",[4,6]],["Fair Isle","تقليد حياكة من شتلاند يعتمد على زخارف متكررة بخيوط ألوان متعددة؛ مش كل تريكو منقوش Fair Isle أصلي.","بلوفر Fair Isle مع جينز داكن.",[6]]];
const h148Texture=h117Show;
h117Show=function(kind){
 h148Texture(kind);if(kind!=='texture')return;
 const a=hePanel()?.querySelector('.h117');if(!a)return;
 const entries=[...a.querySelectorAll('.h142-entry')].slice(h142Fabrics.length);
 entries.forEach((el,i)=>{const r=h148Patterns[i];if(!r)return;
 const p=el.querySelector('p');if(p)p.textContent=r[1];
 const old=el.querySelectorAll('p')[1];if(old)old.remove();
 const d=document.createElement('div');d.innerHTML='<p><b>تطبيق من هندام:</b> '+h119E(r[2])+'</p><details class="h146-refs"><summary>المراجع والمصادر</summary>'+r[3].map(k=>{const s=h148Sources[k];return '<a href="'+h119E(s[1])+'" target="_blank" rel="noopener noreferrer">'+h119E(s[0])+'</a>'}).join('')+'<small>مراجعة مرجعية أولية؛ التنسيقات اقتراحات مرنة وليست قواعد ثابتة.</small></details>';el.append(d);
 });
 const heading=[...a.querySelectorAll('h3')].find(x=>x.textContent.startsWith('دليل النقشات'));if(heading)heading.insertAdjacentHTML('afterend','<p class="hd-muted">25 نقشة بمراجع أولية. حجم النقشة والتباين والخامة والمناسبة عوامل بتحدد رسميتها.</p>');
};

/* v149: color reference audit; traditional RYB is a teaching model, not a colorimetric claim. */
const h149Refs=[["Adobe — Colour Palette Guide","https://www.adobe.com/uk/creativecloud/design/discover/color-palette.html"],["Adobe — Colour Wheel Combinations","https://www.adobe.com/uk/creativecloud/design/discover/color-wheel.html"],["Adobe — Colour Contrast Guide","https://www.adobe.com/uk/creativecloud/design/discover/color-contrast.html"],["Permanent Style — What colour theory can teach you about clothing","https://www.permanentstyle.com/2024/01/what-colour-theory-can-teach-you-about-clothing.html"],["Permanent Style — Dressing for complexion and skin colour","https://www.permanentstyle.com/2019/03/dressing-for-complexion-and-skin-colour-should-you-care.html"],["Gentleman's Gazette — Color & Pattern Matching","https://www.gentlemansgazette.com/how-match-colors-patterns/"],["Gentleman's Gazette — Shopping for classic menswear online","https://www.gentlemansgazette.com/how-to-shop-for-classic-menswear-online/"]];
const h149Rows=[["حياديات بالكامل",["#e9dfcc","#ad9778","#513a2a"],"بولو كريمي + تشينو رملي + لوفر بني","دي حياديات عملية في الملابس، مش كلها ألوان عديمة الصبغة بالمعنى الفني. اختلاف الفاتحية والملمس بيدي عمق.",[3,5]],["درجات لون واحد",["#a3bed4","#53769a","#20324c"],"قميص لبني + بنطلون أزرق متوسط + جاكيت كحلي","عائلة لونية واحدة بدرجات فاتحية وتشبع مختلفة. إضافة حذاء بني تجعل الطقم أحاديًا مع محايد مساعد.",[0,1,3]],["محايد + لون صريح",["#6f3948","#d6c4a6","#65482f"],"بولو خمري + تشينو بيج + حذاء بني","ده توزيع لأدوار الألوان، مش علاقة هندسية مستقلة على العجلة؛ الخمري ممكن يكون مطفي.",[3,5]],["ألوان متقاربة",["#345d79","#426b6d","#527052"],"قميص أزرق + أوفرشيرت بترولي + لمسة أخضر هادي","عائلات متجاورة في العجلة المختارة؛ درجات الملابس تقريبية مش تطابق هندسي دقيق.",[0,1,3]],["ألوان متقابلة",["#23354e","#b66b35","#d6c4a6"],"بليزر كحلي + تشينو بيج + منديل برتقالي محروق","الأزرق والبرتقالي متقابلان على عجلة RYB التعليمية؛ المحايد مساعد، وتقليل التشبع أو المساحة يخفف التنافس.",[0,1,3]],["محايد + لونين",["#91aec9","#c6af8c","#703344"],"قميص لبني + تشينو بيج + لوفر خمري","توزيع عملي لأدوار الألوان، ممكن يضم علاقات مختلفة على العجلة.",[3,5]],["متقابلة منقسمة",["#436cb0","#a6523c","#bd9852"],"جاكيت أزرق + لمسات طوبي وعسلي + قاعدة محايدة","على RYB مقابل الأزرق هو البرتقالي، وجاراه الأحمر البرتقالي والأصفر البرتقالي. الدرجات المعروضة تقريبية.",[0,1,3]],["ثلاثية",["#923e42","#bba557","#436cb0"],"كحلي غالب + لمسات أحمر مطفي وخردلي","ثلاث عائلات بفواصل أربعة قطاعات على عجلة 12 قطاعًا: الأحمر والأصفر والأزرق مثلًا.",[0,1,3]],["رباعية",["#923e42","#b66b35","#527052","#436cb0"],"كحلي وأخضر هادي + لمسات أحمر مطفي وبرتقالي محروق","زوجان متقابلان: أحمر/أخضر وأزرق/برتقالي على RYB. استخدم لونًا غالبًا ولمسات أقل مساحة.",[0,1,3]],["مربعة",["#923e42","#bd9852","#527052","#555779"],"قاعدة محايدة + أخضر داكن + لمسات أحمر هادي وعسلي ونيلي بنفسجي","أربع عائلات تفصلها ثلاثة قطاعات بالتساوي. المثال تقريبي لدرجات الملابس.",[0,1,3]],["تنسيق حر",["#23354e","#795139","#e8dfce","#68734d"],"بولو كحلي + تشينو كريمي + لوفر بني + جاكيت زيتي","اختيار مرن مش علاقة هندسية محددة. نجاح الطقم مش مرتبط بتسمية العلاقة وحدها.",[3,5]]];
const h149Links=ids=>'<details class="h146-refs"><summary>المراجع والمصادر</summary>'+ids.map(i=>'<a href="'+h119E(h149Refs[i][1])+'" target="_blank" rel="noopener noreferrer">'+h119E(h149Refs[i][0])+'</a>').join('')+'<small>الأمثلة من هندام؛ التناغم اقتراح بصري مش قاعدة ملزمة.</small></details>';
const h149Guide=hwOpen;
hwOpen=function(){
 h149Guide();const p=hePanel();if(!p)return;
 const fold=[...p.querySelectorAll('details')].find(x=>x.querySelector('summary')?.textContent==='11 مثال عملي لتنسيق الألوان');
 if(fold)fold.innerHTML='<summary>11 طريقة تنسيق · مراجعة مرجعية أولية</summary>'+h149Rows.map(x=>'<section><h3>'+h119E(x[0])+'</h3>'+heSwatches(x[1])+'<p><b>جرّب:</b> '+h119E(x[2])+'</p><p>'+h119E(x[3])+'</p>'+h149Links(x[4])+'</section>').join('');
 const shell=p.querySelector('.hp-shell');if(shell){const d=document.createElement('details');d.className='h119-advanced-colors';d.innerHTML='<summary>إزاي تفهم عجلة الألوان؟</summary><p>العجلة هنا RYB تقليدية للتعلم، مش نموذج RGB للشاشات أو قياس دقيق لألوان الأقمشة. العلاقات الهندسية تتبع قطاعات العجلة المختارة؛ الألوان المطفية والمحايدات ودرجات الملابس تقريبية.</p><p>الكحلي والبني والبيج محايدات عملية رغم إن ليهم صبغة لونية. قاعدة 60–30–10 مجرد طريقة لتوزيع الانتباه، مش قانون للملابس. مفيش علاقة هندسية تضمن إن الطقم مناسب للمكان أو الخامة.</p>'+h149Links([0,1,3,5]);shell.after(d)}
};
const h149Shades=h116Article;
h116Article=function(kind){h149Shades(kind);if(kind!=='shades')return;const a=hePanel()?.querySelector('.h116-article');if(!a)return;a.insertAdjacentHTML('beforeend','<section><h3>اللون والتشبع والفاتحية</h3><p>Hue هو عائلة اللون، Saturation قوته اللونية، وValue درجة الفاتح والغامق في الاستخدام التعليمي. أنظمة القياس المختلفة بتستخدم تعريفات مختلفة للفَاتحية والسطوع. الخامة والإضاءة والشاشة بتغير الإحساس باللون.</p><p>اختيار ألوان البشرة والتباين الشخصي وسيلة للتجربة مش تصنيف ثابت. جرّب القطعة قرب الوجه في ضوء طبيعي وقارنها بدرجات تانية.</p>'+h149Links([2,3,4,6])+'</section>')};

/* v150: upper garment editorial review with article-level references where available. */
const h150Refs=[["FashionBeans — Wardrobe Basics","https://www.fashionbeans.com/2013/mens-wardrobe-basics/"],["GQ — Polo shirts","https://www.gq.com/story/best-stuff-polos"],["Adam & Westcott — Henley guide","https://adam-westcott.com/blogs/news/mens-henley-shirt-guide?_pos=15&_sid=ae4a9a923&_ss=r"],["MR PORTER — Rugby shirt","https://www.mrporter.com/en-sa/journal/fashion/rugby-shirt-men-25421488"],["Proper Cloth — Casual Shirt Guide","https://propercloth.com/casual-shirt-guide"],["Permanent Style — Knitwear capsule","https://www.permanentstyle.com/2023/09/if-you-only-owned-five-pieces-of-knitwear.html"],["MR PORTER — Knitwear guide","https://www.mrporter.com/en-us/journal/fashion/knitwear-guide-25077646"],["The Manual — Sweater types","https://www.themanual.com/fashion/mens-sweaters-style-guide/"],["Real Men Real Style — Sweater vest","https://www.realmenrealstyle.com/sweater-vest/"],["GQ — Sweatshirts","https://www.gq.com/story/best-mens-sweatshirts"],["FashionBeans — Hoodies","https://www.fashionbeans.com/article/how-to-wear-hoodies/"],["FashionBeans — Zip hoodies","https://www.fashionbeans.com/article/best-zip-up-hoodies-for-men/"],["H&M — Knitwear styles","https://www2.hm.com/en_us/editorial/inspiration/mens-knitwear-styles-to-own.html"]];
const h150Tops=[[1,"Crew Neck T-shirt","فتحة رقبة دائرية؛ قطعة يومية، وممكن تتلبس كطبقة داخلية. القطن شائع لكنه مش شرط.","جيرسي خفيف للصيف أو وزن متوسط للطبقات؛ راقب ثبات الياقة والشفافية.","أبيض مع جينز غامق وسنيكرز؛ كريمي مع تشينو زيتي.","كاجوال؛ مش بديل للقميص الرسمي.",[0]],[2,"V-neck T-shirt","فتحة رقبة على شكل V؛ عمقها جزء من التصميم، مش معيار للجودة.","جيرسي قطني أو خليط؛ جرّب فتحة مناسبة لراحتك.","رمادي مع تشينو كحلي وسنيكرز؛ أو طبقة داخلية تحت قميص مفتوح.","كاجوال؛ الفتحة العميقة اختيار ذوقي مش خطأ مطلق.",[0]],[3,"Polo Shirt","ياقة مع فتحة أمامية قصيرة عادةً؛ البيكيه شائع لكن فيه بولو جيرسي وتريكو.","راجع وزن القماش وثبات الياقة وراحة الأكمام.","كحلي مع تشينو بيج ولوفر؛ أبيض مع شورت مفصل.","كاجوال إلى Smart Casual حسب التصميم، مش رسمي تلقائيًا.",[1,12]],[4,"Henley","قطعة بدون ياقة وبفتحة قصيرة بأزرار؛ تميزها الفتحة عن التيشيرت العادي.","جيرسي أو نسيج محبوك بارز، والوزن حسب الجو.","كريمي مع جينز وبوت تشوكا؛ أو تحت كارديجان.","كاجوال؛ اختار اتساعًا مريحًا عند الصدر.",[2]],[5,"Rugby Shirt","قطعة مستوحاة من الراجبي، شائعة في Preppy، بياقة قوية وخطوط أحيانًا؛ مش كل تصميم لازم يكون مخطط.","قطن متماسك غالبًا مع ياقة تويل؛ الجسم ممكن يكون محبوكًا.","راجبي كحلي وخمري مع جينز مستقيم وسنيكرز.","كاجوال؛ خفف النقشات المنافسة.",[3]],[6,"Dress Shirt","قميص مصمم للتنسيق المرتب مع البدلة؛ شكل الياقة والأكمام والقماش يفرقوا.","بوبلين أو تويل ناعم من القطن شائعان؛ القماش مش التعريف الوحيد.","أبيض مع بدلة فحمية وأوكسفورد؛ لبني مع بدلة كحلي.","رسمي حسب التفاصيل؛ قميص التوكسيدو له مواصفات خاصة.",[]],[7,"Oxford Shirt","أكسفورد اسم نسيج، وOCBD يجمعه مع ياقة مثبتة بأزرار؛ مش كل أكسفورد Button-down.","ملمس السلة ظاهر؛ الأوزان والأنواع تختلف.","لبني مع تشينو بيج ولوفر؛ أو مفتوح فوق تيشيرت.","كاجوال راقي غالبًا؛ بعض الأنواع أنعم وأكثر رسمية.",[4]],[8,"Linen Shirt","الكتان يصف الليف، مش تصميم الياقة. التجعد الطبيعي جزء من مظهره المعتاد.","اختار الوزن والشفافية والبطانة حسب الجو؛ ممكن خليط قطن وكتان.","أبيض مع بنطلون رملي ولوفر سويد.","كاجوال إلى راقي؛ الرسمية تعتمد على القصة والمناسبة.",[4]],[9,"Camp Collar Shirt","ياقة مفتوحة ومنبسطة غالبًا، شائعة في قمصان المصيف؛ مش كل قميص مفتوح الأزرار Camp Collar.","كتان أو فيسكوز أو قطن حسب الانسدال والجو.","كريمي مع شورت زيتي وإسبادريل.","كاجوال؛ مش مصمم عادة لربطة عنق.",[]],[10,"Chambray Shirt","نسيج سادة غالبًا بخيوط طولية ملونة وعرضية فاتحة؛ مظهر قريب من الدنيم لكن البناء مختلف.","قطن أو خليط؛ الوزن مش ثابت.","شامبراي أزرق مع تشينو بيج وبوت بني.","كاجوال؛ الدنيم مع الشامبراي ممكن لو الفرق في الدرجة مقصود.",[4]],[11,"Denim Shirt","قميص من قماش الدنيم؛ التويل شائع، والغسيل واللون يغيروا الطابع.","اختار وزن قمصان مناسب للجو، مش وزن جاكيت بالضرورة.","دنيم غامق مع تشينو كريمي؛ أو فوق تيشيرت.","كاجوال؛ بعض التصاميم النظيفة ترتقي للكاجوال الراقي.",[4]],[12,"Flannel Shirt","الفلانيل قماش بسطح ممشط غالبًا؛ الكاروه شائع لكن مش جزء لازم من التعريف.","قطن أو صوف أو خليط؛ الوزن والملمس يختلفوا.","فلانيل كاروه مع جينز داكن وبوت.","كاجوال غالبًا؛ القميص السادة الناعم أكثر مرونة.",[4]],[13,"Turtleneck","ياقة مرتفعة بتتطوى عادةً وتغطي الرقبة؛ تختلف عن Mock Neck الأقصر.","تريكو ميرينو ناعم للطبقات أو صوف أثقل للبرد.","هاي كول فحمي تحت بليزر كحلي في مناسبة مرنة.","كاجوال راقي حسب الوزن؛ مش بديل للقميص والكرافتة في كل Dress Code.",[5,6,7]],[14,"Mock Neck","ياقة مرتفعة أقصر عادةً، من غير طية الياقة الطويلة.","تريكو ناعم أو قطن محبوك؛ راقب راحة الرقبة.","أسود مع بنطلون رمادي وجاكيت خفيف.","كاجوال إلى راقي؛ الطول الدقيق يختلف بين الماركات.",[7]],[15,"Crewneck Sweater","بلوفر محبوك برقبة دائرية؛ يختلف عن السويت شيرت في البناء المعتاد مش شكل الرقبة فقط.","صوف أو قطن أو كشمير أو خليط؛ الوزن يحدد الطبقات.","كحلي مع أكسفورد لبني وتشينو.","كاجوال راقي حسب الخامة؛ تجنب تكتل الياقة تحته.",[5,6]],[16,"V-neck Sweater","بلوفر بفتحة V تسمح بظهور ياقة القميص أو ربطة العنق.","تريكو ناعم يسهل وضعه تحت الجاكيت.","رمادي فوق قميص أبيض مع بنطلون صوف.","كاجوال إلى راقي؛ راعِ تناسب عمق الفتحة مع الطبقة الداخلية.",[6,7]],[17,"Cardigan","تريكو بفتحة أمامية، غالبًا بأزرار؛ مناسب كطبقة قابلة للخلع.","تريكو رفيع للشغل المرن أو أثقل للبرد.","كارديجان بني فوق تيشيرت كريمي وتشينو.","كاجوال إلى راقي حسب الوزن والتصميم.",[5,6]],[18,"Shawl Collar Cardigan","كارديجان بياقة شال مستديرة ممتدة حول الرقبة؛ غالبًا أكثر حضورًا من الكارديجان البسيط.","التريكو السميك شائع؛ اختار مساحة حركة كافية.","كارديجان جملي مع قميص دنيم وجينز داكن.","كاجوال؛ الجاكيت الخارجي لازم يستوعب سمك الطبقة.",[5]],[19,"Sweater Vest","تريكو بلا أكمام؛ مختلف عن صديري البدلة في البناء والاستخدام.","صوف أو قطن أو خليط حسب الموسم.","صديري تريكو كحلي فوق أكسفورد أبيض وتشينو.","كاجوال راقي؛ راعِ تناسب فتحات الذراع وطول القميص.",[8,12]],[20,"Cable Knit","الضفاير البارزة تقنية ونمط حياكة، مش نوع ياقة أو ليف؛ ممكن تظهر في أنواع مختلفة من التريكو.","قطن أو صوف أو خليط؛ البروز يضيف حجمًا بصريًا.","بلوفر ضفاير كريمي مع جينز داكن وبوت.","كاجوال إلى راقي؛ راعِ اتساع الجاكيت فوقه.",[7]],[21,"Knit Polo","بولو بتريكو محبوك يُظهر بناء الغرز غالبًا، وقد يكون ناعمًا أو ذا ملمس بارز؛ التسمية التجارية تتداخل مع البولو العادي.","قطن أو ميرينو أو خليط؛ الوزن مهم في الحر.","بولو تريكو كريمي مع تشينو كحلي ولوفر.","Smart Casual غالبًا حسب التصميم.",[5,6,12]],[22,"Quarter Zip","فتحة سوستة قصيرة عند الرقبة؛ ممكن تكون في تريكو أو سويت شيرت، والتسميات تتداخل مع Half Zip.","ميرينو ناعم أو قطن أثقل حسب الاستخدام.","كوارتر زيب رمادي فوق أكسفورد مع تشينو.","كاجوال إلى راقي؛ مش كل سوستة قصيرة مناسبة للبدلة.",[7,12]],[23,"Sweatshirt","قطعة مستوحاة من الملابس الرياضية، غالبًا من قماش محبوك أثقل من التيشيرت.","فرنش تيري أو فليس؛ مش كل سويت شيرت مبطن بنفس الطريقة.","رمادي مع جينز مستقيم وسنيكرز.","كاجوال؛ راعِ سمك القماش عند اختيار الطبقات.",[9]],[24,"Hoodie","سويت شيرت بغطاء رأس؛ نسخة Pullover بدون فتحة كاملة في الأمام.","فرنش تيري أو فليس من قطن أو خليط حسب الجو.","هودي كحلي مع جوجرز رمادي وسنيكرز.","كاجوال ورياضي يومي؛ مش مناسب تلقائيًا للشغل الرسمي.",[9,10]],[25,"Zip Hoodie","هودي بسوستة أمامية كاملة، يسهّل إضافة وخلع الطبقات.","وزن متوسط للجو المعتدل؛ اختبر السوستة وثبات الحواف.","هودي مفتوح فوق تيشيرت أبيض مع جينز وسنيكرز.","كاجوال؛ راعِ حجم غطاء الرأس تحت الجاكيت.",[10,11]]];
const h150Open=hdOpenItem;
hdOpenItem=function(key){
 h150Open(key);const t=hdGet(key),d=document.querySelector('#itemDialog');if(!t||!d)return;
 const r=h150Tops.find(x=>x[0]===Number(t.id)),target=d.querySelector('.hd-item-overview');if(!r||!target)return;
 const block=document.createElement('details');block.className='hd-item-section h150-audit';block.innerHTML='<summary>دليل القطعة بالتفصيل</summary><p><b>التعريف:</b> '+h119E(r[2])+'</p><p><b>الخامة والمقاس:</b> '+h119E(r[3])+'</p><p><b>تنسيق من هندام:</b> '+h119E(r[4])+'</p><p><b>الرسمية:</b> '+h119E(r[5])+'</p>'+(r[6].length?'<details class="h146-refs"><summary>المراجع والمصادر</summary>'+r[6].map(i=>'<a href="'+h119E(h150Refs[i][1])+'" target="_blank" rel="noopener noreferrer">'+h119E(h150Refs[i][0])+'</a>').join('')+'<small>مراجعة أولية؛ بعض المراجع أدلة تجارية، والتنسيقات اقتراحات هندام.</small></details>':'<p class="hd-muted">شرح تحريري؛ المرجع المباشر لسه قيد المراجعة.</p>');target.after(block);
};
const h150Style=document.createElement('style');h150Style.textContent='.h150-audit{border:1px solid #c5a05944;border-radius:9px;padding:10px;margin:8px 0}.h150-audit>summary{color:var(--gold);cursor:pointer;font-weight:600}.h150-audit p{line-height:1.75;font-size:13px}';document.head.append(h150Style);

/* v151: extend the existing garment audit renderer to outerwear. */
const h151Offset=h150Refs.length;
h150Refs.push(...[["Gentleman's Gazette — Suit Jackets, Sport Coats and Blazers","https://www.gentlemansgazette.com/suit-jackets-sport-coats-and-blazers-whats-the-difference/"],["Gentleman's Gazette — Overcoat terminology","https://www.gentlemansgazette.com/overcoat-topcoat-greatcoat-terminology-explained/"],["Gentleman's Gazette — Peacoat","https://www.gentlemansgazette.com/peacoat-guide-history-sizing-buy/"],["Gentleman's Gazette — Duffle coat","https://www.gentlemansgazette.com/duffle-coat-guide-history-details/"],["MR PORTER — Bomber jackets","https://www.mrporter.com/en-de/journal/fashion/mens-guide-how-to-wear-bomber-jacket-1788968"],["Permanent Style — Linen Harrington","https://www.permanentstyle.com/2024/05/introducing-the-art-du-lin-harrington.html"],["MR PORTER — Leather jackets","https://www.mrporter.com/en-us/journal/fashion/guide-how-to-wear-leather-jacket-biker-1412236"],["MR PORTER — Shearling","https://www.mrporter.com/en-gb/journal/fashion/how-to-wear-shearling-jackets-street-style-guide-1657320"],["REI — Insulation","https://www.rei.com/learn/expert-advice/insulated-outerwear.html"],["REI — Rainwear","https://www.rei.com/learn/expert-advice/rainwear.html"],["MR PORTER — Field jacket","https://www.mrporter.com/en-ch/journal/fashion/field-jacket-guide-25743488"],["MR PORTER — Jacket guide","https://www.mrporter.com/en-us/journal/fashion/best-jackets-25137212"]]);
const h151Outerwear=[[101,"Blazer","جاكيت مستقل له تقاليد مرتبطة بالأندية واللبس البحري البريطاني؛ الكحلي والأزرار المعدنية أمثلة كلاسيكية مش شروط لكل تصميم.","صوف هوبساك أو قطن؛ راقب الكتف والصدر وطول الكم.","كحلي مع صوف رمادي وأكسفورد لبني ولوفر.","Smart Casual إلى Business Casual؛ مش بدلة كاملة.",[0]],[102,"Sport Coat","جاكيت مستقل أصله مرتبط باللبس الريفي والرياضي التقليدي؛ غالبًا أكثر مرونة في النقشات والملمس من البليزر.","تويد أو صوف خفيف حسب الموسم؛ جرّبه فوق الطبقة المطلوبة.","كاروه بني مع تريكو كريمي وبنطلون سادة.","كاجوال راقي؛ التفاصيل تحدد الرسمية.",[0]],[103,"Bouclé Jacket","البوكليه يصف خيطًا أو قماشًا بملمس حلقي بارز، مش قصة جاكيت مستقلة بالضرورة.","صوف أو قطن أو خليط؛ راجع قابلية تعلق الحلقات.","بوكليه كريمي مع هاي كول فحمي وبنطلون سادة.","الرسمية حسب القصة والملمس؛ المرجع الفني المباشر قيد المراجعة.",[]],[104,"Double-breasted Blazer","بليزر بواجهة متداخلة وصفين من الأزرار؛ عدد الأزرار وطريقة غلقها يختلفوا حسب التصميم.","صوف أو خليط؛ راقب استقرار الواجهة عند الغلق.","كحلي مزدوج مع بنطلون رمادي مفصل ولوفر.","كاجوال راقي إلى مهني حسب التصميم.",[0]],[105,"Tweed Jacket","التويد يصف القماش مش القصة؛ شائع في السبورت كوت بطابعه التقليدي وملمسه الواضح.","الوزن متغير؛ اختار حسب البرد والبطانة.","تويد بني مع أكسفورد وكوردروي سادة.","كاجوال راقي غالبًا.",[0]],[106,"Overcoat","اسم عام لمعطف بيتلبس فوق الملابس؛ فيه أنواع خفيفة وثقيلة، ومش كل معطف طويل له نفس الرسمية.","صوف أو خليط؛ جرّبه فوق البدلة أو التريكو.","أوفر كوت جملي فوق بدلة كحلي.","من الكاجوال للرسمي حسب القصة.",[1]],[107,"Peacoat","معطف بحري قصير نسبيًا، مزدوج الأزرار وياقته عريضة في التصميم التقليدي.","صوف كثيف غالبًا؛ طول القطعة يختلف حسب الموديل.","كحلي مع جينز غامق وتشيلسي.","أقل رسمية عادةً من المعطف المفصل الطويل.",[2]],[108,"Trench Coat","معطف خفيف نسبيًا له جذور عسكرية؛ الحزام والواجهة المتداخلة من تفاصيله التقليدية.","جبردين أو خليط؛ مقاومة المياه حسب المواصفات.","بيج فوق أكسفورد وتشينو.","مرن مع الكاجوال الراقي واللبس المهني.",[1,2]],[109,"Chesterfield Coat","معطف مفصل كلاسيكي ظهر في القرن التاسع عشر؛ الياقة المخملية شائعة في بعض النسخ وليست شرطًا.","صوف؛ مساحة كافية فوق جاكيت البدلة.","فحمي فوق بدلة كحلي وأوكسفورد.","رسمي نسبيًا بخطوط بسيطة.",[1]],[110,"Duffle Coat","معطف بطابع عملي يتميز بالكابيشو وأقفال Toggle؛ الطول تغير عبر التصميمات.","صوف كثيف أو خليط؛ اختبر حركة الأكتاف.","جملي مع جينز وبوت.","كاجوال غالبًا، وليس اختيارًا تقليديًا للتوكسيدو.",[3]],[111,"Bomber Jacket","عائلة جاكيتات مستوحاة من الطيران؛ النسخ الجلدية والنايلون تختلف في التفاصيل.","نايلون أو جلد أو قطن؛ الحواف المطاطية شائعة.","زيتي مع تيشيرت أبيض وتشينو.","كاجوال؛ لا يلزم أن يكون مبطنًا للشتاء.",[4]],[112,"Harrington Jacket","جاكيت قصير رياضي بطابع مرتب، عادة بسوستة وياقة قائمة؛ البطانة الكاروه شائعة وليست شرطًا.","قطن أو كتان أو خليط؛ فيه نسخ صيفية.","بيج مع بولو كحلي وتشينو.","كاجوال راقي.",[5]],[113,"Denim Trucker","التراكر يصف تصميم الجاكيت، والدنيم يصف القماش؛ نسخة Type III من أشهر أشكاله.","دنيم بوزن مناسب للطبقات؛ راقب الكتف.","أزرق مع تيشيرت كريمي وتشينو زيتي.","كاجوال؛ اختلاف الدرجات يسمح بتنسيق دنيم مع دنيم.",[6]],[114,"Chore Jacket","جاكيت عمل بجيوب خارجية عملية وقصة مريحة غالبًا؛ التفاصيل تختلف حسب التصميم.","تويل أو كانفاس أو دنيم؛ اختار وزنًا مناسبًا.","أزرق مع تيشيرت أبيض وبنطلون مستقيم.","كاجوال؛ المرجع التاريخي المباشر قيد المراجعة.",[]],[115,"Overshirt","قطعة قميصية تصلح كطبقة خارجية؛ تتراوح بين قميص ثقيل وجاكيت خفيف.","كتان أو قطن أو صوف حسب الجو.","زيتي فوق تيشيرت كريمي وجينز.","كاجوال؛ لا تفترض أن كل أوفرشيرت شتوي.",[5]],[116,"Coach Jacket","جاكيت بطابع رياضي غالبًا بياقة قميص وأقفال كبس؛ قد يأتي بخامات مختلفة.","نايلون أو كانفاس؛ العزل يعتمد على البطانة.","كحلي مع تيشيرت وجينز وسنيكرز.","كاجوال؛ الحماية من المطر ليست مضمونة.",[11]],[117,"Leather Biker","التصميم الكلاسيكي للموتوسيكل يتميز غالبًا بسوستة مائلة وتفاصيل معدنية؛ اشتهر مع جاكيت Perfecto منذ 1928.","جلد أو بديل؛ اختبر الحركة عند غلقه.","أسود مع تيشيرت أبيض وجينز وبوت.","كاجوال؛ جاكيت الموضة ليس بالضرورة معدات حماية للقيادة.",[6]],[118,"Café Racer","جاكيت جلد بخطوط أبسط وسوستة مستقيمة وياقة قصيرة غالبًا؛ يختلف عن البايكر التقليدي ذي الواجهة المائلة.","جلد مرن نسبيًا؛ لا تضحي بحرية الحركة.","بني مع جينز داكن وتشيلسي.","كاجوال؛ تفاصيل التصميم ليست ثابتة.",[6]],[119,"Suede Jacket","الشامواه نوع تشطيب جلدي وبري، وليس قصة جاكيت؛ قد يظهر في بومبر أو تراكر أو أوفرشيرت.","راجع نوع الجلد والبطانة؛ تجنب البلل الشديد.","بني مع بولو كريمي وتشينو.","كاجوال راقي حسب التصميم.",[6,11]],[120,"Shearling Jacket","الشيرلينج الطبيعي جلد غنم يحتفظ بالصوف على أحد وجهيه؛ النسخ المقلدة ليست نفس الخامة. له ارتباط تاريخي بجاكيتات الطيران.","ثقيل ودافئ غالبًا؛ افحص التركيب والوزن.","بني مع جينز وبوت.","كاجوال شتوي؛ غير عملي للحر.",[7]],[121,"Puffer Jacket","جاكيت بعزل موزع في حجرات؛ الحشو قد يكون ريشًا أو صناعيًا.","الدفء مرتبط بنوع وكمية العزل والبناء، مش الانتفاخ وحده.","كحلي مع سويت شيرت وجينز.","كاجوال؛ العزل لا يعني مقاومة المطر.",[8]],[122,"Parka","جاكيت أو معطف وظيفي بغطاء رأس عادةً؛ بعض النسخ طويلة ومعزولة وأخرى خفيفة.","راجع العزل ومقاومة المطر واتساع الطبقات.","زيتي فوق بلوفر مع بوت.","كاجوال وظيفي؛ مش كل باركا للبرد القارس.",[8,9]],[123,"Quilted Jacket","الخياطة المبطنة تثبت طبقات القماش والحشو؛ الشكل قد يكون مربعات أو معينات أو خطوط.","الحشو والوزن يحددان الدفء.","زيتي مع أكسفورد وتشينو.","كاجوال إلى راقي حسب القصة؛ مصدر خاص بالنوع قيد المراجعة.",[]],[124,"Field Jacket","جاكيت مستوحى من ملابس الميدان العسكرية؛ الجيوب العملية سمة مميزة، ومنها تصميمات بأربع جيوب أمامية.","قطن أو خليط أو جلد؛ راقب الوزن والبطانة.","زيتي مع هينلي وجينز.","كاجوال عملي.",[10,11]],[125,"Rain Jacket","جاكيت مصمم للحماية من المطر؛ الطرد السطحي للمياه يختلف عن العزل المائي، والتهوية خاصية منفصلة.","راجع الغشاء وإحكام الدرزات وتصنيف المقاومة حسب المنتج.","كحلي مع طبقة خفيفة وبنطلون عملي.","كاجوال وظيفي؛ لا تعتمد على النايلون وحده.",[9]]];
h150Tops.push(...h151Outerwear.map(r=>[...r.slice(0,6),r[6].map(i=>i+h151Offset)]));

/* v152: bottomwear editorial and reference pass. */
const h152Offset=h150Refs.length;
h150Refs.push(...[["Permanent Style — Trouser cloths","https://www.permanentstyle.com/2019/09/the-guide-to-trouser-cloths.html"],["Permanent Style — Pleats","https://www.permanentstyle.com/2019/11/suit-style-7-a-guide-to-pleats-on-trousers.html"],["Permanent Style — Formality","https://www.permanentstyle.com/2015/03/the-formality-of-trousers-reader-question.html"],["Gentleman's Gazette — Pants fit","https://www.gentlemansgazette.com/how-pants-should-fit/"],["Gentleman's Gazette — Classic tuxedo","https://www.gentlemansgazette.com/tuxedo-black-tie-guide/classic/tuxedo-dinner-suit/"],["Permanent Style — Summer cloths","https://www.permanentstyle.com/2017/05/the-guide-to-summer-trouser-cloths.html"],["Gentleman's Gazette — Seersucker","https://www.gentlemansgazette.com/seersucker-fabric-suits-origins/"],["Gentleman's Gazette — Shorts","https://www.gentlemansgazette.com/summer-shorts-guide/"],["MR PORTER — Shorts","https://www.mrporter.com/en-sg/journal/fashion/the-grown-mans-guide-to-wearing-shorts-543086"],["MR PORTER — Drawstring trousers","https://www.mrporter.com/en-sa/mens/clothing/trousers/drawstring-trousers"],["MR PORTER — Cargo pants","https://www.mrporter.com/en-ca/journal/fashion/cargo-pants-trousers-for-men-2022-17537196"],["Gentleman's Gazette — Trouser break","https://www.gentlemansgazette.com/proper-pants-break/"]]);
const h152Bottoms=[[201,"Wool Trousers","الصوف يصف الليف، مش القصة؛ بنطلون الصوف ممكن يكون مفصل أو كاجوال.","اختار قماش له انسدال مناسب ووزن حسب الموسم؛ قس الخصر والفخذ وأنت قاعد.","صوف رمادي مع بليزر كحلي وديربي.","الرسمية حسب النسيج والتشطيب والقصة.",[0,2,5,11]],[202,"Flannel Trousers","الفلانيل الصوفي ملمسه ناعم مطفي غالبًا؛ مش كل فلانيل نفس الوزن.","جرّب اتساع مناسب للفخذ وقماش يحافظ على شكله.","فلانيل رمادي مع هاي كول كحلي ولوفر جلد.","كاجوال راقي إلى مهني حسب التصميم.",[0,2]],[203,"Pleated Trousers","الكسرات تجمع قماش إضافي عند الخصر لتوفير مساحة؛ ممكن تتجه ناحية السحاب أو الجيب.","اختبر الكسرات أثناء الوقوف والجلوس، وماتشدش الخصر لحد ما تفتح باستمرار.","بنطلون بكسرات رملي وبولو تريكو ولوفر.","الكسرات مش دليل مستقل على الرسمية.",[1,3]],[204,"Flat-front Trousers","واجهة بدون كسرات عند الخصر؛ ممكن تكون واسعة أو ضيقة حسب الباترون.","اختبر حركة الفخذ والجيب؛ اختار طول يناسب فتحة الرجل والحذاء.","فحمي مع قميص لبني وبليزر.","من الكاجوال للرسمي حسب الخامة.",[1,3,11]],[205,"Tuxedo Trousers","بنطلون سهرة تقليدي من قماش متوافق مع الجاكيت، عادةً بتفصيل جانبي مميز.","اضبط الخصر مع الحمالات أو وسائل الضبط المناسبة؛ الحزام مش من Black Tie التقليدي.","توكسيدو أسود مع بنطلونه وحذاء سهرة.","رسمي مسائي وفق قواعد الدعوة؛ الكسرات اختيار وليست شرطًا.",[4]],[206,"Chinos","بنطلون قطني كاجوال غالبًا بتويل؛ لا يلزم أن يكون بيج أو بقصة ضيقة.","راجع الشد حول الجيوب، واختار حافة مناسبة للحذاء.","بيج مع بولو كحلي ولوفر.","كاجوال إلى Smart Casual، حسب التشطيب.",[0,2,3]],[207,"Corduroy Trousers","الكوردروي يتميز بملمس وبري ذي أضلاع؛ عرضها يؤثر على المظهر.","اختار وزنًا يناسب الجو واتساعًا مريحًا؛ راجع بطاقة العناية.","بني مع تريكو كريمي وبوت.","كاجوال راقي غالبًا.",[0,2]],[208,"Moleskin Trousers","مولسكين اسم قماش قطني كثيف عادةً بسطح ناعم، وليس جلد حيوان.","الوزن والكثافة يفرقوا؛ مناسب للبرد أكثر من الحر في النسخ الثقيلة.","زيتي مع فلانيل وبوت.","كاجوال راقي عملي.",[0,2]],[209,"Five-pocket Trousers","الخمس جيوب وصف للتصميم المستوحى من الجينز، مش اسم خامة.","ممكن قطن تويل أو أقمشة تانية؛ اختبر الجيوب والخصر.","رمادي مع بولو وسنيكرز جلد.","كاجوال؛ المرجع المباشر لسه قيد المراجعة.",[]],[210,"Drawstring Trousers","الرباط طريقة لضبط الخصر؛ يظهر في الجوجرز والبناطيل الكتانية وغيرها.","راجع مرونة الخصر ومساحة الفخذ ووزن الخامة.","كتان رملي مع قميص مفتوح الياقة ولوفر.","كاجوال غالبًا؛ التصميم قد يكون أكثر ترتيبًا.",[9]],[211,"Dark Wash Jeans","درجة غامقة من الدنيم، مش شرط تكون Raw Denim؛ الغسيل والقصة يحددوا الشكل.","اختار فتحة رجل تناسب الحذاء، وراجع تعليمات العناية وانتقال اللون.","نيلي غامق مع بليزر كاجوال وتشيلسي.","كاجوال راقي في بعض البيئات؛ لا يُعامل كبدلة.",[3]],[212,"Light Wash Jeans","درجة فاتحة من الدنيم، لا تحدد القصة ولا سمك القماش.","جرّب Straight أو Tapered حسب الراحة؛ راجع طول الحافة.","أزرق فاتح مع تيشيرت أبيض وسنيكرز.","كاجوال؛ مصدر مباشر عن الغسيل قيد المراجعة.",[3]],[213,"Black Jeans","جينز أسود بدرجات وتشطيبات مختلفة؛ اللون وحده لا يحدد الرسمية.","اقرأ بطاقة الغسيل؛ اختار اتساع مناسب عند الركبة والفخذ.","أسود مع تيشيرت كريمي وجاكيت جلد.","كاجوال؛ مصدر مباشر عن الصبغة قيد المراجعة.",[3]],[214,"Cargo Pants","بنطلون بجيوب وظيفية إضافية، وله تصميمات عسكرية وعملية ومعاصرة.","راجع حجم الجيوب والوزن؛ مش لازم تكون القصة واسعة جدًا.","زيتي مع تيشيرت سادة وبومبر وسنيكرز.","كاجوال؛ تفاصيل الجيوب تؤثر على الطابع.",[10]],[215,"Joggers","بنطلون مريح بطابع رياضي، غالبًا بخصر مرن وحافة كاحل ضيقة.","اختار خامة مناسبة للنشاط والجو؛ لا تفترض أن كل جوجرز رياضي تقني.","رمادي مع هودي وسنيكرز.","كاجوال ورياضي يومي.",[9]],[216,"Linen Trousers","الكتان يصف الليف؛ القصة ممكن تكون مفصلة أو برباط خصر.","اختبر شفافية القماش وانسداله ووزنه، خصوصًا الألوان الفاتحة.","كريمي مع قميص لبني ولوفر سويد.","كاجوال إلى راقي حسب البناء.",[5,2]],[217,"Seersucker Trousers","نسيج متموج؛ مش لازم يكون مخططًا أو بدون كسرات.","اختار وزن وقصة صيفية؛ تجنب تسطيح التموج حسب بطاقة العناية.","سيرساكر لبني مع بولو كحلي ولوفر.","كاجوال راقي صيفي حسب المناسبة.",[6]],[218,"Chino Shorts","شورت بتفاصيل قريبة من التشينو، وقد يكون مفصلًا بكسرات أو بدونها.","الطول قرب الركبة أو فوقها اختيار شائع؛ المهم الحركة والتناسب.","بيج مع بولو كحلي وحذاء قارب.","كاجوال؛ راعِ قواعد المكان.",[7,8]],[219,"Linen Shorts","شورت كتان أو خليط كتان بتصميم صيفي؛ التجعد طبيعي.","اختبر الشفافية والراحة عند الجلوس؛ اتبع بطاقة العناية.","رملي مع Camp Collar وإسبادريل.","كاجوال ومصيف.",[5,7]],[220,"Swim Shorts","شورت مخصص للسباحة؛ بعض التصميمات تصلح للخروج على الشاطئ، لكن مش كل شورت كاجوال صالح للمياه.","راجع البطانة وثبات الخصر وسرعة الجفاف حسب المنتج.","كحلي مع تيشيرت خفيف وصندل مناسب للمياه.","شاطئي وكاجوال؛ اتبع تعليمات العناية بعد السباحة.",[8]]];
h150Tops.push(...h152Bottoms.map(r=>[...r.slice(0,6),r[6].map(i=>i+h152Offset)]));

/* v153: footwear reference and editorial pass; existing sock tools retained. */
const h153Offset=h150Refs.length;
h150Refs.push(...[["Gentleman's Gazette — Oxford","https://www.gentlemansgazette.com/oxford-shoes-guide/"],["Gentleman's Gazette — Derby","https://www.gentlemansgazette.com/derby-shoe-blucher-guide/"],["Gentleman's Gazette — Brogues","https://www.gentlemansgazette.com/brogues-shoe-guide-men/"],["Gentleman's Gazette — Monk straps","https://www.gentlemansgazette.com/monk-strap-shoes-guide/"],["Gentleman's Gazette — Black Tie footwear","https://www.gentlemansgazette.com/tuxedo-black-tie-guide/classic/black-patent-oxfords-pumps/"],["Gentleman's Gazette — Business casual shoes","https://www.gentlemansgazette.com/business-casual-shoes/"],["Gentleman's Gazette — Chelsea boots","https://www.gentlemansgazette.com/chelsea-boots-guide/"],["Gentleman's Gazette — Chukka boots","https://www.gentlemansgazette.com/the-chukka-boots-guide/"],["Gentleman's Gazette — Shoes and suits","https://www.gentlemansgazette.com/combine-shoes-boots-suits/"],["MR PORTER — Summer footwear","https://www.mrporter.com/en-us/journal/fashion/summer-shoes-sneakers-loafers-espadrilles-2022-17485772"],["REI — Choosing running shoes","https://www.rei.com/learn/expert-advice/running-shoes.html?related-style-id=208748"],["MR PORTER — Summer style","https://www.mrporter.com/en-us/journal/fashion/the-mans-guide-to-staying-stylish-in-summer-537728"]]);
const h153Footwear=[[301,"Oxford","التعريف الأساسي هو الرباط المغلق: أجزاء الرباط متصلة تحت مقدمة الحذاء؛ مش كل أوكسفورد سادة.","جلد ناعم أو تشطيبات أخرى؛ اختبر اتساع الأصابع والرباط من غير ضغط.","بدلة فحمية وأوكسفورد أسود وجورب فحمي طويل.","الأسود السادة تقليدي للرسمي النهاري؛ الزخارف والنعل يغيروا الرسمية.",[0,2,8]],[302,"Derby","الرباط مفتوح؛ أجزاء الرباط مثبتة فوق مقدمة الحذاء، عكس الأوكسفورد.","الفتحة قد تسمح بضبط أفضل لبعض الأقدام؛ الراحة تعتمد على القالب.","ديربي بني وبنطلون صوف رمادي وجورب بني داكن.","مرن من الكاجوال الراقي لبدلة العمل حسب التصميم.",[1,5]],[303,"Brogues","البروج وصف للتخريم الزخرفي، مش طريقة قفل؛ ممكن يظهر على أوكسفورد أو ديربي أو بوت.","جلد بتفاصيل مثقبة؛ نظف الزخارف برفق بفرشاة مناسبة.","بروج بني مع تويد وبنطلون سادة وجورب طويل.","الزخارف الكثيرة غالبًا تقلل الرسمية، لكن اللون والنعل مهمين.",[2]],[304,"Single Monk Strap","إبزيم واحد يثبت الحذاء بدل الرباط؛ عدد الأبازيم لا يحدد الرسمية وحده.","اختبر موضع الإبزيم وثبات الكعب.","مونك بني مع بنطلون مفصل وجورب مناسب للون البنطلون.","مناسب للعمل المرن والكاجوال الراقي.",[3,5]],[305,"Double Monk Strap","إبزيمان يثبتان الجزء العلوي؛ يختلف عن السنجل في التصميم لا الخامة.","افتح الإبزيم عند اللبس والخلع بدل إجهاد الجلد.","مونك خمري مع بدلة كحلي وجورب كحلي.","قد يناسب بدلة العمل؛ مش Black Tie تقليدي.",[3,8]],[306,"Patent Leather Oxford","أوكسفورد بتشطيب شديد اللمعان؛ حذاء السهرة الأسود السادة اختيار تقليدي مع التوكسيدو.","استخدم عناية ملائمة للسطح المطلي، مش بالضرورة كريم الجلد العادي.","توكسيدو أسود وجورب أسود طويل رفيع.","رسمي مسائي؛ فيه بدائل كلاسيكية أخرى لحذاء السهرة.",[4]],[307,"Penny Loafer","لوفر بدون رباط بشريط على مقدمة القدم ذي فتحة مميزة.","اختبر ثبات الكعب وراحة الأصابع؛ القالب أهم من المقاس المكتوب.","لوفر بني وتشينو وجورب مخفي أو طويل حسب الرسمية.","كاجوال راقي غالبًا؛ المرجع التاريخي الخاص بالنوع مطلوب.",[5,9]],[308,"Tassel Loafer","لوفر مزين بشرابات جلدية صغيرة، تختلف عن شريط البيني.","جلد أو سويد حسب التصميم؛ تجنب شد الشرابات.","تاسل بني وبليزر وبنطلون صوف وجورب طويل.","يناسب الكاجوال الراقي وبعض ملابس العمل.",[5]],[309,"Horsebit Loafer","لوفر بحلية معدنية مستوحاة من قطعة لجام الحصان؛ الزخرفة ليست طريقة غلق.","اختبر موضع الحلية على القدم وثبات الكعب.","هورس بيت أسود مع بنطلون مفصل وجورب داكن.","الرسمية حسب التصميم والمناسبة؛ المرجع التاريخي المباشر قيد المراجعة.",[5]],[310,"Suede Loafer","السويد وصف للخامة، مش نوع لوفر مستقل؛ قد يكون بيني أو تاسل.","فرشاة سويد مناسبة؛ اتركه يجف طبيعيًا إذا ابتل.","لوفر سويد بني وبنطلون كتان وجورب مخفي اختياري.","كاجوال راقي غالبًا، أقل لمعانًا من الجلد المصقول.",[9]],[311,"Driving Moccasin","حذاء قيادة مرن غالبًا بنقاط مطاطية تمتد نحو الكعب؛ التصميمات تختلف.","راجع دعم القدم والنعل حسب المشي؛ مش كل موديل مناسب للمسافات الطويلة.","درايفنج بني وتشينو قصير نسبيًا وجورب مخفي.","كاجوال؛ المرجع المباشر للتاريخ والبناء قيد المراجعة.",[]],[312,"Chelsea Boots","بوت بدون رباط بجوانب مرنة؛ يختلف عن البوت ذي السوستة أو الرباط.","اختبر دخول القدم وثبات الكعب وراحة الكاحل.","تشيلسي أسود مع جينز غامق وجورب طويل.","الجلد الناعم والنعل الرفيع قد يناسبان لبس العمل.",[6,8]],[313,"Chukka Boots","بوت للكاحل غالبًا بصفين أو ثلاثة من فتحات الرباط؛ مش كل تشوكا ديزرت بوت.","جلد أو سويد؛ نوع النعل يؤثر على المظهر والاستخدام.","تشوكا بني مع تشينو وبلوفر وجورب مناسب للبرد.","من الكاجوال للكاجوال الراقي حسب الجلد والنعل.",[7]],[314,"Desert Boots","تصميم من عائلة التشوكا؛ السويد ونعل الكريب من السمات التقليدية الشائعة.","افحص ملاءمة النعل للأرض والطقس؛ استخدم عناية مناسبة للسويد.","ديزرت رملي وجينز مستقيم وجورب متوسط.","كاجوال في النسخة التقليدية ذات نعل الكريب.",[7]],[315,"Dress Boots","بوت مفصل بتفاصيل رشيقة؛ ليس كل بوت جلد رسميًا.","نعل معتدل وفتحة بنطلون تسمح بنزوله فوق البوت.","بوت جلد أسود وبنطلون صوف وجورب طويل.","قد يناسب البدلة النهارية حسب التصميم وقواعد المكان.",[8]],[316,"Service Boots","بوت برباط بطابع عملي مستوحى من أحذية الخدمة العسكرية والعمل؛ التصاميم التجارية متنوعة.","راجع الجلد والنعل وراحة الكاحل؛ الشكل ليس ضمانًا للسلامة المهنية.","سيرفيس بني وجينز مستقيم وجورب مناسب للاحتكاك.","كاجوال؛ المرجع التاريخي المباشر قيد المراجعة.",[]],[317,"Combat Boots","بوت بطابع عسكري غالبًا برباط وساق أعلى ونعل بارز؛ نسخة الموضة ليست بالضرورة معدات ميدانية.","اختبر الوزن والحركة والنعل حسب الاستخدام.","كومبات أسود وكارغو وجورب طويل مريح.","كاجوال؛ المرجع المتخصص المباشر قيد المراجعة.",[]],[318,"Minimalist Leather Sneakers","سنيكرز بتفاصيل قليلة وسطح جلدي أو بديل؛ وصف جمالي وليس فئة رسمية.","راجع الراحة والتهوية والنعل؛ نظف حسب نوع السطح.","سنيكرز كريمي وتشينو وبولو وجورب مخفي أو قصير.","كاجوال راقي إذا سمح المكان؛ مش حذاء رسمي.",[9]],[319,"Retro Sneakers","تصميم مستوحى من الأحذية الرياضية القديمة؛ المظهر الرجعي لا يضمن أداءً رياضيًا حديثًا.","سويد أو نسيج أو جلد؛ اختار حسب النشاط والراحة.","ريترو رمادي وجينز وتيشيرت وجورب قصير أو رياضي.","كاجوال؛ المرجع التاريخي المباشر قيد المراجعة.",[]],[320,"Canvas Sneakers","سنيكرز بجزء علوي قماشي؛ الكانفاس اسم نسيج وليس ضمانًا لتركيب قطني خالص.","راجع التهوية والنعل وتعليمات التنظيف.","كانفاس كحلي وشورت تشينو وجورب مخفي.","كاجوال صيفي؛ لا تفترض مقاومة المطر.",[9,11]],[321,"Running Shoes","حذاء مصمم للجري حسب السطح والنشاط؛ يختلف عن سنيكرز الموضة.","جرّبه بجورب الجري، واترك مساحة مريحة للأصابع وثباتًا للكعب؛ اختار حسب الراحة والاستخدام.","حذاء جري مع ملابس رياضية وجورب رياضي مناسب.","الأداء والراحة أهم من اللون لو هتستخدمه للجري.",[10]],[322,"Boat Shoes","حذاء منخفض بطابع بحري، غالبًا برباط حول الجزء العلوي ونعل مطاطي.","لا تفترض أن كل نعل يمنع الانزلاق؛ راجع مواصفات المنتج.","بوت شوز بني وشورت تشينو وجورب مخفي حسب الراحة.","كاجوال صيفي؛ مش بوت مرتفع ولا حذاء بدلة.",[9]],[323,"Espadrilles","حذاء صيفي بنعل حبلي من ألياف طبيعية غالبًا، وقد يأتي بسطح قماشي أو سويد.","تجنب البلل الشديد واتبع تعليمات العناية بالنعل.","إسبادريل مع شورت كتان وجورب مخفي إذا احتجته.","كاجوال ومصيف.",[9,11]],[324,"Leather Sandals","صندل بسيور جلدية أو بديل، يسمح بانكشاف أجزاء من القدم؛ التصميمات متعددة.","اختبر ثبات السيور وراحة النعل؛ لا تفترض أن الجلد مناسب للمياه.","صندل بني مع بنطلون كتان في مناسبة مريحة.","كاجوال؛ الجوارب اختيار شخصي حسب السياق والراحة.",[11]],[325,"Fisherman Sandals","صندل بسيور متشابكة تشكل قفصًا حول القدم غالبًا؛ مساحة التغطية تختلف.","اختبر احتكاك السيور ومساحة الأصابع.","فيشرمان بني مع تشينو خفيف أو كتان.","كاجوال؛ المرجع المتخصص المباشر قيد المراجعة.",[]]];
h150Tops.push(...h153Footwear.map(r=>[...r.slice(0,6),r[6].map(i=>i+h153Offset)]));

/* v154: watches and straps; distinguish function, movement, design and strap. */
const h154Offset=h150Refs.length;
h150Refs.push(...[["Hodinkee — Watch Straps","https://www.hodinkee.com/articles/the-hodinkee-guide-to-watch-straps"],["Hodinkee — Straps for activities","https://www.hodinkee.com/articles/what-watch-strap-should-i-wear"],["Hodinkee — Strap care","https://www.hodinkee.com/articles/how-to-clean-and-care-for-your-watch-straps"],["Seiko — Water resistance","https://www.seikowatches.com/my-en/customerservice/faq/general-information-8"],["Seiko — Watch care","https://www.seikowatches.com/middleeast-en/customerservice/faq/care-maintenance-2"],["WatchTime — GMT watches","https://www.watchtime.com/brands/panerai/double-time-eight-gmt-watches-for-travelers-at-work-and-play"],["WatchTime — Chronograph and GMT functions","https://www.watchtime.com/brands/gmt-watches/80s-revival-reviewing-the-breitling-super-chronomat-b01-44-with-utc-module"],["WatchTime — Pilot watches","https://www.watchtime.com/brands/gmt-watches/flying-high-with-the-breitling-super-avi-b04-chronograph-gmt-46-mosquito"],["WatchTime — Field and pilot design","https://www.watchtime.com/brands/pilots-watches/formex-airfield-40mm-automatic"],["Citizen — Quartz chronograph example","https://www.citizenwatch.com/us/en/product/AN3668-55W"],["Hodinkee — Classic dress watch example","https://www.hodinkee.com/articles/talking-watches-japan-shuhei-nishiguchi"]]);
const h154Watches=[[401,"Dress Watch","تصنيف جمالي لساعة رسمية، غالبًا بسيطة ورفيعة نسبيًا؛ مش نوع حركة.","راجع السمك وطول العروات وراحة الساعة تحت الكم.","مينا فضية وسوار جلد أسود مع بدلة فحمية.","تقليدية للرسمي؛ لا يلزم أن تكون ميكانيكية.",[10,0]],[402,"Chronograph","وظيفة توقيت مدة منقضية مستقلة عن عرض الوقت؛ تختلف عن Chronometer الذي يشير إلى معيار دقة.","ممكن تكون كوارتز أو ميكانيكية؛ اقرأ طريقة التشغيل.","كرونوغراف بمينا واضحة مع بولو وبليزر كاجوال.","الرسمية حسب التصميم؛ مش كل كرونوغراف للسباق.",[6,9]],[403,"Diver Watch","ساعة غوص ذات مواصفات ملائمة للغوص؛ الشكل والإطار الدوار وحدهما لا يثبتان صلاحيتها.","راجع تعليمات الشركة وتصنيف الغوص وحالة العزل؛ استخدم معدات الغوص المناسبة.","دايفر بسوار معدني مع تشينو وبولو.","كاجوال غالبًا؛ السوار وحده لا يحدد مقاومة الماء.",[3,4]],[404,"Field Watch","تصميم عملي مرتبط بساعات الميدان؛ وضوح المينا والأرقام من السمات الشائعة.","راجع الحجم والوزن ووضوح القراءة؛ الحركة ليست محددة بالستايل.","فيلد بمينا سوداء وناتو زيتي مع جينز وبوت.","كاجوال عملي؛ مش كل نسخة ساعة عسكرية فعلية.",[8,1]],[405,"Pilot Watch","تصميم مستوحى من أدوات الطيران؛ قد يتضمن كرونوغراف أو GMT، وليس له وظيفة موحدة.","اختار حجمًا يناسب الرسغ وتاجًا مريحًا.","ساعة طيار بسوار بني مع جاكيت جلد.","كاجوال إلى راقي حسب التفاصيل.",[7,8]],[406,"GMT Watch","وظيفة عرض توقيت إضافي؛ بعض الساعات تستخدم عقرب 24 ساعة، وطرق الضبط تختلف.","راجع دليل الحركة قبل ضبط التوقيت والتاريخ.","GMT بمينا كحلي وسوار معدني مع بليزر.","الوظيفة لا تحدد الرسمية أو نوع الحركة.",[5,6]],[407,"Minimalist Watch","تصميم بتفاصيل قليلة؛ ممكن يكون رسميًا أو يوميًا حسب الحجم والسوار.","وازن البساطة مع وضوح القراءة وراحة الرسغ.","مينا بيضاء وسوار ميلانيز مع قميص وتشينو.","تصنيف جمالي؛ مرجع مباشر للتعريف قيد المراجعة.",[]],[408,"Digital Watch","عرض رقمي للوقت بدل العقارب أو بجانبها؛ الديجيتال وصف لطريقة العرض.","راجع البطارية والإضاءة والوظائف ومقاومة المياه حسب الموديل.","ديجيتال فضية مع تيشيرت وجينز.","كاجوال عادة؛ المرجع المباشر قيد المراجعة.",[]],[409,"Sports Watch","فئة واسعة للساعات الموجهة للنشاط؛ الوظائف تختلف بين الموديلات.","اختار الوظائف والراحة حسب النشاط، ولا تفترض دقة القياسات أو صلاحية الغوص.","ساعة رياضية بسوار قابل للتنظيف مع لبس التدريب.","رياضي ويومي؛ المرجع المباشر للفئة قيد المراجعة.",[]],[410,"Smartwatch","ساعة إلكترونية ذات وظائف اتصال أو تطبيقات حسب النظام؛ ليست كل ساعة رقمية ذكية.","راجع توافق الهاتف والبطارية وملاءمة السوار.","ساعة ذكية بسوار بسيط مع لبس يومي.","الرسمية حسب المكان؛ المرجع المباشر قيد المراجعة.",[]],[411,"Leather Strap","سوار جلد؛ الناعم والمحبب والسويد يعطوا طابعًا مختلفًا.","راجع عرض العروات والطول؛ تجنب البلل المتكرر واتبع العناية.","جلد بني مع ساعة بسيطة وحذاء بني متقارب.","الجلد الناعم تقليدي للرسمي، مش لازم تطابق حرفي.",[0,1,2]],[412,"Metal Bracelet","سوار من وصلات معدنية؛ التصميم والتشطيب يؤثران على الطابع.","اضبط الوصلات دون ضغط واتبع تعليمات التنظيف.","سوار ستيل مع دايفر وتشينو.","من اليومي للراقي حسب التصميم.",[0,2]],[413,"NATO Strap","سوار نسيجي يمر أسفل جسم الساعة في التصميم التقليدي؛ توجد نسخ مختلفة.","راجع عرض العروات وثبات قضبان التثبيت؛ اغسله وفق تعليماته.","ناتو زيتي مع فيلد وجينز.","كاجوال؛ قد يضيف سمكًا أسفل الساعة.",[0,1,2]],[414,"Rubber Strap","سوار مرن من مطاط أو مادة مشابهة؛ ملائم لأنشطة مختلفة حسب المنتج.","نظفه حسب تعليمات المصنع؛ لا تستنتج مقاومة الساعة للماء من السوار.","مطاط أسود مع دايفر أو ساعة رياضية.","رياضي وكاجوال غالبًا.",[0,1,2,3]],[415,"Mesh Bracelet","سوار من شبكة معدنية؛ الميلانيز أحد أشكالها، وتختلف كثافة الشبك والقفل.","راجع ثبات القفل والراحة وعدم تعلقه بالملابس.","شبك فضي مع مينا بسيطة وقميص.","مرن من الكاجوال الراقي إلى الرسمي النسبي.",[0,2]]];
h150Tops.push(...h154Watches.map(r=>[...r.slice(0,6),r[6].map(i=>i+h154Offset)]));

/* v155: accessory reference and editorial pass. */
const h155Offset=h150Refs.length;
h150Refs.push(...[["Art of Manliness — Men's belts","https://www.artofmanliness.com/style/accessories/complete-guide-mens-belts/"],["Gentleman's Gazette — Essential accessories","https://www.gentlemansgazette.com/must-have-items-every-man-should-own/"],["Gentleman's Gazette — Bow ties","https://www.gentlemansgazette.com/bow-ties-definitive-guide/"],["Gentleman's Gazette — Tie bars","https://www.gentlemansgazette.com/tie-clip-bar-primer/"],["Gentleman's Gazette — Black Tie accessories","https://www.gentlemansgazette.com/tuxedo-black-tie-guide/classic/tuxedo-accessories-cufflinks-studs/"],["American Academy of Ophthalmology — Sunglasses","https://www.aao.org/eye-health/treatments/sunglasses-3"],["Ray-Ban — Design history (brand reference)","https://www.ray-ban.com/global/ray-ban-glasses-history"],["Gentleman's Gazette — Wallets","https://www.gentlemansgazette.com/mens-wallet-guide/"],["MR PORTER — Work bags","https://www.mrporter.com/en-us/journal/fashion/work-bags-for-men-25350598"],["MR PORTER — Winter accessories","https://www.mrporter.com/en-be/journal/fashion/winter-accessories-hats-gloves-scarf-for-men-aw22-23546642"],["Gentleman's Gazette — Everyday carry","https://www.gentlemansgazette.com/everyday-carry-edc-essentials/"],["StyleGauge — Belt types","https://stylegauge.com/blog/belts-for-men/"],["Gentleman's Gazette — Interview attire","https://www.gentlemansgazette.com/interview-what-to-wear/"],["ASOS — Scarf styling","https://www.asos.com/men/fashion-feed/2026_01_12-mon/how-to-style-a-scarf/"]]);
const h155Accessories=[[501,"Dress Belt","حزام رسمي غالبًا رفيع نسبيًا بجلد ناعم وإبزيم هادي؛ مش كل بدلة محتاجة حزام.","اختار عرض يناسب الحلقات وطول يسمح بالغلق قرب منتصف الثقوب.","حزام أسود مع أوكسفورد أسود وبنطلون فحمي.","تقارب اللون والتشطيب قاعدة تنسيق مرنة؛ التوكسيدو التقليدي بدون حزام.",[0,4]],[502,"Casual Leather Belt","حزام جلد بطابع عملي؛ ممكن يكون أعرض أو بسطح محبب وإبزيم أكبر.","راجع سماكة الجلد وراحة الإبزيم وعرض حلقات البنطلون.","بني مطفي مع جينز وبوت بني.","كاجوال؛ مش لازم يطابق الحذاء حرفيًا.",[0]],[503,"Suede Belt","الشامواه وصف للخامة والملمس الوبري، مش طريقة قفل.","استخدم فرشاة مناسبة واتبع تعليمات العناية؛ ابعد عن البلل الزائد.","حزام شامواه بني مع لوفر سويد وتشينو رملي.","كاجوال راقي؛ المرجع الخاص بعناية الحزام قيد المراجعة.",[0,11]],[504,"Braided Belt","حزام مبني من شرائط مضفرة؛ بعض النسخ تسمح بالغلق بين الشرائط.","راجع المرونة وثبات الأطراف، والخامة ممكن جلد أو نسيج.","حزام بني مضفر مع شورت تشينو وحذاء قارب.","كاجوال غالبًا؛ مش شرط يكون صيفي فقط.",[0,11]],[505,"Reversible Belt","حزام بوجهين قابلين للاستخدام، غالبًا بإبزيم قابل للدوران أو التبديل.","اتبع طريقة قلب الإبزيم الخاصة بالمنتج، واختبر ثباته.","أسود مع حذاء رسمي أسود أو بني مع تشينو.","الرسمية حسب الوجه والعرض والإبزيم.",[11]],[506,"Webbing Belt","حزام من شريط نسيجي غالبًا بتقفيل حلقي أو مشبك عملي.","اختار عرض مناسب للحلقات، وراجع طريقة تأمين الطرف.","زيتي مع كارغو وسنيكرز.","كاجوال وظيفي؛ مش كل حزام نسيج معدات أمان.",[0,11]],[507,"Silk Tie","ربطة عنق من الحرير؛ قد تكون مطبوعة أو منسوجة أو محبوكة، فالحرير لا يحدد الرسمية وحده.","وازن العرض مع ياقة الجاكيت وحجم العقدة مع القميص؛ الطرف قرب الخصر اختيار تقليدي.","كرافتة كحلي مع قميص أبيض وبدلة رمادية.","رسمي غالبًا في النسخ الناعمة الهادية.",[1]],[508,"Knit Tie","ربطة محبوكة بملمس ظاهر، قد تكون حرير أو صوف أو خليط.","اختار عقدة مناسبة لحجمها وراعِ سماكة التريكو.","كحلي محبوكة مع أكسفورد وسبورت كوت.","كاجوال راقي غالبًا؛ المصدر الفني المباشر قيد المراجعة.",[]],[509,"Bow Tie","ربطة على شكل فيونكة، منها ذاتية الربط وجاهزة الربط؛ تختلف خاماتها وأشكالها.","اختار عرض يناسب الوجه والياقة، واتبع قواعد الدعوة.","بابيون أسود مناسب لياقة التوكسيدو التقليدي.","Black Tie له تقاليد خاصة؛ البابيون الملون قد يناسب الكاجوال الراقي.",[2,4]],[510,"Pocket Square","منديل للجيب العلوي للجاكيت؛ ليس منديل استخدام يومي بالضرورة.","اختار حجم وطية يناسبوا الجيب والخامة.","منديل أبيض مع كرافتة خمري، أو لون مساعد مشترك.","التطابق الحرفي مع الكرافتة ليس شرطًا.",[1,4]],[511,"Cufflinks","أداة تثبيت للأكمام المجهزة بفتحات مناسبة، ومنها French cuffs.","راجع نوع الإغلاق وحجم القطعة وملاءمتها للكم.","كبك فضي بسيط مع قميص بأكمام فرنسية.","من الأناقة المهنية للسهرة حسب التصميم وقواعد الدعوة.",[4]],[512,"Tie Bar","مشبك يثبت الكرافتة في فتحة القميص الأمامية، مش مجرد زينة.","اختار عرضًا لا يتجاوز الكرافتة وثبته في القميص والكرافتة معًا.","مشبك فضي هادي مع بدلة كحلي.","تفصيلة اختيارية، خصوصًا لو الصديري بالفعل يثبت الربطة.",[3]],[513,"Suspenders","حمالات تثبت البنطلون من الكتفين؛ منها أنواع بأزرار أو مشابك.","اختار النوع المناسب لتجهيزات البنطلون واضبط الطول بدون شد.","حمالات بأزرار مع بنطلون مفصل مرتفع الخصر.","في التنسيق الكلاسيكي الحمالات بديل للحزام، لا إضافة لازمة له.",[1,4]],[514,"Aviator Sunglasses","تصميم مستوحى من نظارات الطيران، بعدسات واسعة قريبة من الدمعة عادةً.","اختبر ثبات الجسر والذراعين؛ ابحث عن حماية UV400 أو 100% UV موثوقة.","إطار معدني هادي مع بومبر وتيشيرت.","ستايل مرن؛ غمقان العدسة والاستقطاب لا يثبتان حماية UV.",[5,6]],[515,"Wayfarer Sunglasses","اسم تصميم زاوي اشتهر مع Ray-Ban؛ توجد تصميمات مشابهة بأحجام مختلفة.","راجع عرض الإطار وراحة الصدغ والجسر؛ اختار حماية UV موثوقة.","أسود مع بولو وتشينو.","كاجوال؛ اختيار الشكل حسب الراحة والذوق.",[5,6]],[516,"Clubmaster Sunglasses","تصميم من عائلة Browline يتميز بجزء علوي بارز؛ Clubmaster تسمية تجارية معروفة.","اختبر ثبات النظارة وتغطية العدسة وحماية UV.","إطار بني وذهبي مع بليزر كاجوال.","كاجوال راقي؛ الشكل لا يحدد جودة حماية العين.",[5,6]],[517,"Round Sunglasses","نظارة بعدسات مستديرة أو قريبة من الدائرة؛ الأبعاد تختلف بين التصميمات.","اختار عرضًا وجسرًا مريحين وعدسات بحماية UV موثوقة.","إطار معدني مع قميص كتان.","اختيار جمالي؛ لا توجد قاعدة إلزامية تربطها بشكل وجه معين.",[5,6]],[518,"Bifold Wallet","محفظة تتطوى مرة واحدة، وقد تحتوي أماكن للنقود والبطاقات.","اختار سعة تناسب احتياجك بدل زيادة السمك.","محفظة بني غامق رفيعة مع لبس يومي.","إكسسوار عملي؛ الخامة والتشطيب أهم من مطابقة الحذاء.",[7,10]],[519,"Cardholder","حافظة بطاقات مختصرة؛ بعض الأنواع فيها جيب للنقود.","راجع عدد البطاقات وثباتها وتجنب التحميل الزائد.","حافظة سوداء رفيعة في جيب جاكيت.","مناسبة للجيوب الصغيرة؛ ليست بديلًا للجميع عن المحفظة.",[7]],[520,"Leather Briefcase","شنطة عمل منظمة للمستندات أو اللابتوب، وقد تكون صلبة أو مرنة.","راجع أبعاد اللابتوب والوزن والحماية والمقابض.","شنطة جلد بني داكن مع بليزر كحلي.","مهنية غالبًا؛ التصميم والاحتياج أهم من لون الحذاء.",[8,12]],[521,"Leather Weekender","شنطة رحلات قصيرة بسعة أكبر من شنطة العمل عادةً؛ ممكن تكون جلد أو خليط كانفاس.","راجع الوزن والسعة والمقابض وأبعاد الأمتعة حسب شركة الطيران.","ويكندر بني مع تشينو وجاكيت عملي.","كاجوال للسفر؛ الجلد لا يضمن مقاومة الماء.",[8]],[522,"Wool Scarf","كوفية صوفية منسوجة أو محبوكة؛ نوع الليف والوزن والبناء يحددوا الملمس والدفء.","اتبع بطاقة العناية واختار طول يناسب طريقة اللف.","رمادي مع معطف كحلي، أو جملي مع فحمي.","من الكاجوال للراقي حسب الخامة والنقشة.",[9,13]],[523,"Leather Gloves","قفازات جلدية قد تأتي ببطانة صوف أو خامة أخرى؛ الجلد وحده لا يحدد العزل.","اختبر حركة الأصابع وراحة البطانة؛ اتبع عناية المنتج.","بني داكن مع معطف جملي وبوت.","مناسبة للبرد؛ مرجع فني خاص بالعناية قيد المراجعة.",[9,12]],[524,"Baseball Cap","غطاء رأس بحافة أمامية؛ تصميم رياضي قد يكون قابلًا للضبط.","راجع المقاس والتهوية؛ الحافة الأمامية لا تغطي كل الوجه والرقبة.","كاب كحلي سادة مع تيشيرت وتشينو.","كاجوال؛ المصدر التاريخي المباشر قيد المراجعة.",[]],[525,"Beanie","طاقية محبوكة، منها قصات قصيرة ومطوية وأخرى أطول؛ ليست بالضرورة من الصوف.","اختار سمكًا مناسبًا للجو ومقاسًا لا يضغط الرأس.","آيس كاب فحمي مع بافر وجينز.","كاجوال شتوي؛ اللون والملمس ممكن ينسجموا مع المعطف.",[9]]];
h150Tops.push(...h155Accessories.map(r=>[...r.slice(0,6),r[6].map(i=>i+h155Offset)]));

/* v156: tailoring reference pass; distinguish suit construction, use, fit and lapels. */
const h156Offset=h150Refs.length;
h150Refs.push(...[["Gentleman's Gazette — Suit jacket anatomy","https://www.gentlemansgazette.com/the-anatomy-suit-jacket/"],["Gentleman's Gazette — Suit vs Tuxedo","https://www.gentlemansgazette.com/suit-vs-tuxedo-part-i/"],["Gentleman's Gazette — Classic Tuxedo","https://www.gentlemansgazette.com/tuxedo-black-tie-guide/classic/tuxedo-dinner-suit/"],["Gentleman's Gazette — Formalwear glossary","https://www.gentlemansgazette.com/tuxedo-black-tie-guide/advanced/glossary-black-tie-tuxedo/"],["Gentleman's Gazette — White Tie","https://www.gentlemansgazette.com/tuxedo-black-tie-guide/white-tie-guide/white-tie-tailcoat-trousers/"],["Gentleman's Gazette — Morning Wear","https://www.gentlemansgazette.com/tuxedo-black-tie-guide/morning-wear-guide/"],["Permanent Style — Linen","https://www.permanentstyle.com/2018/05/the-guide-to-linen.html"],["Permanent Style — Going to the tailor","https://www.permanentstyle.com/2008/04/reader-question-going-to-the-tailor.html"],["Gentleman's Gazette — Notched Lapel","https://www.gentlemansgazette.com/spotlight-the-notched-lapel/"]]);
const h156Tailoring=[[601,"Single-breasted Suit","بدلة بجاكيت بصف أزرار أمامي واحد وبنطلون مطابق. عدد الأزرار متغير، والسنجل مش اسم قصة مقاس.","اختبر الكتف والصدر وحرية الحركة؛ في النسخة التقليدية بزرارين يُغلق العلوي عند الوقوف.","كحلي مع قميص أبيض وكرافتة خمري وأوكسفورد.","الرسمية حسب القماش واللون والتفاصيل والمناسبة.",[0,1,3]],[602,"Double-breasted Suit","واجهة متداخلة بصفين من الأزرار؛ عدد أزرار الزينة والغلق يتغير حسب الموديل.","راجع استقرار الواجهة عند الغلق وراحة الصدر والخصر؛ اختار المقاس بدل الاعتماد على اسم القصة.","دبل بريستد رمادي وقميص لبني وكرافتة كحلي.","حضور بصري أقوى غالبًا؛ مش أعلى رسمية في كل تصميم.",[0,3]],[603,"Three-piece Suit","بدلة بجاكيت وبنطلون وصديري من قماش متطابق في التعريف التقليدي؛ الصديري المختلف تنسيق منفصل.","اختار طول صديري يغطي خصر البنطلون دون شد، وتجنب ظهور حزام تحته.","ثلاث قطع فحمية وقميص أبيض وربطة عنق هادية.","مناسبة للعمل الرسمي والمناسبات حسب الخامة.",[0,1]],[604,"Linen Suit","الكتان وصف للخامة وليس شكل البدلة؛ ممكن تكون سنجل أو دبل. التجعد طبيعي ويؤثر على الطابع.","اختار وزن القماش والبطانة والانسدال حسب الجو؛ مش كل كتان خفيف بنفس الدرجة.","بدلة كتان بيج وقميص لبني ولوفر لمناسبة صيفية مرنة.","أقل رسمية غالبًا من بدلة صوف ناعم؛ لا تحل محل Black Tie.",[6,7]],[605,"Business Suit","بدلة مناسبة لبيئة عمل رسمية؛ الكحلي والفحمي والصوف الناعم خيارات تقليدية مرنة.","راجع سياسة اللبس ومقاس الكتف والخصر ووزن القماش حسب الفصل.","بدلة كحلي وقميص أبيض وكرافتة داكنة وحذاء أسود.","تصنيف استخدام، وليس شكل أزرار أو قصة محددة.",[1,7]],[606,"Tuxedo","بدلة سهرة Black Tie بملامح تقليدية تشمل مواجهة لامعة للياقة وبنطلون سهرة مناسب؛ تختلف عن البدلة السوداء العادية.","راجع تفاصيل الجاكيت والبنطلون والياقة معًا؛ الـPeak والـShawl اختيارات تقليدية.","توكسيدو أسود وبابيون أسود وقميص سهرة وحذاء مناسب.","رسمي مسائي؛ اتبع صيغة الدعوة بدل الاكتفاء بلون البدلة.",[1,2]],[607,"Dinner Jacket","في الاستعمال البريطاني قد تعني جاكيت التوكسيدو نفسه؛ وفي التنسيق قد تشير لجاكيت سهرة منفصل بلون مختلف عن البنطلون.","اختار القماش والياقة حسب قواعد الدعوة؛ المخمل والعاجي خيارات في سياقات معينة.","جاكيت سهرة عاجي مع بنطلون سهرة أسود وبابيون أسود حيث تسمح المناسبة.","مش كل بليزر مخمل أو جاكيت أبيض يصلح تلقائيًا لـBlack Tie.",[2,3]],[608,"Tailcoat","فراك مسائي بقصّة أمامية قصيرة وذيل خلفي؛ جزء من White Tie التقليدي، ومختلف عن المورنينج كوت.","راجع توافق الجاكيت مع بنطلون السهرة والصديري الأبيض وطول القطع.","فراك أسود وصديري وبابيون أبيضين وفق الدعوة.","من أعلى درجات الرسمية المسائية التقليدية.",[4]],[609,"Morning Coat","معطف نهاري رسمي بواجهة تنحني للخلف تدريجيًا؛ لا ينتمي لملابس السهرة رغم تجميعه معها في المكتبة.","غالبًا سنجل بريستد مع صديري وبنطلون مناسبين؛ اتبع تفاصيل الدعوة.","مورنينج كوت أسود وصديري رمادي وبنطلون مخطط رسمي.","Formal Daywear؛ لا يُستبدل بالتوكسيدو المسائي.",[4,5]],[610,"Classic Fit","تسمية تجارية لقصة أكثر راحة نسبيًا؛ مش مقياس موحد بين شركات الملابس.","اختبر الكتف والصدر والفخذ وطول الجاكيت عند الوقوف والجلوس.","بدلة كلاسيك كحلي مع قميص أبيض.","القصة وحدها لا تحدد الرسمية؛ المرجع الخاص بتسمية الماركات قيد المراجعة.",[0]],[611,"Slim Fit","قصة أقرب للجسم عادةً؛ المقاس الصحيح لا يعني الضغط على الجسم.","راجع الشد حول الأزرار والجيوب وحرية حركة الكتف والفخذ.","بدلة سليم فحمية بمقاس مريح وحذاء كلاسيكي.","مش شرط تكون أشيك أو أكثر رسمية؛ المرجع المقارن للتسميات قيد المراجعة.",[0]],[612,"Modern Fit","تسمية تجارية مرنة غالبًا لقصة بين الواسعة والضيقة؛ معناها يختلف حسب الماركة.","قارن قياسات القطعة الفعلية، مش اسم القصة؛ جرّب الحركة قبل الشراء.","بدلة رمادية بقصة متوازنة مع أوكسفورد.","القصة لا تحدد المناسبة؛ المرجع المباشر لتسميات القصات قيد المراجعة.",[]],[613,"Notch Lapel","ياقة فيها زاوية واضحة عند التقاء الكولار بالجزء المرتد؛ شائعة في الجاكيتات السنجل وبدل العمل.","وازن عرض الياقة مع بنية الجسم وعرض الكرافتة دون قاعدة رقمية ثابتة.","بدلة عمل كحلي بنوتش متوسطة العرض.","مرنة في اللبس اليومي والمهني؛ تقليديًا أقل شيوعًا في السهرة الرسمية من Peak أو Shawl.",[0,8]],[614,"Peak Lapel","أطراف الياقة تتجه لأعلى نحو الكتف؛ شائعة في الدبل بريستد وبعض البدل والملابس الرسمية.","راجع تناسب العرض والزاوية مع الكتف؛ الخامة والتشطيب يغيران الطابع.","دبل بريستد كحلي بياقة بيك، أو توكسيدو بالياقة نفسها.","مش حكر على التوكسيدو أو السهرة.",[0,1,2]],[615,"Shawl Lapel","ياقة متصلة منحنية بدون زاوية النوتش؛ تقليدية في جاكيتات السهرة وبعض الملابس الأخرى.","في التوكسيدو راجع مواجهة الياقة اللامعة وتناسبها مع تصميم الجاكيت.","توكسيدو أسود بياقة شال وبابيون أسود.","شكل الياقة وحده لا يعني Black Tie؛ توجد ياقات شال في الكارديجان أيضًا.",[0,2,3]]];
h150Tops.push(...h156Tailoring.map(r=>[...r.slice(0,6),r[6].map(i=>i+h156Offset)]));

/* v157: style-school editorial taxonomy and initial references. */
const h157Refs=[["Gentleman's Gazette — Classic Style","https://www.gentlemansgazette.com/what-classic-style-is-isnt/"],["Gentleman's Gazette — Dress Code Primer","https://www.gentlemansgazette.com/the-dress-code-primer/"],["Gentleman's Gazette — Business Casual","https://www.gentlemansgazette.com/business-casual-men-attire/"],["PBS — Origins of Streetwear","https://www.pbs.org/video/the-surprising-origins-of-streetwear-llrzyu/"],["Museum at FIT — Designer Brands and Hip Hop","https://artsandculture.google.com/story/designer-brands-and-hip-hop-the-museum-at-fit/UQXB32f96I5gCw?hl=en"],["FashionBeans — Old Money Style","https://www.fashionbeans.com/article/old-money-style/"],["Cambridge Global History of Fashion — contents","https://www.cambridge.org/core/books/cambridge-global-history-of-fashion/4D158A9535901FF2289BA1674DAF6065/listing"],["Gentleman's Gazette — Office dress codes","https://www.gentlemansgazette.com/office-no-dress-code/"]];
const h157Schools=[["old-money","فلسفة جمالية معاصرة","تسمية معاصرة بتستعير من تقاليد اللبس الكلاسيكي، خصوصًا البليزر والتريكو واللوفر؛ اللبس مش دليل على الثروة أو الأصل العائلي.","كحلي وكريمي ورملي وبني؛ تريكو ناعم وقطن وصوف وسويد حسب الجو.","بولو تريكو وتشينو ولوفر بقصة مريحة وتفاصيل قليلة.","يتقاطع مع Classic وMinimalist، لكن بيركز على هدوء التفاصيل بدل إظهار الشعارات أو السعر.",[0,5]],["classic","فلسفة جمالية","بيستفيد من تقاليد التفصيل الرجالي ويوازن بين الاستمرارية والاحتياجات الحديثة؛ مش لازم يكون رسمي طول الوقت.","كحلي ورمادي وأبيض وبني؛ صوف وقطن وجلد، مع نقشات كلاسيكية اختيارية.","بليزر وبنطلون صوف وقميص أكسفورد أو رسمي وديربي.","Classic أوسع من Old Money؛ ممكن يتضمن ألوان ونقشات وتفاصيل أكتر.",[0]],["minimalist","فلسفة جمالية","التركيز على تقليل التفاصيل والزحمة البصرية؛ هنا تطبيق تحريري من هندام مش تعريف تاريخي حصري.","محايدات أو ألوان محدودة؛ خامات مختلفة تضيف عمق من غير زحمة.","تيشيرت سادة وبنطلون مستقيم وسنيكرز بسيط؛ راجع التناسب والملمس.","مش لازم يكون كله أسود وأبيض، ومش لازم تكون القطع غالية.",[]],["smart-casual","درجة رسمية","قواعد مرنة تجمع لبس مريح مع تفاصيل مرتبة، والتفسير بيتغير حسب المكان.","كحلي ورملي وزيتي ورمادي؛ قطن وتريكو وصوف خفيف.","بولو تريكو وتشينو ولوفر؛ أضف سبورت كوت لو المكان يتطلب.","أوسع من Business Casual لأن مش مرتبط دايمًا ببيئة عمل.",[1,2]],["business-casual","درجة رسمية للعمل","تنسيق مهني أقل رسمية من البدلة الكاملة؛ سياسة جهة العمل هي المرجع الأول.","كحلي ورمادي ولبني وبيج؛ قطن وصوف وتشينو.","أكسفورد وبنطلون مفصل وديربي؛ أضف بليزر عند الحاجة.","مش كل مكان يسمح بالجینز أو السنيكرز؛ لو فيه اجتماع رسمي راجع المطلوب.",[2,7]],["casual","درجة رسمية","اللبس اليومي المريح له تاريخ طويل؛ توسع كصناعة عالمية في النصف الثاني من القرن العشرين.","أي لوحة مناسبة؛ قطن ودنيم وتريكو بوزن يناسب الجو.","تيشيرت وجينز وسنيكرز؛ اختار قصة مريحة.","Casual مظلة واسعة تشمل ستايلات مختلفة، ومش مرادف لعدم الاهتمام بالمظهر.",[6,1]],["streetwear","ثقافة وأناقة معاصرة","اتشكل من تداخل ثقافات منها الهيب هوب والسكيت؛ مش مجرد هودي واسع أو شعارات.","لوحة حرة؛ دنيم وكانفاس وتريكو وقطع رياضية.","هودي وكارغو وسنيكرز ريترو، مع توازن حجم القطع.","يتقاطع مع Workwear وAthleisure، لكن له جذور ثقافية تتجاوز وظيفة القطعة.",[3,4]],["summer-style","موسم","تنسيق للحر، مش مدرسة تاريخية مستقلة؛ اختار الخامة حسب الوزن والبناء والتهوية الفعلية.","لبني وكريمي وزيتي؛ كتان وقطن وأقمشة خفيفة.","قميص كتان وتشينو خفيف ولوفر أو إسبادريل حسب المناسبة.","الصيف ممكن يكون رسمي؛ اللون الفاتح والخامة الخفيفة مش كفاية لو قواعد المكان مختلفة.",[]],["winter-style","موسم","تنسيق للبرد حسب الحرارة والرياح والنشاط، مش مدرسة جمالية مستقلة.","جملي وكحلي وفحمي؛ صوف وتريكو وطبقات عازلة حسب الحاجة.","معطف وهاي كول وبنطلون مناسب وبوت؛ اترك مساحة للطبقات.","مش كل شتاء يحتاج معطف ثقيل؛ في الرياض الوزن والطبقات الخفيفة قد تكون أنسب.",[]],["formal","درجة رسمية","مصطلح واسع في الاستخدام اليومي، لكن الدعوات التقليدية تفرق بين بدلة العمل وBlack Tie وWhite Tie.","كحلي وفحمي وأبيض وأسود؛ صوف مفصل وقطن وجلد.","بدلة كاملة وقميص وكرافتة وأوكسفورد حسب الدعوة.","البدلة العادية لا تعوض التوكسيدو لو الدعوة بتطلب Black Tie.",[1,0]],["evening-style","مناسبة","أناقة المساء وصف للتوقيت والسياق، مش درجة رسمية واحدة.","كحلي وفحمي وأسود أو ألوان مناسبة للمكان؛ صوف وتريكو وجلد.","بدلة بقميص مفتوح أو هاي كول لعشاء مرن، لا لدعوة رسمية ملزمة.","راجع Dress Code: عشاء كاجوال مختلف عن Black Tie أو White Tie.",[1]],["beach-resort","مناسبة","تنسيق للشاطئ والإجازات؛ يختلف اللبس المناسب للمياه عن المطعم أو المنتجع.","رملي ولبني وبترولي؛ كتان وقطن وخامات سباحة حسب النشاط.","Camp Collar وشورت سباحة على الشاطئ؛ كتان وإسبادريل للمشاوير الجافة.","Resort Casual مش معناه لبس سباحة في كل مكان؛ راعِ قواعد المنشأة.",[]],["athleisure","أناقة معاصرة","دمج مظهر وراحة الملابس الرياضية في اللبس اليومي؛ مش كل قطعة موجهة للتمرين الفعلي.","رمادي وأسود وكحلي أو ألوان رياضية؛ تريكو وخامات مرنة.","سويت شيرت وجوجرز وسنيكرز؛ اختار الحذاء المناسب للنشاط.","يتقاطع مع Streetwear لكن بيركز أكثر على الراحة والطابع الرياضي؛ التاريخ المباشر قيد المراجعة.",[]],["workwear-denim","أناقة مستوحاة من العمل","بيستعير من ملابس العمل والقطع المتينة؛ انتقلت عناصر منه أيضًا إلى ثقافات أزياء معاصرة.","نيلي وزيتي وبني وكريمي؛ دنيم وتويل وكانفاس وجلد.","تشور جاكيت وجينز مستقيم وسيرفيس بوت.","المظهر العملي مش ضمان لمواصفات السلامة المهنية؛ Streetwear ممكن يستخدم نفس القطع بس بفلسفة مختلفة.",[4,3]]];
const h157Open=h119SchoolOpen;
h119SchoolOpen=function(slug){h157Open(slug);const r=h157Schools.find(x=>x[0]===slug),p=hePanel()?.querySelector('.h119-school-detail');if(!r||!p)return;const d=document.createElement('details');d.className='hd-item-section h150-audit';d.innerHTML='<summary>فهم الستايل · الدليل المعرفي</summary><p><b>التصنيف:</b> '+h119E(r[1])+'</p><p><b>الفكرة والخلفية:</b> '+h119E(r[2])+'</p><p><b>الألوان والخامات:</b> '+h119E(r[3])+'</p><p><b>القطع والقصات:</b> '+h119E(r[4])+'</p><p><b>الفرق عن غيره:</b> '+h119E(r[5])+'</p>'+(r[6].length?'<details class="h146-refs"><summary>المراجع والمصادر</summary>'+r[6].map(i=>'<a href="'+h119E(h157Refs[i][1])+'" target="_blank" rel="noopener noreferrer">'+h119E(h157Refs[i][0])+'</a>').join('')+'<small>مراجع أولية للخلفية؛ أمثلة الألوان والقطع من هندام.</small></details>':'<p class="hd-muted">شرح تحريري من هندام؛ المراجع المباشرة قيد المراجعة.</p>');p.querySelector('.h119-intro')?.after(d)};

/* v158: academy audit batch 1; preserve lesson keys and progress. */
const h158Refs=[["Gentleman's Gazette — Color & Pattern Matching","https://www.gentlemansgazette.com/how-match-colors-patterns/"],["Gentleman's Gazette — Shoes, Socks & Pants","https://www.gentlemansgazette.com/beginners-combining-shoes-socks-pants/"],["Woolmark — Care symbols","https://www.woolmark.com/care/washing-instruction-symbols-explained/"]];
const h158Notes=[["اللون الأساسي والمساعد","دور اللون مرتبط بالمساحة والتباين، مش نسبة حسابية ثابتة. جرّب تصوير الطقم في ضوء طبيعي.",[0]],["درجات البيج والجملي والرملي","الأسماء التجارية تقريبية؛ قارن العينات جنب بعضها، لأن الإضاءة والملمس بيغيروا الانطباع.",[0]],["الكحلي والأسود مع بعض","التباين مش شرط يكون قوي؛ اختلاف الملمس ممكن يوضح القطعتين. مفيش منع مطلق للجمع بينهم.",[]],["الألوان الموسمية","فرق بين لون موسمي شائع وخامة مناسبة للحرارة؛ اللون وحده مش معيار للراحة.",[]],["الملمس واللمعان","الانعكاس بيتأثر ببناء السطح والإضاءة، والرسمية بتعتمد كمان على التصميم والمناسبة.",[]],["النسيج المفتوح والمغلق","مرور الهواء مش نفس امتصاص الرطوبة. راجع كثافة النسيج والبطانة بدل اسم الليف وحده.",[]],["التريكو الناعم والسميك","اختبر حركة الذراع بعد إضافة الطبقة؛ السمك مش بالضرورة مؤشر مباشر على الدفء.",[]],["مزج ثلاث خامات","اختيار خامة أساسية وخامتين مساعدتين مجرد أسلوب للتنسيق، مش قاعدة لازمة.",[]],["الفرق بين الخطوط والكاروهات","بعض الأنماط تجمع أكتر من بناء بصري؛ قارن المقياس والتباين قبل اختيار النقشة التانية.",[0]],["نقشة صغيرة مع نقشة كبيرة","اختلاف المقياس طريقة لتقليل التنافس، مش ضمان للانسجام؛ راجع الألوان ومساحة كل نقشة.",[0]],["مكان درزة الكتف","درزة الكتف معيار مفيد للقصة التقليدية، لكن الكتف المنسدل تصميم مقصود. اختبر الحركة.",[]],["طول كم القميص والجاكيت","ظهور جزء صغير من الكم تفضيل كلاسيكي؛ وضع الذراع وتصميم الكم يؤثران على المقدار.",[]],["توازن عرض البنطلون والحذاء","جرّب البنطلون مع الحذاء نفسه؛ شكل الحافة والفتحة مهمين أكثر من رقم طول ثابت.",[]],["الياقة Notch وPeak وShawl","شكل الياقة ليس درجة رسمية مستقلة؛ راجع القماش والتشطيب وقواعد الدعوة.",[]],["أزرار البليزر والبدلة","قاعدة الزر العلوي تخص التصميم التقليدي بزرارين؛ لا تعممها على كل الجاكيتات.",[]],["الأوكسفورد والديربي","الفرق في بناء منطقة الرباط، لا في وجود التخريم. الرسمية تعتمد على تفاصيل إضافية.",[]],["أنواع اللوفر","Penny وTassel وHorsebit أوصاف للتفاصيل؛ السويد وصف للخامة ويمكن أن يجتمع معها.",[]],["الجوارب مع السنيكرز والشورت","المخفي اختيار جمالي وليس واجبًا؛ الراحة والثبات والنشاط والمناسبة أهم.",[1]],["العناية بالقطع المنقوشة","بطاقة العناية هي المرجع للغسيل والتجفيف والمبيضات؛ النقشة وحدها لا تحدد طريقة العناية.",[2]],["شراء قطعة جديدة بذكاء","الثلاث تنسيقات اختبار عملي للمرونة وليس شرطًا؛ راجع الاستخدام والمقاس والتكلفة.",[]]];
const h158Map={};
for(const [title,note,refs] of h158Notes){const matches=hdGuides.flatMap((g,i)=>g[2].map((l,j)=>[l[0],i,j])).filter(x=>x[0]===title);if(matches.length===1)h158Map[matches[0][1]+':'+matches[0][2]]=[note,refs]}
const h158Markup=h119LessonMarkup;
h119LessonMarkup=function(i,j){const html=h158Markup(i,j),r=h158Map[i+':'+j];if(!r)return html;const extra='<details class="hd-item-section h150-audit"><summary>مراجعة معرفية · توضيح إضافي</summary><p>'+h119E(r[0])+'</p>'+(r[1].length?'<details class="h146-refs"><summary>المراجع والمصادر</summary>'+r[1].map(k=>'<a href="'+h119E(h158Refs[k][1])+'" target="_blank" rel="noopener noreferrer">'+h119E(h158Refs[k][0])+'</a>').join('')+'<small>مرجع أولي؛ التطبيقات من هندام.</small></details>':'<p class="hd-muted">مراجعة تحريرية؛ المرجع المباشر قيد التدقيق.</p>')+'</details>';return html.replace('<button class="hd-gold" data-h142-complete=',extra+'<button class="hd-gold" data-h142-complete=')};


const h174ColorVisuals=Object.freeze(["signature-academy-color-01-all-neutrals.webp","signature-academy-color-02-monochromatic.webp","signature-academy-color-03-neutral-one-color.webp","signature-academy-color-04-analogous.webp","signature-academy-color-05-complementary.webp","signature-academy-color-06-neutral-two-colors.webp","signature-academy-color-07-split-complementary.webp","signature-academy-color-08-triadic.webp","signature-academy-color-09-tetradic.webp","signature-academy-color-10-square.webp","signature-academy-color-11-free-coordination.webp"]);
function h174ColorFigure(i){
 const file=h174ColorVisuals[i],example=h143Examples[i];if(!file||!example)return '';
 return '<figure class="h174-color-figure" style="margin:12px auto;max-width:280px;text-align:center"><img src="'+h119E('./'+file+'?v=174')+'" alt="'+h119E('مثال بصري لتنسيق '+example[0])+'" width="750" height="1000" loading="lazy" decoding="async" style="display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:contain;border-radius:10px"><figcaption class="hd-muted" style="font-size:12px;margin-top:6px">مثال بصري: '+h119E(example[2])+' · الدرجات تقريبية.</figcaption></figure>';
}
const h174GuideBase=hwOpen;
hwOpen=function(){
 h174GuideBase();const p=hePanel();if(!p)return;
 for(let i=0;i<6;i++){
  const section=p.querySelector('#hw-pattern-'+i);if(!section||section.querySelector('.h174-color-figure'))continue;
  const example=[...section.querySelectorAll('p')].find(x=>x.querySelector('b')?.textContent.includes('مثال عملي'));
  if(example)example.insertAdjacentHTML('afterend',h174ColorFigure(i));
 }
 const fold=[...p.querySelectorAll('details')].find(x=>x.querySelector(':scope > summary')?.textContent==='11 طريقة تنسيق · مراجعة مرجعية أولية');
 if(fold){const sections=[...fold.querySelectorAll(':scope > section')];for(let i=6;i<h174ColorVisuals.length;i++){const section=sections[i];if(!section||section.querySelector('.h174-color-figure'))continue;const example=[...section.querySelectorAll(':scope > p')].find(x=>x.querySelector('b')?.textContent.includes('جرّب'));if(example)example.insertAdjacentHTML('afterend',h174ColorFigure(i))}}
};

// One final render after all the educational enhancements have been registered.
render();
