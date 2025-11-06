const express = require('express')

//Carrega o modulo local (./database)
const db = require('./database')
const { error } = require('console')

const app = express()

app.use(express.json()) // transaforma o corpo JSON de requisições em req.body

// Adicionar um filme

app.post("/filmes", (req, res) =>{
    // Extrai os dados da requisição
    const { titulo, diretor, genero} = req.body


if(!titulo){ // Se o campo não estiver preenchido retorna um error
    return res.status(400).json({error: "O Titulo é obrigatório"})
}
// Comando SQL, os ?, ?, ? serão preenchido com os valores declarado
const query = `INSERT INTO filmes (titulo, diretor, genero) VALUES (?, ?, ?)`
// Executa o comando SQL no banco
db.run(query, [titulo, diretor, genero], function(err){
    if(err){
        return res.status(500).json({ erro: err.message})
    }
    res.status(201).json({id: this.lastID, titulo, diretor, genero})
})
})

app.get('/filmes', (req, res) => {
    // Executa um SELECT que pega todos os registros da tabela
  db.all('SELECT * FROM filmes', [], (err, rows) => {
    if (err) {
        // Retorna erro
      return res.status(500).json({ erro: err.message })
    }
    res.json(rows)
  })
})

// 🔹 READ (um filme específico)
app.get('/filmes/:id', (req, res) => {
    // Pega o parâmetro :id na URL
  const { id } = req.params
  // Realiza uma única busca pelo ID
  db.get('SELECT * FROM filmes WHERE id = ?', [id], (err, row) => {
    if (err) {
      return res.status(500).json({ erro: err.message })
    }
    if (!row) {
      return res.status(404).json({ erro: 'Filme não encontrado.' })
    }
    res.json(row);
  })
})

// 🔹 UPDATE - Atualizar um filme
app.put('/filmes/:id', (req, res) => {
  const { id } = req.params;
  const { titulo, diretor, genero } = req.body

  const query = `
    UPDATE filmes
    SET titulo = ?, diretor = ?, genero = ?
    WHERE id = ?
  `;

  db.run(query, [titulo, diretor, ano, genero, id], function (err) {
    if (err) {
      return res.status(500).json({ erro: err.message })
    }
    
    if (this.changes === 0) {
      return res.status(404).json({ erro: 'Filme não encontrado.' })
    }
    res.json({ mensagem: 'Filme atualizado com sucesso.' })
  })
})

// 🔹 DELETE - Remover filme
app.delete('/filmes/:id', (req, res) => {
  const { id } = req.params
  db.run('DELETE FROM filmes WHERE id = ?', [id], function (err) {
    if (err) {
      return res.status(500).json({ erro: err.message })
    }
    // Se não removeu nada, o ID não existe
    if (this.changes === 0) {
      return res.status(404).json({ erro: 'Filme não encontrado.' })
    }
    res.json({ mensagem: 'Filme removido com sucesso.' })
  });
});

// 🔹 Iniciar servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});