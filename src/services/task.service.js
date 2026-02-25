import { taskRepository } from "../repositories/task.repository.js";

export const taskService = {
  getAll() {
    return taskRepository.findAll();
  },

  getById(id) {
    return taskRepository.findById(id);
  },

  create(title) {
    return taskRepository.create(title);
  },

  update(id, title) {
    return taskRepository.update(id, title);
  },

  delete(id) {
    return taskRepository.delete(id);
  },
};