import { db } from "../config/db.js";

export const createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    const [result] = await db.query("INSERT INTO todos (title) VALUES (?) ", [
      title,
    ]);
    // console.log("rrr",result);
    res.status(201).json({
      message: "todo created successfully",
      result,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to create todo",
    });
  }
};

export const getSingleTodo = async (req, res) => {
  try {

    const { id } = req.params;

    const [result] = await db.query(
      "SELECT * FROM todos WHERE id = ?",
      [id]
    );

    console.log("singletodo", result)

    if (result.length === 0) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    res.status(200).json({
      message: "Todo fetched successfully",
      data: result[0],
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Failed to fetch todo",
    });

  }
};

export const getAllTodos = async (req, res) => {
  try {
    const [result] = await db.query("SELECT * FROM todos ORDER BY created_at  DESC");

    console.log("alltodos", result);
    res.status(200).json({
      message: "Todos fetched successfully",
      data: result,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "faild to fetch todos",
    });
  }
};



export const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { completed } = req.body;
    if (completed === undefined) {
      return res.status(400).json({
        message: "completed field is required",
      });
    }

    const result = await db.query(
      "UPDATE todos SET completed = ? WHERE id = ?",
      [completed, id],
    );

    res.status(200).json({
      message: "Todo updated successfully",
      result,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to update todo",
    });
  }
};
export const deleteTodo = async (req, res) => {
  try {

    const { id } = req.params;

    const [result] = await db.query(
      "DELETE FROM todos WHERE id = ?",
      [id]
    );

    res.status(200).json({
      message: "Todo deleted successfully",
      result,
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to delete todo",
    });
  }
};
