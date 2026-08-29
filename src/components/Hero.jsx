import assets from "../assets/assets";
import { motion } from "motion/react";

const Hero = () => {
  return (
    <div
      id="hero"
      className="flex flex-col lg:flex-row lg:justify-between items-center gap-12 lg:gap-16 py-16 sm:py-20 px-4 sm:px-12 lg:px-24 xl:px-32 w-full overflow-hidden text-gray-700 dark:text-white"
    >
      <div className="flex-1 flex flex-col items-start text-left gap-6 max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 border border-gray-300 dark:border-gray-600 p-1.5 pr-4 rounded-full"
        >
          <span className="flex -space-x-2 pl-1">
            {["#5044E5", "#8c7cf0", "#c9c1f7"].map((c, i) => (
              <span
                key={i}
                className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-900"
                style={{ backgroundColor: c }}
              />
            ))}
          </span>
          <p className="text-xs font-medium">Trusted by 10k+ learners</p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl xl:text-6xl font-medium leading-[1.1]"
        >
          Turning curiosity into{" "}
          <span className="bg-gradient-to-r from-[#5044E5] to-[#8c7cf0] bg-clip-text text-transparent">
            coding
          </span>{" "}
          skills.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-sm sm:text-lg font-medium text-gray-500 dark:text-white/75"
        >
          Live, project-based courses that take you from your first line of
          code to your first developer job.
        </motion.p>

        <motion.a
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          viewport={{ once: true }}
          href="#courses"
          className="flex items-center gap-2 bg-primary text-white text-sm px-8 py-3.5 rounded-full cursor-pointer hover:scale-103 transition-all"
        >
          Start Learning
          <img src={assets.arrow_icon} width={14} alt="arrow" />
        </motion.a>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        viewport={{ once: true }}
        className="flex-1 w-full max-w-xl lg:mr-8 xl:mr-14"
      >
        <motion.img
          src={assets.hero_team}
          alt="codeNest students and instructor"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.03 }}
          className="w-full rounded-2xl shadow-2xl shadow-gray-200 dark:shadow-black/40"
        />
      </motion.div>
    </div>
  );
};

export default Hero;
