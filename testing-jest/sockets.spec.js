import Client from "socket.io-client";
import  { server, io } from '../src/index.js';

let clientsocket;

beforeAll((done) => {
    server.listen(() => {
        clientsocket = Client(`http://localhost:${server.address().port}`)
        clientsocket.on('connect', done);
    })
});

afterAll((done) => {
    if(clientsocket) clientsocket.close();
    io.close();    
    server.close(done);
})

test(`recive response afther send message`, (done) => {
    clientsocket.emit('message', 'hola');

    clientsocket.on('response', (msg) => {
        expect(msg).toBe('Recibido hola');
        done();
    })
})
test(`recive response afther sned message`, (done) => {
    clientsocket.emit('message1', 'hola1');

    clientsocket.on('response1', (data) => {
        expect(data).toBe('Recibido hola1');
        done();
    })
}) 