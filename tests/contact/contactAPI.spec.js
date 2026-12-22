
import { test, expect } from '@playwright/test';

import testData from '../../fixtures/loginFixture.json';
import contactData from '../../fixtures/contactFixture.json';
import editData from '../../fixtures/editContactFixture.json';

import {
    getToken,
    addContact,
    editContact,
    deleteContact
} from '../../pages/contactAPI.po';


let token;


test.describe('ADD contact API Tests', () => {

    // ADD CONTACT
    test('Verify user can add a contact', async ({ request }) => {

        token = await getToken(request, testData.validUser);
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
        expect(responseBody.birthdate).toBe(contactData.validContact.birthdate);
        expect(responseBody.email).toBe(contactData.validContact.email);
        expect(responseBody.phone).toBe(contactData.validContact.phone);
        expect(responseBody.street1).toBe(contactData.validContact.street1);
        expect(responseBody.city).toBe(contactData.validContact.city);
        expect(responseBody.stateProvince).toBe(contactData.validContact.stateProvince);
        expect(responseBody.postalCode).toBe(contactData.validContact.postalCode);
        expect(responseBody.country).toBe(contactData.validContact.country);        

        // Verify contact ID
        expect(responseBody._id).toBeTruthy();

        console.log('Contact created successfully:', responseBody._id);
    });
});

test.describe('Edit contact API tests', ()=> {

    // EDIT CONTACT
    test('Verify user can edit a contact', async ({ request }) => {

        token = await getToken(request, testData.validUser);
        // First create a contact
        const createResponse = await addContact(
            request,
            token,
            contactData.validContact
        );

        expect(createResponse.status()).toBe(201);

        const createdContact = await createResponse.json();

        // Get the ID of the newly created contact
        const contactId = createdContact._id;

        expect(contactId).toBeTruthy();

        // Edit the contact
        const response = await editContact(
            request,
            token,
            contactId,
            editData.updatedContact
        );

        expect(response.status()).toBe(200);


        // Get updated response body
        const responseBody = await response.json();

        // Verify updated contact details
        expect(responseBody.firstName).toBe(editData.updatedContact.firstName);
        expect(responseBody.lastName).toBe(editData.updatedContact.lastName);
        expect(responseBody.email).toBe(editData.updatedContact.email);
        expect(responseBody.city).toBe(editData.updatedContact.city);
        expect(responseBody.country).toBe(editData.updatedContact.country);


        console.log('Contact updated successfully:', contactId);
    });
});

test.describe('Delete contact API test', ()=> {


    // DELETE CONTACT
    test('Verify user can delete a contact', async ({ request }) => {
        token = await getToken(request, testData.secondUser);
        // First create a contact
        const createResponse = await addContact(
            request,
            token,
            contactData.deleteContact
        );

        expect(createResponse.status()).toBe(201);

        //Get the newly created contact details
        const createdContact = await createResponse.json();
        
        //Get the contact ID
        const contactId = createdContact._id;

        expect(contactId).toBeTruthy();

        // Delete the contact
        const response = await deleteContact(
            request,
            token,
            contactId
        );

        // Verify delete response
        expect(response.status()).toBe(200);

        // Verify that the contact no longer exists
        const verifyResponse = await request.get(
            `https://thinking-tester-contact-list.herokuapp.com/contacts/${contactId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        expect(verifyResponse.status()).toBe(404);

        console.log('Contact deleted successfully:', contactId);        
    });
});

