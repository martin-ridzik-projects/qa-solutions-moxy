describe('SauceDemo - Happy Path E2E Tests', () => {

  beforeEach(() => {
    // Prihlásenie pred každým testom
    cy.visit('https://www.saucedemo.com');
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
  });

  // TC01: LOGIN
  it('TC01 - Successful Login', () => {
    cy.url().should('include', '/inventory.html');
  });

  // TC02: PRODUCT DETAIL
  it('TC02 - Open detail of product', () => {
    cy.contains('[data-test="inventory-item-name"]', 'Sauce Labs Backpack').click();
    cy.get('[data-test="inventory-item-name"]').should('have.text', 'Sauce Labs Backpack');
  });

  // TC03: SHOPPING CART
  it('TC03 - Add product into cart and verify', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1');
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="inventory-item-name"]').should('have.text', 'Sauce Labs Backpack');
  }); 

  // TC04: CHECKOUT
  it('TC04 - Item checkout', () => {
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    cy.get('[data-test="shopping-cart-link"]').click();
    cy.get('[data-test="checkout"]').click();
    
    cy.get('[data-test="firstName"]').type('Martin');
    cy.get('[data-test="lastName"]').type('Tester');
    cy.get('[data-test="postalCode"]').type('12345');
    cy.get('[data-test="continue"]').click();
    
    cy.get('[data-test="finish"]').click();
    cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!');
  });

});