class AddCarForm {
    //Webelements

    get addCarWindow() {
        return cy.contains('.modal-title', 'Add a car');
    }

    get carBrandName() {
        return cy.get('#addCarBrand').find(':selected');
    }

    get carBrandSelect() {
        return cy.get('#addCarBrand');
    }

    get carModelName() {
        return cy.get('#addCarModel').find(':selected');
    }

    get carModelSelect() {
        return cy.get('#addCarModel');
    }

    get carMileageValue() {
        return cy.get('#addCarMileage');
    }

    get carMileagueIncorrectValueMessage() {
        return cy.contains('div p', "Mileage has to be from 0 to 999999");
    }

    get addCarButtonInTheForm() {
        return cy.get('.modal-footer.d-flex.justify-content-end').find('.btn-primary');
    }

    get CancelCarButtonInTheForm() {
        return cy.get('.modal-footer.d-flex.justify-content-end').find('.btn-secondary');
    }

    //Methods

    clickAddButton() {
        return this.addCarButtonInTheForm.click();
    }

    clickCancelButton() {
        return this.CancelCarButtonInTheForm.click();
    }

    selectCarBrand(value) {
        return this.carBrandSelect.select(value);
    }

    selectCarModel(carModelId) {
        return this.carModelSelect.select(carModelId);
    }

    fillMileageData(miles) {
        return this.carMileageValue.type(miles).blur();
    }
}

export default new AddCarForm();