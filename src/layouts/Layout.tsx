import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import { useScrollTop } from "../hooks/useScrollTop";

const Layout = () => {
  useScrollTop();

  return (
    <div className="bg-bg text-text flex min-h-screen flex-col font-sans">
      <Header />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default Layout;
