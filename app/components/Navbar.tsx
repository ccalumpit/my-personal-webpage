import { useState, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed w-full z-50 transition-all duration-300 bg-gray-100 shadow-md border-b border-gray-300">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <div className="font-bold text-2xl text-[#001496]">Personal Website</div>
        <div className="hidden md:flex space-x-4">
          <a href="#about" className="text-gray-700 p-1.5 hover:text-[#001496]">
            Home
          </a>
          <a href="#about" className="text-gray-700 p-1.5 hover:text-[#001496]">
            About
          </a>
          <a href="#projects" className="text-gray-700 p-1.5 hover:text-[#001496]">
            Projects
          </a>
          <a href="#artworks" className="text-gray-700 p-1.5 hover:text-[#001496]">
            Artworks
          </a>
          <a href="#contact" className="text-gray-700 p-1.5 hover:text-[#001496]">
            Contact
          </a>
        </div>
      {/*mobile view*/}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700">
            {isOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white px-4 pb-4 flex flex-col space-y-2">
          <a href="#about" className="text-gray-700 hover:text-[#001496]">
            Home
          </a>
          <a href="#about" className="text-gray-700 hover:text-[#001496]">
            About
          </a>
          <a href="#projects" className="text-gray-700 hover:text-[#001496]">
            Projects
          </a>
          <a href="#artworks" className="text-gray-700 hover:text-[#001496]">
            Artworks
          </a>
          <a href="#contact" className="text-gray-700 hover:text-[#001496]">
            Contact
          </a>
        </div>
      )}
    </nav>
  );
}
