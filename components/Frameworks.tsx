import React from "react";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import Image from "next/image";

const Frameworks = () => {
  const skills = [
    "auth0",
    "blazor",
    "cplusplus",
    "csharp",
    "css3",
    "dotnet",
    "dotnetcore",
    "git",
    "html5",
    "javascript",
    "react",
    "sqlite",
    "tailwindcss",
    "vitejs",
    "wordpress",
  ];
  return (
    <div className="relative h-[15rem] w-full flex flex-col items-center justify-center">
      <OrbitingCircles iconSize={40}>
        {skills.map((skill, index) => (
          <Icon key={index} src={`/logos/${skill}.svg`} />
        ))}
      </OrbitingCircles>
      <OrbitingCircles iconSize={25} radius={100} reverse>
        {skills.reverse().map((skill, index) => (
          <Icon key={index} src={`/logos/${skill}.svg`} />
        ))}
      </OrbitingCircles>
    </div>
  );
};

export default Frameworks;

const Icon = ({ src }: { src: string }) => {
  return (
    <Image
      alt="skill"
      src={src}
      className="duration-200 rounded-sm hover:scale-110"
      fill
    />
  );
};
