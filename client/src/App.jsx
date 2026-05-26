import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SingleTodoPage from "./pages/SingleTodoPage";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-50 transition-colors duration-300">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/todo/:id" element={<SingleTodoPage />} />
      </Routes>
    </main>
  );
};

export default App;