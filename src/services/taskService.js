const Task = require('../models/Task');

const createTask = async (data) => {
  const task = await Task.create(data);
  return task;
};

const getTasks = async (filters = {}) => {
  const query = {};
  if (filters.usuario) query.usuario = filters.usuario;
  if (filters.estado) query.estado = filters.estado;
  if (filters.prioridad) query.prioridad = filters.prioridad;

  return Task.find(query).sort({ createdAt: -1 });
};

const getTaskById = async (id) => {
  return Task.findById(id);
};

const updateTask = async (id, data) => {
  return Task.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

const deleteTask = async (id) => {
  return Task.findByIdAndDelete(id);
};

module.exports = { createTask, getTasks, getTaskById, updateTask, deleteTask };
