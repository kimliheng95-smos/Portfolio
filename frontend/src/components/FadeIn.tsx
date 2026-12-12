import React from "react";
import { motion } from "framer-motion";

type SupportedElement = "div" | "section" | "article" | "header" | "footer" | "nav" | "span";

const motionElementCache: Record<SupportedElement, React.ElementType> = {
  div: motion.create("div"),
  section: motion.create("section"),
  article: motion.create("article"),
  header: motion.create("header"),
  footer: motion.create("footer"),
  nav: motion.create("nav"),
  span: motion.create("span"),
};

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: SupportedElement;
  className?: string;
  style?: React.CSSProperties;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = "div",
  className = "",
  style,
}) => {
  const MotionTag = motionElementCache[as];

  return (
    <MotionTag
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </MotionTag>
  );
};
