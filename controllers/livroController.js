const livros = require('../models/livroModel');

// GET /livros
exports.listar = (req, res) => {
  res.json(livros);
};

// POST /livros
exports.criar = (req, res) => {
  const { titulo, autor, ano } = req.body;

  if (!titulo || !autor || !ano) {
    return res.status(400).json({ mensagem: 'titulo, autor e ano são obrigatórios' });
  }

  const novoLivro = {
    id: Date.now(),
    titulo,
    autor,
    ano,
  };

  livros.push(novoLivro);
  res.status(201).json(novoLivro);
};

// PUT /livros/:id
exports.editar = (req, res) => {
  const { id } = req.params;
  const { titulo, autor, ano } = req.body;

  const livro = livros.find((l) => l.id == id);

  if (!livro) {
    return res.status(404).json({ mensagem: 'Livro não encontrado' });
  }

  if (titulo) livro.titulo = titulo;
  if (autor) livro.autor = autor;
  if (ano) livro.ano = ano;

  res.json(livro);
};

// DELETE /livros/:id
exports.excluir = (req, res) => {
  const { id } = req.params;
  const index = livros.findIndex((l) => l.id == id);

  if (index === -1) {
    return res.status(404).json({ mensagem: 'Livro não encontrado' });
  }

  livros.splice(index, 1);
  res.json({ mensagem: 'Livro removido com sucesso' });
};
