/// <reference types="cypress" />

describe("Sign In form for CYCLE BAR DEMO NEW YORK", () => {
    //Define fixed common data
    before(() => {
        Cypress.env('signInEmail', 'kwachie+xpcyp1@foxholeqa.com');
        Cypress.env('signInPassword', 'upW4nda225');
    });

    it("Should be able to sign in successfully", () => {
        //Visit Log-In page
        cy.visit('https://cyclebar.xpodev.com/auth/login?location_id=cyclebar-demo-new-york', {
            //failOnStatusCode: false
            auth: {
                username: 'admin',
                password: 'testify'
            }
        });

        //Retrieve value to sign in
        const savedEmail = Cypress.env('signInEmail');
        const savedPass = Cypress.env('signInPassword');

         //Validate the saved value in env
        expect(savedEmail, 'signInEmail should exist').to.be.a('string');
        expect(savedPass, 'signInPassword should exist').to.be.a('string');

        //Perform sign in
        cy.get('[name="email"]').type(savedEmail);
        cy.get('[name="password"]').type(savedPass);
        cy.get('form').submit();
        cy.wait(5000);

        //Sign out
        cy.get('[href="#sign-out"]').should('be.visible').click();
    });

    it("Should not be able to sign in as all fields are required", () => {
        //Visit Log-In page
        cy.visit('https://cyclebar.xpodev.com/auth/login?location_id=cyclebar-demo-new-york', {
            //failOnStatusCode: false
            auth: { 
                username: 'admin',
                password: 'testify'
            }
        });

        const verifyEmail = Cypress.env('signInEmail');
        const verifyPass = Cypress.env('signInPassword');

        //Validate the saved value in env
        expect(verifyEmail, 'signInEmail should exist').to.be.a('string');
        expect(verifyPass, 'signInPassword should exist').to.be.a('string');

        //Declare the value from the first test and add a random character to make it invalid
        const invalidPass = verifyPass + '***';

        //Perform sign in with error
        cy.get('[name="email"]').type(verifyEmail);
        cy.get('[name="password"]').type(invalidPass);
        cy.get('form').submit();
    });
})