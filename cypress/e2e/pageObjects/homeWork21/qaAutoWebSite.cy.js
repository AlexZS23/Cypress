import HomePageQaAuto from "../pages/HomePageQaAuto";
import SignInForm from "../forms/SignInForm";
import GaragePage from "../pages/GaragePage";
import AddCarForm from "../forms/AddCarForm";
import ExpensesPage from "../pages/ExpensesPage";
import FuelExpensesForm from "../forms/FuelExpensesForm";


describe('Garage', () => {

    beforeEach(() => {
        const envName = Cypress.env('ENV') || 'test-prod-garage';
        const user = Cypress.env(envName);

        cy.session([envName, user.USER_EMAIL], () => {
            HomePageQaAuto.visitWebSite();
            HomePageQaAuto.openSignInForm();
            SignInForm.loginUser(user.USER_EMAIL, user.USER_PASSWORD);

            cy.url().should('include', '/panel/garage');
        });
        cy.visit('/panel/garage');
    });

    context('Check empty garage', () => {

        it('The garage doesn`t have any cars', () => {
            GaragePage.clickAddCarButton();
            AddCarForm.selectCarBrand(3);
            AddCarForm.selectCarModel(2);
            AddCarForm.fillMileageData(100);
            AddCarForm.clickAddButton();
            GaragePage.clearGarage();
            GaragePage.pageReload();
            GaragePage.emptyGarageMessage.should('be.visible');
        })

        it('Check empty Fuel expenses page', () => {
            ExpensesPage.clickExpensesMenuItem();
            ExpensesPage.emptyFuelExpensesMessage.should('be.visible');
        });

    })

    context('Add new Car', () => {

        beforeEach(() => {
            GaragePage.clickAddCarButton();
        });

        it('A form for a new car adding was opened', () => {
            AddCarForm.addCarWindow.should('be.visible');
        });

        it('Check default values in the form', () => {
            AddCarForm.carBrandName.should('have.text', 'Audi');
            AddCarForm.carModelName.should('have.text', 'TT');
            AddCarForm.carMileageValue.should('have.value', '');
        });

        it('Add car button is disabled if Mileage is not filled in', () => {
            AddCarForm.addCarButtonInTheForm.should('be.disabled');
        });

        it('Cancel button close the form', () => {
            AddCarForm.clickCancelButton();
        });

        it('The default car was added successfully', () => {
            AddCarForm.fillMileageData(100);
            AddCarForm.clickAddButton();
            GaragePage.carAddedMessage.should('be.visible');
        })

        it('The car "Porsche Panamera" was added successfully', () => {
            AddCarForm.selectCarBrand(3);
            AddCarForm.selectCarModel(2);
            AddCarForm.fillMileageData(100);
            AddCarForm.clickAddButton();
            GaragePage.carAddedMessage.should('be.visible');
            GaragePage.findPorschePanamera.should('be.visible')
        })

        it('Add the negative Mileage value', () => {
            AddCarForm.fillMileageData(-1);
            AddCarForm.carMileagueIncorrectValueMessage.should('be.visible');
        })
    })

    context('Add Fuel Expenses data', () => {

        beforeEach(() => {
            ExpensesPage.clickExpensesMenuItem();
        })

        it('No data was added for existing cars', () => {
            ExpensesPage.noFuelExpensesDataMessage.should('be.visible');
        })

        it('Cancel adding Fuel Expenses data', () => {
            ExpensesPage.clickAddAnExpenseButton();
            FuelExpensesForm.clickcancelButton();
            ExpensesPage.noFuelExpensesDataMessage.should('be.visible');
        })

        it('All fields are mandatory', () => {
            ExpensesPage.clickAddAnExpenseButton();
            FuelExpensesForm.AddAnExpenseButtonFromForm.should('be.disabled');
        })

        it('Add fuel expenses data with the same Mileage', () => {
            ExpensesPage.clickAddAnExpenseButton();
            FuelExpensesForm.fillInLitters(10);
            FuelExpensesForm.fillInCostFuel(15);
            FuelExpensesForm.clickAddExpenses();
            FuelExpensesForm.firstExpensesErrorMessage.should('be.visible');
        })

        it('Add fuel expenses data', () => {
            ExpensesPage.clickAddAnExpenseButton();
            FuelExpensesForm.fillInMileage(150);
            FuelExpensesForm.fillInLitters(10);
            FuelExpensesForm.fillInCostFuel(15);
            FuelExpensesForm.clickAddExpenses();
            ExpensesPage.FuelExpenseAddedMessage.should('be.visible');
        })
    });

    context('Update data for existing cars', () => {
        it('Update data using Update button', () => {
            GaragePage.updateMileageData(100151);
            GaragePage.clickUpdateButton();
            GaragePage.newMileageValue.should('have.value', '100151');
        })
    })

    after(() => {
        GaragePage.clearGarage();
    });



});