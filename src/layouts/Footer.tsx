import { MoveUpRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import { InstagramIcon } from "../assets/icons/InstagramIcon";

const Footer = () => {
  const navLink = [
    {
      to: "/products",
      label: "Shop all",
    },
    {
      to: "/cart",
      label: "Your bag",
    },
    {
      to: "/admin",
      label: "Dashboard",
    },
  ];

  return (
    <footer className="border-border mt-auto border-t px-6 py-14 sm:px-8 lg:py-16">
      <div className="noir-container bg-bg">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[1fr_auto_auto] md:gap-16 lg:gap-24">
          {/* BRAND */}
          <div>
            <NavLink to="/" className="relative inline-block shrink-0">
              <span className="font-heading text-4xl leading-none font-bold tracking-tight text-white">
                NOIR
              </span>
              <span className="text-muted-light absolute -top-1 -right-3 font-sans text-sm leading-none">
                ®
              </span>
            </NavLink>

            <p className="text-muted mt-4 max-w-[280px] font-sans text-lg leading-relaxed">
              Objects with intention. Made to live with.
            </p>
          </div>

          {/* EXPLORE */}
          <div className="flex flex-col gap-5">
            <p className="text-muted-dark tracking-micro font-sans text-base uppercase">
              explore
            </p>

            <nav className="flex flex-col gap-3">
              {navLink.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-text-light hover:text-lime text-md ease-smooth font-sans tracking-normal transition-colors duration-300 ${
                      isActive ? "text-lime" : ""
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* CONNECT */}
          <div className="flex flex-col gap-5">
            <p className="text-muted-dark tracking-micro font-sans text-base uppercase">
              connect
            </p>

            <nav className="flex flex-col gap-3">
              <a
                href="/#contact"
                className="text-text-light hover:text-lime text-md ease-smooth flex items-center gap-2 font-sans tracking-normal transition-colors duration-300"
              >
                Get in touch
                <MoveUpRight size={14} strokeWidth={1.5} />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-light hover:text-lime text-md ease-smooth flex items-center gap-2 font-sans tracking-normal transition-colors duration-300"
              >
                Instagram
                <InstagramIcon className="h-[14px] w-[14px]" />
              </a>
            </nav>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-border mt-12 flex flex-col gap-4 border-t pt-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-dark tracking-micro font-sans text-base uppercase">
            © {new Date().getFullYear()} NOIR STUDIO
          </p>

          <p className="text-muted-dark tracking-micro font-sans text-base uppercase">
            DESIGNED FOR EVERYDAY
          </p>

          <p className="text-muted-dark tracking-micro font-sans text-base uppercase">
            TERMS · PRIVACY
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
