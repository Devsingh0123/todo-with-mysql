import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchSingleTodo } from "../redux/slices/todoSlice";

const SingleTodoPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  
  const { singleTodo, loading, error } = useSelector((state) => state.todos);

  useEffect(() => {
    if (id) {
      dispatch(fetchSingleTodo(id));
    }
  }, [dispatch, id]);

  return (
    <div className="container mx-auto max-w-3xl px-6 py-12">
      <Link 
        to="/" 
        className="inline-flex items-center gap-2 mb-6 text-brand hover:text-brand-hover transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        Back to Todos
      </Link>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-8">
        {loading ? (
          <div className="animate-pulse flex flex-col gap-4">
            <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
          </div>
        ) : error ? (
          <p className="text-red-500">Error: {error}</p>
        ) : singleTodo ? (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                singleTodo.completed 
                  ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" 
                  : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
              }`}>
                {singleTodo.completed ? "Completed" : "Pending"}
              </span>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Todo ID: {singleTodo.id}
              </p>
            </div>
            
            <h1 className={`text-3xl font-bold ${singleTodo.completed ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
              {singleTodo.title}
            </h1>
            
            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700">
              <p className="text-slate-600 dark:text-slate-300">
                Here you can display more details from your backend if they exist (like description, timestamps, etc).
              </p>
            </div>
          </div>
        ) : (
          <p className="text-slate-500 dark:text-slate-400">No todo found.</p>
        )}
      </div>
    </div>
  );
};

export default SingleTodoPage;
