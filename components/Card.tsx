import React from "react";
import { motion } from "framer-motion";

const Card = ({
  style,
  text,
  image,
  containerRef,
}: {
  style: object;
  text?: string;
  image?: string;
  containerRef: React.RefObject<Element | null>;
}) => {
  return image && !text ? (
    <motion.img
      src={image}
      alt={String(image)}
      className="absolute w-15 cursor-grab"
      style={style}
      whileHover={{ scale: 1.05 }}
      drag
      dragConstraints={containerRef}
      dragElastic={1}
    />
  ) : (
    <motion.div
      className="absolute px-1 py-4 text-xl text-center rounded-full ring ring-gray-950/[.2] dark:ring-gray-50/[.10] font-extralight bg-gray-950/[0.1] dark:bg-gray-50/[.10] w-[12rem] cursor-grab"
      style={style}
      whileHover={{ scale: 1.05 }}
      drag
      dragConstraints={containerRef}
      dragElastic={1}
    >
      {text}
    </motion.div>
  );
};

export default Card;
