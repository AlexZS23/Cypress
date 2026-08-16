class ExpensesPage {
    //Webelements

    get expensesMenuItem() {
        return cy.get('a[href="/panel/expenses"]').first();
    }

    get emptyFuelExpensesMessage() {
        return cy.contains('.h3.panel-empty_message', 'You don’t have any cars in ')
    }

    get noFuelExpensesDataMessage() {
        return cy.contains('.h3.panel-empty_message', 'You don’t have any fuel expenses filed in');
    }

    get AddAnExpenseButton() {
        return cy.contains('.btn.btn-primary', 'Add an expense');
    }

    get FuelExpenseAddedMessage() {
        return cy.contains('div p', 'Fuel expense added')
    }

    //Methods

    clickExpensesMenuItem() {
        return this.expensesMenuItem.click();
    }

    clickAddAnExpenseButton() {
        return this.AddAnExpenseButton.click();
    }


}

export default new ExpensesPage;