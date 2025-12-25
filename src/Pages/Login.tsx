import { useNavigate, useOutletContext } from "react-router-dom";
import type { Course } from "../Data";

interface AppContext {
  cart: Course[];
  setCart: (cart: Course[]) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (logged: boolean) => void;
  addToCart: (course: Course) => void;
}

export const Login = () => {
  const { setIsLoggedIn } = useOutletContext<AppContext>();
  const navigate = useNavigate()
  const loginHandler = () => {
    setIsLoggedIn(true);
    navigate("/");
  }

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-6 text-center">Login</h1>
        <input className="border w-full mb-3 p-3 rounded focus:ring-2 focus:ring-indigo-200" placeholder="Email" />
        <input className="border w-full mb-4 p-3 rounded focus:ring-2 focus:ring-indigo-200" placeholder="Password" type="password" />
        <button onClick={loginHandler} className="bg-indigo-600 text-white cursor-pointer w-full py-3 rounded-lg transition hover:bg-indigo-700 active:scale-95">Login</button>
      </div>
    </div>
  );
};