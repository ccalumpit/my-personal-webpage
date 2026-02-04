import { useEffect, useState } from "react";
import Image from "next/image";
import myPhoto from "../res/photo.jpg";
export default function About() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="about"
      className="py-20 px-4 max-w-5xl mx-auto transition-all duration-700 ease-out"
      style={{ 
        transform: visible ? "translateY(0)" : "translateY(50px)", 
        opacity: visible ? 1 : 0 
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
        <div className="flex justify-center group">
          <Image 
            src={myPhoto}
            alt="My Photo"
            className="rounded-2xl shadow-xl w-full max-w-sm object-cover aspect-square transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <div className="group bg-gray-50 p-8 rounded-2xl border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:bg-white">
          <h2 className="text-4xl font-bold mb-12 text-center transition-colors duration-300 group-hover:text-[#001496]">About Me</h2>
          <p className="text-gray-700 leading-relaxed">
            My name is Cindy Mariel Malaluan Calumpit. I am a second year Bachelor of Science in Computer Science student. Currently, studying at Ateneo de Davao University. A future goal of mine is to become a Cybersecurity professional.
            <br/><br/>
            I am dedicated to creating user friendly interface, making good connections, and building new experience. I have exceptional skills in Python, Java, Visual Basic, HTML, JavaScript, CSS, and C++. Aside from coding, I also apply my personal designs in my work through icons and background designs.
          </p>
        </div>
      </div>

      <div className="group bg-gray-50 p-8 rounded-2xl border border-gray-100 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:bg-white">
        <h3 className="text-2xl font-semibold mb-4 transition-colors duration-300 group-hover:text-[#001496]"> More Info </h3>
        <p className="text-gray-700 leading-relaxed">
          Graduated high school from Notre Dame of Kidapawan City.
          <br/>
          I love puzzles and problem solving, which led me to my chosen course. My hobbies include drawing, reading, running, photography, playing instruments (piano & guitar), and playing games.
          I also like learning new languages. I can speak fluent English, Filipino, Cebuano, and have knowledge in speaking in Nihongo, Korean, Spanish, and Portugese.
        </p>
      </div>
    </section>
  );
}