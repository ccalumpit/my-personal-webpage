import { useState } from "react";
import Image from "next/image";

import itcImg from "@/res/itc.png"; 
import duiImg from "@/res/dui.png";
import paletteImg from "@/res/color.png"; 
import kanbanImg from "@/res/kanban.png";

export default function Projects() {
  const projects = [
    { 
      name: "First Year Project", 
      link: "https://github.com/ccalumpit/ccalumpit.github.com",
      image: itcImg,
      description: "Assignment compilation from my first year in Computer Science. Includes a conversion computer, an income tax calculator, a factorial and average calculator, and a simple payroll."
    },
    { 
      name: "Dui", 
      link: "https://github.com/ccalumpit/Dui",
      image: duiImg,
      description: "A simple task tracker application. A second year group project for OOP." 
    },
    { 
      name: "Color Palette Generator", 
      link: "https://github.com/ccalumpit/color-palette",
      image: paletteImg,
      description: "A simple color palette generator modification. Generate a randomized color palette. Copy! Paste! Color!"
    },
    { 
      name: "Kanban Board", 
      link: "https://github.com/dbdbdap/kanban-board-edp",
      image: kanbanImg,
      description: "A simple kanban board modification. Includes a simple and clean user interface, add-edit-delete features, a search and filter operation. Second year project for an Event Driven Programming class."
    },
  ];

  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="projects" className="py-20 px-4 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-12 text-center">Projects</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((proj, idx) => (
          <a
            key={idx}
            href={proj.link}
            target="_blank" 
            rel="noopener noreferrer"
            className={`group overflow-hidden border rounded-xl bg-white transition-all duration-300 ${
              hovered === idx ? "scale-105 shadow-2xl border-[#001496]" : "shadow-md"
            }`}
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="relative h-48 w-full overflow-hidden bg-gray-200">
              <Image 
                src={proj.image as any} 
                alt={proj.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold mb-2 group-hover:text-[#001496] transition-colors">
                {proj.name}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {proj.description}
              </p>
              <div className="mt-4 text-[#001496] text-xs font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                View on GitHub →
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}