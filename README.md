# TaskFlow API

API RESTful de Gestión de Tareas Colaborativas — **TaskFlow Solutions**

**Stack:** Node.js · Express.js · MongoDB (Mongoose) · Jest · Swagger

---

## Instalación

```bash
cd taskflow-api
npm install
```

Crea el archivo `.env` (ya incluido) con:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/taskflow
NODE_ENV=development
```

## Ejecución

```bash
# Producción
npm start

# Desarrollo (hot-reload)
npm run dev
```

El servidor inicia en `http://localhost:3000`.  
Documentación Swagger: `http://localhost:3000/api-docs`

---

## Endpoints

| Método | Ruta             | Descripción                           |
|--------|------------------|---------------------------------------|
| POST   | /api/tasks       | Crear una nueva tarea                 |
| GET    | /api/tasks       | Listar tareas (filtros opcionales)    |
| GET    | /api/tasks/:id   | Obtener una tarea por ID              |
| PUT    | /api/tasks/:id   | Actualizar una tarea                  |
| DELETE | /api/tasks/:id   | Eliminar una tarea                    |

### Filtros disponibles (query params)

```
GET /api/tasks?usuario=jean&estado=pendiente&prioridad=alta
```

---

## Modelo de Datos

| Campo       | Tipo   | Requerido | Valores válidos                        |
|-------------|--------|-----------|----------------------------------------|
| titulo      | String | Sí        | —                                      |
| descripcion | String | No        | —                                      |
| prioridad   | String | No        | `alta`, `media`, `baja`                |
| estado      | String | No        | `pendiente`, `en_progreso`, `completada` |
| usuario     | String | Sí        | —                                      |
| createdAt   | Date   | Auto      | —                                      |
| updatedAt   | Date   | Auto      | —                                      |

---

## Pruebas

```bash
# Todas las pruebas
npm test

# Solo unitarias
npm run test:unit

# Solo integración (requiere MongoDB local)
npm run test:integration
```

---

## Estructura del Proyecto

```
taskflow-api/
├── src/
│   ├── config/db.js          # Conexión a MongoDB
│   ├── models/Task.js        # Schema Mongoose
│   ├── controllers/          # Lógica HTTP
│   ├── routes/               # Definición de rutas + Swagger JSDoc
│   ├── services/             # Lógica de negocio
│   ├── middlewares/          # Manejo centralizado de errores
│   └── tests/                # Pruebas unitarias e integración
├── app.js                    # Configuración Express + Swagger
├── server.js                 # Punto de entrada
└── package.json
```
