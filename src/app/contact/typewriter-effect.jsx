"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "../../lib/utils";

export const TypewriterEffect = ({ words, className, cursorClassName }) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        const current = words[currentWordIndex];
        const fullText = current.text;

        if (isDeleting) {
          setCurrentText((prev) => prev.substring(0, prev.length - 1));
        } else {
          setCurrentText(fullText.substring(0, currentText.length + 1));
        }

        if (!isDeleting && currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && currentText === "") {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentWordIndex, words]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <div className={cn("inline-block", className)}>
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={words[currentWordIndex]?.className}
      >
        {currentText}
      </motion.span>
      <motion.span
        animate={{ opacity: showCursor ? 1 : 0 }}
        transition={{ duration: 0.1 }}
        className={cn("inline-block ml-1 w-1 bg-gray-800", cursorClassName)}
      >
        |
      </motion.span>
    </div>
  );
};

export const TypewriterEffectSmooth = ({
  words,
  className,
  cursorClassName,
}) => {
  const [displayText, setDisplayText] = useState("");
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  // Create full text with proper spacing
  const fullText = words.map((word) => word.text).join(" ");

  useEffect(() => {
    if (currentCharIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(fullText.substring(0, currentCharIndex + 1));
        setCurrentCharIndex((prev) => prev + 1);
      }, 150); // Typing speed

      return () => clearTimeout(timeout);
    }
  }, [currentCharIndex, fullText]);

  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);

    return () => clearInterval(cursorInterval);
  }, []);

  return (
    <div className={cn("", className)}>
      <span className="inline-block">{displayText}</span>
      <motion.span
        animate={{ opacity: showCursor ? 1 : 0 }}
        transition={{ duration: 0.0 }}
        className={cn("inline-block ml-1", cursorClassName)}
        style={{
          width: "3px",
          height: "1em",
          backgroundColor: "currentColor",
        }}
      ></motion.span>
    </div>
  );
};
