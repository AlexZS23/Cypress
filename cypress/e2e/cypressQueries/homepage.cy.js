/// <reference types="cypress" />

describe('Search elements', () => {
    beforeEach(() => {
        cy.visit('/');
    })

    // check that we have 4 buttons in the Header
    it('Get buttons count in the Header', () => {
        cy.get('.bg-basic-dark button').should('have.length', 4);
    })

    context('Check text for sign in buttons', () => {
        it('Check Guest log in', () => {
            cy.get('.header-link.-guest').contains('Guest log in');
        })

        it('Check Sign In title', () => {
            cy.get('.btn.btn-outline-white.header_signin').contains('Sign In');
        })
    })

    context('Check Registration form', () => {
        it('Find SignUp button', () => {
            cy.get('.btn-primary').click();
            cy.get('.modal-content').within(() => {
                cy.get('.btn-primary').should('have.length', 1);
            });
        })
        it('Check titles', () => {
            cy.get('.btn-primary').click();
            cy.get('.modal-content').within(() => {
                cy.get('#signupName')
                    .closest('.form-group')
                    .find('label')
                    .should('have.text', 'Name');
                cy.get('#signupLastName')
                    .closest('.form-group')
                    .find('label')
                    .should('have.text', 'Last name');
            });
        })

    })

    it('Check footer Contacts blocks', () => {
        cy.get('.container')
            .children('.row')
            .children('.col-md-6')
            .should('have.length', 2);
    })
})
