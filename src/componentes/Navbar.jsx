import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { GiftIcon } from "@animateicons/react/lucide";

const links = [
  { to: "/", label: "Home" },
  { to: "/gifts", label: "Gifts" },
  { to: "/offers", label: "Offers" },
  { to: "/about", label: "About" },
];

const Navbar = () => {
  const [showNav, setShowNav] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const hideTimer = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 10 || currentScrollY < lastScrollY.current) {
        setShowNav(true);
      } else if (currentScrollY > lastScrollY.current && currentScrollY > 150) {
        setShowNav(false);
        setMenuOpen(false);
      }
      clearTimeout(hideTimer.current);
      if (currentScrollY > 10) {
        hideTimer.current = setTimeout(() => setShowNav(false), 3000);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(hideTimer.current);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <nav
      aria-label="Main navigation"
      className={`fixed left-1/2 top-3 z-50 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2 rounded-2xl border border-white/15 bg-black/70 px-4 py-3 shadow-lg backdrop-blur-xl transition-all duration-300 sm:top-4 sm:px-6 sm:py-4 ${showNav ? "translate-y-0 opacity-100" : "-translate-y-32 pointer-events-none opacity-0"}`}
    >
      <div className="flex items-center justify-between gap-3">
        <Link to="/" className="flex min-w-0 items-center gap-2 text-lg font-bold text-white sm:text-xl">
          <span>GP</span>
          <GiftIcon size={20} duration={1} color="#ff0000" />
          <span>shop</span>
        </Link>

        <div className="hidden items-center gap-5 md:flex lg:gap-8">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`font-medium transition hover:text-blue-200 ${location.pathname === to ? "text-white" : "text-white/80"}`}
            >
              {label}
            </Link>
          ))}
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-white/20 text-white transition hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white md:hidden"
        >
          {menuOpen ? (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="m6 6 12 12M18 6 6 18" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="grid gap-1 border-t border-white/15 pt-3 mt-3 md:hidden">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`rounded-lg px-3 py-3 font-medium transition hover:bg-white/10 ${location.pathname === to ? "bg-white/10 text-white" : "text-white/85"}`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
