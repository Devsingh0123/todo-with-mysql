import { db } from "../config/db.js";

export const createTodo = async(req, res) => {

  
  try {
    const { title } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    const [result] = await db.query("INSERT INTO todos (title) VALUES (?) ", [title]);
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
