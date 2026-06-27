const express = require('express');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const taskRoutes = require('./src/routes/taskRoutes');
const errorHandler = require('./src/middlewares/errorHandler');

const app = express();

app.use(express.json());

// Swagger
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'TaskFlow API',
      version: '1.0.0',
      description: 'API de Gestión de Tareas Colaborativas — TaskFlow Solutions',
    },
    components: {
      schemas: {
        TaskInput: {
          type: 'object',
          required: ['titulo', 'usuario'],
          properties: {
            titulo: { type: 'string', example: 'Revisar PR de frontend' },
            descripcion: { type: 'string', example: 'Revisar los cambios del equipo de diseño' },
            prioridad: { type: 'string', enum: ['alta', 'media', 'baja'], example: 'alta' },
            estado: { type: 'string', enum: ['pendiente', 'en_progreso', 'completada'], example: 'pendiente' },
            usuario: { type: 'string', example: 'jean' },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Rutas
app.use('/api/tasks', taskRoutes);

// Ruta raíz
app.get('/', (req, res) => {
  res.json({ message: 'TaskFlow API v1.0.0 — Docs en /api-docs' });
});

// Manejo de errores centralizado
app.use(errorHandler);

module.exports = app;
