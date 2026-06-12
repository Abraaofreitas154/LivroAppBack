const express = require('express');
const cors = require('cors');
const livroRoutes = require('./routes/livroRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensagem: 'API de Livros funcionando! Acesse /livros' });
});

app.use('/livros', livroRoutes);

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
