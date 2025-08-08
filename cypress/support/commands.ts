/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to login with email and password
       * @example cy.login('user@example.com', 'password')
       */
      login(email: string, password: string): Chainable<void>
      
      /**
       * Custom command to create a group
       * @example cy.createGroup('My Group')
       */
      createGroup(name: string): Chainable<void>
      
      /**
       * Custom command to add a comment
       * @example cy.addComment('My comment')
       */
      addComment(content: string): Chainable<void>
    }
  }
}

Cypress.Commands.add('login', (email: string, password: string) => {
  cy.visit('/')
  cy.get('[data-testid="email-input"]').type(email)
  cy.get('[data-testid="password-input"]').type(password)
  cy.get('[data-testid="login-button"]').click()
  cy.url().should('include', '/dashboard')
})

Cypress.Commands.add('createGroup', (name: string) => {
  cy.get('[data-testid="create-group-button"]').click()
  cy.get('[data-testid="group-name-input"]').type(name)
  cy.get('[data-testid="create-group-submit"]').click()
  cy.contains(name).should('be.visible')
})

Cypress.Commands.add('addComment', (content: string) => {
  cy.get('[data-testid="comment-input"]').type(content)
  cy.get('[data-testid="comment-submit"]').click()
  cy.contains(content).should('be.visible')
})

export {} 