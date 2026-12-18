import {test, expect} from '@playwright/test';
import LoginPage from '../../pages/loginPage.po';
import ContactListPage from '../../pages/contactPage.po';
import testData from '../../fixtures/loginFixture.json';
import contactData from '../../fixtures/contactFixture.json';

let login;
let contactList;

test.beforeEach(async({page}) => {
    login = new LoginPage(page);
    contactList = new ContactListPage(page);

    await login.navigateToLoginPage();
    await login.login(testData.validUser.email, testData.validUser.password);
});

test.describe('Contact List Page', () => {

    test('Verify contact list page is displayed', async({page}) => {
        await expect(page).toHaveURL('/contactList');
        await expect(login.contactListHeading).toBeVisible();

    });

    test('Verify Add a new contact button', async({page}) => {

        await contactList.clickAddContact();
        await expect(contactList.addContactHeading).toBeVisible();
    });

});

test.describe('Add Contact', ()=> {

    test(' Add contact with valid details', async ({page}) => {

        await contactList.clickAddContact();

        await contactList.addContact(contactData.validContact);

        await expect(page).toHaveURL('/contactList');
        await expect(page.locator('#myTable')).toContainText('Jake');
        await expect(page.locator('#myTable')).toContainText('Smith');

    });

    test('Add contact with optional fields empty', async ({page}) => {

        await contactList.clickAddContact();

        await contactList.addContact(contactData.optionalEmpty);

        await expect(page).toHaveURL('/contactList');
        await expect(page.locator('#myTable')).toContainText('Jake');
        await expect(page.locator('#myTable')).toContainText('Smith');

    });

    test('Submit empty contact form', async ({page}) => {

        await contactList.clickAddContact();

        await contactList.clickSubmit();

        await expect(contactList.validationMessage).toBeVisible();

        await expect(contactList.validationMessage).toContainText('firstName');
        await expect(contactList.validationMessage).toContainText('lastName');

    });


});

test.describe('View Contact', () => {

    test('Verify user can view saved contact details', async ({page}) => {

        // Click on the existing contact
        await page.getByText('Jake Smith').first().click();

        // Verify Contact Details page
        await expect(page.getByRole('heading', {name: 'Contact Details'})).toBeVisible();

        // Verify contact information
        await expect(page.locator('#firstName')).toContainText('Jake');
        await expect(page.locator('#lastName')).toContainText('Smith');

    });
});

test.describe('Edit Contact', () => {

    test.only('Verify user can edit existing contact', async ({page}) => {

        // Select existing contact
        await page.getByText('Jake Smith').first().click();

        // Verify Contact Details page
        await expect(page.getByRole('heading', {name: 'Contact Details'})).toBeVisible();

        // Click Edit Contact
        await contactList.clickEditContact();

        // Verify Edit Contact page
        await expect(contactList.editContactHeading).toBeVisible();

        // Update contact details
        await contactList.editContact(contactData.editContact);

        // Verify navigation back to Contact List
        await expect(page).toHaveURL('/contactDetails');

        

    });

});

test.describe('Delete Contact', () => {

    test('Verify user can delete an existing contact', async ({page}) => {

        // Select existing contact
        await page.getByText('John Doe').first().click();

        // Verify Contact Details page
        await expect(page.getByRole('heading', {name: 'Contact Details'})).toBeVisible();

        // Click Delete Contact
        page.once('dialog', dialog => dialog.accept());

        await contactList.clickDeleteContact();

        // Verify contact is deleted
        await expect(page).toHaveURL('/contactList');

        await expect(page.getByText('John Doe')).toHaveCount(0);

    });

});

