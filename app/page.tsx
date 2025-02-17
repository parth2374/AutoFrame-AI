"use client"

import Apps from "./_components/LandingPage/Apps";
import Comparison from "./_components/LandingPage/Comparision";
import Footer from "./_components/LandingPage/Footer";
import Hero from "./_components/LandingPage/Hero";
import Navbar from "./_components/LandingPage/Navbar";
import People from "./_components/LandingPage/People";
import Stats from "./_components/LandingPage/Stats";

export default function Home() {
  return (
    <div className="relative bg-[#09090B]">
      <Navbar />
      <div className="max-w-screen-xl mx-auto overflow-hidden">
        <Hero />
        <Apps />
        <Comparison />
        <Stats />
        <People />
      </div>
      <Footer />
      <svg
        className="absolute top-0 left-0 bottom-0 right-0 opacity-20 "
        width="100%"
        height="100%"
      >
        <pattern
          id="smallGrid"
          width="25"
          height="25"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="10" cy="10" r="1" fill="#fff" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#smallGrid)" />
      </svg>
    </div>
  );
}
