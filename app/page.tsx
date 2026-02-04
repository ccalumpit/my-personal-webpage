"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";

const About = dynamic(() => import("@/components/About"), { ssr: false });
const Projects = dynamic(() => import("@/components/Projects"), { ssr: false });
const Artworks = dynamic(() => import("@/components/Artworks"), { ssr: false });
const Contact = dynamic(() => import("@/components/Contact"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });

export default function HomePage() {
  return (
    <>
      <Navbar />
      <About />
      <Projects />
      <Artworks />
      <Contact />
      <Footer />
    </>
  );
}
