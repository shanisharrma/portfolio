import { MyProject } from "@/lib/constants";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import close from "@/public/close.svg";
import arrowUp from "@/public/arrow-up.svg";

const ProjectDetails = ({
  project,
  closeModal,
}: {
  project: MyProject;
  closeModal: () => void;
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center w-full h-full overflow-hidden backdrop-blur-sm">
      <motion.div
        className="relative max-w-2xl border shadow-sm rounded-2xl bg-gradient-to-r from-midnight to-navy border-white/10"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0 }}
      >
        <div className="relative w-full aspect-video rounded-t-2xl overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover rounded-t-2xl"
            priority
          />
        </div>
        <button
          onClick={closeModal}
          className="absolute p-2 rounded-sm top-5 right-5 bg-midnight hover:bg-gray-500"
        >
          <Image src={close} alt="arrow" width={20} height={20} />
        </button>
        <div className="p-5">
          <h5 className="mb-2 text-2xl font-bold text-white">
            {project.title}
          </h5>
          <p className="mb-3 font-normal text-neutral-400">
            {project.description}
          </p>
          {project.subDescription.map((subDesc, index) => (
            <p key={index} className="mb-3 font-normal text-neutral-400">
              {subDesc}
            </p>
          ))}
          <div className="flex items-center justify-between mt-4 hover:-translate-y-1 duration-200">
            <div className="flex gap-3">
              {project.tags.map((tag) => (
                <Image
                  key={tag.id}
                  alt={tag.name}
                  src={tag.path}
                  width={40}
                  height={40}
                  className="rounded-lg size-10 "
                />
              ))}
            </div>
            <a
              href={project.href}
              className="inline-flex items-center gap-1 font-medium cursor-pointer hover:-translate-y-1 duration-200"
            >
              View Project
              <Image src={arrowUp} alt="open-link" width={15} height={15} />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;
