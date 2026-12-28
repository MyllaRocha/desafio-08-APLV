require('dotenv').config();

const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
  res.header('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});

app.post('/api/chat', async (req, res) => {
  try {
    const { default: handler } = await import('./api/chat.js');
    await handler(req, res);
  } catch (error) {
    console.error('Erro no servidor:', error);
    res.status(500).json({
      error: 'Erro ao conectar com o assistente virtual.'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor da IA ativo em http://localhost:${PORT}`);
});