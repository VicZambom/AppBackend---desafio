const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const MONGO_URI = 'mongodb+srv://vickgzambom_db_user:PBjSlZXr3MB0BCqC@desafio03.ysmufbp.mongodb.net/?appName=Desafio03'; 

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Banco de Dados Conectado!'))
  .catch(err => console.error('❌ Erro de conexão:', err));

const Tarefa = mongoose.model('Tarefa', new mongoose.Schema({
  titulo: { type: String, required: true },
  status: { type: String, default: 'Pendente' },
  criadoEm: { type: Date, default: Date.now },
}));

app.get('/tarefas', async (req, res) => {
  try {
    const tarefas = await Tarefa.find().sort({ criadoEm: -1 });
    res.json(tarefas);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/tarefas', async (req, res) => {
  try {
    const novaTarefa = await Tarefa.create(req.body);
    res.status(201).json(novaTarefa);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.put('/tarefas/:id', async (req, res) => {
  try {
    const tarefaAtualizada = await Tarefa.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(tarefaAtualizada);
  } catch (err) { res.status(400).json({ error: err.message }); }
});

app.delete('/tarefas/:id', async (req, res) => {
  try {
    await Tarefa.findByIdAndDelete(req.params.id);
    res.json({ message: 'Tarefa removida com sucesso!' });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Backend rodando na porta ${PORT}`));