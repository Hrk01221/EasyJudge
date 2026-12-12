import { Outlet } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Footer from "./pages/Footer";
import FloatingActions from "./components/FloatingButton";

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer/>
      <FloatingActions/>
    </>
  );
};

export default Layout;
