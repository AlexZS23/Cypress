class HomePageQaAuto {
    //Webelements

    get signInButton() {
        return cy.get('.header_signin');
    }

    //Methods

    visitWebSite() {
        cy.visit('/');
    }

    openSignInForm() {
        return this.signInButton.click();
    }

    getSidFromCookie() {

    }
}

export default new HomePageQaAuto();