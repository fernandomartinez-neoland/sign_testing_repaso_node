import request from "supertest";
import app from "./index.js";

test('probemos el login clave malo', async () => {
    const response = await request(app).post('/login').send({
        email: 'fer@example.com',
        password: '123456'
    });
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('message');
})

test('probemos el login bien', async () => {
    const response = await request(app).post('/login').send({
        email: 'fer@example.com',
        password: '123'
    });
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('token');
})

test('probemos el login email malo', async () => {
    const response = await request(app).post('/login').send({
        email: 'fer3@example.com',
        password: '123'
    });
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('message');
})