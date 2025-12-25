import { useOutletContext } from "react-router-dom";
import type { Course } from "../Data";

interface AppContext {
  cart: Course[];
  setCart: (cart: Course[]) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (logged: boolean) => void;
  addToCart: (course: Course) => void;
}

export const Cart = () => {
  const { cart, setCart } = useOutletContext<AppContext>();
  const total = cart.reduce((sum, c) => sum + c.price, 0);

  const remove = (index: number) => {
    const next = [...cart];
    if (index < 0 || index >= next.length) return;
    next.splice(index, 1);
    setCart(next);
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      <div className="bg-white rounded-2xl shadow p-6">
        {cart.length === 0 && <p className="text-gray-500">Cart is empty</p>}
        {cart.map((c, idx) => (
          <div key={`${c.id}-${idx}`} className="flex justify-between items-center border-b py-3">
            <span>{c.title}</span>
            <button onClick={() => remove(idx)} className="text-red-500 cursor-pointer transition hover:opacity-80">Remove</button>
          </div>
        ))}
        <div className="flex justify-between mt-6 font-bold">
          <span>Total</span>
          <span>${total}</span>
        </div>
      </div>
    </div>
  );
};