
import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "home"],
    ["About", "about"],
    ["Skills", "skills"],
    ["Experience", "experience"],
    ["Projects", "projects"],
    ["Contact", "contact"],
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-[#090817]/80 backdrop-blur-xl border-b border-white/10">

      <nav className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        <a href="#home" className="text-2xl font-bold text-white">
          Suraj<span className="text-purple-400">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map(([name, id]) => (
            <a
              key={id}
              href={`#${id}`}
              className="text-sm text-zinc-300 hover:text-purple-400 transition"
            >
              {name}
            </a>
          ))}
        </div>

        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </nav>

      {menuOpen && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-5 bg-[#090817]">
          {links.map(([name, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
              className="text-zinc-300 hover:text-purple-400"
            >
              {name}
            </a>
          ))}
        </div>
      )}

    </header>
  );
};

export default Navbar;