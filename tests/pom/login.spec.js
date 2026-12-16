import {test, expect} from "@playwright/test";
import LoginPage from "../../pages/loginPage.po";

let loginPage;

test.beforeEach(async({page}) => {
    loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();

});

test.describe('Valid login tests',() => {

    test('Verify logiin with valid credentials', async ({page}) => {
        await loginPage.login('lizasuwal01@gmail.com', '12345678');
        await expect(page).toHaveURL('/contactList');
        await expect(loginPage.contactListHeading).toBeVisible();
    });
} );

test.describe('Invalid login tests', () => {

    test('Verify login with invalid email', async({page}) => {
        await loginPage.login('liza@gmail.com', '12345678');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.page).toHaveURL('/');
    });

    test('Verify login with invalid password', async({page}) => {
        await loginPage.login('lizasuwal01@gmail.com', '12373546');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.page).toHaveURL('/');
    });

    test('Verify login with invalid credentials', async({page}) => {
        await loginPage.login('liza@gmail.com', '12745463');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.page).toHaveURL('/');
    });

    test('Verify login with both email and username field empty', async({page}) => {
        await loginPage.clickSubmit();
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.page).toHaveURL('/');
    });

    test('Verify login with empty email and valid password', async({page}) => {
        await loginPage.login('', '12345678');
        
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.page).toHaveURL('/');
    });

    test('Verify login with empty password and valid email',async({page}) => {
        await loginPage.login('lizasuwal01@gmail.com', '');
        await expect(loginPage.errorMessage).toBeVisible();
        await expect(loginPage.page).toHaveURL('/');
    });


});

