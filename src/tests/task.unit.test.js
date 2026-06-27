const taskService = require('../services/taskService');
const Task = require('../models/Task');

// Mock del modelo Mongoose
jest.mock('../models/Task');

describe('taskService — Pruebas Unitarias', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createTask', () => {
    it('debe crear una tarea correctamente', async () => {
      const taskData = { titulo: 'Nueva tarea', usuario: 'jean', prioridad: 'alta', estado: 'pendiente' };
      Task.create.mockResolvedValue({ _id: '123', ...taskData });

      const result = await taskService.createTask(taskData);

      expect(Task.create).toHaveBeenCalledWith(taskData);
      expect(result.titulo).toBe('Nueva tarea');
      expect(result.usuario).toBe('jean');
    });

    it('debe lanzar error si el modelo falla', async () => {
      Task.create.mockRejectedValue(new Error('Error de validación'));

      await expect(taskService.createTask({})).rejects.toThrow('Error de validación');
    });
  });

  describe('getTasks', () => {
    it('debe retornar todas las tareas sin filtros', async () => {
      const mockTasks = [
        { _id: '1', titulo: 'Tarea A', usuario: 'jean' },
        { _id: '2', titulo: 'Tarea B', usuario: 'maria' },
      ];
      Task.find.mockReturnValue({ sort: jest.fn().mockResolvedValue(mockTasks) });

      const result = await taskService.getTasks({});

      expect(Task.find).toHaveBeenCalledWith({});
      expect(result).toHaveLength(2);
    });

    it('debe filtrar tareas por usuario', async () => {
      const mockTasks = [{ _id: '1', titulo: 'Tarea A', usuario: 'jean' }];
      Task.find.mockReturnValue({ sort: jest.fn().mockResolvedValue(mockTasks) });

      const result = await taskService.getTasks({ usuario: 'jean' });

      expect(Task.find).toHaveBeenCalledWith({ usuario: 'jean' });
      expect(result).toHaveLength(1);
    });

    it('debe filtrar tareas por estado y prioridad', async () => {
      const mockTasks = [{ _id: '1', titulo: 'Urgente', estado: 'pendiente', prioridad: 'alta' }];
      Task.find.mockReturnValue({ sort: jest.fn().mockResolvedValue(mockTasks) });

      await taskService.getTasks({ estado: 'pendiente', prioridad: 'alta' });

      expect(Task.find).toHaveBeenCalledWith({ estado: 'pendiente', prioridad: 'alta' });
    });
  });

  describe('getTaskById', () => {
    it('debe retornar una tarea por su ID', async () => {
      const mockTask = { _id: 'abc123', titulo: 'Tarea X' };
      Task.findById.mockResolvedValue(mockTask);

      const result = await taskService.getTaskById('abc123');

      expect(Task.findById).toHaveBeenCalledWith('abc123');
      expect(result.titulo).toBe('Tarea X');
    });

    it('debe retornar null si la tarea no existe', async () => {
      Task.findById.mockResolvedValue(null);

      const result = await taskService.getTaskById('no-existe');

      expect(result).toBeNull();
    });
  });

  describe('updateTask', () => {
    it('debe actualizar y retornar la tarea modificada', async () => {
      const updated = { _id: '1', titulo: 'Actualizada', estado: 'completada' };
      Task.findByIdAndUpdate.mockResolvedValue(updated);

      const result = await taskService.updateTask('1', { estado: 'completada' });

      expect(Task.findByIdAndUpdate).toHaveBeenCalledWith('1', { estado: 'completada' }, { new: true, runValidators: true });
      expect(result.estado).toBe('completada');
    });
  });

  describe('deleteTask', () => {
    it('debe eliminar la tarea y retornarla', async () => {
      const deleted = { _id: '1', titulo: 'Eliminada' };
      Task.findByIdAndDelete.mockResolvedValue(deleted);

      const result = await taskService.deleteTask('1');

      expect(Task.findByIdAndDelete).toHaveBeenCalledWith('1');
      expect(result.titulo).toBe('Eliminada');
    });

    it('debe retornar null si la tarea no existe', async () => {
      Task.findByIdAndDelete.mockResolvedValue(null);

      const result = await taskService.deleteTask('no-existe');

      expect(result).toBeNull();
    });
  });
});
