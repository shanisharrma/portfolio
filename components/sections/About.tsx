import Image from "next/image";
import React, { useRef } from "react";
import person from "@/public/images/person.png";
import Card from "../Card";
import { Globe } from "../Globe";
import CopyEmailButton from "../CopyEmailButton";
import Frameworks from "../Frameworks";

const About = () => {
  const grid2ContainerRef = useRef<Element>(null);
  return (
    <>
      <section className="w-11/12 max-w-[1280px] mx-auto">
        <h2 className="font-bold text-3xl md:text-4xl text-center text-foreground">
          About Me
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
          {/* grid 1 */}
          <div className="flex items-end p-6 border border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05] dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15] transform-gpu transition-all ease-out rounded-2xl row-span-2 md:col-span-3 h-[15rem] md:h-full relative overflow-hidden hover:-translate-y-1 duration-200">
            <div className="absolute bottom-0 md:-bottom-[6rem] lg:-bottom-[2rem] left-0 right-0 w-full h-full content-baseline">
              <Image
                alt="coding-pov"
                src={person}
                fill
                className="object-contain  md:scale-[1.15] lg:scale-[1]"
              />
            </div>
            <div className="z-10">
              <p className="mt-2 mb-2 text-xl font-bold text-foreground">
                Hi, I&apos;m Shani Sharma
              </p>
              <p className="text-gray-700 text-sm md:text-base text-pretty">
                Over last 4 years, I developed my frontend and backend dev
                skills to deliver dynamic and software and web applications
              </p>
            </div>
            <div className="absolute inset-x-0 pointer-events-none -bottom-4 sm:h-1/2 bg-gradient-to-t from-background/90 to-gray-950/[.0]"></div>
          </div>

          {/* Grid 2 */}
          <div className="p-6 border border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05] dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15] transform-gpu transition-all ease-out rounded-2xl row-span-1 md:col-span-3 h-[15rem] md:h-full relative overflow-hidden hover:-translate-y-1 duration-200">
            <div className="flex items-center justify-center w-full h-full">
              <p className="flex items-end text-5xl text-gray-950/[.1] dark:text-gray-50/[.10]">
                CODE IS CRAFT
              </p>
              <Card
                style={{ rotate: "75deg", p: "30%", left: "20%" }}
                text="GRASP"
                containerRef={grid2ContainerRef}
              />
              <Card
                style={{ rotate: "-30deg", top: "60%", left: "45%" }}
                text="SOLID"
                containerRef={grid2ContainerRef}
              />
              <Card
                style={{ rotate: "90deg", bottom: "30%", left: "70%" }}
                text="DESIGN PATTERNS"
                containerRef={grid2ContainerRef}
              />
              <Card
                style={{ rotate: "-45deg", top: "55%", left: "0%" }}
                text="DESIGN PRINCIPLES"
                containerRef={grid2ContainerRef}
              />
              <Card
                style={{ rotate: "20deg", top: "10%", left: "38%" }}
                text="SRP"
                containerRef={grid2ContainerRef}
              />
              <Card
                style={{ rotate: "30deg", top: "70%", left: "70%" }}
                image="logos/csharp-pink.png"
                containerRef={grid2ContainerRef}
              />
              <Card
                style={{ rotate: "-45deg", top: "70%", left: "25%" }}
                image="logos/dotnet-pink.png"
                containerRef={grid2ContainerRef}
              />
              <Card
                style={{ rotate: "-45deg", top: "5%", left: "10%" }}
                image="logos/blazor-pink.png"
                containerRef={grid2ContainerRef}
              />
            </div>
          </div>

          {/* Grid 3 */}
          <div
            className="p-6 bg-gradient-to-tl from-background via-primary/20 to-background/80 border border-gray-950/[.1]
dark:border-gray-50/[.1] rounded-2xl row-span-1 md:col-span-3 h-[15rem] md:h-full relative overflow-hidden hover:-translate-y-1 duration-200"
          >
            <p className="mt-2 mb-2 text-xl font-bold text-foreground">
              Time Zone
            </p>
            <p className="text-neutral-400 text-sm md:text-base text-pretty">
              I&apos;m base in Mars, and open to remote work worldwide
            </p>
            <figure className="absolute left-[30%] top-[20%]">
              <Globe />
            </figure>
          </div>

          {/* Grid 4 */}
          <div
            className="p-6 bg-gradient-to-tr from-background via-primary/20 to-background/80 border border-gray-950/[.1]
dark:border-gray-50/[.1] rounded-2xl row-span-1 md:col-span-2 h-[15rem] md:h-full relative overflow-hidden hover:-translate-y-1 duration-200"
          >
            <div className="flex flex-col items-center justify-center gap-4 size-full">
              <p className="text-center mt-2 mb-2 text-2xl text-foreground">
                Do you want to start a project together?
              </p>
              <CopyEmailButton />
            </div>
          </div>

          {/* Grid 5 */}
          <div className="p-6 border border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05] dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15] transform-gpu transition-all ease-out rounded-2xl row-span-1 md:col-span-4 h-[15rem] md:h-full relative overflow-hidden hover:-translate-y-1 duration-200">
            <div className="z-10 w-[50%]">
              <p className="mt-2 mb-2 text-xl font-bold text-foreground">
                Tech Stack
              </p>
              <p className="text-neutral-400 text-sm md:text-base text-pretty">
                I specialize in a variety of languages, frameworks, and tools
                that allow me to build robust and scalable applications.
              </p>
            </div>
            <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
              <Frameworks />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
