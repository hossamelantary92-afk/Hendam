
/* v179: restore the last supported navigation route and view controls per tab. */
(function(){
 const key='hendam-view-v179';let restoring=false,route=null,depth=0,timer;
 const read=()=>{try{return JSON.parse(sessionStorage.getItem(key)||'null')}catch{return null}};
 const prior=read();
 const wrappers={h207Open:()=>h207Open,hbMenu:()=>hbMenu,hbOpen:()=>hbOpen,hcOpen:()=>hcOpen,h117Show:()=>h117Show,h119Review:()=>h119Review,hd28Saved:()=>hd28Saved,hd27Compare:()=>hd27Compare,hdColorTool:()=>hdColorTool,hdCompareStyles:()=>hdCompareStyles,openGuide:()=>openGuide,openTool:()=>openTool,hdOpenOutfit:()=>hdOpenOutfit,h180Open:()=>h180Open,h119Inspiration:()=>h119Inspiration,h119SchoolOpen:()=>h119SchoolOpen,heSchools:()=>heSchools,hd28Lookbook:()=>hd28Lookbook,h119Guide:()=>h119Guide,h119Socks:()=>h119Socks,heAccessories:()=>heAccessories,heArticle:()=>heArticle,hwOpen:()=>hwOpen,h119OpenLesson:()=>h119OpenLesson,hdOpenItem:()=>hdOpenItem};
 function snapshot(){if(restoring)return;try{const root=document.querySelector('#app');if(!root)return;const controls=Array.from(root.querySelectorAll('select,input:not([type=file]):not([type=password]):not([type=hidden])')).filter(e=>e.id&&(e.tagName==='SELECT'||e.type==='checkbox'||e.id==='search')).map(e=>[e.id,e.type==='checkbox'?e.checked:e.value]);const details=Array.from(root.querySelectorAll('details')).map((e,i)=>e.open?i:-1).filter(i=>i>=0);const tags=Array.from(root.querySelectorAll('[data-h119-inspire-filter][aria-pressed=true]')).map(e=>e.dataset.h119InspireFilter);const anchor=Array.from(root.querySelectorAll('[data-album-photo]')).find(e=>e.getBoundingClientRect().bottom>0);if(!document.querySelector('#studioPanel')?.innerHTML.trim()&&page===2)route=null;
 const guide=root.querySelector('.h119-guide');if(guide){const preview=guide.querySelector('#h119Anchor [data-h119-id]');if(preview)route={name:'h119Guide',args:[Number(preview.dataset.h119Id),preview.dataset.h119Tone||'']}}
 if(document.querySelector('.h213-page'))route={name:'h207Open',args:[h207Group,false]};
 if(document.querySelector('.h182-ess'))route={name:'h180Open',args:[true,h182Category,h182Season,h182Missing,h182Priority]};const cap={group:h207Group,color:h207Color,piece:h207Piece,season:h207Season,only:h207Only,fav:h207Fav,filters:h213Filters};
 const scent={catalogOpen,catalogFilters,noteStage,noteQuery,noteOpen,smartFilters,smartOpen,smartSort};
 const ward={tab:hdWardTab,q:hdWardQ,cat:hdWardCat};
 const dialog=document.querySelector('dialog[open]');const modalState=dialog&&modal?{...modal,y:dialog.scrollTop}:null;
 const anchors=Array.from(root.querySelectorAll('[data-h207-detail],[data-h180-item],[data-hd-item],[data-fc-open],[data-h119-school],[data-h119-lesson]'));const near=anchors.find(e=>e.getBoundingClientRect().bottom>0&&e.getBoundingClientRect().top<innerHeight);const stable=near?{attr:[...near.attributes].find(a=>/^data-(h207-detail|h180-item|hd-item|fc-open|h119-school|h119-lesson)$/.test(a.name))?.name,value:[...near.attributes].find(a=>/^data-(h207-detail|h180-item|hd-item|fc-open|h119-school|h119-lesson)$/.test(a.name))?.value,offset:near.getBoundingClientRect().top}:null;
 sessionStorage.setItem(key,JSON.stringify({cap,scent,ward,modal:modalState,stable,page,topsOpen,activeCategory,group,seasonFilter,codeFilter,scentTab,route,controls,details,tags,y:scrollY,anchor:anchor?.dataset.albumPhoto,offset:anchor?.getBoundingClientRect().top}));}catch{}}
 function schedule(){if(restoring)return;clearTimeout(timer);timer=setTimeout(snapshot,120)}
 let modal=null;
 const baseRender=render;render=function(...a){if(!depth&&!restoring)route=null;const r=baseRender.apply(this,a);schedule();return r};
 function wrap(name,fn){return function(...a){const outer=!depth;if(outer&&!restoring)route={name,args:a.filter(x=>['string','number','boolean'].includes(typeof x))};depth++;try{return fn.apply(this,a)}finally{depth--;schedule()}}}
 h180Open=wrap('h180Open',h180Open);h119Inspiration=wrap('h119Inspiration',h119Inspiration);h119SchoolOpen=wrap('h119SchoolOpen',h119SchoolOpen);heSchools=wrap('heSchools',heSchools);hd28Lookbook=wrap('hd28Lookbook',hd28Lookbook);h119Guide=wrap('h119Guide',h119Guide);h119Socks=wrap('h119Socks',h119Socks);heAccessories=wrap('heAccessories',heAccessories);heArticle=wrap('heArticle',heArticle);hwOpen=wrap('hwOpen',hwOpen);h119OpenLesson=wrap('h119OpenLesson',h119OpenLesson);const itemOpen=hdOpenItem;hdOpenItem=function(key){const res=itemOpen(key);if(document.querySelector('#itemDialog[open]'))modal={name:'item',id:key};schedule();return res};
 const outfitDetail=h207Detail;h207Detail=function(id){const res=outfitDetail(id);if(document.querySelector('.h207-dialog[open]'))modal={name:'capsule',id};schedule();return res};
 h207Open=wrap('h207Open',h207Open);
 hbMenu=wrap('hbMenu',hbMenu);
 hbOpen=wrap('hbOpen',hbOpen);
 hcOpen=wrap('hcOpen',hcOpen);
 h117Show=wrap('h117Show',h117Show);
 h119Review=wrap('h119Review',h119Review);
 hd28Saved=wrap('hd28Saved',hd28Saved);
 hd27Compare=wrap('hd27Compare',hd27Compare);
 hdColorTool=wrap('hdColorTool',hdColorTool);
 hdCompareStyles=wrap('hdCompareStyles',hdCompareStyles);
 openGuide=wrap('openGuide',openGuide);
 openTool=wrap('openTool',openTool);
 hdOpenOutfit=wrap('hdOpenOutfit',hdOpenOutfit);
 document.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))modal=null;schedule()},true);
 document.addEventListener('scroll',schedule,true);
 const album=async school=>{await h119PersonalAlbum(school);const gallery=hePanel()?.querySelector('.h109-gallery');if(gallery&&!gallery.querySelector('[data-h119-inspiration-back],[data-h119-school]')){const back=document.createElement('button');back.textContent='‹ الإطلالات التعليمية';back.onclick=()=>h119Inspiration();gallery.prepend(back)}};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-h119-personal-album]');if(b){setTimeout(()=>{route={name:'album',args:[b.dataset.h119PersonalAlbum||'']};schedule()},0)}else schedule()},true);
 for(const ev of ['change','input','toggle'])document.addEventListener(ev,schedule,true);
 window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('pagehide',snapshot);document.addEventListener('visibilitychange',()=>{if(document.hidden)snapshot()});
 if(!prior||!Number.isInteger(prior.page))return;
 restoring=true;history.scrollRestoration='manual';
 (async()=>{try{page=prior.page;topsOpen=!!prior.topsOpen;activeCategory=prior.activeCategory||'';group=prior.group||'';seasonFilter=prior.seasonFilter||'';codeFilter=prior.codeFilter||'';if(prior.scentTab)scentTab=prior.scentTab;
 if(prior.scent){const s=prior.scent;catalogOpen=s.catalogOpen||'';if(s.catalogFilters)catalogFilters=s.catalogFilters;noteStage=s.noteStage||'مقدمة';noteQuery=s.noteQuery||'';noteOpen=Number.isInteger(s.noteOpen)?s.noteOpen:-1;smartFilters=s.smartFilters||{};smartOpen=s.smartOpen||'';smartSort=s.smartSort||'match'}
 if(prior.ward){hdWardTab=prior.ward.tab||'owned';hdWardQ=prior.ward.q||'';hdWardCat=prior.ward.cat||''}
 if(prior.cap){const s=prior.cap;h207Group=s.group||'';h207Color=s.color||'';h207Piece=s.piece||'';h207Season=s.season||'';h207Only=!!s.only;h207Fav=!!s.fav;h213Filters=!!s.filters}
 render();route=prior.route||null;
 if(route?.name==='h207Open'&&prior.cap)h207Open(h207Group,false);else if(route?.name==='album')await album(route.args[0]||'');else if(route&&wrappers[route.name])await wrappers[route.name]()(...route.args);
 for(const [id,value] of prior.controls||[]){const e=document.getElementById(id);if(!e)continue;if(e.type==='checkbox')e.checked=!!value;else e.value=value;e.dispatchEvent(new Event(e.tagName==='SELECT'||e.type==='checkbox'?'change':'input',{bubbles:true}))}
 for(const tag of prior.tags||[]){Array.from(document.querySelectorAll('[data-h119-inspire-filter]')).find(e=>e.dataset.h119InspireFilter===tag)?.click()}
 await new Promise(r=>setTimeout(r,160));const root=document.querySelector('#app');(prior.details||[]).forEach(i=>{const e=root?.querySelectorAll('details')[i];if(e)e.open=true});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const a=Array.from(document.querySelectorAll('[data-album-photo]')).find(e=>e.dataset.albumPhoto===prior.anchor);const st=prior.stable;const anchor2=st?.attr?Array.from(root.querySelectorAll('['+st.attr+']')).find(e=>e.getAttribute(st.attr)===st.value):null;window.scrollTo(0,a?scrollY+a.getBoundingClientRect().top-(prior.offset||0):anchor2?scrollY+anchor2.getBoundingClientRect().top-st.offset:prior.y||0);
 if(prior.modal){if(prior.modal.name==='capsule')h207Detail(prior.modal.id);else if(prior.modal.name==='item')hdOpenItem(prior.modal.id);const d=document.querySelector('dialog[open]');if(d)d.scrollTop=prior.modal.y||0}
 
 }catch(e){console.warn('Hendam view restore',e)}finally{restoring=false;snapshot()}})();
})();
