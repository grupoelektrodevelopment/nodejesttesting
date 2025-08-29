import http from 'http';
import { Server } from 'socket.io';
import appmodule from './app.js';

const port = 3000;

const server = http.createServer(appmodule);
const io = new Server(server);




io.on('connection', (socket) => {
    console.log('usuario conectado', socket.id);

    socket.on('message', (data) => {
        console.log('el dato 1',data)
        socket.emit('response', `Recibido ${data}`);
    })
    socket.on('message1', (data) => {
        console.log('el dato 2',data)
        socket.emit('response1', `Recibido ${data}`);
    })
})

server.listen(port, 
    console.log('server on port', 3000)
)

export { server, io };