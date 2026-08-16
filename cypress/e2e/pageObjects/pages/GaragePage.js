class GaragePage {
    // Webelements

    get successfulLoginMessage() {
        return cy.contains('div p', 'You have been successfully logged in');
    }

    get emptyGarageMessage() {
        return cy.contains('.h3.panel-empty_message', 'You don’t have any cars in your garage');
    }

    get carAddedMessage() {
        return cy.contains('div p', 'Car added');
    }

    get addCarButton() {
        return cy.contains('button', 'Add car');
    }

    get findPorschePanamera() {
        return cy.contains('.car_name.h2', 'Porsche Panamera');
    }

    get newMileageValue() {
        return cy.get('.update-mileage-form_input').first();
    }

    get updateButton() {
        return cy.get('.update-mileage-form_submit.btn.btn-secondary.btn-sm').first();
    }

    // Methods

    pageReload() {
        cy.reload();
    }

    clickAddCarButton() {
        return this.addCarButton.click();
    }

    updateMileageData(newValue) {
        return this.newMileageValue
            .click()
            .type('{selectall}{backspace}')
            .type(`${newValue}`)
            .blur();
    }

    //post-condition
    clearGarage() {
        cy.request('GET', '/api/cars').then(({ body }) => {
            body.data.forEach((car) => {
                cy.request('DELETE', `/api/cars/${car.id}`);
            });
        });
    }

    clickUpdateButton() {
        return this.updateButton.click();
    }
}

export default new GaragePage();