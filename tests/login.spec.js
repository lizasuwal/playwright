import {test, expect } from "@playwright/test";

test.beforeEach(async({ page }) => {
    await page.goto('https://thinking-tester-contact-list.herokuapp.com/');
});

test.describe('Valid login test', () =>{

    test('Verify login with valid credentials', async ({ page }) => {
        await page.getByPlaceholder('Email').fill('lizasuwal01@gmail.com');
        await page.getByPlaceholder('Password').fill('12345678');
        await page.getByRole('button', {name: ('Submit')}).click();
        await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/contactList');
        await expect(page.getByRole('heading', {name: 'Contact List'})).toBeVisible();
        
    });

});

test.describe('Invalid login test', () => {

    test('Verify login with invalid email', async ({ page }) => {
        await page.getByPlaceholder('Email').fill('liza@gmail.com');
        await page.getByPlaceholder('Password').fill('12345678');
        await page.getByRole('button',{name: ('Submit')}).click();
        await expect(page.getByText('Incorrect username or password')).toBeVisible();
        await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/');
    });

    test('Verify login with invalid password', async ({ page }) => {
        await page.getByPlaceholder('Email').fill('lizasuwal01@gmail.com');
        await page.getByPlaceholder('Password').fill('12398574');
        await page.getByRole('button', {name: 'Submit'}).click();
        await expect(page.getByText('Incorrect username or password ')).toBeVisible();
        await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/');
    });

    test('Verify login with both invalid email and password', async({page}) => {
        await page.getByPlaceholder('Email').fill('liza@gmail.com');
        await page.getByPlaceholder('Password').fill('12394782');
        await page.getByRole('button', {name: 'Submit'}).click();
        await expect(page.getByText('Incorrect username or password ')).toBeVisible();
        await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/');
    });

    test('Verify login with both email and password field empty', async({ page }) => {
        await page.getByRole('button',{name: 'Submit'}).click();
        await expect(page.getByText('Incorrect username or password')).toBeVisible();
        await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/');
    });

    test('Verify login with an empty email and valid password', async({ page }) => {
        await page.getByPlaceholder('Password').fill('12345678');
        await page.getByRole('button', { name : 'Submit'}).click();
        await expect(page.getByText('Incorrect username or password')).toBeVisible();
        await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/');
    });

    test('Verify login with valid email and empty password', async ({ page }) => {
        await page.getByPlaceholder('Email').fill('lizasuwal01@gmail.com');
        await page.getByRole('button', {name: 'Submit'}).click();
        await expect(page.getByText('Incorrect username or password')).toBeVisible();
        await expect(page).toHaveURL('https://thinking-tester-contact-list.herokuapp.com/');

    });

});