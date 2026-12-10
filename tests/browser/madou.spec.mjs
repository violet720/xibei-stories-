import { test, expect } from '@playwright/test';

test('Madou 3D shops render and are labeled on the map', async ({page}) => {
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');
 await expect.poll(()=>page.evaluate(()=>typeof window.__xibeiSceneCheck),{timeout:30000}).toBe('object');
 const models=await page.evaluate(()=>window.__xibeiSceneCheck.getStorefronts());
 expect(models).toHaveLength(3);
 for(const name of ['麥當勞','星巴克','丹丹漢堡']){
  const shop=models.find(m=>m.name.includes(name));
  expect(shop,name+' model exists').toBeTruthy();
  expect(shop.meshCount).toBeGreaterThan(15);
 }
 // The all-island overview must expose each name without first selecting Madou.
 for(const name of ['麥當勞','星巴克','丹丹漢堡']){
  await expect(page.getByRole('button',{name:'麻豆店面：'+name})).toBeVisible();
 }
 // The tag follows the animated 3D camera every frame. Keyboard activation\n // tests its real accessibility handler without Playwright requiring a stationary box.\n await page.getByRole('button',{name:'麻豆店面：麥當勞'}).focus();\n await page.keyboard.press('Enter');
 await expect(page.getByRole('button',{name:'麻豆店面：麥當勞'})).toBeVisible();
 await expect.poll(async()=>{
  const list=await page.evaluate(()=>window.__xibeiSceneCheck.getStorefronts());
  return list.every(x=>x.depth>-1&&x.depth<1&&Math.abs(x.screenX)<1&&Math.abs(x.screenY)<1);
 },{timeout:12000}).toBe(true);
 // Screenshot is diagnostic only: GPU/software-rendered canvases may never reach\n // Playwright's screenshot stabilization in CI. Do not fail functional tests for it.\n try {\n  await page.screenshot({path:'madou-3d-check.png',animations:'disabled',timeout:8000});\n } catch (e) {\n  console.warn('Optional 3D screenshot unavailable:',e.message.slice(0,180));\n }
 expect(errors).toEqual([]);
});
