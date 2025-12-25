import { Navigate, useParams, useOutletContext } from "react-router-dom";
import { coursesData, type Course } from "../Data";

interface AppContext {
  cart: Course[];
  setCart: (cart: Course[]) => void;
  isLoggedIn: boolean;
  setIsLoggedIn: (logged: boolean) => void;
  addToCart: (course: Course) => void;
}

export const CourseDetails = () => {
  const { id } = useParams();
  const { addToCart } = useOutletContext<AppContext>();
  const course = coursesData.find(c => c.id === Number(id));

  if (!course) return <Navigate to="/not-found" />;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow p-8">
        <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
        <p className="text-gray-600 mb-6">{course.fullDescription}</p>

        <div className="grid grid-cols-2 gap-4 text-sm mb-6">
          <p><strong>Lessons:</strong> {course.lessonsCount}</p>
          <p><strong>Level:</strong> {course.level}</p>
          <p><strong>Instructor:</strong> {course.instructor}</p>
          <p><strong>Duration:</strong> {course.duration}</p>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-indigo-600">${course.price}</span>
          <button
            onClick={() => addToCart(course)}
            className="bg-indigo-600 cursor-pointer text-white px-6 py-3 rounded-lg transition hover:bg-indigo-700 hover:scale-105 active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};