class ContactListPage {

    constructor(page) {
        this.page = page;

        this.addContactHeading = page.getByRole('heading', { name: 'Add contact'});

        this.addContactButton = page.getByRole('button', {name: 'Add a New Contact'});

        this.firstName = page.locator('#firstName');
        this.lastName = page.locator('#lastName');
        this.birthdate = page.locator('#birthdate');
        this.email = page.locator('#email');
        this.phone = page.locator('#phone');
        this.street1 = page.locator('#street1');
        this.city = page.locator('#city');
        this.stateProvince = page.locator('#stateProvince');
        this.postalCode = page.locator('#postalCode');
        this.country = page.locator('#country');

        this.submitButton = page.locator('#submit');

        this.validationMessage = page.locator('#error');

        this.editContactButton = page.getByRole('button', {name: 'Edit Contact'});

        this.editContactHeading = this.page.getByRole('heading', {name: 'Edit Contact'});
    }

    async clickAddContact() {
        await this.addContactButton.click();
    }

    async addContact(contact) {
        await this.firstName.fill(contact.firstName);
        await this.lastName.fill(contact.lastName);

        if (contact.birthdate) await this.birthdate.fill(contact.birthdate);
        if (contact.email) await this.email.fill(contact.email);
        if (contact.phone) await this.phone.fill(contact.phone);
        if (contact.street1) await this.street1.fill(contact.street1);
        if (contact.city) await this.city.fill(contact.city);
        if (contact.stateProvince) await this.stateProvince.fill(contact.stateProvince);
        if (contact.postalCode) await this.postalCode.fill(contact.postalCode);
        if (contact.country) await this.country.fill(contact.country);

        await this.submitButton.click();
    }

    async clickSubmit(){
        await this.submitButton.click();
    }

    async clickEditContact() {
        await this.editContactButton.click();
    }

  
    async editContact(contact) {
        await this.page.locator('#firstName').fill(contact.firstName);
        await this.page.locator('#lastName').fill(contact.lastName);
        await this.page.locator('#birthdate').fill(contact.birthdate);
        await this.page.locator('#email').fill(contact.email);
        await this.page.locator('#phone').fill(contact.phone);
        await this.page.locator('#street1').fill(contact.street1);
        await this.page.locator('#city').fill(contact.city);
        await this.page.locator('#stateProvince').fill(contact.stateProvince);
        await this.page.locator('#postalCode').fill(contact.postalCode);
        await this.page.locator('#country').fill(contact.country);

        await this.page.locator('#submit').click();
    }

    async clickDeleteContact() {
        await this.page.locator('#delete').click();
    }

    
}

export default ContactListPage;

