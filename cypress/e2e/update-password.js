/// <reference types="cypress" />

describe("Should be able to navigate to 'Personal Details and update password", () => {
    //Define fixed common data
    before(() => {
        Cypress.env('signInEmail', 'kwachie+xpcyp1@foxholeqa.com'); //Save email value
        Cypress.env('signInPassword', 'upW4nda225'); //Save password value
    });

    it("Should be able to update password", () => {
        //Visit Log-In page
        cy.visit('https://cyclebar.xpodev.com/auth/login?location_id=cyclebar-demo-new-york', {
            //failOnStatusCode: false
            auth: {
                username: 'admin',
                password: 'testify'
            }
        });

        //Retrieve value
        const savedEmail = Cypress.env('signInEmail');
        const savedPass = Cypress.env('signInPassword');
        const newPass = 'upW4nda221';

        //Validate the saved value in env
        expect(savedEmail, 'signInEmail should exist').to.be.a('string');
        expect(savedPass, 'signInPassword should exist').to.be.a('string');

        //Perform sign in
        cy.get('[name="email"]').type(savedEmail);
        cy.get('[name="password"]').type(savedPass);
        cy.get('form').submit();
        cy.wait(3000);
        
        //Find the element that contains the following text and perfom assertion that each element is visible then clicks it
        cy.contains('a', 'Me').should('be.visible').click();
        cy.contains('a', 'My Account').should('be.visible').click();
        cy.contains('a', 'Personal Details').should('be.visible').click();
        cy.wait(2000);

        //Find the <h1> element that contains the text, focus to the input then perform assertion that the element is visible
        //Scroll down to Update Your Password section
        cy.contains('h1', 'Update Your Password').scrollIntoView().should('be.visible');

        //Perform sign in
        cy.get('[name="old_password"]').type(savedPass);
        cy.get('[name="new_password"]').type(newPass);
        cy.get('[name="new_password_confirmation"]').type(newPass);

        cy.contains('button', 'Update Password').should('be.visible').click();
        cy.wait(2000);

        cy.contains('button', 'OK').should('be.visible').click();
        cy.wait(2000);

        //Clicking sign-out
        cy.get('[href="#sign-out"]').should('be.visible').click();

        //Perform sign-in using the updated password
        cy.get('[name="email"]').type(savedEmail);
        cy.get('[name="password"]').type(newPass);
        cy.get('form').submit();
        cy.wait(5000);
    });

    it("Should not be able to update password as passwords do not match", () => {
        cy.visit('https://cyclebar.xpodev.com/auth/login?location_id=cyclebar-demo-new-york', {
            //failOnStatusCode: false
            auth: {
                username: 'admin',
                password: 'testify'
            }
        });

        //Retrieve value
        const savedEmail = Cypress.env('signInEmail');
        const savedPass = Cypress.env('signInPassword');
        const newPass = 'upW4nda226';

        //Validate the saved value in env
        expect(savedEmail, 'signInEmail should exist').to.be.a('string');
        expect(savedPass, 'signInPassword should exist').to.be.a('string');

        //Perform sign in
        cy.get('[name="email"]').type(savedEmail);
        cy.get('[name="password"]').type(savedPass);
        cy.get('form').submit();
        cy.wait(5000);

        //Find the element that contains the following text and perfom assertion that each element is visible then clicks it
        cy.contains('a', 'Me').should('be.visible').click();
        cy.contains('a', 'My Account').should('be.visible').click();
        cy.contains('a', 'Personal Details').should('be.visible').click();
        cy.wait(2000);

        //Find the <h1> element that contains the text, focus to the input then perform assertion that the element is visible
        cy.contains('h1', 'Update Your Password').scrollIntoView().should('be.visible');

        //Fill update password
        cy.get('[name="old_password"]').type(savedPass);
        cy.get('[name="new_password"]').type(newPass);
        cy.get('[name="new_password_confirmation"]').type(newPass + '*&^%');

        cy.contains('button', 'Update Password').should('be.visible').click();
    });
})