// import React from "react";
// import GradientBars from "../GradientBars";
// import { AnimatedGradientTextButton } from "../AnimatedGradientTextButton";
// import { InteractiveHoverButton } from "../magicui/interactive-hover-button";

// const Hero = () => {
//   return (
//     <>
//       <section className="relative min-h-screen flex flex-col items-center px-6 sm:px-8 md:px-12 overflow-hidden">
//         <div className="absolute inset-0 bg-gray-950"></div>
//         <GradientBars />
//         {/* <Navbar /> */}

//         <div className="relative z-10 text-center w-full max-w-4xl mx-auto flex flex-col items-center justify-center min-h-auto py-8 sm:py-16 my-auto">
//           <div className="mb-6 sm:mb-8">
//             <AnimatedGradientTextButton />
//           </div>

//           <h1 className="w-full text-white leading-tight tracking-tight mb-6 sm:mb-8 animate-fadeIn px-4">
//             <span className="block font-inter font-medium text-[clamp(1.5rem,6vw,3.75rem)] whitespace-nowrap">
//               Hi, I&apos;am Shani Sharma 👋,
//             </span>
//             {/* <span className="block font-instrument italic text-[clamp(1.5rem,6vw,3.75rem)] whitespace-nowrap">
//               One Experience at a Time.
//             </span> */}
//           </h1>

//           <div className="mb-6 sm:mb-10 px-4">
//             <p className="text-[clamp(1rem,3vw,1.5rem)] text-gray-400 leading-relaxed animate-fadeIn animation-delay-200 font-space">
//               A passionate Full Stack Web Developer & Java Developer, building
//               scalable applications and modern user experiences.
//             </p>
//           </div>

//           <div className="w-full max-w-2xl  mb-6 sm:mb-8 px-4 flex gap-4 items-center justify-center">
//             <InteractiveHoverButton>Hire Me</InteractiveHoverButton>
//             <InteractiveHoverButton>Download Resume</InteractiveHoverButton>
//           </div>

//           {/* <div className="flex justify-center space-x-6">
//             <a
//               href="#"
//               className="text-gray-500 hover:text-gray-300 transition-colors duration-300"
//             >
//               <Instagram
//                 size={20}
//                 className="w-5 h-5 sm:w-[22px] sm:h-[22px]"
//               />
//             </a>
//             <a
//               href="#"
//               className="text-gray-500 hover:text-gray-300 transition-colors duration-300"
//             >
//               <Linkedin size={20} className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
//             </a>
//             <a
//               href="#"
//               className="text-gray-500 hover:text-gray-300 transition-colors duration-300"
//             >
//               <Github size={20} className="w-5 h-5 sm:w-[22px] sm:h-[22px]" />
//             </a>
//           </div> */}
//         </div>
//       </section>
//     </>
//   );
// };

// export default Hero;

"use client";

import Image from "next/image";

// this is a client component
import Link from "next/link";
import { Plus } from "lucide-react";
import { TypeWriter } from "../TypeWriter";
import { AnimatedGradientTextButton } from "../AnimatedGradientTextButton";
import { ShimmerButton } from "../ui/shimmer-button";
import { RippleButton } from "../ui/ripple-button";

const Hero = () => {
  const talkAbout = [
    "Full Stack Development",
    "Java Developer",
    "MERN Stack Development",
    "Web Development",
    "Flutter Development",
  ];

  return (
    <>
      <section
        id="home"
        className="relative min-h-screen bg-transparent flex flex-col items-center justify-center px-6 sm:px-8 md:px-12 overflow-hidden"
      >
        <div className="absolute inset-0 max-md:hidden top-[45%] z-1 h-[400px] w-full bg-transparent bg-[linear-gradient(to_right,#57534e_1px,transparent_1px),linear-gradient(to_bottom,#57534e_1px,transparent_1px)] bg-[size:3rem_3rem] opacity-20 [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] dark:bg-[linear-gradient(to_right,#a8a29e_1px,transparent_1px),linear-gradient(to_bottom,#a8a29e_1px,transparent_1px)]"></div>
        <div className="flex flex-col items-center justify-center px-6 text-center z-2">
          <div className="mb-4 -mt-36 lg:mt-10 xl:mt-0">
            <AnimatedGradientTextButton />
          </div>

          <div className="mx-auto max-w-5xl">
            <div className="border-text-primary relative mx-auto h-full bg-background/85 border py-12 p-6 [mask-image:radial-gradient(800rem_96rem_at_center,white,transparent)]">
              <h1 className="flex flex-col text-center text-foreground text-4xl font-semibold leading-none tracking-tight md:flex-col lg:text-6xl xl:flex-row xl:text-8xl">
                <Plus
                  strokeWidth={4}
                  className="text-text-primary absolute -left-5 -top-5 h-10 w-10"
                />
                <Plus
                  strokeWidth={4}
                  className="text-text-primary absolute -bottom-5 -left-5 h-10 w-10"
                />
                <Plus
                  strokeWidth={4}
                  className="text-text-primary absolute -right-5 -top-5 h-10 w-10"
                />
                <Plus
                  strokeWidth={4}
                  className="text-text-primary absolute -bottom-5 -right-5 h-10 w-10"
                />
                <span>
                  Your complete platform for the
                  <span className="text-accent"> Development.</span>
                </span>
              </h1>
              <div className="flex items-center mt-4 justify-center gap-1">
                <span className="relative flex h-3 w-3 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
                </span>
                <p className="text-xs text-green-500">Available Now</p>
              </div>
            </div>

            <h1 className="mt-8 text-2xl md:text-2xl">
              Welcome to my Developer Portfolio! I&#39;m{" "}
              <span className="text-accent font-bold">Shani Sharma </span>
            </h1>

            <p className="text-primary/60 py-4">
              Welcome to my developer portfolio! I specialize in crafting
              powerful and scalable applications. I am skilled in{" "}
              <span className="text-accent font-semibold">
                <TypeWriter strings={talkAbout} />
              </span>
              .
            </p>
            <div className="flex items-center justify-center gap-2">
              <Link href="/graphic">
                <ShimmerButton
                  shimmerSize="0.15em"
                  className="px-4 py-2 bg-accent font-bold"
                >
                  Hire Me!
                </ShimmerButton>
              </Link>
              <Link href={"https://cal.com/aliimam/designali"} target="_blank">
                <RippleButton className="rounded-full px-4 py-2 font-bold text-accent border-accent bg-background">
                  Resume
                </RippleButton>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Image
        width={1512}
        height={550}
        className="absolute left-1/2 top-0 z-10 -translate-x-1/2"
        src="https://raw.githubusercontent.com/designali-in/designali/refs/heads/main/apps/www/public/images/gradient-background-top.png"
        alt=""
        role="presentation"
        priority
      />
    </>
  );
};
export default Hero;
