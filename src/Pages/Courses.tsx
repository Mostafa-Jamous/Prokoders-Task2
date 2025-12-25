import React from "react";
import { useOutletContext } from "react-router-dom";
import { coursesData, type Course } from "../Data";
import CourseCard from "../Components/CourseCard";

interface AppContext {
  cart: Course[];
  setCart: (cart: Course[]) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (logged: boolean) => void;
  addToCart: (course: Course) => void;
}

export const Courses = () => {
  const { addToCart } = useOutletContext<AppContext>();
  const perPage = 6;
  const [page, setPage] = React.useState(1);
  const total = Math.ceil(coursesData.length / perPage);
  const start = (page - 1) * perPage;
  const visible = coursesData.slice(start, start + perPage);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-8">Available Courses</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map(course => (
          <CourseCard key={course.id + "-" + course.title} course={course} onAdd={addToCart} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-3 mt-8">
        <button className="px-3 py-1 rounded border cursor-pointer" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>
        {Array.from({length: total}, (_, i) => (
          <button key={i} onClick={() => setPage(i+1)} className={`px-3 py-1 rounded cursor-pointer ${page===i+1? 'bg-indigo-600 text-white' : 'border'}`}>{i+1}</button>
        ))}
        <button className="px-3 py-1 rounded border cursor-pointer" onClick={() => setPage(p => Math.min(total, p + 1))} disabled={page === total}>Next</button>
      </div>
    </div>
  );
};