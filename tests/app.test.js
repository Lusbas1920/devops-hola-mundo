
const request = require('supertest');
const app = require('../src/app');

describe('Pruebas de la aplicacion Hola Mundo', () => {

    test('Debe responder con estado 200', async () => {
        const response = await request(app).get('/');

        expect(response.statusCode).toBe(200);
    });

    test('Debe mostrar el mensaje Hola Mundo', async () => {
        const response = await request(app).get('/');

        expect(response.body.mensaje).toBe('¡Hola Mundo!');
    });

});
