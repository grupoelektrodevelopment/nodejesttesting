import app from '../src/app.js';
import request from 'supertest';


describe('make a query en route /search', () => {
    test('query of ruteo two params', async () => {
        const response = await request(app).get('/search')
        .query({ name:'alice', age:25})
        //.set('Accpet', 'application/json');
        .set('X-Forwarded-For', '192.168.0.100');

        expect(response.statusCode).toBe(200);
        expect(response.body.data).toEqual({
            name:'alice', age: 25
        })
    })
    //probar peticion con ip
    it("Debe permitir acceso si la IP está en la lista", async () => {
        const res = await request(app)
      .get("/users")
      .set("X-Forwarded-For", "192.168.0.100"); // IP permitida

    expect(res.statusCode).toBe(200); // o el código esperado de tu ruta
  });
})