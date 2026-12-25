// Directly test actual source functions rather than reimplement cart normalization.
const ts=require('typescript'),fs=require('fs'),assert=require('node:assert/strict');
const src=ts.createSourceFile('cart.tsx',fs.readFileSync('components/cart/CartContext.tsx','utf8'),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
const names=['dynamicClamp','parseLegacyCompositeId','normalizeStoredItems'];
const funcs=names.map(name=>{const f=src.statements.find(x=>ts.isFunctionDeclaration(x)&&x.name?.text===name);assert.ok(f,name);return f.getText(src);});
const moq=fs.readFileSync('lib/products/plate-moq.ts','utf8').replace(/^import[^;]+;$/m,'const SHOW_PRICES=false, SHOW_MEMBERSHIP_UI=false;').replaceAll('export function','function');
const source='const CART_MIN_QTY=1,CART_MAX_QTY=2000;\n'+moq+'\n'+funcs.join('\n')+'\nmodule.exports={normalizeStoredItems,approvedCmsPlateMoq,approvedPlateMoq};';
const cjs=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
const m={exports:{}};new Function('module','exports',cjs)(m,m.exports); const {normalizeStoredItems,approvedCmsPlateMoq,approvedPlateMoq}=m.exports;
const row=(id,qty,minQty)=>({id,productId:id,qty,product:{id,title:id,minQty}});
const rows=[row('367',12,12),row('364',12,12),row('366',12,12),row('360',12,12),row('makerworld-372777',50,50),row('makerworld-372777',4,50),row('makerworld-372777',60,50),row('makerworld-680898',12,12),row('makerworld-3470075',12,12),row('298',12,12),row('301',12,12),row('334',12,12),row('358',12,12),row('not-target',7,7)];
assert.deepEqual(normalizeStoredItems(rows).map(x=>[x.qty,x.product.minQty]),[[14,14],[16,16],[15,15],[16,16],[50,9],[9,9],[60,9],[49,49],[20,20],[12,12],[12,12],[12,12],[12,12],[7,7]]);
assert.equal(approvedCmsPlateMoq('bvb6z8v04tuw5gtwda1cr787','volkswagen-anahtarlik'),14);
assert.equal(approvedCmsPlateMoq('wrong','volkswagen-anahtarlik'),undefined);
assert.equal(approvedCmsPlateMoq('bvb6z8v04tuw5gtwda1cr787','wrong'),undefined);
assert.equal(approvedPlateMoq('298'),undefined); assert.equal(approvedPlateMoq('toString'),undefined);
console.log('PASS targeted old guest cart stored MOQ normalization: 4 raised, Fidget lower min without reducing valid quantity, prior two retained, all four unverified complex and unrelated unchanged; stable CMS identity guard.');
