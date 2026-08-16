class Profile {

    //Webelements

    get userName() {
        return cy.get('.profile_name');
    }

    //Methods

    // clickExpensesMenuItem() {
    //     return this.expensesMenuItem.click();
    // }

}

export default new Profile();