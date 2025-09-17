import { MyProject } from "@/lib/constants";
import Image from "next/image";
import React, { useState } from "react";
import rightArrow from "@/public/arrow-right.svg";
import ProjectDetails from "./ProjectDetails";

const Project = ({
  project,
  setPreview,
}: {
  project: MyProject;
  setPreview: (image: string | null) => void;
}) => {
  const [isHidden, setIsHidden] = useState(false);
  return (
    <>
      <div
        className="flex-wrap items-center py-10 justify-between space-y-14 sm:flex sm:space-y-0 bg-background "
        onMouseEnter={() => setPreview(project.image)}
        onMouseLeave={() => setPreview(null)}
      >
        <div>
          <p className="text-2xl">{project.title}</p>
          <div className="flex gap-5 mt-2 text-primary">
            {project.tags.map((tag) => (
              <span key={tag.id}>{tag.name}</span>
            ))}
          </div>
        </div>
        <button
          onClick={() => setIsHidden(true)}
          className="flex items-center gap-1 cursor-pointer hover:-translate-y-1 duration-200"
        >
          Read More
          <Image
            src={rightArrow}
            alt="arrow"
            width={20}
            height={20}
            className="w-5"
          />
        </button>
      </div>
      <div className="bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full" />
      {isHidden && (
        <ProjectDetails
          project={project}
          closeModal={() => setIsHidden(false)}
        />
      )}
    </>
  );
};

export default Project;
