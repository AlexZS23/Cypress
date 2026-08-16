/// <reference types="cypress" />

describe('Test Registration form', () => {
    beforeEach(() => {
        cy.visit('/');
    })

    context('Check opened Registaration form', () => {

        it('Registration form is opened via SignUp button', () => {
            cy.contains('.btn-primary', 'Sign up').click()
            cy.get('.modal-content').within(() => {
                cy.get('.btn-primary').should('have.length', 1);
            });
        })

        it('Registration form is opened via SignIn form', () => {
            cy.get('.btn.btn-outline-white.header_signin').click();
            cy.get('.modal-footer.d-flex.justify-content-between').within(() => {
                cy.get('.btn.btn-link').click()
                cy.get('.btn-primary').should('have.length', 1);
            })
        })

        it('Check Registarion form title', () => {
            cy.contains('.btn-primary', 'Sign up').click();
            cy.get('.modal-content').within(() => {
                cy.get('.modal-title').should('have.text', 'Registration');
            })
        })
    })

    context('Check the "Name" field', () => {
        beforeEach('Registration form is opened', () => {
            cy.contains('.btn-primary', 'Sign up').click();
        })
        it('Is Name mandatory field', () => {
            cy.get('#signupName').click().blur();
            cy.get('#signupName').should('have.class', 'is-invalid');
            cy.contains('.invalid-feedback', 'Name is required').should('be.visible');
        })
        it('Border color is red for the "Name is required" error', () => {
            cy.get('#signupName').click().blur();
            cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
        })
        it('Name has wrong data - Numbers', () => {
            cy.get('#signupName')
                .type('123')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Name is invalid');
        })
        it('Name has wrong data - Special symbols', () => {
            cy.get('#signupName')
                .type('Test-John')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Name is invalid');
        })
        it('Name has wrong data - Cyrylic symbols', () => {
            cy.get('#signupName')
                .type('Олексій')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Name is invalid');
        })
        it('Border color is red for the "Name is invalid" error', () => {
            cy.get('#signupName')
                .type('Олексій')
                .blur();
            cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
        })
        it('Check if the name length is less than 2 symbols', () => {
            cy.get('#signupName')
                .type('S')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Name has to be from 2 to 20 characters long');
        })
        it('Check if the name length is more than 20 symbols', () => {
            cy.get('#signupName')
                .type('DataLengthMoreTwentyO')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Name has to be from 2 to 20 characters long');
        })
        it('Border color is red for the "Name has to be from 2 to 20 characters long" error', () => {
            cy.get('#signupName')
                .type('DataLengthMoreTwentyO')
                .blur();
            cy.get('#signupName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
        })
        it('Check if the name length is 3 symbols (Valid limit check)', () => {
            cy.get('#signupName')
                .type('QAt')
                .blur();
            cy.get('#signupName').should('have.value', 'QAt');
            cy.get('#signupName').should('not.have.class', 'is-invalid');
            cy.get('#signupName')
                .closest('.form-group')
                .find('.invalid-feedback')
                .should('not.exist');
        })
        it('Check if the name length is 19 symbols (Valid limit check)', () => {
            cy.get('#signupName')
                .type('NineteenSymbolsTest')
                .blur();
            cy.get('#signupName').should('have.value', 'NineteenSymbolsTest');
            cy.get('#signupName').should('not.have.class', 'is-invalid');
            cy.get('#signupName')
                .closest('.form-group')
                .find('.invalid-feedback')
                .should('not.exist');
        })
        it('Check if the TRIM function was applied', () => {
            cy.get('#signupName')
                .type(' Test ')
                .blur();
            cy.get('#signupName').should('have.value', ' Test ');
            cy.get('#signupName').should('not.have.class', 'is-invalid');
            cy.get('#signupName')
                .closest('.form-group')
                .find('.invalid-feedback')
                .should('not.exist');
        })
        it('Check that space is ignored', () => {
            cy.get('#signupName')
                .type('John Alan')
                .blur();
            cy.get('#signupName').should('have.value', 'John Alan');
            cy.get('#signupName').should('not.have.class', 'is-invalid');
            cy.get('#signupName')
                .closest('.form-group')
                .find('.invalid-feedback')
                .should('not.exist');
        })
    })

    context('Check the "Last Name" field', () => {
        beforeEach('Registration form is opened', () => {
            cy.contains('.btn-primary', 'Sign up').click();
        })
        it('Is Last Name mandatory field', () => {
            cy.get('#signupLastName').click().blur();
            cy.get('#signupLastName').should('have.class', 'is-invalid');
            cy.contains('.invalid-feedback', 'Last name is required').should('be.visible');
        })
        it('Border color is red for the "Last name is required" error', () => {
            cy.get('#signupLastName').click().blur();
            cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
        })
        it('Last name has wrong data - Numbers', () => {
            cy.get('#signupLastName')
                .type('123')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Last name is invalid');
        })
        it('Name has wrong data - Special symbols', () => {
            cy.get('#signupLastName')
                .type('Test-John')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Last name is invalid');
        })
        it('Name has wrong data - Cyrylic symbols', () => {
            cy.get('#signupLastName')
                .type('ТестДата')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Last name is invalid');
        })
        it('Border color is red for the "Name is invalid" error', () => {
            cy.get('#signupLastName')
                .type('ТестДата')
                .blur();
            cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
        })
        it('Check if the name length is less than 2 symbols', () => {
            cy.get('#signupLastName')
                .type('S')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Last name has to be from 2 to 20 characters long');
        })
        it('Check if the name length is more than 20 symbols', () => {
            cy.get('#signupLastName')
                .type('DataLengthMoreTwentyO')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Last name has to be from 2 to 20 characters long');
        })
        it('Border color is red for the "Name has to be from 2 to 20 characters long" error', () => {
            cy.get('#signupLastName')
                .type('DataLengthMoreTwentyO')
                .blur();
            cy.get('#signupLastName').should('have.css', 'border-color', 'rgb(220, 53, 69)');
        })
        it('Check if the name length is 3 symbols (Valid limit check)', () => {
            cy.get('#signupLastName')
                .type('QAt')
                .blur();
            cy.get('#signupLastName').should('have.value', 'QAt');
            cy.get('#signupLastName').should('not.have.class', 'is-invalid');
            cy.get('#signupLastName')
                .closest('.form-group')
                .find('.invalid-feedback')
                .should('not.exist');
        })
        it('Check if the name length is 19 symbols (Valid limit check)', () => {
            cy.get('#signupLastName')
                .type('NineteenSymbolsTest')
                .blur();
            cy.get('#signupLastName').should('have.value', 'NineteenSymbolsTest');
            cy.get('#signupLastName').should('not.have.class', 'is-invalid');
            cy.get('#signupLastName')
                .closest('.form-group')
                .find('.invalid-feedback')
                .should('not.exist');
        })
        it('Check if the TRIM function was applied', () => {
            cy.get('#signupLastName')
                .type(' Test ')
                .blur();
            cy.get('#signupLastName').should('have.value', ' Test ');
            cy.get('#signupLastName').should('not.have.class', 'is-invalid');
            cy.get('#signupLastName')
                .closest('.form-group')
                .find('.invalid-feedback')
                .should('not.exist');
        })
        it('Check that space is ignored', () => {
            cy.get('#signupLastName')
                .type('John Alan')
                .blur();
            cy.get('#signupLastName').should('have.value', 'John Alan');
            cy.get('#signupLastName').should('not.have.class', 'is-invalid');
            cy.get('#signupLastName')
                .closest('.form-group')
                .find('.invalid-feedback')
                .should('not.exist');
        })
    })

    context('Check the "Email" field', () => {
        beforeEach('Registration form is opened', () => {
            cy.contains('.btn-primary', 'Sign up').click();
        })
        it('Is Email mandatory field', () => {
            cy.get('#signupEmail').click().blur();
            cy.get('#signupEmail').should('have.class', 'is-invalid');
            cy.contains('.invalid-feedback', 'Email required').should('be.visible');
        })
        it('Border color is red for the "Email required" error', () => {
            cy.get('#signupEmail').click().blur();
            cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
        })
        it('Email validation: symbols before @ is missing', () => {
            cy.get('#signupEmail')
                .type('@test.com')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Email is incorrect');
        })
        it('Email validation: symbols @ is missing', () => {
            cy.get('#signupEmail')
                .type('testdata.com.ua')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Email is incorrect');
        })
        it('Email validation: the dot after @ symbol is missing', () => {
            cy.get('#signupEmail')
                .type('test@com')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Email is incorrect');
        })
        it('Email validation: domain finished with a dot', () => {
            cy.get('#signupEmail')
                .type('test@com.')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Email is incorrect');
        })
        it('Email validation: has a space', () => {
            cy.get('#signupEmail')
                .type('te st@com.ua')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Email is incorrect');
        })
        it('Email validation: has a comma instead of the dot', () => {
            cy.get('#signupEmail')
                .type('test@com,ua')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Email is incorrect');
        })
        it('Email validation: has invalid special symbols', () => {
            cy.get('#signupEmail')
                .type('te%s$t#123@com.ua')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Email is incorrect');
        })
        it('Border color is red for the "Email is incorrect" error', () => {
            cy.get('#signupEmail')
                .type('test@com,ua')
                .blur();
            cy.get('#signupEmail').should('have.css', 'border-color', 'rgb(220, 53, 69)');
        })
        it('Check that Email contains letters, numbers, underline and a dash)', () => {
            cy.get('#signupEmail')
                .type('test-123_qa@testqa.ua')
                .blur();
            cy.get('#signupEmail').should('have.value', 'test-123_qa@testqa.ua');
            cy.get('#signupEmail').should('not.have.class', 'is-invalid');
            cy.get('#signupEmail')
                .closest('.form-group')
                .find('.invalid-feedback')
                .should('not.exist');
        })
    })

    context('Check the "Password" field', () => {
        beforeEach('Registration form is opened', () => {
            cy.contains('.btn-primary', 'Sign up').click();
        })
        it('Is Password mandatory field', () => {
            cy.get('#signupPassword').click().blur();
            cy.get('#signupPassword').should('have.class', 'is-invalid');
            cy.contains('.invalid-feedback', 'Password required').should('be.visible');
        })
        it('Border color is red for the "Password required" error', () => {
            cy.get('#signupPassword').click().blur();
            cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
        })
        it('Password validation: contains integer, capital letter without small letter. Lenght is acceptable (8 symbols).', () => {
            cy.get('#signupPassword')
                .type('C123PASS')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
        })
        it('Password validation: contains capital and small letters without integer. Lenght is acceptable (8 symbols).', () => {
            cy.get('#signupPassword')
                .type('Password')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
        })
        it('Password validation: contains integer and small letter without capital. Lenght is acceptable (8 symbols).', () => {
            cy.get('#signupPassword')
                .type('p1234567')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
        })
        it('Password validation: contains all needed symbol, but lenght is less than 8 symbols.', () => {
            cy.get('#signupPassword')
                .type('Pass123')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
        })
        it('Password validation: contains all needed symbol, bu lenght is more than 15 symbols.', () => {
            cy.get('#signupPassword')
                .type('Password12345678')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter');
        })
        it('Border color is red for the "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter" error', () => {
            cy.get('#signupPassword')
                .type('123')
                .blur();
            cy.get('#signupPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
        })
        it('Password validation: contains all needed symbol with min lenght 8 symbols (Valid limit check)', () => {
            cy.get('#signupPassword')
                .type('Pass1234')
                .blur();
            cy.get('#signupPassword').should('have.value', 'Pass1234');
            cy.get('#signupPassword').should('not.have.class', 'is-invalid');
            cy.get('#signupPassword')
                .closest('.form-group')
                .find('.invalid-feedback')
                .should('not.exist');
        })
        it('Password validation: contains all needed symbol with max lenght 15 symbols (Valid limit check)', () => {
            cy.get('#signupPassword')
                .type('Password1234567')
                .blur();
            cy.get('#signupPassword').should('have.value', 'Password1234567');
            cy.get('#signupPassword').should('not.have.class', 'is-invalid');
            cy.get('#signupPassword')
                .closest('.form-group')
                .find('.invalid-feedback')
                .should('not.exist');
        })
    })

    context('Check the "Re-enter password" field', () => {
        beforeEach('Registration form is opened', () => {
            cy.contains('.btn-primary', 'Sign up').click();
        })
        it('Is Re-enter password mandatory field', () => {
            cy.get('#signupRepeatPassword').click().blur();
            cy.get('#signupRepeatPassword').should('have.class', 'is-invalid');
            cy.contains('.invalid-feedback', 'Re-enter password required').should('be.visible');
        })
        it('Border color is red for the "Re-enter password required" error', () => {
            cy.get('#signupRepeatPassword').click().blur();
            cy.get('#signupRepeatPassword').should('have.css', 'border-color', 'rgb(220, 53, 69)');
        })
        it('Check error if passwords don`t match', () => {
            cy.get('#signupPassword').type('Password123');
            cy.get('#signupRepeatPassword')
                .type('Password123!')
                .blur();
            cy.get('.invalid-feedback').should('contain.text', 'Passwords do not match');
        })
        it('Password validation: passwords are matched', () => {
            cy.get('#signupPassword').type('Password123');
            cy.get('#signupRepeatPassword')
                .type('Password123')
                .blur();
            cy.get('#signupRepeatPassword').should('have.value', 'Password123');
            cy.get('#signupRepeatPassword').should('not.have.class', 'is-invalid');
            cy.get('#signupRepeatPassword')
                .closest('.form-group')
                .find('.invalid-feedback')
                .should('not.exist');
        })
    })

    context('Check the "Register" button', () => {
        beforeEach('Registration form is opened', () => {
            cy.contains('.btn-primary', 'Sign up').click();
        })
        it('Registration is passed successfully', () => {
            cy.get('#signupName').type('Alex');
            cy.get('#signupLastName').type('TestQA');
            cy.get('#signupEmail').type(`zatoliuko+${Date.now()}@gmail.com`);
            cy.get('#signupPassword').type('Test1Reg');
            cy.get('#signupRepeatPassword').type('Test1Reg');
            cy.get('.modal-content').within(() => {
                cy.get('.btn-primary').click();
            })
            cy.contains('div p', 'Registration complete').should('be.visible');
            cy.url().should('eq', 'https://qauto.forstudy.space/panel/garage');
        })
        it('The button is disabled if at leat one field is not filled in', () => {
            cy.get('#signupLastName').type('TestQA');
            cy.get('#signupEmail').type(`zatoliuko+${Date.now()}@gmail.com`);
            cy.get('#signupPassword').type('Test1Reg');
            cy.get('#signupRepeatPassword').type('Test1Reg');

            cy.contains('button', 'Register').should('be.disabled');
        })
        it('The button is disabled if at leat one field is not valid', () => {
            cy.get('#signupName').type('Alex');
            cy.get('#signupLastName').type('TestQA');
            cy.get('#signupEmail').type(`zatoliuko+${Date.now()}@gmail.com`);
            cy.get('#signupPassword').type('Test1Reg');
            cy.get('#signupRepeatPassword').type('Test1Reg1').blur();

            cy.contains('button', 'Register').should('be.disabled');
        })
    })
})