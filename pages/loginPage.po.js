/*class LoginPage {

    constructor ( page ) {
        this.page = page;

        //Locators
        this.emailField = page.getByPlaceholder('Email');
        this.passwordField = page.getByPlaceholder('Password');
        this.submitButton = page.getByRole('button', {name : 'Submit'});
        this.errorMessage = page.getByText('Incorrect username or password');
        this.contactListHeading = page.getByRole('heading', { name: 'Contact List'});
    }

    //actions

    async navigateToLoginPage(){
        await this.page.goto('/');
    }

    async login(email, password){
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.submitButton.click();

    }

    async clickSubmit() {
        await this.submitButton.click();
    }
}

export default LoginPage;*/

class LoginPage {

    constructor ( page ) {
        this.page = page;

        //Locators
        this.emailField = page.locator('//input[@placeholder="Email"]');
        this.passwordField = page.locator('//input[@placeholder="Password"]');
        this.submitButton = page.locator('//button[@id="submit"]');
        this.errorMessage = page.locator('//*[text()="Incorrect username or password"]');
        this.contactListHeading = page.locator('//h1[text()="Contact List"]');
    }

    //actions

    async navigateToLoginPage(){
        await this.page.goto('/');
    }

    async login(email, password){
        await this.emailField.fill(email);
        await this.passwordField.fill(password);
        await this.submitButton.click();

    }

    async clickSubmit() {
        await this.submitButton.click();
    }
}

export default LoginPage;

