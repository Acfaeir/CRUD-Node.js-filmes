const sqlite3 = require("sqlite3").verbose()

// Declarando a instância do banco e cria uma nova conexão (filmes.db)
const db = new sqlite3.Database("./filmes.db",(err)=>{
    // (err) CALLBACK para quando for estabelecida ou der erro
    if(err){
        console.log("Erro ao conectar ao banco", err.message)
    } else{
        console.log("Banco conectado com sucesso")
    }
})

// serialize é um método que força a execução sequencial de comandos antes de inserir dados
db.serialize(()=>{
    db.run(`
    CREATE TABLE IF NOT EXISTS filmes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL,
      diretor TEXT,
      genero TEXT
    )`)
})

module.exports = db