# 📚 Backend — API de Livros

API REST para cadastro de livros (CRUD). Dados armazenados em memória, sem banco de dados.

## Requisitos

- Node.js instalado

## Instalação

```bash
npm install
```

## Executar

```bash
npm start
```

Servidor disponível em: `http://localhost:3000`

## Rotas

| Método   | Rota          | Descrição        | Body (JSON)                     |
|----------|---------------|------------------|----------------------------------|
| GET      | /livros       | Lista todos      | —                                 |
| POST     | /livros       | Cria livro       | `{ "titulo", "autor", "ano" }`   |
| PUT      | /livros/:id   | Edita livro      | `{ "titulo", "autor", "ano" }`   |
| DELETE   | /livros/:id   | Remove livro     | —                                 |

## Estrutura

```
backend-livros/
├── server.js
├── routes/livroRoutes.js
├── controllers/livroController.js
└── models/livroModel.js
```
