class FuelExpensesForm {
    //Webelements

    get mileageField() {
        return cy.get('#addExpenseMileage');
    }

    get numberOfLittersField() {
        return cy.get('#addExpenseLiters');
    }

    get totalCostField() {
        return cy.get('#addExpenseTotalCost');
    }

    get AddAnExpenseButtonFromForm() {
        return cy.get('.modal-footer').find('button.btn-primary');
    }

    get firstExpensesErrorMessage() {
        return cy.contains('.alert.alert-danger', 'First expense mileage must not be less or equal to car initial mileage. Car initial mileage is 100')
    }

    get cancelButton() {
        return cy.contains('.btn.btn-secondary', 'Cancel')
    }

    //Methods

    fillInMileage(value) {
        return this.mileageField.type(value);
    }

    fillInLitters(value) {
        return this.numberOfLittersField.type(value);
    }

    fillInCostFuel(cost) {
        return this.totalCostField.type(cost);
    }

    clickAddExpenses() {
        return this.AddAnExpenseButtonFromForm.click();
    }

    clickcancelButton() {
        return this.cancelButton.click();
    }


}

export default new FuelExpensesForm();