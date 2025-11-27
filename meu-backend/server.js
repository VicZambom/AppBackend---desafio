const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Libera acesso para o Front-end
app.use(express.json()); // Permite receber JSON no corpo das requisições

// 1. Configuração do Banco de Dados (SQLite)
const db = new sqlite3.Database('./database.db', (err) => {
    if (err) {
        console.error('Erro ao conectar ao SQLite:', err.message);
    } else {
        console.log('Conectado ao banco de dados SQLite.');
    }
});

// Cria a tabela 'tarefas'
db.run(`CREATE TABLE IF NOT EXISTS tarefas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT,
    concluida INTEGER DEFAULT 0
)`);

// --- ROTAS DA API ---

// Rota 1: Pegar todas as tarefas (GET)
app.get('/tarefas', (req, res) => {
    const sql = 'SELECT * FROM tarefas';
    db.all(sql, [], (err, rows) => {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        res.json({ data: rows });
    });
});

// Rota 2: Criar uma nova tarefa (POST)
app.post('/tarefas', (req, res) => {
    const { titulo } = req.body;
    const sql = 'INSERT INTO tarefas (titulo) VALUES (?)';
    
    db.run(sql, [titulo], function(err) {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        res.json({ 
            message: 'Tarefa criada com sucesso', 
            id: this.lastID,
            titulo: titulo 
        });
    });
});

// Rota 3: Deletar uma tarefa (DELETE)
app.delete('/tarefas/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM tarefas WHERE id = ?';
    
    db.run(sql, id, function(err) {
        if (err) {
            return res.status(400).json({ error: err.message });
        }
        res.json({ message: 'Tarefa deletada', changes: this.changes });
    });
});

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});