import { readDB, writeDB } from "../utils/db.js";

export const getAllTodos = () => {
  const db = readDB();
  return db.todos;
};

export const getTodoById = (id) => {
  const db = readDB();
  return db.todos.find((todo) => todo.id === id);
};

export const createTodo = (todo) => {
  const db = readDB();
  db.todos.push(todo);
  writeDB(db);node
};

export const updateTodo = (id, updatedData) => {
  const db = readDB();
  const index = db.todos.findIndex((todo) => todo.id === id);

  if (index === -1) return null;

  db.todos[index] = { ...db.todos[index], ...updatedData };
  writeDB(db);
  return db.todos[index];
};

export const deleteTodo = (id) => {
  const db = readDB();
  const index = db.todos.findIndex((todo) => todo.id === id);

  if (index === -1) return null;

  const deleted = db.todos.splice(index, 1);
  writeDB(db);
  return deleted[0];
};
