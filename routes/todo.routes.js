import express from "express";
import {
  getTodos,
  getSingleTodo,
  addTodo,
  updateTodoById,
  removeTodo,
} from "../controllers/todo.controller.js";

const router = express.Router();

router.get("/", getTodos);
router.get("/:id", getSingleTodo);
router.post("/", addTodo);
router.patch("/:id", updateTodoById);
router.delete("/:id", removeTodo);

export default router;
