import DefaultLayout from "../layouts/DefaultLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import AdminLayout from "../layouts/AdminLayout";
import AdminDashboard from "../pages/AdminDashboard";
import UserList from "../pages/UserList";
import QuizList from "../pages/Quiz/QuizList";
import QuizPage from "../pages/QuizPage";
import CategoryPage from "../pages/CategoryPage";
//import QuestionList from "../pages/QuestionList";
const publicRoutes = [
  {
    element: <DefaultLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/category/:categoryName", element: <CategoryPage /> },
    ],
  },
  {
    children: [
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <Signup /> },
      { path: "/quiz/:quizId", element: <QuizPage /> },
    ],
  },
];

const privateRoutes = [
  {
    element: <AdminLayout />,
    children: [
      { path: "/admin", element: <AdminDashboard /> },
      { path: "/admin/admindashboard", element: <AdminDashboard /> },
      { path: "/admin/users", element: <UserList /> },
      { path: "/admin/quizzes", element: <QuizList /> },
      // { path: "/admin/questions", element: <QuestionList /> },
    ],
  },
];

export { publicRoutes, privateRoutes };
