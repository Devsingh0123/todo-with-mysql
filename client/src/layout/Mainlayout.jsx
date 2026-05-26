import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-gray-100">

      <header className="bg-black text-white p-4 text-xl font-bold">
        Todo With MySQL
      </header>

      <main className="max-w-4xl mx-auto p-5">
        <Outlet />
      </main>


      <footer className="bg-gray-600 text-white">
        Learn With Me 
      </footer>

    </div>
  );
};

export default MainLayout;