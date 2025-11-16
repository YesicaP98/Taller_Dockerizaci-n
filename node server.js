const express = require('express');
const app = express();

const isAuthenticated = true;

app.get('/', (req, res) => {
  res.set('Content-Type', 'text/plain; charset=utf-8');
  res.send('Servidor web en ejecución');
});

app.get('/protegida', (req, res) => {
  if (isAuthenticated) {
    res.set('Content-Type', 'text/plain; charset=utf-8');
    res.send('Acceso permitido');
  } else {
    res.status(401).set('Content-Type', 'text/plain; charset=utf-8');
    res.send('No autenticado');
  }
});

app.listen(3000, () => {
  console.log('Servidor web en ejecución');
});
