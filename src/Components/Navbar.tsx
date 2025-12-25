import { NavLink } from "react-router-dom";
import { useState } from "react";

const Navbar = ({ isLoggedIn, onLogout }: { isLoggedIn: boolean; onLogout: () => void }) => {
  const [open, setOpen] = useState(false);
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `transition hover:text-indigo-600 ${isActive ? 'text-indigo-700 font-semibold' : 'text-gray-700'}`;

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="mx-auto flex items-center justify-between p-4 max-w-7xl">
        <NavLink to="/" className={({ isActive }) => `text-2xl font-bold transition hover:scale-105 ${isActive ? 'text-indigo-700' : 'text-indigo-600'}`}>
          EduPlatform
        </NavLink>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex md:items-center md:gap-6">
            <NavLink to="/" className={navClass}>Home</NavLink>
            <NavLink to="/courses" className={navClass}>Courses</NavLink>
            <NavLink to="/cart" className={navClass}>Cart</NavLink>
            {isLoggedIn ? (
              <button onClick={onLogout} className="text-red-500 transition hover:opacity-90 cursor-pointer">Logout</button>
            ) : (
              <NavLink to="/login" className={navClass}>Login</NavLink>
            )}
          </div>

          <button
            className="md:hidden p-2 cursor-pointer rounded-md text-gray-600 hover:bg-gray-100"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div className={`${open ? 'block' : 'hidden'} md:hidden border-t bg-white`}>
        <div className="flex flex-col p-4 gap-3">
          <NavLink to="/" className={navClass} onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/courses" className={navClass} onClick={() => setOpen(false)}>Courses</NavLink>
          <NavLink to="/cart" className={navClass} onClick={() => setOpen(false)}>Cart</NavLink>
          {isLoggedIn ? (
            <button onClick={() => { onLogout(); setOpen(false); }} className="text-red-500 text-left cursor-pointer transition hover:opacity-90">Logout</button>
          ) : (
            <NavLink to="/login" className={navClass} onClick={() => setOpen(false)}>Login</NavLink>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;