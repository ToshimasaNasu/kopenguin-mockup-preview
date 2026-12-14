import { test, expect } from '@playwright/test';
import matrix from './viewport-matrix.json' with {type:'json'};
const base=process.env.KG_PREVIEW_BASE || 'http://127.0.0.1:8000/category-top-20261214/';
async function verify(page,path,p){
 await page.setViewportSize({width:p.width,height:p.height});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const res=await page.goto(new URL(path,base).href,{waitUntil:'domcontentloaded'});
 expect(res?.status(),path).toBe(200);
 await expect(page.locator('body')).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path+' overflow').toBeTruthy();
 expect(errors).toEqual([]);
}
for(const path of matrix.existing)for(const p of matrix.profiles)test('existing '+path+' '+p.id,async({page})=>verify(page,path,p));
for(const item of matrix.new)test('new '+item.id,async({page})=>verify(page,item.path,item));
for(const family of ['GN7','FT7'])for(const p of matrix.profiles)test('7-level '+family+' '+p.id,async({page})=>{
 await verify(page,'responsive/RWD-'+family+'-'+p.id+'.html',p);
 const zone=page.locator(family==='GN7'?'header .nav-zone':'footer .nav-zone');
 for(const id of ['r0','r0a0','r0a1','r0a2','r0a3','r0a4'])await zone.locator('[data-id="'+id+'"]:visible').click();
 const leaf=zone.locator('a:visible').filter({hasText:'FCEUmm'}).first();
 await expect(leaf).toBeVisible();
 await leaf.click();await expect(page).toHaveURL(/summary-r0a5\.html/);
});
