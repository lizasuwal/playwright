
import { test, expect } from '@playwright/test';
import testData from '../../fixtures/loginFixture.json';
import contactData from '../../fixtures/contactFixture.json';
import { getToken, addContact } from '../../pages/contactAPI.po';

let token;

// Get authentication token before every test
test.beforeEach(async ({ request }) => {
    token = await getToken(request, testData.validUser);
});

test.describe('Add Contact API Tests', () => {

    test('Verify user can create a contact with all valid details', async ({ request }) => {

        // Send POST request to create contact
        const response = await addContact(
            request,
            token,
            contactData.validContact
        );

        // Verify status code
        expect(response.status()).toBe(201);

        // Get response body
        const responseBody = await response.json();

        // Verify contact details
        expect(responseBody.firstName).toBe(contactData.validContact.firstName);
        expect(responseBody.lastName).toBe(contactData.validContact.lastName);
        expect(responseBody.dateOfBirth).toBe(contactData.validContact.dateOfBirth);
        expect(responseBody.email).toBe(contactData.validContact.email);
        expect(responseBody.phone).toBe(contactData.validContact.phone);
        expect(responseBody.streetAddress).toBe(contactData.validContact.streetAddress);
        expect(responseBody.city).toBe(contactData.validContact.city);
        expect(responseBody.province).toBe(contactData.validContact.province);
        expect(responseBody.postalCode).toBe(contactData.validContact.postalCode);
        expect(responseBody.country).toBe(contactData.validContact.country);

        // Verify contact ID
        expect(responseBody._id).toBeTruthy();

        console.log('Contact created successfully:', responseBody._id);

    });

});
