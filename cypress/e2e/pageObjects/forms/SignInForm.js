class SignInForm {

    //Webelements

    get emailField() {
        return cy.get('#signinEmail');
    }

    get passwordForm() {
        return cy.get('#signinPassword');
    }

    get loginButton() {
        return cy.get('app-signin-modal .btn-primary');
    }

    //Methods

    loginUser(email, password) {
        this.emailField.type(email);
        this.passwordForm.type(password);
        this.loginButton.click();
    }

}

export default new SignInForm();