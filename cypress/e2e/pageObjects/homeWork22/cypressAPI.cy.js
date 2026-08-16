import HomePageQaAuto from "../pages/HomePageQaAuto";
import SignInForm from "../forms/SignInForm";
import GaragePage from "../pages/GaragePage";
import AddCarForm from "../forms/AddCarForm";
import ExpensesPage from "../pages/ExpensesPage";
import FuelExpensesForm from "../forms/FuelExpensesForm";
import Profile from "../pages/Profile";

// Завдання 1:
// Напишіть мінімум 5 будь-яких API тестів на одну із сторінок сайту(Garage, Fuel Expenses, Instructions,
// User Sign Up/Sign In).
// Тести повинні робити GET/POST/PUT/DELETE запити та перевіряти відповідь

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
            GaragePage.clearGarage();
            cy.request('GET', '/api/cars').then((res) => {
                expect(res.status).to.equal(200);
                expect(res.body.data).to.have.length(0);
            })
        })
    })

    context('Add new Car', () => {

        it('The default car was added successfully', () => {
            cy.request('POST', '/api/cars', {
                'carBrandId': 1,
                'carModelId': 1,
                'mileage': 100
            }).then((res) => {
                expect(res.status).to.equal(201);
                expect(res.body.data.brand).to.equal('Audi');
                expect(res.body.data.model).to.equal('TT');
                expect(res.body.data.mileage).to.equal(100);
            })
        })

        it('The car "Porsche Panamera" was added successfully', () => {
            cy.request('POST', '/api/cars', {
                'carBrandId': 4,
                'carModelId': 18,
                'mileage': 150
            }).then((res) => {
                expect(res.status).to.equal(201);
                expect(res.body.data.brand).to.equal('Porsche');
                expect(res.body.data.model).to.equal('Panamera');
                expect(res.body.data.mileage).to.equal(150);
            })
        })
    })

    context('Remove the oldest added car', () => {
        it('Remove the car which was added first', () => {
            cy.request('GET', '/api/cars').then((res) => {
                const oldestCarIndex = res.body.data.length - 1;
                const oldestCarId = res.body.data[oldestCarIndex].id;
                cy.request('DELETE', `/api/cars/${oldestCarId}`).then((res) => {
                    expect(res.status).to.equal(200);
                })

            })
        })
    })

    context('Update data for existing car', () => {
        it('Update miles for the "Porsche Panamera" car', () => {
            cy.request('GET', '/api/cars').then((res) => {
                const PorscheCarIndex = res.body.data.length - 1;
                const PorscheCarId = res.body.data[PorscheCarIndex].id;
                cy.request('PUT', `/api/cars/${PorscheCarId}`, {
                    "carBrandId": 4,
                    "carModelId": 18,
                    "carCreatedAt": "2026-08-16T00:00:00.000Z",
                    "mileage": 151
                }).then((res) => {
                    expect(res.status).to.equal(200);
                    expect(res.body.data.mileage).to.equal(151);
                })
            })
        })
    })

    // Завдання 2:
    // Додати пост-кондішн на видалення машин за допомогою API після додавання для тестів Garage 
    // (тести з минулої домашки)

    after(() => {
        GaragePage.clearGarage();
        GaragePage.pageReload();
    });

});





// Завдання 3:
// Використовуючи підміну(intercepting), зробіть так, щоб при відкритті сторінки Profile ім'я користовуча змінювалось з реального на Polar Bear.
// Зробіть перевірку, що через UI відображається дійно змінене ім'я.

describe('Profile', () => {

    beforeEach(() => {
        const envName = Cypress.env('ENV') || 'test-prod-garage';
        const user = Cypress.env(envName);

        cy.session([envName, user.USER_EMAIL], () => {
            HomePageQaAuto.visitWebSite();
            HomePageQaAuto.openSignInForm();
            SignInForm.loginUser(user.USER_EMAIL, user.USER_PASSWORD);

            cy.url().should('include', '/panel/garage');
        });
    });

    it('Check original User name', () => {
        cy.visit('/panel/profile');
        Profile.userName.should('have.text', 'Oleksii Zatoliuk');
    });

    it('Check Intercepted and changed User name', () => {
        const response = {
            "data": {
                "userId": 384043,
                "photoFilename": "default-user.png",
                "name": "Polar",
                "lastName": "Bear"
            }
        };
        cy.intercept({
            method: 'GET',
            url: '**/profile',
            resourceType: 'xhr'
        }, response).as('getProfile');
        cy.visit('/panel/profile');
        cy.wait('@getProfile');
        Profile.userName.should('have.text', 'Polar Bear');
    });
});