/* Run: node tests/fragrance.test.cjs */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..');
const personal=new Map([['hendam-scent-collection','[{"catalogId":"arabian-kalemat","status":"أمتلكه"}]'],['hendam-scent-lessons-v1','[1,2]'],['hendam-scent-profile-v1','{"notes":["عود"]}'],['hendam-year-wardrobes-v1','[]']]);
const before=JSON.stringify([...personal]);
const c=vm.createContext({localStorage:{getItem:k=>personal.get(k)||null,setItem:(k,v)=>personal.set(k,v)},console});
vm.runInContext(['fragrance.js','fragrance-ingredients.js','fragrance-premium.js'].map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n'),c);
function test(expression,msg){assert.equal(vm.runInContext(expression,c),true,msg)}
test('scentGlobal.length===184 && scentLocal.length===100','record counts');
test('new Set(scentAll().map(x=>x[0])).size===284','unique existing IDs');
test('scentAltPairs.length===75 && scentNotes.length===55','original education & comparisons');
test('scentRead(SC_KEY)[0].catalogId==="arabian-kalemat" && scentDone.length===2','personal data preserved');
test('hpProfile(scentLocal[0]).stages.every(a=>a.length>0)','full pyramid');
test('hpProfile(scentGlobal.find(x=>x[0]==="givenchy-society")).stages[0].length===0','partial source');
test('hpProfile(scentGlobal.find(x=>x[0]==="mercedes-intense")).stages.every(a=>!a.length)','unordered source');
test('hpProfile(scentGlobal.find(x=>x[0]==="mercedes-intense")).unplaced.length===3','unordered notes retained');
test('hpProfile(scentLocal.find(x=>x[0]==="lattafa-atlas")).unplaced.length>0','conflict preserved');
test('Object.keys(scentReviewMeta).length===37','review evidence');
test('scentLocal.filter(x=>hpProfile(x).stages.every(a=>a.length)).length===98','Arabic complete structures');
test('hpId("Mandarin")===hpId("يوسفي") && hpId("Cedarwood")===hpId("خشب الأرز")','aliases');
test('hpId("عنبر")!==hpId("عنبر رمادي") && hpId("نيرولي")!==hpId("زهر البرتقال") && hpId("مسك أبيض")!==hpId("مسك")','no incorrect conflation');
test('hpIndex.get("bergamot").every(x=>hpAllIds(x).includes("bergamot"))','indexed exact note');
test('scentAll().every(x=>typeof catalogDetail(x)==="string" && catalogDetail(x).includes("hp-pyramid"))','all 284 detail templates');
test('scentAll().every(x=>!catalogDetail(x).includes("undefined</"))','template values');
test('hpCompare("arabian-kalemat","lattafa-qaaed").includes("hp-shared")','shared notes');
test('hpCompare("arabian-kalemat","lattafa-qaaed").includes("بمواضع مختلفة")','cross-stage notes');
test('hpCompare("arabian-kalemat","arabian-kalemat").includes("متطابقان")','same selection');
test('hpAlternativeCandidates(scentGlobal.find(x=>x[0]==="creed-aventus")).length>0','curated alternatives');
test('hpExplorer.required=["bergamot","cedarwood"];hpExplorer.excluded=["musk"];scentAll().filter(x=>hpExplorerMatches(x)).every(x=>hpAllIds(x).includes("bergamot")&&hpAllIds(x).includes("cedarwood")&&!hpAllIds(x).includes("musk"))','required and exclusion filter');
test('hpExplorer.budget="100";scentAll().filter(x=>hpExplorerMatches(x)).every(x=>Number.isFinite(x[10])&&x[10]<=100)','budget filter');
test('hpImage("ليمون").includes("citrus.webp") && hpImage("غير موجودة")===""','no unrelated image fallback');
test('hpNoteCard("bergamot").includes("عطور عالمية") && hpNoteDirectory().includes("hpDirectorySearch")','note directory and examples');
test('hpWrapText({measureText:t=>({width:t.length})},"one two three",7).join("|")==="one two|three"','export text wrap');
const newPortraits=['neroli','tobacco-accord','benzoin','labdanum','birch','guaiac-wood','juniper','violet-leaf'];
for(const id of newPortraits){
 const html=vm.runInContext('hpImage(hpAtlas.get('+JSON.stringify(id)+').en)',c);
 assert.ok(html.includes('ingredient-'+id+'.webp')&&html.includes('background-size:cover')&&html.includes('hp-representative'),id);
 assert.ok(!/NaN|Infinity/.test(html),id);
}
assert.equal(vm.runInContext('Object.keys(hpImages).length',c),67,'67 note images after batch 1');
const imgs=vm.runInContext('Object.values(hpImages).map(r=>r[0]+".webp")',c);
for(const img of imgs)assert.ok(fs.existsSync(path.join(root,img)),img);
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
for(const asset of ['fragrance.js','fragrance-premium.js','fragrance-ingredients.js','fragrance-premium.css','fragrance-pyramid-guide.webp'])assert.ok(sw.includes(asset),asset);
assert.equal(JSON.stringify([...personal]),before,'no localStorage mutation during render');
console.log('PASS: 25 fragrance assertions, 284 detail templates, 67 image mappings + 8 full-frame portraits, cache assets, unchanged personal storage');
