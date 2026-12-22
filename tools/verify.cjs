const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const http=require('node:http');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'..');
const server=http.createServer((req,res)=>{
  const target=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
  if(!target.startsWith(root+path.sep)){res.writeHead(404).end();return}
  try{const ext=path.extname(target);res.setHeader('Content-Type',{'html':'text/html','css':'text/css','js':'text/javascript','webp':'image/webp'}[ext.slice(1)]||'application/octet-stream');res.end(fs.readFileSync(target));}catch{res.writeHead(404).end()}
});
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const browser=await chromium.launch({headless:true});
  try{
    for(const size of [930,390,320]){
      const page=await browser.newPage({viewport:{width:size,height:900},reducedMotion:size===320?'reduce':'no-preference'});
      const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+': '+r.url())});
      await page.goto('http://127.0.0.1:'+server.address().port+'/packet-route/index.html');
      await page.locator('#route').waitFor();
      assert.equal(await page.locator('#route').textContent(),'Aster → Braid → Dusk → Flux');
      assert.equal(await page.locator('#latency').textContent(),'41 ms');
      assert.equal(await page.locator('line.active').count(),3);
      assert.equal(await page.locator('img').evaluate(async i=>{await i.decode();return i.naturalWidth>0}),true);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      await page.getByRole('button',{name:'Braid relay offline'}).focus();
      await page.keyboard.press('Space');
      assert.equal(await page.locator('#route').textContent(),'Aster → Cinder → Echo → Flux');
      assert.equal(await page.locator('#latency').textContent(),'43 ms');
      await page.getByRole('button',{name:'Cinder relay offline'}).click();
      assert.equal(await page.locator('#route').textContent(),'No available route');
      assert.equal(await page.locator('.pulse').getAttribute('points'),'');
      await page.getByRole('button',{name:'Restore all relays'}).click();
      await page.getByRole('button',{name:'Reverse origin and destination'}).click();
      assert.equal(await page.locator('#route').textContent(),'Flux → Dusk → Braid → Aster');
      assert.equal(await page.locator('#latency').textContent(),'41 ms');
      await page.locator('#origin').selectOption('A');
      assert.equal(await page.locator('#route').textContent(),'Aster');
      assert.equal(await page.locator('#latency').textContent(),'0 ms');
      await page.locator('#destination').selectOption('F');
      await page.locator('#sound').check();
      await page.getByRole('button',{name:'Reverse origin and destination'}).click();
      assert.equal(await page.locator('#origin').inputValue(),'F');
      if(size===320)assert.equal(await page.locator('.pulse').evaluate(el=>getComputedStyle(el).animationName),'none');
      assert.deepEqual(errors,[]);
      await page.close();
      console.log('Packet Route browser behavior passed',size);
      const vault=await browser.newPage({viewport:{width:size,height:900},reducedMotion:size===320?'reduce':'no-preference'});
      const vaultErrors=[];vault.on('pageerror',e=>vaultErrors.push(e.message));vault.on('response',r=>{if(r.status()>=400)vaultErrors.push(r.status()+': '+r.url())});
      await vault.goto('http://127.0.0.1:'+server.address().port+'/memory-vault/index.html');
      assert.equal(await vault.locator('#summary').textContent(),'8 / 20 allocated. 12 remaining.');
      assert.equal(await vault.locator('img').evaluate(async i=>{await i.decode();return i.naturalWidth>0}),true);
      assert.equal(await vault.locator('.cell[data-kind=free]').count(),12);
      await vault.locator('#allocate-capture').focus();await vault.keyboard.press('End');
      assert.equal(await vault.locator('#summary').textContent(),'20 / 20 allocated. 0 remaining.');
      assert.equal(await vault.locator('#allocate-analysis').getAttribute('max'),'3');
      await vault.locator('#allocate-analysis').focus();await vault.keyboard.press('ArrowRight');
      assert.equal(await vault.locator('#allocate-analysis').inputValue(),'3');
      await vault.getByRole('button',{name:'Release Capture units'}).click();
      assert.equal(await vault.locator('#allocate-analysis').getAttribute('max'),'18');
      assert.equal(await vault.locator('.cell[data-kind=free]').count(),15);
      await vault.locator('#allocate-analysis').focus();await vault.keyboard.press('End');
      assert.equal(await vault.locator('#summary').textContent(),'20 / 20 allocated. 0 remaining.');
      await vault.getByRole('button',{name:'Restore defaults'}).click();
      assert.equal(await vault.locator('#summary').textContent(),'8 / 20 allocated. 12 remaining.');
      assert.equal(await vault.locator('.cell[data-kind=cache]').count(),2);
      assert.equal(await vault.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
      assert.deepEqual(vaultErrors,[]);await vault.close();
      console.log('Memory Vault browser behavior passed',size);
    }
  }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
