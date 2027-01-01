import { LogOut, Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Logo from "../components/ui/Logo";
import { useCart } from "../hooks/useCart";
import ThemeToggle from "../components/ui/ThemeToggle";
import SelectLanguages from "../components/ui/SelectLanguages";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../redux/hooks";
import { decodeToken } from "../utils/decodeToken";
import { logout } from "../redux/authSlice";
import Btn from "../components/ui/Btn";
import { useToast } from "../hooks/useToast";

type NavItem = {
  labelKey: string;
  to: string;
};

const baseNavItems: NavItem[] = [
  { to: "/", labelKey: "nav.home" },
  { to: "/products", labelKey: "nav.shopAll" },
  { to: "/about", labelKey: "nav.about" },
];
const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `font-sans text-md tracking-normal transition-colors duration-300 ease-smooth ${
    isActive ? "text-lime" : "text-text hover:text-white"
  }`;

const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
  `flex items-center justify-between border-b border-line py-4 font-sans text-2xl tracking-tight transition-colors duration-300 ease-smooth ${
    isActive ? "text-lime" : "text-text-light hover:text-white"
  }`;

const Header = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const { totalCount } = useCart();
  const toast = useToast();

  const token = useAppSelector((s) => s.auth.token);
  const payload = decodeToken(token);
  const isAdmin = payload?.role === "admin";
  const isAuth = Boolean(payload);

  const navItems: NavItem[] = isAdmin
    ? [...baseNavItems, { to: "/admin", labelKey: "nav.admin" }]
    : baseNavItems;

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    toast.info(t("auth.loggedOut"));
    dispatch(logout());
    navigate("/login");
  };
  return (
    <header className="bg-panel-dark border-line border-b">
      <div className="noir-container flex h-[82px] items-center justify-between">
        {/* LOGO */}
        <Logo />

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-9 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {t(item.labelKey)}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-6">
          <ThemeToggle />
          <SelectLanguages />
          {isAuth ? (
            <button
              onClick={handleLogout}
              type="button"
              className="text-text ease-smooth focus-visible:outline-lime hidden cursor-pointer items-center gap-2 font-sans text-lg tracking-normal transition-colors duration-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 lg:inline-flex"
            >
              {t("nav.logout")}
              <LogOut className="size-4" />
            </button>
          ) : (
            <NavLink
              to="/login"
              className="text-text ease-smooth hidden font-sans text-lg tracking-normal transition-colors duration-300 hover:text-white lg:block"
            >
              {t("nav.signIn")}
            </NavLink>
          )}
          <NavLink
            to="/cart"
            type="button"
            className="hover:text-lime ease-smooth flex cursor-pointer items-center gap-2 text-white transition-colors duration-300"
            aria-label={t("nav.openCart")}
          >
            <ShoppingBag size={20} strokeWidth={1.6} />
            <span className="text-lime font-sans text-lg leading-none">
              {totalCount === 0 ? null : totalCount}
            </span>
          </NavLink>
          {/* BURGER */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="hover:text-lime ease-smooth flex items-center justify-center text-white transition-colors duration-300 lg:hidden"
            aria-label={isOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? (
              <X size={24} strokeWidth={1.5} />
            ) : (
              <Menu size={24} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <div
        id="mobile-menu"
        className={`bg-bg border-line ease-smooth overflow-hidden border-t transition-all duration-300 lg:hidden ${
          isOpen ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="noir-container flex flex-col pb-6">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setIsOpen(false)}
              className={mobileLinkClass}
            >
              {t(item.labelKey)}
            </NavLink>
          ))}

          <NavLink
            to="/login"
            onClick={() => setIsOpen(false)}
            className="text-lime ease-smooth hover:text-lime-hover mt-6 inline-flex w-fit items-center gap-2 font-sans text-lg transition-colors duration-300"
          >
            {t("nav.signIn")}
            <span aria-hidden>↗</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
