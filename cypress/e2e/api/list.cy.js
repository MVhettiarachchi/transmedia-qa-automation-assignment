/// <reference types="cypress" />

describe('API Automation - List Endpoints', () => {
  const apiUrl = Cypress.env('apiUrl')

  it('TC04 - POST /lists - should add a new list and verify response', () => {
    cy.request({
      method: 'POST',
      url: `${apiUrl}/lists`,
      body: {
        name: 'API Test List',
        boardId: 1,
      },
      headers: {
        'Content-Type': 'application/json',
      },
    }).then((response) => {
      expect(response.status).to.equal(201)
      expect(response.body).to.have.property('name', 'API Test List')
      expect(response.body).to.have.property('id')
      expect(response.body.id).to.be.a('number')
      expect(response.body).to.have.property('boardId', 1)
    })
  })

  it('TC05 - DELETE /lists/:id - should delete the newly created list', () => {
    cy.request({
      method: 'POST',
      url: `${apiUrl}/lists`,
      body: {
        name: 'List To Delete',
        boardId: 1,
      },
      headers: {
        'Content-Type': 'application/json',
      },
    }).then((postResponse) => {
      expect(postResponse.status).to.equal(201)
      const listId = postResponse.body.id
      expect(listId).to.be.a('number')

      cy.request({
        method: 'DELETE',
        url: `${apiUrl}/lists/${listId}`,
      }).then((deleteResponse) => {
        expect(deleteResponse.status).to.be.oneOf([200, 204])
      })
    })
  })
})