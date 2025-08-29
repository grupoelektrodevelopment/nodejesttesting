import app from '../src/app.js';
import request from 'supertest';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

// reconstruir __dirname en ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


//comprobar si existe el archivo
test('should have a sample file available for upload', () => {
  const filePath = path.join(__dirname, '../caballo.webp');
  const exists = fs.existsSync(filePath);
  expect(exists).toBe(true);
});


describe('POST /upload', () => {
  test('should upload a file successfully', async () => {
    // Asegúrate de que el archivo exista en esa carpeta
    const filepath = path.join(__dirname, '../caballo.webp');

    const response = await request(app)
      .post('/upload')
      .attach('file', filepath);

    // Verificamos el status
    expect(response.statusCode).toBe(200);

    // El mensaje esperado
    expect(response.body).toHaveProperty('message', 'File uploaded successfully');

    // Como multer devuelve el originalname, chequeamos contra el nombre real del archivo
    expect(response.body).toHaveProperty('filename', 'caballo.webp');
  });
});

