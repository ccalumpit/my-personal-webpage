import Image from "next/image";

import art1 from "@/res/artworks/1.jpg";
import art2 from "@/res/artworks/2.jpg";
import art3 from "@/res/artworks/3.jpg";
import art4 from "@/res/artworks/4.jpg";
import art5 from "@/res/artworks/5.jpg";
import art6 from "@/res/artworks/6.jpg";
import art7 from "@/res/artworks/7.jpg";
import art8 from "@/res/artworks/8.jpg";
import art9 from "@/res/artworks/9.jpg";
import art10 from "@/res/artworks/10.jpg";
import art11 from "@/res/artworks/11.jpg";
import art12 from "@/res/artworks/12.jpg";

export default function Artworks() {
  const artworks = [
    { id: 1, src: art1 }, { id: 2, src: art2 }, { id: 3, src: art3 }, { id: 4, src: art4 },
    { id: 5, src: art5 }, { id: 6, src: art6 }, { id: 7, src: art7 }, { id: 8, src: art8 },
    { id: 9, src: art9 }, { id: 10, src: art10 }, { id: 11, src: art11 }, { id: 12, src: art12 },
  ];

  return (
    <section id="artworks" className="py-20 px-4 max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold mb-12 text-center text-black">Some of my Personal Sketches</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {artworks.map((art) => (
          <div key={art.id} 
            className="group relative aspect-square overflow-hidden rounded-xl border border-white/10 shadow-lg transition-all duration-500 hover:scale-[1.02] hover:border-blue-400/50">
            <Image src={art.src} alt={`Artwork ${art.id}`} fill placeholder="blur"
              className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
          </div>
        ))}
      </div>
    </section>
  );
}