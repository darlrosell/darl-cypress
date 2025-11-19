/// <reference types="cypress" />

describe("Sign In form for CYCLE BAR DEMO NEW YORK", () => {
    it.only("Should be able to sign in and sign out successfully", () => {
        //Log in page
        cy.visit('https://cyclebar.xpodev.com/auth/login?location_id=cyclebar-demo-new-york', {
            //failOnStatusCode: false
            auth: {
                username: 'admin',
                password: 'testify'
            }
        });

        //Define credentials
        const signInEmail = 'kwachie+xpcyp1@foxholeqa.com'; 
        const signInPassword = 'w4ndaMcyp';

        //Perform sign in
        cy.get('[name="email"]').type(signInEmail);
        cy.get('[name="password"]').type(signInPassword);
        cy.get('form').submit();

        //Waiting time
        cy.wait(5000);

        cy.get('[href="#sign-out"]').should('be.visible').click(); //Clicking the sign-out link
    });
})