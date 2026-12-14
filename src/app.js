
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: '¡Hola Mundo!',
        proyecto: 'Practica Final DevOps CI/CD',
        estado: 'Aplicacion funcionando correctamente'
    });
});

module.exports = app;
