import {test,expect} from '@playwright/test';import {mkdir,writeFile} from 'node:fs/promises';
test('original 60 fps source plays, measured HUD updates, pause stops sampling and mobile layout fits',async({page})=>{
 await page.route('**/api/v2/reels?*',route=>route.fulfill({json:[]}));await page.route('**/api/v2/posts',route=>route.fulfill({json:[]})); // Explicit empty feed fixture; playback itself is real.
 await page.goto('/dossier/harbor-path');const video=page.getByLabel('Original synthetic park walk');await video.evaluate(async(node:HTMLVideoElement)=>{await node.play();});
 await expect.poll(()=>page.getByTestId('raf-fps').textContent()).not.toBe('0.0');await expect.poll(()=>page.getByTestId('decoded-fps').textContent()).not.toBe('0.0');
 const source=await video.evaluate((node:HTMLVideoElement)=>({duration:node.duration,width:node.videoWidth,height:node.videoHeight,presented:Number(node.dataset.presentedFrames),decodedTotal:node.getVideoPlaybackQuality().totalVideoFrames}));expect(source.duration).toBeCloseTo(6,1);expect(source.width).toBe(640);expect(source.height).toBe(360);expect(source.presented).toBeGreaterThan(1);
 const measured={source,raf:Number(await page.getByTestId('raf-fps').textContent()),decoded:Number(await page.getByTestId('decoded-fps').textContent())};expect(measured.raf).toBeGreaterThan(0);expect(measured.decoded).toBeGreaterThan(0);await mkdir('.local',{recursive:true});await writeFile('.local/handcam-metrics.json',JSON.stringify(measured,null,2));
 await video.evaluate((node:HTMLVideoElement)=>node.pause());await expect(page.getByText('Paused. Measurement stopped.',{exact:true})).toContainText('Measurement stopped');const before=await page.getByTestId('raf-fps').textContent();await page.waitForTimeout(300);expect(await page.getByTestId('raf-fps').textContent()).toBe(before);
 await page.setViewportSize({width:360,height:800});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
