"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";
import { TypewriterEffectSmooth } from "./typewriter-effect";

export const LampContainer = ({ children, className }) => {
  return (
    <div
      className={cn(
        // =================== MAIN CONTAINER ===================
        // BACKGROUND: bg-gray-50 (change this to modify background color)
        // VERTICAL START POSITION: pt-20 (increased to push lamp higher from top)
        // CONTAINER HEIGHT: min-h-screen (keeps full screen height)
        // LAYOUT: justify-start (back to start to control positioning manually)
        "relative flex min-h-screen flex-col items-center justify-start overflow-hidden bg-gray-50 w-full rounded-md z-0 pt-20",
        className
      )}
    >
      {/* =================== LAMP VISUAL CONTAINER =================== */}
      {/* LAMP SCALE: scale-y-60 sm:scale-y-55 md:scale-y-60 (significantly reduced scale) */}
      {/* REMOVED flex-1 to prevent taking up excessive space */}
      {/* FIXED HEIGHT: h-64 (giving it a fixed height instead of flex-1) */}
      <div className="relative flex w-full h-64 scale-y-60 sm:scale-y-55 md:scale-y-60 items-center justify-center isolate z-0 ">

        {/* =================== LEFT LAMP CONE =================== */}
        {/* COLOR: from-blue-600 (change to modify left lamp color) */}
        {/* WIDTH: w-[30rem] (lamp cone width) */}
        {/* HEIGHT: h-56 (lamp cone height) */}
        {/* POSITION: right-1/2 (positions from center-right) */}
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto right-1/2 h-56 overflow-visible w-[30rem] bg-gradient-conic from-blue-600 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]"
        >
          {/* LEFT CONE MASK ELEMENTS - Keep same background color as main container */}
          <div className="absolute  w-[100%] left-0 bg-gray-50 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
          <div className="absolute  w-40 h-[100%] left-0 bg-gray-50  bottom-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
        </motion.div>

        {/* =================== RIGHT LAMP CONE =================== */}
        {/* COLOR: to-blue-600 (change to modify right lamp color) */}
        {/* WIDTH: w-[30rem] (lamp cone width) */}
        {/* HEIGHT: h-56 (lamp cone height) */}
        {/* POSITION: left-1/2 (positions from center-left) */}
        <motion.div
          initial={{ opacity: 0.5, width: "15rem" }}
          whileInView={{ opacity: 1, width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto left-1/2 h-56 w-[30rem] bg-gradient-conic from-transparent via-transparent to-blue-600 text-white [--conic-position:from_290deg_at_center_top]"
        >
          {/* RIGHT CONE MASK ELEMENTS - Keep same background color as main container */}
          <div className="absolute  w-40 h-[100%] right-0 bg-gray-50  bottom-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute  w-[100%] right-0 bg-gray-50 h-40 bottom-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>

        {/* =================== LAMP BASE ELEMENTS =================== */}
        {/* These create the lamp base and blurred effects */}

        {/* Base shadow blur */}
        <div className="absolute top-1/2 h-5 w-full translate-y-12 scale-x-150 bg-gray-50 blur-2xl"></div>

        {/* Backdrop blur overlay */}
        <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md"></div>

        {/* =================== MAIN LIGHT GLOW =================== */}
        {/* COLOR: bg-blue-500 (main light color - change this for different glow color) */}
        {/* SIZE: w-[28rem] sm:w-[20rem] md:w-[28rem] (responsive glow width) */}
        {/* INTENSITY: opacity-50 (glow opacity) */}
        {/* BLUR: blur-3xl (glow blur intensity) */}
        <div className="absolute inset-auto z-50 h-36 w-[28rem] sm:w-[20rem] md:w-[28rem] -translate-y-1/2 rounded-full bg-blue-500 opacity-50 blur-3xl"></div>

        {/* =================== INNER LIGHT GLOW =================== */}
        {/* COLOR: bg-blue-400 (inner light color) */}
        {/* SIZE: w-64 sm:w-48 md:w-64 (responsive inner glow width) */}
        {/* POSITION: -translate-y-[6rem] (vertical position of inner glow) */}
        <motion.div
          initial={{ width: "8rem" }}
          whileInView={{ width: "16rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-30 h-36 w-64 sm:w-48 md:w-64 -translate-y-[6rem] rounded-full bg-blue-400 blur-2xl"
        ></motion.div>

        {/* =================== LAMP LIGHT BEAM =================== */}
        {/* COLOR: bg-blue-400 (light beam color) */}
        {/* WIDTH: w-[30rem] sm:w-[20rem] md:w-[30rem] (responsive beam width) */}
        {/* HEIGHT: h-0.5 (beam thickness) */}
        {/* POSITION: -translate-y-[7rem] (vertical position of light beam) */}
        <motion.div
          initial={{ width: "15rem" }}
          whileInView={{ width: "30rem" }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-50 h-0.5 w-[30rem] sm:w-[20rem] md:w-[30rem] -translate-y-[7rem] bg-blue-400 "
        ></motion.div>

        {/* =================== LAMP TOP COVER =================== */}
        {/* POSITION: -translate-y-[12.5rem] (how high the lamp top starts) */}
        {/* HEIGHT: h-44 (height of the top cover) */}
        {/* COLOR: bg-gray-50 (should match main background) */}
        <div className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem] bg-gray-50 "></div>
      </div>

      {/* =================== CONTENT CONTAINER =================== */}
      {/* VERTICAL POSITION: -translate-y-16 sm:-translate-y-20 md:-translate-y-24 */}
      {/* (increased translation to pull content up closer to the lamp) */}
      {/* RESPONSIVE: Different positions for mobile (sm:) and tablet+ (md:) */}
      {/* HORIZONTAL SPACING: px-5 (side padding) */}
      <div className="relative z-50 flex -translate-y-16 sm:-translate-y-20 md:-translate-y-24 flex-col items-center px-5">
        {children}
      </div>
    </div>
  );
};

export function LampEffect({ title, subtitle }) {
  // Convert title to words array for typewriter effect
  const titleWords = title.split(' ').map(word => ({ text: word }));

  return (
    <LampContainer>
      {/* =================== MAIN HEADING =================== */}
      {/* SIZES: text-5xl sm:text-6xl md:text-8xl lg:text-9xl (responsive heading sizes) */}
      {/* COLORS: from-gray-800 to-gray-600 (gradient text colors) */}
      {/* SPACING: mt-4 py-4 (top margin and vertical padding) */}
      <div className="mt-4 py-4">
        <TypewriterEffectSmooth
          words={titleWords}
          className="bg-gradient-to-br from-gray-800 to-gray-600 bg-clip-text text-center text-5xl font-bold tracking-tight text-transparent sm:text-6xl md:text-8xl lg:text-9xl"
          cursorClassName="bg-gray-800"
        />
      </div>

      {/* =================== SUBTITLE =================== */}
      {/* SIZES: text-base sm:text-lg md:text-xl lg:text-2xl (responsive subtitle sizes) */}
      {/* COLOR: text-gray-600 (subtitle color) */}
      {/* WIDTH: max-w-3xl (maximum width constraint) */}
      {/* SPACING: mt-4 px-4 (top margin and horizontal padding) */}
      <motion.p
        initial={{ opacity: 0.5, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.5,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-4 text-center text-base sm:text-lg md:text-xl lg:text-2xl text-gray-600 max-w-3xl px-4 font-medium"
      >
        {subtitle}
      </motion.p>
    </LampContainer>
    
  );
}