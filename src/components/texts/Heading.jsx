import { BoltIcon } from "@heroicons/react/24/solid";
import { motion } from "motion/react";

const Heading = ({
  children,
  className = "",
  size = "large",
  showBolt = true,
  animate = true,
  boltColor = "text-blue-400",
  textColor = "text-white",
}) => {
  const sizeClasses = {
    small: "text-2xl md:text-3xl",
    medium: "text-3xl md:text-4xl",
    large: "text-4xl md:text-5xl",
    xlarge: "text-5xl md:text-6xl",
  };

  const boltSizes = {
    small: "w-6 h-6",
    medium: "w-7 h-7",
    large: "w-8 h-8",
    xlarge: "w-10 h-10",
  };

  const HeadingContent = () => (
    <div className={`flex items-center justify-center gap-3 ${className}`}>
      {showBolt && <BoltIcon className={`${boltSizes[size]} ${boltColor}`} />}
      <h2 className={`${sizeClasses[size]} font-bold ${textColor}`}>
        {children}
      </h2>
    </div>
  );

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <HeadingContent />
      </motion.div>
    );
  }

  return <HeadingContent />;
};

export default Heading;
