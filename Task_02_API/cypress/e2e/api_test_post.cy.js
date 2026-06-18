describe('Moxymind TC2 - POST', () => {
  const limit = 500; 

  beforeEach(() => {
    cy.fixture('user').as('userData');
  });

  it('TC02 - POST - Create User', function() {
    cy.request({
      method: 'POST',
      url: 'https://reqres.in/api/users',
      headers: {
        'x-api-key': 'free_user_3FGqgXaL12feArbM8bhiALSvgSM'
      },
      body: this.userData
    }).then((response) => {
      // 1. Assert HTTP code
      expect(response.status).to.eq(201);

      // 2. Assert ID and timestamp
      expect(response.body).to.have.property('id');
      expect(response.body).to.have.property('createdAt');

      // 3. Assert response time < limit
      expect(response.duration).to.be.lessThan(limit);
    });
  });
});
