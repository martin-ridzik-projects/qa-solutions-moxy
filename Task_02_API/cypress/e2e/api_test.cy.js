describe('Moxymind Technical Task #2', () => {
  it('TC01 - GET - List Users', () => {
    cy.request({
      method: 'GET',
      url: 'https://reqres.in/api/users?page=2',
      headers: {
        'x-api-key': 'free_user_3FGqgXaL12feArbM8bhiALSvgSM' 
      }
    }).then((response) => {
      // 1. Assert status
      expect(response.status).to.eq(200);

      // 2. Assert specific data
      expect(response.body.total).to.eq(12);
      expect(response.body.data[0].last_name).to.eq('Lawson');
      expect(response.body.data[1].last_name).to.eq('Ferguson');

      // 3. Count received users vs total
      expect(response.body.data.length).to.be.lessThan(response.body.total);

      // 4. Data types & Schema (Bonus)
      expect(response.body.total).to.be.a('number');
      expect(response.body.data).to.be.an('array');
      expect(response.body).to.have.property('data');
    });
  });
});