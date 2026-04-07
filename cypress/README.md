# Cypress QA Automation Tests

This directory contains Cypress automation tests for the Transmedia QA assignment.

## Test Structure

```
cypress/
├── e2e/
│   ├── ui/board.cy.js       # UI Tests (TC01-TC03)
│   └── api/list.cy.js       # API Tests (TC04-TC05)
├── support/
│   ├── commands.js          # Custom reusable commands
│   └── e2e.js               # Global setup
├── fixtures/
│   └── listData.json        # Test data
└── cypress.config.js        # Cypress configuration
```

## Running Tests

```bash
# Install dependencies
npm install

# Run all tests headless
npm run cy:run

# Open Cypress GUI
npm run cy:open

# Run only UI tests
npm run cy:run:ui

# Run only API tests
npm run cy:run:api
```

## Test Cases

- **TC01**: Create a board by entering name and pressing Enter
- **TC02**: Add two lists and verify both are created
- **TC03**: Delete a list and verify removal
- **TC04**: POST /lists - Add a new list
- **TC05**: DELETE /lists/:id - Delete the created list