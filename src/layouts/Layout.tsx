import Footer from "./Footer";
import Header from "./Header";
import { ToastContainer, ToastProvider } from "../components/Toast";
import { CartProvider } from "../context/CartProvider";
import { Outlet } from "react-router-dom";
import Preloader from "../components/Preloader";

const Layout = () => {
  return (
    <ToastProvider>
      <CartProvider>
        <div className="bg-bg text-text flex min-h-screen flex-col font-sans">
          <Preloader />
          <Header />

          <main className="flex-1">
            <Outlet />
          </main>

          <Footer />

          <ToastContainer />
        </div>
      </CartProvider>
    </ToastProvider>
  );
};

export default Layout;
