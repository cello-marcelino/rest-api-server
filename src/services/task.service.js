let tasks = [{ id: 1, title: "Learn Express", completed: false }];

let nextId = 2;

export const taskService = {
  getAll() {
    return tasks;
  },

  getById(id) {
    return tasks.find((task) => task.id === id);
  },

  create(title) {
    const newTask = {
      id: nextId++,
      title,
      completed: false,
    };

    tasks.push(newTask);
    return newTask;
  },

  delete(id) {
    const index = tasks.findIndex((task) => task.id === id);

    if (index === -1) return null;

    const deleted = tasks[index];
    tasks.splice(index, 1);
    return deleted;
  },

  update(id, title) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return null;

    task.title = title;
    return task;
  },
};
