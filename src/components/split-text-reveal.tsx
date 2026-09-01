"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SplitTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  wordMode?: boolean;
}

export function SplitTextReveal({
  text,
  className,
  delay = 0,
  wordMode = false,
}: SplitTextRevealProps) {
  const items = wordMode ? text.split(" ") : text.split("");

  return (
    <span className={cn("inline-block", className)}>
      {items.map((item, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "100%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
              duration: 0.8,
              ease: [0.76, 0, 0.24, 1], // Premium snappy ease
              delay: delay + i * (wordMode ? 0.04 : 0.02),
            }}
          >
            {item === " " && !wordMode ? "\u00A0" : item}
            {wordMode && i !== items.length - 1 && "\u00A0"}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
