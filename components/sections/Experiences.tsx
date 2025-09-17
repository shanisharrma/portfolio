import React from "react";
import { Timeline } from "../ui/timeline";
import { experiences } from "@/lib/constants";

const Experiences = () => {
  return (
    <div className="relative min-h-screen my-12 w-11/12 lg:max-w-[1280px] mx-auto overflow-hidden">
      <Timeline data={experiences} />
    </div>
  );
};

export default Experiences;
