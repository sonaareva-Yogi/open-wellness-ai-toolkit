// Optional browser smoke test: requires Playwright and installed Chromium.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
(async()=>{
 const server=http.createServer((req,res)=>{
  const files={'/':'index.html','/core.js':'core.js','/app.js':'app.js','/style.css':'style.css'};
  const name=files[req.url];if(!name){res.writeHead(404).end();return;}
  res.setHeader('Content-Type',name.endsWith('.js')?'application/javascript':name.endsWith('.css')?'text/css':'text/html; charset=utf-8');
  res.end(fs.readFileSync(path.join(__dirname,name)));
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const origin='http://127.0.0.1:'+server.address().port;
 let browser;
 try{
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});
  const page=await browser.newPage({viewport:{width:390,height:844}});
  const errors=[],requests=[];
  page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>requests.push(r.url()));
  await page.goto(origin);
  await page.locator('#height').fill('170');await page.locator('#weight').fill('65');
  await page.locator('#bmiForm button').click();assert.equal(await page.locator('#bmiResult').isVisible(),false);
  await page.locator('#adult').check();await page.locator('#bmiForm button').click();
  assert.match(await page.locator('#bmiResult').innerText(),/22.49/);
  for(let i=0;i<6;i++)await page.locator('#q'+i).selectOption(i===1?'sometimes':'usually');
  await page.locator('#assessmentForm button').click();
  assert.match(await page.locator('#assessmentResult').innerText(),/variety of foods/);
  await page.locator('#dailyQuestions input').nth(0).check();await page.locator('#dailyQuestions input').nth(3).check();
  await page.locator('#dailyForm button').click();assert.match(await page.locator('#dailyResult').innerText(),/2 \/ 5/);
  await page.locator('[data-lang=ta]').click();assert.equal(await page.locator('html').getAttribute('lang'),'ta');
  assert.match(await page.locator('#dailyResult').innerText(),/இன்று/);
  assert.equal(await page.locator('#q1').inputValue(),'sometimes');
  assert.equal(await page.locator('#dailyQuestions input').nth(3).isChecked(),true);
  assert.equal(await page.locator('#height').inputValue(),'170');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await page.locator('#clear').click();
  assert.equal(await page.locator('#height').inputValue(),'');
  assert.equal(await page.locator('#q1').inputValue(),'');
  assert.equal(await page.locator('#dailyQuestions input').nth(3).isChecked(),false);
  assert.equal(await page.locator('#dailyResult').isVisible(),false);
  assert.equal(await page.locator('#bmiResult').isVisible(),false);
  assert.equal(await page.locator('#assessmentResult').isVisible(),false);
  assert.equal(await page.locator('#adult').isChecked(),false);
  assert.deepEqual(errors,[]);
  assert.equal(requests.filter(x=>!x.startsWith(origin+'/')).length,0);
  console.log('Browser smoke test passed: three tools, consent validation, Tamil switch, preserved values, responsive layout, reset, no external requests or page errors.');
 }finally{if(browser)await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
