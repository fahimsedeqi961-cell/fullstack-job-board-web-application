import { Outlet } from "react-router-dom";
import EmployerSidebar from "../components/EmployerSidebar";
import Navbar from "../components/layout/Navbar";

const EmployerLayout = () => {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Navbar />

      <div className="flex flex-1 min-h-0 overflow-hidden">
        <EmployerSidebar />

        <main className="min-w-0 flex-1 overflow-y-auto hide-scrollbar bg-slate-50 dark:bg-slate-950 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default EmployerLayout;
