import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./layout";
import ProtectedRoute from "./routes/ProtectedRoute";
import GuestRoute from "./routes/GuestRoute";
import Home from "./pages/homePage/Home";
import Problemset from "./pages/problemsPage/Problems";
import Contest from "./pages/contest/Contest";
import Leaderboard from "./pages/rankPage/LeaderBoard";
import Blogs from "./pages/blogsPage/Blogs";
import Dual from "./pages/dualPage/Dual";
import Learn from "./pages/learnPage/Learn";
import Compiler from "./pages/compilerPage/Compiler";
import AiCompanion from "./pages/aiPage/AiCompanion";
import TestGenerator from "./pages/testgeneratorPage/TestGenerator";
import LogIn from "./pages/authPage/LogIn";
import Register from "./pages/authPage/Register";
import Profile from "./pages/profilePage/Profile";
import ForgotPassword from "./pages/authPage/authPageSecurity/ForgotPassword";
import ResetPassword from "./pages/authPage/authPageSecurity/ResetPassword";
import ChangePassword from "./pages/authPage/authPageSecurity/ChangePassword";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      // public
      { index: true, element: <Home /> },
      { path: "/problemset", element: <Problemset /> },
      { path: "/contest", element: <Contest /> },
      { path: "/rank", element: <Leaderboard /> },
      { path: "/blogs", element: <Blogs /> },
      { path: "/dual", element: <Dual /> },
      { path: "/learn", element: <Learn /> },
      { path: "/compiler", element: <Compiler /> },
      { path: "/reset-password", element: <ResetPassword /> },

      // only when signed out
      {
        element: <GuestRoute />,
        children: [
          { path: "/sign-in", element: <LogIn /> },
          { path: "/sign-up", element: <Register /> },
          { path: "/forgot-password", element: <ForgotPassword /> },
        ],
      },

      // only when signed in
      {
        element: <ProtectedRoute />,
        children: [
          { path: "/gen-tc", element: <TestGenerator /> },
          { path: "/profile", element: <Profile /> },
          { path: "/change-password", element: <ChangePassword /> },
        ],
      },
    ],
  },
  // signed in, without the navbar and footer
  {
    element: <ProtectedRoute />,
    children: [{ path: "/ai", element: <AiCompanion /> }],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
