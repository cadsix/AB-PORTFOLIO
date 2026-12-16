"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { FADE_UP_VARIANTS, MOTION_VIEWPORT } from "@/lib/motion";

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function MotionReveal({
  children,
  className,
  delay = 0,
}: MotionRevealProps) {
  return (
    <motion.div
      variants={FADE_UP_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={MOTION_VIEWPORT}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
