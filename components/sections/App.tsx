"use client";

import { renderCanvas } from "@/lib/renderCanvas";
import React, { useEffect } from "react";
import Hero from "./Hero";
import About from "./About";
import { StackedCircularFooter } from "../ui/stacked-circular-footer";
import Projects from "./Projects";
import Experiences from "./Experiences";
import Testimonials from "./Testimonials";
import CustomCursor from "../CustomCursor";
import Navbar from "../Navbar";

const App = () => {
  useEffect(() => {
    renderCanvas();
  }, []);
  return (
    <main className="bg-background">
      <canvas
        className="pointer-events-none absolute inset-0 mx-auto"
        id="canvas"
      ></canvas>
      <CustomCursor />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Experiences />
      <Testimonials />
      <StackedCircularFooter />
    </main>
  );
};

export default App;
