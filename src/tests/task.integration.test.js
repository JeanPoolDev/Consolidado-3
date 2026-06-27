const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../../app');

const MONGO_TEST_URI = 'mongodb://localhost:27017/taskflow_test';

beforeAll(async () => {
  await mongoose.connect(MONGO_TEST_URI);
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

afterEach(async () => {
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    await collections[key].deleteMany({});
  }
});

describe('POST /api/tasks', () => {
  it('debe crear una tarea y retornar 201', async () => {
    const res = await request(app).post('/api/tasks').send({
      titulo: 'Implementar login',
      descripcion: 'Agregar autenticación JWT',
      prioridad: 'alta',
      estado: 'pendiente',
      usuario: 'jean',
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.titulo).toBe('Implementar login');
    expect(res.body.data.usuario).toBe('jean');
  });

  it('debe retornar 400 si falta el título', async () => {
    const res = await request(app).post('/api/tasks').send({ usuario: 'jean' });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('debe retornar 400 si falta el usuario', async () => {
    const res = await request(app).post('/api/tasks').send({ titulo: 'Sin usuario' });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });
});

describe('GET /api/tasks', () => {
  beforeEach(async () => {
    await request(app).post('/api/tasks').send({ titulo: 'Tarea 1', usuario: 'jean', estado: 'pendiente', prioridad: 'alta' });
    await request(app).post('/api/tasks').send({ titulo: 'Tarea 2', usuario: 'maria', estado: 'completada', prioridad: 'baja' });
  });

  it('debe retornar 200 con todas las tareas', async () => {
    const res = await request(app).get('/api/tasks');

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.count).toBe(2);
  });

  it('debe filtrar por usuario', async () => {
    const res = await request(app).get('/api/tasks?usuario=jean');

    expect(res.statusCode).toBe(200);
    expect(res.body.count).toBe(1);
    expect(res.body.data[0].usuario).toBe('jean');
  });

  it('debe filtrar por estado', async () => {
    const res = await request(app).get('/api/tasks?estado=completada');

    expect(res.statusCode).toBe(200);
    expect(res.body.count).toBe(1);
    expect(res.body.data[0].estado).toBe('completada');
  });

  it('debe filtrar por prioridad', async () => {
    const res = await request(app).get('/api/tasks?prioridad=alta');

    expect(res.statusCode).toBe(200);
    expect(res.body.count).toBe(1);
    expect(res.body.data[0].prioridad).toBe('alta');
  });
});

describe('GET /api/tasks/:id', () => {
  it('debe retornar 200 con la tarea correcta', async () => {
    const created = await request(app).post('/api/tasks').send({ titulo: 'Tarea por ID', usuario: 'jean' });
    const id = created.body.data._id;

    const res = await request(app).get(`/api/tasks/${id}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.data._id).toBe(id);
  });

  it('debe retornar 404 si la tarea no existe', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app).get(`/api/tasks/${fakeId}`);

    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  it('debe retornar 400 si el ID es inválido', async () => {
    const res = await request(app).get('/api/tasks/id-invalido');

    expect(res.statusCode).toBe(400);
  });
});

describe('PUT /api/tasks/:id', () => {
  it('debe actualizar la tarea y retornar 200', async () => {
    const created = await request(app).post('/api/tasks').send({ titulo: 'Original', usuario: 'jean' });
    const id = created.body.data._id;

    const res = await request(app).put(`/api/tasks/${id}`).send({ estado: 'completada', titulo: 'Actualizada' });

    expect(res.statusCode).toBe(200);
    expect(res.body.data.estado).toBe('completada');
    expect(res.body.data.titulo).toBe('Actualizada');
  });

  it('debe retornar 404 si la tarea no existe', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app).put(`/api/tasks/${fakeId}`).send({ titulo: 'X' });

    expect(res.statusCode).toBe(404);
  });
});

describe('DELETE /api/tasks/:id', () => {
  it('debe eliminar la tarea y retornar 204', async () => {
    const created = await request(app).post('/api/tasks').send({ titulo: 'Para eliminar', usuario: 'jean' });
    const id = created.body.data._id;

    const res = await request(app).delete(`/api/tasks/${id}`);

    expect(res.statusCode).toBe(204);
  });

  it('debe retornar 404 si la tarea no existe', async () => {
    const fakeId = new mongoose.Types.ObjectId();
    const res = await request(app).delete(`/api/tasks/${fakeId}`);

    expect(res.statusCode).toBe(404);
  });
});
