import React from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { updateTodo, deleteTodo } from "../redux/slices/todoSlice";

const TodoCard = ({ todo }) => {
  const dispatch = useDispatch();

  return (
    <article className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg">
      
      <div className="relative flex flex-1 items-center gap-4">
        {/* Custom Checkbox */}
        <label className="relative flex cursor-pointer items-center justify-center">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() =>
              dispatch(
                updateTodo({
                  id: todo.id,
                  completed: !todo.completed,
                })
              )
            }
            className="peer sr-only"
          />
          <div className="h-6 w-6 rounded-full border-2 border-slate-300 dark:border-slate-600 bg-transparent transition-all duration-300 peer-checked:border-brand peer-checked:bg-brand hover:border-brand/60"></div>
          
          {/* Check icon */}
          <svg
            className="absolute h-3.5 w-3.5 text-white opacity-0 transition-opacity duration-300 peer-checked:opacity-100"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </label>

        {/* Todo Title with Link to Single Todo Page */}
        <div className="flex-1">
          <Link to={`/todo/${todo.id}`}>
            <h2
              className={`text-base font-medium transition-all duration-300 hover:text-brand ${
                todo.completed
                  ? "text-slate-400 dark:text-slate-500 line-through"
                  : "text-slate-800 dark:text-slate-200"
              }`}
            >
              {todo.title}
            </h2>
          </Link>
        </div>
      </div>

      {/* Delete Button */}
      <button
        onClick={() => dispatch(deleteTodo(todo.id))}
        className="relative z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 opacity-0 transition-all duration-300 hover:bg-red-600 hover:text-white dark:hover:bg-red-600 dark:hover:text-white group-hover:opacity-100 focus:opacity-100"
        aria-label="Delete todo"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 6h18"></path>
          <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path>
          <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
        </svg>
      </button>

    </article>
  );
};

export default TodoCard;