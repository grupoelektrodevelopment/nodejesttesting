import app from '../src/app.js';
import request from 'supertest';


describe('GET /users', () => {
  it('should respond with json containing a list of all users', async () => {
    await request(app)
      .get('/users')
      .set('Accept', 'application/json')
      .expect('Content-Type', /json/)
      .expect(200);
  });
});

