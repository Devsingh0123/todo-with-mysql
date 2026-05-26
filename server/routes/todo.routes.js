import express from "express"
import { createTodo, deleteTodo, getAllTodos, getSingleTodo, updateTodo } from "../controllers/todo.controller.js";

const router = express.Router();

router.post("/createtodo",createTodo)                 
router.get("/alltodos",getAllTodos)
router.get("/singletodo/:id",getSingleTodo)
router.put("/updatetodo/:id",updateTodo)
router.delete("/deletetodo/:id",deleteTodo)

export default router;