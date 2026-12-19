import { Outlet, useNavigate } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import { useScrollTop } from "../hooks/useScrollTop";
import { ToastContainer, ToastProvider } from "../components/Toast";
import { CartProvider } from "../context/CartProvider";

const Layout = () => {
  useScrollTop();
  return (
    <CartProvider>
      <ToastProvider>
        <div className="bg-bg text-text flex min-h-screen flex-col font-sans">
          <Header />

          <main className="flex-1">
            <Outlet />
          </main>

          <Footer />

          <ToastContainer />
        </div>
      </ToastProvider>
    </CartProvider>
  );
};

export default Layout;
