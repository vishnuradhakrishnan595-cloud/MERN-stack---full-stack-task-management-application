import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-background lg:flex">
      <Sidebar />
      <main className="min-w-0 flex-1">
        <div className="mx-auto max-w-[1500px] p-5 sm:p-7 lg:p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;
