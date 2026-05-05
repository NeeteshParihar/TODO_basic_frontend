import { type FC } from "react";
import { Outlet } from "react-router";
import Navbar from "./navbar";

const Dashboard: FC = () => {
  return (
    <div>
      <nav>
        <Navbar/>
      </nav>
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
