/// <reference types="cypress" />

describe('UI Automation - Board and List Management', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.wait(3000)
  })

  it('TC01 - should create a board and verify it is created successfully', () => {
    cy.get('[data-cy="create-board"]', { timeout: 15000 })
      .should('be.visible')
      .click()

    cy.get('[data-cy="new-board-input"]', { timeout: 5000 })
      .should('be.visible')
      .clear()
      .type('Test Board')
      .type('{enter}')

    cy.url({ timeout: 15000 }).should('include', '/board/')

    cy.get('[data-cy="board-detail"]', { timeout: 10000 }).should('exist')
  })

  it('TC02 - should add two lists and verify both are visible', () => {
    cy.get('[data-cy="create-board"]', { timeout: 15000 })
      .should('be.visible')
      .click()

    cy.get('[data-cy="new-board-input"]', { timeout: 5000 })
      .should('be.visible')
      .clear()
      .type('Test Board for Lists')
      .type('{enter}')

    cy.url({ timeout: 15000 }).should('include', '/board/')

    cy.get('[data-cy="board-detail"]', { timeout: 10000 }).should('exist')
    cy.wait(5000)

    cy.get('[data-cy="create-list"]', { timeout: 10000 })
      .should('be.visible')
      .click()

    cy.get('[data-cy="add-list-input"]', { timeout: 5000 })
      .should('be.visible')
      .clear()
      .type('To Do')
      .type('{enter}')

    cy.wait(3000)
    cy.get('[data-cy="list-name"]').first().should('have.value', 'To Do')

    // Click outside to hide the input and show the create button again
    cy.get('[data-cy="board-title"]').click()
    cy.wait(1000)

    // Click create list button again for second list
    cy.get('[data-cy="create-list"]', { timeout: 5000 })
      .should('be.visible')
      .click()

    cy.get('[data-cy="add-list-input"]', { timeout: 5000 })
      .should('be.visible')
      .clear()
      .type('Done')
      .type('{enter}')

    cy.wait(3000)
    
    cy.get('[data-cy="list-name"]').first().should('have.value', 'To Do')
    cy.get('[data-cy="list-name"]').eq(1).should('have.value', 'Done')
  })

  it('TC03 - should delete a list and verify it is removed', () => {
    cy.get('[data-cy="create-board"]', { timeout: 15000 })
      .should('be.visible')
      .click()

    cy.get('[data-cy="new-board-input"]', { timeout: 5000 })
      .should('be.visible')
      .clear()
      .type('Test Board for Deletion')
      .type('{enter}')

    cy.url({ timeout: 15000 }).should('include', '/board/')

    cy.get('[data-cy="board-detail"]', { timeout: 10000 }).should('exist')
    cy.wait(5000)

    cy.get('[data-cy="create-list"]', { timeout: 10000 })
      .should('be.visible')
      .click()

    cy.get('[data-cy="add-list-input"]', { timeout: 5000 })
      .should('be.visible')
      .clear()
      .type('List to Delete')
      .type('{enter}')

    cy.wait(3000)
    cy.get('[data-cy="list-name"]').should('have.value', 'List to Delete')

    cy.wait(1000)
    cy.get('[data-cy="list-name"]', { timeout: 5000 })
      .filter((index, el) => el.value === 'List to Delete')
      .closest('[data-cy="list"]')
      .find('[data-cy="list-options"]')
      .should('be.visible')
      .click()

    cy.get('[data-cy="delete-list"]', { timeout: 5000 })
      .should('be.visible')
      .click()

    cy.wait(2000)
    cy.get('[data-cy="list-name"]').should('not.exist')
  })
})