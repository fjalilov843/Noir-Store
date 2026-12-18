import { NavLink } from "react-router-dom";

const Logo = () => {
  return (
    <NavLink to="/" className="relative inline-block shrink-0">
      <span className="font-heading text-4xl leading-none font-bold tracking-tight text-white">
        NOIR
      </span>
      <span className="text-muted-light absolute -top-1 -right-3 font-sans text-sm leading-none">
        ®
      </span>
    </NavLink>
  );
};

export default Logo;
