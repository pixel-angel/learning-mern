
import { useState } from "react";
import { MessageCircleHeart, Bird, CirclePlay, Rss, Menu, X } from "lucide-react";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "Stories", href: "#stories" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <nav className="border-b border-line py-5">

      <div className="flex items-center justify-between">

        <a href="#home" className="font-heading text-sm font-extrabold">
          THE MARGIN<span className="text-terracotta">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-terracotta transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-4">
          <MessageCircleHeart size={17} />
          <Bird size={17} />
          <CirclePlay size={17} />
          <Rss size={17} />
        </div>

        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

      </div>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-5 pt-6 text-sm font-medium">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="hover:text-terracotta"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}

    </nav>
  );
}

export default Navbar;
