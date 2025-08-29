import express from 'express';
import { sumar, multiplicar } from './functionsapp.js'
import { v4 } from 'uuid';
import multer from 'multer';
import path from 'path';
import cors from 'cors'; 

const app = express();


app.use(express.json())
app.set('trust proxy', true);

const storageimagebackground = multer.diskStorage({
    destination: path.join('./src/public/imagebackground'),
    filename: (req, file, cb, filename)=> {
        cb(null, v4() + path.extname(file.originalname));
    }
});
var uploadimagebackground = multer({
    storage: storageimagebackground
});

const allowedIPs = [
    '192.168.0.100', '127.0.0.1', '::1', '192.168.0.104', '192.168.0.103', '192.168.0.107','192.168.0.109',
    'http://localhost:4200',
    'localhost'  // También incluimos "localhost" por si es necesario
  ];

  // Middleware para filtrar por IP y CORS
  const corsOptions = {
    origin: (origin, callback) => {
      
  
      // Si no hay origin (por ejemplo, desde el backend), se acepta
      if (!origin) {
        return callback(null, true);
      }
  
      
      if (allowedIPs.includes(origin)) {
        
        //console.log('ip incluida', origin)
        return callback(null, true);
        
      } else {
        console.log('la ip no esta incluida', origin)
      }
  
      return callback(new Error('Not allowed by CORS'), false);
    },
    methods: ["GET", "POST", "PUT", "DELETE"]
  };
  
  app.use(cors(corsOptions));
  
//middleware rutas
  app.use((req, res, next) => {
    let ip = req.ip || req.connection.remoteAddress;
  
    // Si la IP está en formato IPv6, extraemos la dirección IPv4
    if (ip.startsWith('::ffff:')) {
      ip = ip.slice(7); // Eliminar "::ffff:" y quedarnos solo con la IP real
    }
  
    if (allowedIPs.includes(ip)) {
      next();
    } else {
      console.log('Acceso denegado desde IP:', ip);
      res.destroy(); // Cierra la conexión abruptamente sin enviar nada

      //res.status(403).send("Access denied");
    }
  });

app.post('/upload', uploadimagebackground.single('file'), (req, res) => {
    console.log(req.file)
    if(!req.file) {
        return res.status(400).json({ message:'noFileupload'});
    }
    console.log('el archivo subio correctamente')
    res.status(200).json({
        message: 'File uploaded successfully',
        filename: req.file.originalname
    })
})


app.get('/ping', (req, res) => {
    console.log('ruta 1')
    res.json('pong');
})

app.get('/ping1', (req, res) => {
    console.log('ruta 2')
    res.json([]);
})

app.post('/ping4', (req, res) => {
    const { title, description } = req.body;
    if(!title || !description) return res.status(400).send("Bard request");
    const id = 'dsoaidjasodjadoiaj';    
    const data = {
        id:v4(),
        title:title,
        description:description
    }
    console.log('ruta 3', data.id)
    res.json(data);
})

app.get('/ping5', (req, res) => {
    console.log('ruta 4')
    const result = sumar(3,2);    
    res.json(result);
})

app.get('/ping6', (req, res) => {
    console.log('ruta 4')
    const result = multiplicar(3,2);    
    res.json(result);
})

app.get('/ping7', (req, res) => {
    console.log('ruta 5')
    if(req.params.id === 'U0001') {
        return res.json('User U0001 Found');
    }
    return res.status(404).json('user not found');
})

app.get('/users', (req, res) => {
        res.json([{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]);
})

app.get("/search", (req, res) => {
  const { name, age } = req.query;

  if (!name || !age) {
    return res.status(400).json({ error: "Faltan parámetros" });
  }

  return res.json({
    success: true,
    data: { name:name, age: Number(age) }
  });
});

export default app