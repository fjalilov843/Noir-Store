import { Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

type NavItem = {
  label: string;
  to?: string;
  href?: string;
};

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `font-sans text-md tracking-normal transition-colors duration-300 ease-smooth ${
      isActive ? "text-lime" : "text-text hover:text-white"
    }`;

  const anchorClass =
    "font-sans text-md tracking-normal text-text hover:text-white transition-colors duration-300 ease-smooth";

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center justify-between border-b border-line py-4 font-sans text-2xl tracking-tight transition-colors duration-300 ease-smooth ${
      isActive ? "text-lime" : "text-text-light hover:text-white"
    }`;

  const mobileAnchorClass =
    "flex items-center justify-between border-b border-line py-4 font-sans text-2xl tracking-tight text-text-light hover:text-white transition-colors duration-300 ease-smooth";

  const navItems: NavItem[] = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Shop all" },
    { href: "/#story", label: "Our approach" },
    { to: "/admin", label: "Admin" },
  ];

  return (
    <header className="bg-panel-dark border-line border-b">
      <div className="noir-container flex h-[82px] items-center justify-between">
        {/* LOGO */}
        <NavLink to="/" className="relative inline-block shrink-0">
          <span className="font-heading text-4xl leading-none font-bold tracking-tight text-white">
            NOIR
          </span>
          <span className="text-muted-light absolute -top-1 -right-3 font-sans text-sm leading-none">
            ®
          </span>
        </NavLink>

        {/* DESKTOP NAV */}
        <nav className="hidden items-center gap-9 lg:flex">
          {navItems.map((item) =>
            item.to ? (
              <NavLink key={item.label} to={item.to} className={navLinkClass}>
                {item.label}
              </NavLink>
            ) : (
              <a key={item.label} href={item.href} className={anchorClass}>
                {item.label}
              </a>
            ),
          )}
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-6">
          <NavLink
            to="/login"
            className="text-text ease-smooth hidden font-sans text-lg tracking-normal transition-colors duration-300 hover:text-white lg:block"
          >
            Sign in
          </NavLink>

          <NavLink
            to="/cart"
            type="button"
            className="hover:text-lime ease-smooth flex cursor-pointer items-center gap-2 text-white transition-colors duration-300"
            aria-label="Open cart"
          >
            <ShoppingBag size={20} strokeWidth={1.6} />
            <span className="text-lime font-sans text-lg leading-none">5</span>
          </NavLink>

          {/* BURGER */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="hover:text-lime ease-smooth flex items-center justify-center text-white transition-colors duration-300 lg:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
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
          {navItems.map((item) =>
            item.to ? (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className={mobileLinkClass}
              >
                {item.label}
              </NavLink>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={mobileAnchorClass}
              >
                {item.label}
              </a>
            ),
          )}

          <NavLink
            to="/login"
            onClick={() => setIsOpen(false)}
            className="text-lime ease-smooth hover:text-lime-hover mt-6 inline-flex w-fit items-center gap-2 font-sans text-lg transition-colors duration-300"
          >
            Sign in
            <span aria-hidden>↗</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Header;
