describe('Portfolio app E2E', () => {
    beforeEach(() => {
        cy.visit('/')
    })

    it('loads the home page with the navbar', () => {
        cy.get('nav').should('be.visible')
        cy.contains('a', 'Home').should('be.visible')
        cy.contains('a', 'Sign In').should('be.visible')
        cy.screenshot('1-home-page')
    })

    it('navigates through all the main pages', () => {
        cy.contains('a', 'About Me').click()
        cy.url().should('include', '/about')
        cy.contains('h1', 'About Me').should('be.visible')

        cy.contains('a', 'Projects').click()
        cy.url().should('include', '/projects')

        cy.contains('a', 'Education').click()
        cy.url().should('include', '/education')

        cy.contains('a', 'Services').click()
        cy.url().should('include', '/services')

        cy.contains('a', 'Contact').click()
        cy.url().should('include', '/contact')
        cy.contains('h1', 'Contact Me').should('be.visible')
        cy.screenshot('2-navigation')
    })

    it('submits the contact form successfully', () => {
        // Stub the API so the test does not add junk to your real database
        cy.intercept('POST', '**/api/contacts', {
            statusCode: 200,
            headers: { 'access-control-allow-origin': '*' },
            body: { message: 'Saved' },
        }).as('createContact')

        cy.visit('/contact')
        cy.get('#firstname').type('Jane')
        cy.get('#lastname').type('Doe')
        cy.get('#phone').type('4165551234')
        cy.get('#email').type('jane@example.com')
        cy.get('#message').type('Hello, this is an E2E test message.')
        cy.screenshot('3-contact-form-filled')

        const alertStub = cy.stub()
        cy.on('window:alert', alertStub)

        cy.contains('button', 'Send Message').click()
        cy.wait('@createContact')
            .its('request.body')
            .should('include', { firstname: 'Jane', email: 'jane@example.com' })
        cy.wrap(alertStub).should('have.been.calledWith', 'Thank you for contacting me!')
        cy.url().should('eq', Cypress.config('baseUrl') + '/')
    })

    it('shows an error when sign in fails', () => {
        cy.intercept('POST', '**/auth/signin', {
            statusCode: 200,
            headers: { 'access-control-allow-origin': '*' },
            body: { error: 'Email and password do not match.' },
        }).as('signin')

        cy.contains('a', 'Sign In').click()
        cy.url().should('include', '/signin')
        cy.get('input[name="email"]').type('wrong@example.com')
        cy.get('input[name="password"]').type('wrongpassword')
        cy.contains('button', 'Sign In').click()
        cy.wait('@signin')
        cy.contains('Email and password do not match.').should('be.visible')
        cy.screenshot('4-signin-error')
    })
})
