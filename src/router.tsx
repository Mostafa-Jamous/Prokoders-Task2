import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./App";
import { Courses } from "./Pages/Courses";
import { CourseDetails } from "./Pages/CourseDetails";
import { Cart } from "./Pages/Cart";
import { Login } from "./Pages/Login";
import { NotFound } from "./Pages/NotFound";
import Home from "./Pages/Home";

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <NotFound />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/courses", element: <Courses /> },
      { path: "/courses/:id", element: <CourseDetails /> },
      { path: "/cart", element: <Cart /> },
      { path: "/login", element: <Login /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;
