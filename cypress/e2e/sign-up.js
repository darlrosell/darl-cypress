/// <reference types="cypress" />
import { faker } from '@faker-js/faker' //

describe("Sign Up form for CYCLE BAR DEMO NEW YORK", () => {
    it.only("Should be able to sign up successfully", () => {
        //Visit Log-In page
        cy.visit('https://cyclebar.xpodev.com/auth/login?location_id=cyclebar-demo-new-york', {
            //failOnStatusCode: false
            auth: {
                username: 'admin',
                password: 'testify'
            }
        });

        //Perform assertion that look for a specific text if visible then confirm successfully and navigated to the expected browser
        cy.contains('a', 'Create an Account').should('be.visible').click();
        cy.url().should('include', '/auth/register');

        //Generate random data
        const randomFirstName = faker.person.firstName();
        const randomLastName = faker.person.lastName();
        const randomPhone = Math.floor(1000000000 + Math.random() * 9000000000).toString(); //generate random phone number 
        const randomPassword = Math.random().toString(36).substring(2, 10); //generate random alphanumeric string 
        const randomMonth = (Math.floor(Math.random() * 12) + 1).toString().padStart(2, '0'); //generate random month number as a two-digit string
        const randomDay = (Math.floor(Math.random() * 31) + 1).toString().padStart(2, '0'); //generate random day as a two-digit string
        const startYear = 1900; //declares specific year
        const endYear = 2012; //declares specific year
        const randomYear = Math.floor(Math.random() * (endYear - startYear + 1)) + startYear;
        const randomReferral = Math.random().toString(36).substring(2, 10);

        //Fill the form
        cy.get('[name="firstName"]').type(randomFirstName);
        cy.get('[name="lastName"]').type(randomLastName);
        cy.get('[name="email"]').type("kwachie+xp11111@foxholeqa.com");
        cy.get('[name="phoneMain"]').type(randomPhone);
        cy.get('[name="password"]').type(randomPassword);
        cy.get('[name="passwordConfirmation"]').type(randomPassword);
        cy.get('[name="birthDate_month"]').select(randomMonth.toString());
        cy.get('[name="birthDate_day"]').select(randomDay);
        cy.get('[name="birthDate_year"]').select(randomYear.toString());
        cy.get('[name="referralCode"]').type(randomReferral);
        cy.get('[type="checkbox"]').check();
        //cy.get('form').submit();
    });

    it("Should not be able to create account as all fields are required", () => {
        //Visit Log-In page
        cy.visit('https://cyclebar.xpodev.com/auth/login?location_id=cyclebar-demo-new-york', {
            //failOnStatusCode: false
            auth: {
                username: 'admin',
                password: 'testify'
            }
        });

        //Perform assertion that look for a specific text if visible then confirm successfully and navigated to the expected browser
        cy.contains('a', 'Create an Account').should('be.visible').click();
        cy.url().should('include', '/auth/register');

        //const PasswordFromFirstTest = Cypress.env('password') + '89787';
        //const PasswordConfFromFirstTest = Cypress.env('passwordConfirmation') + '';

        //Fill and declare the form with invalid inputs
        cy.get('[name="firstName"]').type('123');
        cy.get('[name="lastName"]').type('456');
        cy.get('[name="email"]').type("kwachie+xp1@foxholeqa");
        cy.get('[name="phoneMain"]').type('987412235')
        cy.get('[name="password"]').type('8978756');
        cy.get('[name="passwordConfirmation"]').type('123qawe');
        cy.get('[type="checkbox"]').check();
        cy.get('form').submit();
    });
})