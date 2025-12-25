import { Link } from "react-router-dom";
import type { Course } from "../Data";

export default function CourseCard({ course, onAdd }:{ course: Course; onAdd: (c: Course)=>void }){
  return (
    <div className="bg-white rounded-2xl shadow p-5 flex flex-col h-full">
      <h3 className="text-xl font-semibold mb-2">{course.title}</h3>
      <p className="text-gray-600 flex-1 mb-4">{course.shortDescription}</p>
      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
        <span className="font-bold text-indigo-600">${course.price}</span>
        <span className="px-2 py-1 bg-gray-100 rounded">{course.level}</span>
      </div>

      <div className="flex gap-2 mt-auto">
        <Link to={`/courses/${course.id}`} className="flex-1 text-center border border-indigo-500 text-indigo-500 py-2 rounded-lg transition hover:bg-indigo-50">View Details</Link>
        <button onClick={() => onAdd(course)} className="flex-1 cursor-pointer bg-indigo-600 text-white py-2 rounded-lg transition hover:bg-indigo-700 active:scale-95">Add to Cart</button>
      </div>
    </div>
  )
}
