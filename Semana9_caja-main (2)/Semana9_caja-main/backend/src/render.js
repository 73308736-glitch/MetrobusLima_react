import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import app from './server.js';

const currentDir = path.dirname(fileURLToPath(import.meta.url));
const frontendDist = path.resolve(currentDir, '../../frontend/dist');
const indexFile = path.join(frontendDist, 'index.html');

app.use(express.static(frontendDist));

// React Router: entrega index.html para las rutas del frontend,
// sin interferir con los endpoints /api del backend.
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api/')) {
    return res.sendFile(indexFile, (error) => {
      if (error) next(error);
    });
  }
  next();
});

const port = Number(process.env.PORT) || 10000;
app.listen(port, '0.0.0.0', () => {
  console.log(`MetroBus Lima disponible en el puerto ${port}`);
});
