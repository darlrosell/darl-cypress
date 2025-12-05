/// <reference types="cypress" />
import { faker } from '@faker-js/faker'

describe("Should be able to navigate to 'Personal Details and update profile information", () => {
    //Define fixed common data
    before(() => {
        Cypress.env('signInEmail', 'kwachie+xpcyp1@foxholeqa.com'); //Save email value
        Cypress.env('signInPassword', 'upW4nda225'); //Save password value
    });

    it("Should be able to update Profile Information", () => {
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
        const signInPassword = Cypress.env('signInPassword');

        //Generate random data for Profile Information fields
        const randomAddress = faker.location.streetAddress();
        const randomAddress2 = faker.location.streetAddress();
        const randomCity = faker.location.city();
        const randomState = faker.location.state({ abbreviated: true });
        const randomZip = faker.helpers.arrayElement(["77429", "77433"]);
        const randomGender = faker.helpers.arrayElement(["m", "f"]);
        const randomShoeSize = Math.floor(Math.random() * (16 - 3 + 1)) + 3;
        const randomWeight = Math.floor(Math.random() * (1000 - 1 + 1));
        const randomEmerName = faker.person.fullName();
        const randomEPhone = Math.floor(1000000000 + Math.random() * 9000000000).toString(); //generate random phone number 

        //Validate the saved value in env
        expect(savedEmail, 'signInEmail should exist').to.be.a('string');
        expect(savedEmail, 'signInPassword should exist').to.be.a('string');

        //Perform sign in
        cy.get('[name="email"]').type(savedEmail);
        cy.get('[name="password"]').type(signInPassword);
        cy.get('form').submit();
        cy.wait(3000);
        
        //Find the element that contains the following text and perfom assertion that each element is visible then clicks it
        cy.contains('a', 'Me').should('be.visible').click();
        cy.contains('a', 'My Account').should('be.visible').click();
        cy.contains('a', 'Personal Details').should('be.visible').click();
        cy.wait(2000);
 
        cy.get('[name="address"]').clear().type(randomAddress);
        cy.get('[name="address2"]').clear().type(randomAddress2);
        cy.get('[name="state"]').clear().type(randomState);
        cy.get('[name="city"]').clear().type(randomCity);
        cy.get('[name="zip"]').clear().type(randomZip);
        cy.get('[name="gender"]').select(randomGender);
        cy.get('[name="shoeSize"]').select(randomShoeSize).toString();
        cy.get('[name="weight"]').clear().type(randomWeight);
        cy.get('[name="screenName"]').clear().type('Wan');
        cy.get('[name="emergencyName"]').clear().type(randomEmerName);
        cy.get('[name="emergencyPhone"]').clear().type(randomEPhone);
        cy.contains('button', 'Save Changes').should('be.visible').click();
        cy.wait(2000);
    });

    it("Should not be able to update profile with invalid inputs", () => {
        cy.visit('https://cyclebar.xpodev.com/auth/login?location_id=cyclebar-demo-new-york', {
            //failOnStatusCode: false
            auth: {
                username: 'admin',
                password: 'testify'
            }
        });

        //Retrieve value to sign in
        const savedEmail = Cypress.env('signInEmail');
        const signInPassword = Cypress.env('signInPassword');

        const randomNegWeight = -1 * (Math.floor(Math.random() * (100 - 1 + 1)) + 1);

        //Validate the saved value in env
        expect(savedEmail, 'signInEmail should exist').to.be.a('string');
        expect(savedEmail, 'signInPassword should exist').to.be.a('string');

        //Perform sign in
        cy.get('[name="email"]').type(savedEmail);
        cy.get('[name="password"]').type(signInPassword);
        cy.get('form').submit();
        cy.wait(3000);

        //Find the element that contains the following text and perfom assertion that each element is visible then clicks it
        cy.contains('a', 'Me').should('be.visible').click();
        cy.contains('a', 'My Account').should('be.visible').click();
        cy.contains('a', 'Personal Details').should('be.visible').click();
        cy.wait(2000);
 
        cy.get('[name="state"]').clear().type('S');
        cy.get('[name="weight"]').clear().type(randomNegWeight);
        cy.get('[name="emergencyPhone"]').clear().type('9876546');
        cy.contains('button', 'Save Changes').should('be.visible').click();
    });
})