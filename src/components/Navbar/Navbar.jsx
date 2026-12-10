import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 80) {
        // Scrolling Down
        setShowNavbar(false);
      } else {
        // Scrolling Up
        setShowNavbar(true);
      }

      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 bg-[#081b29]/80 backdrop-blur-md border-b border-cyan-500/20 shadow-lg transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        {/* Logo */}
        <NavLink to="/">
          <h1 className="text-4xl font-extrabold tracking-wide text-white cursor-pointer select-none">
            JAMC<span className="text-cyan-400">.</span>
          </h1>
        </NavLink>

        {/* Navigation */}
        <nav>
          <ul className="flex gap-10">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink to={link.path}>
                  {({ isActive }) => (
                    <div
                      className={`relative text-lg font-medium transition-all duration-300 hover:-translate-y-1 ${
                        isActive
                          ? "text-cyan-400"
                          : "text-white hover:text-cyan-400"
                      }`}
                    >
                      {link.name}

                      <span
                        className={`absolute left-0 -bottom-1 h-[2px] bg-cyan-400 transition-all duration-300 ${
                          isActive ? "w-full" : "w-0"
                        }`}
                      ></span>
                    </div>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </header>
  );
}