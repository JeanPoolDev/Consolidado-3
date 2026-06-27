const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: [true, 'El título es requerido'],
      trim: true,
    },
    descripcion: {
      type: String,
      trim: true,
    },
    prioridad: {
      type: String,
      enum: {
        values: ['alta', 'media', 'baja'],
        message: 'La prioridad debe ser alta, media o baja',
      },
      default: 'media',
    },
    estado: {
      type: String,
      enum: {
        values: ['pendiente', 'en_progreso', 'completada'],
        message: 'El estado debe ser pendiente, en_progreso o completada',
      },
      default: 'pendiente',
    },
    usuario: {
      type: String,
      required: [true, 'El usuario es requerido'],
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Task', taskSchema);
