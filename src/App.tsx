import { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import type { Course } from "./Data";
import Navbar from "./Components/Navbar";

interface AppContext {
  cart: Course[];
  setCart: (cart: Course[]) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (logged: boolean) => void;
  addToCart: (course: Course) => void;
}

export default function RootLayout() {
  const [cart, setCart] = useState<Course[]>(() => JSON.parse(localStorage.getItem("cart") || "[]"));
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => JSON.parse(localStorage.getItem("login") || "false"));
const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("login", JSON.stringify(isLoggedIn));
  }, [isLoggedIn]);

  const addToCart = (course: Course) => {
    if (!isLoggedIn) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    setCart([...cart, course]);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCart([]);
    localStorage.removeItem("cart");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar isLoggedIn={isLoggedIn} onLogout={logout} />
      <main>
        <Outlet context={{ cart, setCart, isLoggedIn, setIsLoggedIn, addToCart } as AppContext} />
      </main>
    </div>
  );
}