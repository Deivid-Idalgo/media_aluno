const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();

app.use(express.json());

app.use(cors());

const PORT = process.env.PORT || 3000;

function notaValida(nota) {
  if (nota === undefined || nota === null || nota === '') return false;

  const n = Number(nota);
  return !isNaN(n) && n >= 0 && n <= 10;
}

app.post('/cadNotas', (req, res) => {

  const { nome, nota1, nota2, nota3, nota4, media } = req.body;

  if (!nome) {
    return res.status(400).json({ error: 'O nome está em branco' });
  }

  if (![nota1, nota2, nota3, nota4].every(notaValida)) {
    return res.status(400).json({ error: 'Preencha as 4 notas com valores de 0 a 10' });
  }

  if (!notaValida(media)) {
    return res.status(400).json({ error: 'A média não foi enviada' });
  }

  const sql = 'INSERT INTO alunos (nome, nota1, nota2, nota3, nota4, media) VALUES (?, ?, ?, ?, ?, ?)';

  db.query(sql, [nome, nota1, nota2, nota3, nota4, media], (err, result) => {

    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ error: 'Aluno já está cadastrado' });
      }
      return res.status(500).json({ error: err.message });
    }

    res.status(201).json({ message: 'Notas cadastradas com sucesso', id: result.insertId });
  });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
