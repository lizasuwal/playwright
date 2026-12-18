import {test, expect} from '@playwright/test';

test.beforeEach(async ({page}) => {
    await page.goto('/');
});

test.describe('Valid login test', () => {
    
    test('Verify login with valid credentials', async ({ page }) => {
        await page.locator('//html/body/div[3]/form/p[1]/input').fill('lizasuwal01@gmail.com');
        await page.locator('//input[@id="password"]').fill('12345678');
        await page.locator('//button[@id="submit"]').click();
        await expect(page).toHaveURL('/contactList');
        await expect(page.locator('//h1[text()="Contact List"]')).toBeVisible();
    });
    

});

test.describe('Invalid login tests', () => {

    test('Verify login with invalid email', async({page}) => {
        await page.locator('//input[@id="email"]').fill('liza@gmail.com');
        await page.locator('//input[@id="password"]').fill('12345678');
        await page.locator('//button[@id="submit"]').click();
        await expect(page.locator('//*[text()="Incorrect username or password"]')).toBeVisible();
        await expect(page).toHaveURL('/');
    });

    test('Verify login with invalid password', async({page}) => {
        await page.locator('//input[contains(@id, "email")]').fill('lizasuwal01@gmail.com');
        await page.locator('//input[contains(@id, "password")]').fill('12345698');
        await page.locator('//button[contains(@id, "submit")]').click();
        await expect(page.locator('//*[contains(text(), "Incorrect")]')).toBeVisible();
        await expect(page).toHaveURL('/');
    });

    /*test('Verify login with invalid credentials', async({page}) => {
        await page.locator('//input[@id= "email"]').fill('liza@gmail.com');
        await page.locator('//input[@id= "password"]').fill('19287323');
        await page.locator('//button[text()= "Submit"]').click();
        await expect(page.locator('//*[text()= "Incorrect username or password"]')).toBeVisible();
        await expect(page).toHaveURL('/');
    });

    test.only('Verify login with invalid credentials', async({page}) => {
        await page.locator('//input[@id= "email"]').fill('liza@gmail.com');
        await page.locator('//input[@id = "email"]/following::input').fill('19287323');
        await page.locator('//button[@id= "submit"]').click();
        await expect(page.locator('//*[text()= "Incorrect username or password"]')).toBeVisible();
        await expect(page).toHaveURL('/');
    });
    test('Verify login with invalid credentials', async({page}) => {
        await page.locator('//input[@id= "email"]').fill('liza@gmail.com');
        await page.locator('//button[@id = "submit"]/preceding::input').last().fill('19287323');
        await page.locator('//button[@id= "submit"]').click();
        await expect(page.locator('//*[text()= "Incorrect username or password"]')).toBeVisible();
        await expect(page).toHaveURL('/');
    });

    test('Verify login with invalid credentials', async({page}) => {
        await page.locator('(//input)[position()=1]').fill('liza@gmail.com');
        await page.locator('(//input)[position()=2]').fill('84753746');
        await page.locator('(//button)[position()=1]').click();
        await expect(page.locator('//*[text()="Incorrect username or password"]')).toBeVisible();
        await expect(page).toHaveURL('/');
    });*/

    test.only('Verify login with invalid credentials', async({page}) => {
        await page.locator('(//input)[1]').fill('liza@gmail.com');
        await page.locator('(//input)[2]').fill('84753746');
        await page.locator('(//button)[1]').click();
        await expect(page.locator('//*[text()="Incorrect username or password"]')).toBeVisible();
        await expect(page).toHaveURL('/');
    });
});

