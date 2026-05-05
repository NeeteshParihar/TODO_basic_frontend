import { type FC, useState } from "react";

import { NavLink, useNavigate } from "react-router";

// import { useSelector } from "react-redux";
import { logout } from "../Features/loginSlice";
import { useDispatch } from "react-redux";

import logoutUser from "../services/logoutUser";

const Navbar: FC = () => {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState<string | null>(null);

  // const {isAuthenticated} = useSelector((state: any) => state.auth);

  const handleLogout = async () => {
    try {
      await logoutUser();
      console.log("from logout")
      dispatch(logout());
      navigate("/", { replace: true });
    } catch (err:any) {

      console.log("Error:", err?.response?.data?.message || "Error occurred");
      setError(err?.response?.data?.message || "Error occurred");  

      console.log(err);

      setTimeout( () => {
        setError(null);
      }, 2000);
    }
  };

  return (
    <>
      <nav className="flex gap-4 p-4 bg-gray-100">
        <NavLink
          to="/dashboard/allTodo"
          className={({ isActive }) => (isActive ? "font-bold" : "")}
        >
          All Todo
        </NavLink>
        <NavLink
          to="/dashboard/todo"
          className={({ isActive }) => (isActive ? "font-bold" : "")}
        >
          Todo
        </NavLink>
        <button onClick={handleLogout} className="cursor-pointer">
          Logout
        </button>
        <NavLink
          to="/dashboard/profile"
          className={({ isActive }) => (isActive ? "font-bold" : "")}
        >
          Profile
        </NavLink>
      </nav>

      {error && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
            <span className="text-lg">⚠️</span>
            <span className="font-medium">{error}</span>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
