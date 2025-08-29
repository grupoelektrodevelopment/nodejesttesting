import app from '../src/app';
import request from 'supertest';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('GET /ping', () => {
    test('should respond with a 200 status code', async () => {
        const response = await request(app).get('/ping').send()
        //console.log('la respuesta es:', response);
        //codigo de respuesta esperado
        expect(response.statusCode).toBe(200); 
        //respuesta si es un texto o un json
        //expect(response.text).toBe('pong'); //si la respuesta es un texto
        expect(response.body).toBe('pong') //si la respuesta es un texto json
        
        //respuesta si es un arreglo
        //expect(response.body).toEqual([]) //si la respuesta es un array vacio
        //expect(response.body.length).toBeGreaterThan(0); //si la respuesta es una arreglo lleno

        //expect(response.body[0]).toHaveProperty('id'); //si la respuesta del arreglo contiene la propiedad id
        //expect(response.body[0]).toHaveProperty('title'); //si la respuesta del arreglo contiene la propiedad title    
        })
    test('should respond with an array', async () => {
        const response = await request(app).get('/ping1').send();
        expect(response.statusCode).toBe(200); 
        expect(response.body).toBeInstanceOf(Array)
    })
})

describe('POST /ping4', () => {
    test('should respond with a 200 status code', async () => {
        const response = await request(app).post('/ping4')
        .send({ title: 'Test task', description: 'Some description' });
        expect(response.statusCode).toBe(200);
    })    
    //should respond with a content-type of application/json
    test('should have a content-type: application/json in the header', async() => {
        const response = await request(app).post('/ping4')
        .send({ title: 'Test task', description: 'Some description' });
        expect(response.header['content-type']).toContain('application/json');
        //expect(response.headers['content-type']).toEqual(expect.stringContaining('json')) //otra forma
    })
    //should respond with a json object containing the new task with an id
    test('should respond with an task id', async() => {
        const response = await request(app).post('/ping4')
        .send({title:'test task', description:'test description'});
        expect(response.body.id).toBeDefined();
    })
    //when the title and description is mission
    test('should be respond 400 status code', async() => {
        const response = await request(app).post('/ping4').send({});
        expect(response.statusCode).toBe(400);
    })
    //para enviarle multiples argumentos a la prueba
    test('should be respond 400 status code', async() => {
        const fields = [
            {}, 
            { title:'test task'},
            { title:''},
            { description: 'description task'}
        ]
        for(const body of fields) {
            const response = await request(app).post('/ping4').send(body);
            expect(response.statusCode).toBe(400);
        }
    })


})