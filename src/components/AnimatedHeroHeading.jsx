"use client";

import { motion } from "motion/react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const wordVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

function normalizeLine(line) {
  if (typeof line === "string") {
    return {
      words: line.split(/\s+/).filter(Boolean),
      accentIndexes: [],
    };
  }

  return {
    words: line.words ?? [],
    accentIndexes: line.accentIndexes ?? [],
  };
}

export function AnimatedHeroHeading({
  lines,
  className = "",
  lineClassName = "flex flex-wrap gap-x-4",
  accentWordClassName = "text-[#d4af37]",
}) {
  const normalizedLines = lines.map(normalizeLine);
  const ariaLabel = normalizedLines.flatMap((line) => line.words).join(" ");

  return (
    <motion.h1
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      aria-label={ariaLabel}
      className={className}
    >
      {normalizedLines.map((line, lineIndex) => (
        <div key={lineIndex} className={lineClassName}>
          {line.words.map((word, wordIndex) => {
            const isAccent = line.accentIndexes.includes(wordIndex);

            return (
              <motion.span
                key={`${lineIndex}-${wordIndex}`}
                variants={wordVariants}
                className={`inline-block ${isAccent ? accentWordClassName : ""}`}
                animate={
                  isAccent
                    ? {
                        textShadow: [
                          "0 0 0px rgba(212,175,55,0)",
                          "0 0 25px rgba(212,175,55,0.8)",
                          "0 0 0px rgba(212,175,55,0)",
                        ],
                      }
                    : undefined
                }
                transition={
                  isAccent
                    ? {
                        duration: 3,
                        repeat: Infinity,
                        repeatDelay: 2,
                      }
                    : undefined
                }
              >
                {word}
              </motion.span>
            );
          })}
        </div>
      ))}
    </motion.h1>
  );
}
