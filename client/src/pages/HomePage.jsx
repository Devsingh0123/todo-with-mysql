import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createTodo, fetchTodos } from "../redux/slices/todoSlice";
import TodoCard from "../components/TodoCard";

const HomePage = () => {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();
  const { todos, loading, error } = useSelector((state) => state.todos);

  useEffect(() => {
    dispatch(fetchTodos());
  }, [dispatch]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    
    await dispatch(createTodo({ title }));
    await dispatch(fetchTodos());
    setTitle("");
  };

  return (
    <div className="container mx-auto max-w-3xl px-6 py-12">
      
      <div className="mb-10 text-center">
        <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          What needs to be done?
        </h1>
        <p className="text-slate-500 dark:text-slate-400">
          Stay focused and productive. Manage your tasks elegantly.
        </p>
      </div>

      <div className="space-y-8">
        {/* INPUT FORM */}
        <form onSubmit={handleSubmit} className="relative group">
          <div className="absolute -inset-0.5 rounded-2xl bg-brand opacity-10 blur transition duration-500 group-focus-within:opacity-30"></div>
          <div className="relative flex items-center overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-1.5 transition-all focus-within:border-brand">
            <div className="pl-4 pr-2 text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="8" x2="12" y2="16"></line>
                <line x1="8" y1="12" x2="16" y2="12"></line>
              </svg>
            </div>
            <input
              type="text"
              placeholder="Add a new task..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 bg-transparent px-2 py-3 text-slate-900 dark:text-white outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
            />
            <button
              type="submit"
              disabled={!title.trim() || loading}
              className="flex items-center gap-2 rounded-xl bg-brand px-6 py-3 font-semibold text-white shadow-md transition-all hover:bg-brand-hover disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Add
            </button>
          </div>
        </form>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-900/20 p-4 text-red-600 dark:text-red-400">
            <div className="flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* TODO LIST */}
        <div className="space-y-4">
          {loading && todos.length === 0 ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-16 w-full animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800"></div>
              ))}
            </div>
          ) : todos.length === 0 && !loading ? (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/30 py-16">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
              </div>
              <h3 className="mb-1 text-lg font-medium text-slate-900 dark:text-white">All caught up!</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">Add a task above to get started.</p>
            </div>
          ) : (
             <div className="space-y-3">
               {todos.map((todo) => (
                 <TodoCard key={todo.id} todo={todo} />
               ))}
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;