// app.js
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('¡Hola! Mi primera app en Railway 🚂');
});

app.get('/api/status', (req, res) => {
  res.json({ message: 'API funcionando', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => console.log(`Servidor en puerto ${PORT}`));