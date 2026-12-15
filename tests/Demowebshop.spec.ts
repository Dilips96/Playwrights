import test from "@playwright/test";
test ('Parabank login',async ({ page }) =>
{
    await page.goto("https://parabank.parasoft.com/parabank/index.htm");
    await page.getByRole('link',{name:"Register"}).click();
    await page.locator('//*[@id="customer.firstName"]').fill('Dilipsss');
    await page.locator('//input[@id="customer.lastName"]').fill('Sahukar');
    await page.locator('//*[@id="customer.address.street"]').fill('phase 28 street no 286 visakhapatnam sheela nagar 500037');
    await page.locator('//*[@id="customer.address.city"]').fill('Visakhapatnam');
    await page.locator('//*[@id="customer.address.state"]').fill('Telangana');
    await page.locator('//*[@id="customer.address.zipCode"]').fill('761434');
    await page.locator(('//*[@id="customer.phoneNumber"]')).fill('8844556622');
    await page.locator('//*[@id="customer.ssn"]').fill('7878787');
    await page.locator('//*[@id="customer.username"]').fill('dilipsahuk');
    await page.locator('//*[@id="customer.password"]').fill('123456');
    await page.locator('//*[@id="repeatedPassword"]').fill('123456');
    await page.getByRole('button', { name: 'REGISTER' }).click();









});