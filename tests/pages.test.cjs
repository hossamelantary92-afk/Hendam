const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),source=fs.readFileSync(path.join(root,'sw.js'),'utf8'),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),m=JSON.parse(fs.readFileSync(path.join(root,'manifest.webmanifest'),'utf8'));
(async()=>{
 for(const location of ['https://hendam-kappa.vercel.app/sw.js','https://example.github.io/Hendam/sw.js']){
  const base=new URL('./',location),added=[],events={},cache={addAll:async v=>added.push(...v),add:async v=>added.push(v),match:async v=>v===new URL('index.html',base).href?{ok:true}:undefined};
  vm.runInNewContext(source,{URL,self:{location:new URL(location),addEventListener:(name,fn)=>events[name]=fn,skipWaiting:async()=>{},clients:{claim:async()=>{}}},caches:{open:async()=>cache,keys:async()=>[]},fetch:async()=>{throw Error('offline')},Response:{error:()=>({ok:false})}});
  let pending;events.install({waitUntil:p=>pending=p});await pending;
  assert.ok(added.includes(base.href));assert.ok(added.includes(new URL('fragrance.js?v=119',base).href));
  assert.ok(added.includes(new URL('001-crew-neck-tshirt.webp',base).href),'tops cached offline');
  assert.equal(added.filter(u=>u.includes('/assets/schools/')&&u.endsWith('.webp')).length,28,'28 educational images cached');
  assert.ok(added.includes(new URL('assets/editorial/library.webp',base).href));
  assert.ok(added.includes(new URL('styling-v119.js?v=119',base).href));
  for(const url of added){assert.ok(url.startsWith(base.href),url);const rel=new URL(url).pathname.slice(base.pathname.length);if(rel)assert.ok(fs.existsSync(path.join(root,rel)),url)}
  let result;events.fetch({request:{method:'GET',url:base.href,mode:'navigate'},respondWith:p=>result=p});assert.equal((await result).ok,true);
  if(base.pathname!=='/'){result=null;events.fetch({request:{method:'GET',url:base.origin+'/other-site/index.html',mode:'navigate'},respondWith:p=>result=p});assert.equal(result,null)}
  assert.equal(new URL(m.start_url,base).href,base.href);assert.equal(new URL(m.scope,base).href,base.href);assert.equal(new URL(m.id,base).href,base.href);
 }
 assert.ok(html.includes('href="./manifest.webmanifest"'));assert.ok(/register\('\.\/sw\.js(?:\?v=\d+)?'/.test(html));assert.ok(html.includes('href="./icon.svg"'));
 console.log('PASS: PWA and offline fallback at root and /Hendam/, all cached assets present, unrelated Pages project not intercepted');
})().catch(e=>{console.error(e);process.exitCode=1});

