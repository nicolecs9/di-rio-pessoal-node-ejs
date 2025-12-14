const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Configuração do EJS como view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Arquivos estáticos (CSS, imagens)
app.use(express.static(path.join(__dirname, 'public')));

// Middleware para ler dados de formulários (POST)
app.use(express.urlencoded({ extended: true }));

const entradasDiario = [
    { titulo: 'Primeiro dia de aula', texto: 'Hoje comecei o curso de Programação...', data: '2025-03-01' },
    {
        titulo: 'Estudando Node.js', texto: 'Aprendi o básico de Express e EJS.',
        data: '2025-03-05'
    }
];

app.get('/', (req, res) => {
    res.render('index', {
        tituloPagina: 'Meu Diário Pessoal',
        entradas: entradasDiario
    });
});

app.get('/nova', (req, res) => {
    res.render('nova');
});

app.post('/nova', (req, res) => {
    const { titulo, texto } = req.body;
    const hoje = new Date().toISOString().slice(0, 10);
    entradasDiario.push({ titulo, texto, data: hoje });
    res.redirect('/');
});


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});