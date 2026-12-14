
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.status(200).json({
        mensaje: '¡Hola Mundo!',
        proyecto: 'Practica Final DevOps CI/CD',
        estado: 'Aplicacion funcionando correctamente'
    });
});

if (require.main === module) {
    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Servidor ejecutándose en puerto ${PORT}`);
    });
}

module.exports = app;

