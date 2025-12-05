const express = require('express');
const path = require('path'); // Importa o módulo 'path' para manipulação de caminhos de arquivos
const app = express();

const rota = express.Router();

rota.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "/pages/home.html"));
});

rota.get("/contato", (req, res) => {
    res.sendFile(path.join(__dirname, "/pages/contato.html"));
});

app.use(rota);

app.listen(3333, ()=>{
    console.log("Servidor no ar!");
});