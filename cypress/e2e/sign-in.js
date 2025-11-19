/// <reference types="cypress" />

describe("Sign In form for CYCLE BAR DEMO NEW YORK", () => {
    it.only("Should be able to sign in successfully", () => {
        //Visit Log-In page
        cy.visit('https://cyclebar.xpodev.com/auth/login?location_id=cyclebar-demo-new-york', {
            //failOnStatusCode: false
            auth: {
                username: 'admin',
                password: 'testify'
            }
        });
        /*
        cy.get('[name="email"]').type('kwachie+xpcyp1@foxholeqa.com');
        cy.get('[name="password"]').type('w4ndaMcyp');
        cy.get('form').submit(); */

        //Define credentials
        const signInEmail = 'kwachie+xpcyp1@foxholeqa.com'; 
        const signInPassword = 'w4ndaMcyp';

        //Perform sign in
        cy.get('[name="email"]').type(signInEmail);
        cy.get('[name="password"]').type(signInPassword);
        cy.get('form').submit();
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

        //Define credentials with invalid password
        const ValidEmail = 'kwachie+xpcyp1@foxholeqa.com';
        const InvalidPassword = 'w4ndaMcyp1233';

        //Perform sign in with error
        cy.get('[name="email"]').type(ValidEmail);
        cy.get('[name="password"]').type(InvalidPassword);
        cy.get('form').submit();
    });
})