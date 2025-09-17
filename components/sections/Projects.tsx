import React, { useState } from "react";
import { myProjects, MyProject } from "@/lib/constants";
import Project from "../Project";
import { motion, useMotionValue, useSpring } from "framer-motion";

const Projects = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 10, stiffness: 50 });
  const springY = useSpring(y, { damping: 10, stiffness: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    x.set(e.clientX + 20);
    y.set(e.clientY + 20);
  };

  const [preview, setPreview] = useState<string | null>(null);
  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative min-h-screen mt-20 md:mt-30 w-11/12 max-w-[1280px] mx-auto"
    >
      <h2 className="font-bold text-3xl md:text-4xl text-center text-foreground">
        My Selected Projects
      </h2>
      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent mt-12 h-[1px] w-full"></div>
      {myProjects.map((project: MyProject) => (
        <Project key={project.id} project={project} setPreview={setPreview} />
      ))}
      {preview && (
        <motion.img
          className="fixed top-0 left-0 z-50 object-cover h-56 rounded-lg shadow-lg pointer-events-none w-80"
          src={preview}
          style={{ x: springX, y: springY }}
        />
      )}
    </section>
  );
};

export default Projects;
