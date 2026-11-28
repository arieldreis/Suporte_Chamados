import dotenv from 'dotenv';
import express from 'express';
import mysql from 'mysql2/promise';
import path from 'node:path';
import { fileURLToPath } from 'node:url';


const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: fileURLToPath(new URL('../Suporte_Chamados/.env.example', import.meta.url))});

const banco = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function validar(dados) {
    const titulo = typeof dados?.titulo === 'string' ? dados.titulo.trim() : '';
    const setor = typeof dados?.setor === 'string' ? dados.setor.trim() : '';
    const prioridade = dados?.prioridade;

    if (!titulo || titulo.length > 100 || !setor || setor.length > 60) {
        return null;
    }

    if (!['baixa', 'media', 'alta'].includes(prioridade)) {
        return null;
    }

    return { titulo, setor, prioridade };
}

function validarId(valor) {
    const id = Number(valor);
    return /^[0-9]+$/.test(valor) && id > 0 && id <= 4294967295 ? id : null;
}

function rota(funcao) {
    return (req, res, next) => {
        Promise.resolve().then(() => funcao(req, res)).catch(next);
    };
}

app.get('/api/chamados', rota(async (req, res) => {
    const [linhas] = await banco.execute(
        'SELECT id, titulo, setor, prioridade FROM chamados ORDER BY id DESC'
    );
    res.json(linhas);
}));

app.post('/api/chamados', rota(async (req, res) => {
    const dados = validar(req.body);
    
    if (!dados) {
        return res.status(400).json({ erro: 'Dados inválidos.' });
    }
    
    const [resultado] = await banco.execute(
        'INSERT INTO chamados (titulo, setor, prioridade) VALUES (?, ?, ?)',
        [dados.titulo, dados.setor, dados.prioridade]
    );
    
    // Certifique-se de retornar uma resposta após o INSERT, por exemplo:
    // res.status(201).json({ id: resultado.insertId, ...dados });
}));

app.put('/api/chamados/:id', rota(async (req, res) => {
    const id = validarId(req.params.id);
    const dados = validar(req.body);
    
    if (!id || !dados) {
        return res.status(400).json({ erro: 'ID ou dados inválidos.' });
    }
    
    const [resultado] = await banco.execute(
        'UPDATE chamados SET titulo = ?, setor = ?, prioridade = ? WHERE id = ?',
        [dados.titulo, dados.setor, dados.prioridade, id]
    );
    
    if (!resultado.affectedRows) {
        return res.status(404).json({ erro: 'Chamado não encontrado.' });
    }
    
    res.json({ id, ...dados });
}));

app.delete('/api/chamados/:id', rota(async (req, res) => {
    const id = validarId(req.params.id);
    
    if (!id) {
        return res.status(400).json({ erro: 'ID inválido.' });
    }
    
    const [resultado] = await banco.execute(
        'DELETE FROM chamados WHERE id = ?', 
        [id]
    );
    
    if (!resultado.affectedRows) {
        return res.status(404).json({ erro: 'Chamado não encontrado.' });
    }
    
    res.json({ id });
}));

app.use((erro, req, res, next) => {
    if (erro.type === 'entity.parse.failed') {
        return res.status(400).json({ erro: 'JSON inválido.' });
    }
    
    console.error(erro);
    res.status(500).json({ erro: 'Falha ao processar a requisição.' });
});

const porta = process.env.PORT || 3000;

app.listen(porta, () => {
    console.log('Servidor na porta ' + porta);
});