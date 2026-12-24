
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Menu,
  X,
  Search,
  ShoppingBag,
  ArrowUpRight,
  Sun,
  Moon,
  Phone,
} from "lucide-react";
import { useTheme } from "../hooks/useTheme";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Products", href: "#products" },
  { label: "Categories", href: "#categories" },
  { label: "About", href: "#about" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");

  const { isDark, toggleTheme } = useTheme();

  const closeMenu = () => setMenuOpen(false);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!search.trim()) return;

    window.location.href = `/products?search=${encodeURIComponent(search.trim())}`;
    setSearchOpen(false);
  };

  return (
    <header className="relative z-[100] bg-background">

      {/* Announcement bar - desktop */}
      <div className="hidden h-8 items-center justify-between bg-[#14271e] px-6 text-white md:flex">
        <span className="text-[9px] font-medium tracking-[0.22em]">
          QUALITY MATERIALS. TRUSTED FOUNDATIONS.
        </span>

        <span className="text-[9px] tracking-[0.18em] text-[#d6b982]">
          BUILD STRONGER TOGETHER
        </span>

        <a
          href="#contact"
          className="flex items-center gap-1 text-[9px] tracking-wider text-white/80 transition hover:text-[#d6b982]"
        >
          CONTACT US <ArrowUpRight size={12} />
        </a>
      </div>

      {/* Main navigation */}
      <div className="container-main flex h-[68px] items-center justify-between gap-4 sm:h-[76px]">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex shrink-0 items-center"
          aria-label="Ali Cement House home"
        >
          <img
            src="/image/logo_2.png"
            alt="Ali Cement House"
            className="h-12 w-auto max-w-[190px] object-contain sm:h-[58px] sm:max-w-[230px]"
          />
        </a>

        {/* Desktop links */}
        <nav className="hidden h-full items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 lg:flex">

          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Toggle search"
            className="btn-icon"
          >
            <Search size={18} />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="btn-icon"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <a href="#cart" aria-label="Shopping cart" className="btn-icon relative">
            <ShoppingBag size={18} />
            <span className="absolute right-[7px] top-[7px] h-1.5 w-1.5 rounded-full bg-gold" />
          </a>

          <a
            href="#contact"
            className="btn btn-primary ml-3 !min-h-[40px] !rounded-sm !px-5"
          >
            GET A QUOTE
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-1 lg:hidden">

          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search"
            className="btn-icon !h-10 !w-10 border-0 bg-transparent"
          >
            <Search size={19} />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="btn-icon !h-10 !w-10 border-0 bg-transparent"
          >
            {isDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="btn-icon !h-10 !w-10 border-0 bg-transparent"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {/* Animated search */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-border bg-surface"
          >
            <form
              onSubmit={handleSearch}
              className="container-main flex items-center gap-3 py-3"
            >
              <Search size={18} className="shrink-0 text-gold" />

              <input
                autoFocus
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search cement, steel, bricks..."
                className="input min-h-10 border-0 bg-transparent shadow-none focus:ring-0"
              />

              <button type="submit" className="btn btn-primary btn-sm">
                SEARCH
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute left-0 right-0 top-full overflow-hidden border-t border-border bg-background shadow-theme-lg lg:hidden"
          >
            <nav className="container-main flex flex-col py-3">

              {navLinks.map((link, index) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  initial={{ x: -15, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.06 }}
                  className="flex items-center justify-between border-b border-border py-4 text-sm font-medium text-foreground-secondary transition hover:text-gold"
                >
                  {link.label}
                  <ArrowUpRight size={16} className="text-gold" />
                </motion.a>
              ))}

              <a
                href="#contact"
                onClick={closeMenu}
                className="btn btn-primary mt-5 w-full"
              >
                <Phone size={16} />
                CONTACT US
              </a>

              <p className="mt-5 text-center text-[9px] tracking-[0.2em] text-muted">
                QUALITY · STRENGTH · TRUST
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
