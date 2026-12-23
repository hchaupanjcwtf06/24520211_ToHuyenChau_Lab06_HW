import {test,expect} from '@playwright/test';
test('two clients receive one persisted reaction, reconnect without duplicates or browser warnings',async({page,context})=>{
 const other=await context.newPage();const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));other.on('pageerror',e=>errors.push(e.message));
 await page.goto('/');await other.goto('/');await expect(page.getByRole('status').filter({hasText:'Connected'})).toBeVisible();
 const text=`Controlled E2E supporter reaction ${Date.now()}`;await page.getByLabel('Your reaction').fill(text);await page.getByRole('button',{name:'Share reaction'}).click();await expect(page.getByText('Reaction shared.')).toBeVisible();await expect(other.getByText(text,{exact:true})).toHaveCount(1);await other.reload();await expect(other.getByText(text,{exact:true})).toHaveCount(1);await expect(page.getByText(text,{exact:true})).toHaveCount(1);expect(errors).toEqual([]);
 await other.close();
});
