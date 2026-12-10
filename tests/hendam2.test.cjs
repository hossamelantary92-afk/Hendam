/* Run the existing and additive data logic in a VM without changing browser storage. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.join(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const m=new Map([['hendam-wardrobe-v1',JSON.stringify({owned:['القطع العلوية:1'],favorites:['القطع العلوية:1'],wishlist:['الأحذية:301']})]]);
const el={innerHTML:'',classList:{add(){},contains(){return false}},querySelector(){return null}};
const c=vm.createContext({console,Date,Math,localStorage:{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)},document:{querySelector:()=>el,addEventListener(){},body:el},window:{},navigator:{},alert(){}});
for(const f of ['tops','outerwear','bottoms','footwear','watches','accessories','tailoring','fragrance','fragrance-ingredients','fragrance-premium'])vm.runInContext(read(f+'.js'),c);
let html=read('index.html');let base=html.match(/<script>([\s\S]*?)<\/script>/)[1];base=base.replace(/;render\(\);if\('serviceWorker'[\s\S]*$/,';');vm.runInContext(base,c);
for(const f of ['fashion.js','wardrobe-v2.js','outfit-v2.js','style-lab.js','fragrance-v2.js','academy-v2.js','home-v2.js'])if(fs.existsSync(path.join(root,f)))vm.runInContext(read(f).replace(/\nrender\(\);\s*$/,''),c);
const test=(q,msg)=>assert.equal(vm.runInContext(q,c),true,msg);
test('hdItems.length===150 && new Set(hdItems.map(t=>t.key)).size===150','all clothing IDs');
test('Object.keys(hdImageMap).length===25 && hdPhoto(hdGet("الأحذية:301")).includes("غير متوفرة")','honest placeholders');
test('hdFashionSearch("Oxford").includes("data-hd-item") && hdFashionSearch("Sauvage").includes("data-hd-scent")','bilingual unified search');
test('hdOwned().length===1 && hdOwned()[0].legacyKey==="القطع العلوية:1"','old wardrobe available');
test('hdWishlist().length===1 && hdWishlist()[0].key==="الأحذية:301"','old wishlist available');
test('hdStoreRecord(HD_WARD,{...hdOwned()[0],id:"test-1",color:"أبيض",wears:1}) && hdOwned().length===1','legacy edit without duplicate');
test('hdStoreRecord(HD_WARD,{id:"test-2",key:"القطع العلوية:1",name:"قميص",category:"القطع العلوية",color:"كحلي"}) && hdOwned().length===2','multiple colors same type');
assert.equal(JSON.parse(m.get('hendam-wardrobe-v1')).owned[0],'القطع العلوية:1');
console.log('PASS: fashion 150 stable records, honest photo mapping, bilingual search, wardrobe migration and multiple colors');
