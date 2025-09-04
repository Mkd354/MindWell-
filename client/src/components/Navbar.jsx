import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { logout, reset } from "../features/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast, ToastContainer } from "react-toastify";

import { IoClose } from "react-icons/io5";
import { BsList } from "react-icons/bs";

function Navbar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [click, setClick] = useState(false);

  const onLogout = () => {
    toast.success("Logged out successfully");
    setTimeout(() => {
      dispatch(logout());
      dispatch(reset());
      navigate("/");
    }, 2000);
  };

  const handleClick = () => setClick(!click);

  return (
    <nav className="navbar bg-neutral-800 shadow-md sticky top-0 z-50">
      <ToastContainer />
      <div className="nav-container flex justify-between items-center px-6 py-3">
        {/* Logo */}
        <div className="nav-logo cursor-pointer">
          <p
            className="text-[#e576f1] text-xl md:text-2xl font-bold"
            onClick={() => navigate("/")}
          >
            MindWell
          </p>
        </div>

        {/* Menu Items */}
        <ul
          className={`${
            click ? "nav-menu active" : "nav-menu"
          } flex flex-col md:flex-row md:space-x-6 absolute md:static top-14 left-0 w-full md:w-auto bg-neutral-800 md:bg-transparent p-4 md:p-0 transition-all ml-auto text-sm md:text-base`}
        >
          <li className="nav-item">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-cyan-400 font-semibold" : "text-gray-300"
              }
              onClick={handleClick}
            >
              Home
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink
              to="/features"
              className={({ isActive }) =>
                isActive ? "text-cyan-400 font-semibold" : "text-gray-300"
              }
              onClick={handleClick}
            >
              Features
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink
              to="/testimonials"
              className={({ isActive }) =>
                isActive ? "text-cyan-400 font-semibold" : "text-gray-300"
              }
              onClick={handleClick}
            >
              Testimonials
            </NavLink>
          </li>

          {/* Show login/signup if not logged in, logout if logged in */}
          {user ? (
            <li className="nav-item">
              <button
                onClick={onLogout}
                className="text-red-500 font-semibold hover:text-red-700"
              >
                LogOut
              </button>
            </li>
          ) : (
            <>
              <li className="nav-item">
                <NavLink
                  to="/login"
                  className={({ isActive }) =>
                    isActive ? "text-cyan-400 font-semibold" : "text-gray-300"
                  }
                  onClick={handleClick}
                >
                  Login
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink
                  to="/signUp"
                  className={({ isActive }) =>
                    isActive ? "text-cyan-400 font-semibold" : "text-gray-300"
                  }
                  onClick={handleClick}
                >
                  Sign Up
                </NavLink>
              </li>
            </>
          )}
        </ul>

        {/* Mobile Menu Icon */}
        <div
          className="nav-icon md:hidden cursor-pointer"
          onClick={handleClick}
        >
          {click ? (
            <IoClose size={28} className="text-red-600" />
          ) : (
            <BsList size={28} className="text-gray-300" />
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
