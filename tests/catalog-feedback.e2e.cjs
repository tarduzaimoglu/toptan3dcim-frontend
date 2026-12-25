/* eslint-disable @typescript-eslint/no-require-imports -- Isolated catalogue browser regression. */
const assert=require('node:assert/strict');
const {chromium}=require('playwright-core');
const origin=process.env.CATALOG_TEST_ORIGIN||'http://127.0.0.1:3234';
const hidden=['kapibara-figur','viral-hamam-bocegi-figur'];
const functional='\u0130\u015flevsel';
(async()=>{
 if(!['localhost','127.0.0.1'].includes(new URL(origin).hostname))throw Error('Run only against local QA server.');
 const browser=await chromium.launch({headless:true,...(process.env.CATALOG_TEST_BROWSER?{executablePath:process.env.CATALOG_TEST_BROWSER}:{})});
 try{
 for(const [label,width,height] of [['desktop',1440,900],['mobile',390,844]]){
  const context=await browser.newContext({viewport:{width,height},locale:'tr-TR'});
  await context.route('**/*',route=>{const u=new URL(route.request().url());return ['localhost','127.0.0.1'].includes(u.hostname)||['data:','blob:'].includes(u.protocol)?route.continue():route.abort()});
  const page=await context.newPage();
  await page.goto(origin+'/');
  await page.locator('.store-product-card').first().waitFor();
  if(label==='mobile') await page.getByRole('button',{name:'Filtreler',exact:true}).click();
  const boundary=label==='mobile'?page.getByRole('dialog'):page.getByRole('complementary',{name:'Katalog filtreleri'});
  const choice=boundary.getByRole('button',{name:functional,exact:true});
  assert.ok(await choice.isVisible(),label+' functional filter visible');
  await choice.click();
  if(label==='mobile') await boundary.getByRole('button',{name:'Uygula',exact:true}).click();
  await page.waitForURL(/cats=islevsel/);
  const holder=page.locator('.store-product-card').filter({hasText:'7 Kancal'});
  await holder.waitFor();
  assert.ok(await page.locator('.store-product-card').filter({hasText:'Tek Elle Kitap'}).isVisible());
  assert.ok(await page.locator('.store-product-card').count()>1);
  assert.ok(!(await page.locator('.store-product-card').allTextContents()).some(x=>x.includes('Min. sipari\u015f:')));
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),label+' horizontal overflow');
  if(process.env.CATALOG_TEST_SCREENSHOTS)await page.screenshot({path:process.env.CATALOG_TEST_SCREENSHOTS+'/'+label+'-functional.png',fullPage:false});
  await holder.click();
  await page.waitForURL(/\/urunler\/yedi-kancali-duvar-anahtar-askiligi/);
  const qty=page.locator('#product-quantity');
  await qty.waitFor();
  assert.equal(await qty.inputValue(),'7');assert.equal(await qty.getAttribute('min'),'7');
  for(const slug of hidden)assert.equal(await page.locator('a[href*="/urunler/'+slug+'"]').count(),0,label+' related figures excluded');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),label+' PDP horizontal overflow');
  console.log('PASS '+label+' functional filter action, correct products, card MOQ hidden, click to PDP exact MOQ, recommendations, overflow');
  for(const [slug,stem,legacy] of [
   ['isme-ozel-anahtarlik','name-keychain-feedback','name-keychain-v1'],
   ['manti-clicker-anahtarlik','manti-clicker-feedback-v2','manti-clicker-anahtarlik-fotograf'],
   ['doner-anahtarlik-teshir-standi','stand-feedback','doner-anahtarlik-teshir-standi-fotograf']]){
    await page.goto(origin+'/urunler/'+slug);
    const zoom=page.getByRole('button',{name:'\u00dcr\u00fcn g\u00f6rselini b\u00fcy\u00fct'});
    const cover=zoom.locator('img[src*="'+stem+'-1280.webp"]');
    await cover.waitFor();
    await cover.evaluate(img=>img.decode());
    assert.ok(await cover.evaluate(img=>img.complete&&img.naturalWidth>=1000),'Rendered cover '+slug);
    await zoom.click();
    const zoomImage=page.getByRole('dialog').locator('img[src*="'+stem+'-original.png"]');
    await zoomImage.waitFor();
    await zoomImage.evaluate(img=>img.decode());
    assert.ok(await zoomImage.evaluate(img=>img.naturalWidth>=1000),'Rendered original zoom '+slug);
    await page.keyboard.press('Escape');
    await page.getByRole('button',{name:'2. g\u00f6rsel',exact:true}).click();
    const second=zoom.locator('img[src*="'+legacy+'-1280.webp"]');
    await second.waitFor(); await second.evaluate(img=>img.decode());
    assert.ok(await second.evaluate(img=>img.naturalWidth>0),'Retained secondary original '+slug);
    await page.getByRole('button',{name:'1. g\u00f6rsel',exact:true}).click();
    if(process.env.CATALOG_TEST_SCREENSHOTS)await page.screenshot({path:process.env.CATALOG_TEST_SCREENSHOTS+'/'+label+'-'+slug+'.png',fullPage:false});
   }
   console.log('PASS '+label+' three new covers decoded, explicit zoom original and prior gallery preserved');
  await context.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});