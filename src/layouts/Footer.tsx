import { MoveUpRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import { InstagramIcon } from "../assets/icons/InstagramIcon";
import Logo from "../components/ui/Logo";
import { useTranslation } from "react-i18next";

type FooterNavItem = {
  to: string;
  labelKey: string;
};

const footerNavItems: FooterNavItem[] = [
  { to: "/", labelKey: "footer.nav.home" },
  { to: "/products", labelKey: "footer.nav.shopAll" },
  { to: "/cart", labelKey: "footer.nav.yourBag" },
];

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="border-border bg-panel-dark mt-auto border-t py-14 lg:py-16">
      <div className="noir-container">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[1fr_auto_auto] md:gap-16 lg:gap-24">
          {/* BRAND */}
          <div>
            <Logo />

            <p className="text-muted mt-4 max-w-[280px] font-sans text-lg leading-relaxed">
              {t("footer.brandTagline")}
            </p>
          </div>

          {/* EXPLORE */}
          <div className="flex flex-col gap-5">
            <p className="text-muted-dark tracking-micro font-sans text-base uppercase">
              {t("footer.explore")}
            </p>

            <nav className="flex flex-col gap-3">
              {footerNavItems.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-text-light hover:text-lime text-md ease-smooth font-sans tracking-normal transition-colors duration-300 ${
                      isActive ? "text-lime" : ""
                    }`
                  }
                >
                  {t(link.labelKey)}
                </NavLink>
              ))}
            </nav>
          </div>

          {/* CONNECT */}
          <div className="flex flex-col gap-5">
            <p className="text-muted-dark tracking-micro font-sans text-base uppercase">
              {t("footer.connect")}
            </p>

            <nav className="flex flex-col gap-3">
              <a
                href="/#contact"
                className="text-text-light hover:text-lime text-md ease-smooth flex items-center gap-2 font-sans tracking-normal transition-colors duration-300"
              >
                {t("footer.getInTouch")}
                <MoveUpRight size={14} strokeWidth={1.5} />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-light hover:text-lime text-md ease-smooth flex items-center gap-2 font-sans tracking-normal transition-colors duration-300"
              >
                {t("footer.instagram")}
                <InstagramIcon className="h-[14px] w-[14px]" />
              </a>
            </nav>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-border mt-12 flex flex-col gap-4 border-t pt-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-muted-dark tracking-micro font-sans text-base uppercase">
            {t("footer.copyright", { year: new Date().getFullYear() })}
          </p>

          <p className="text-muted-dark tracking-micro font-sans text-base uppercase">
            {t("footer.designedForEveryday")}
          </p>

          <p className="text-muted-dark tracking-micro font-sans text-base uppercase">
            {t("footer.termsPrivacy")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
