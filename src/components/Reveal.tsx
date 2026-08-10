"use client";

import React from "react";
import { motion, type Variants } from "motion/react";

const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.02 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT_EXPO },
  },
};

/** Orchestrates a fade/slide-up reveal for its direct children as a section scrolls into view, once. */
export function Reveal({
  children,
  className,
  as: Component = motion.div,
}: {
  children: React.ReactNode;
  className?: string;
  as?: typeof motion.div;
}) {
  return (
    <Component
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className={className}
    >
      {children}
    </Component>
  );
}

export const RevealItem = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div variants={item} className={className}>
    {children}
  </motion.div>
);
