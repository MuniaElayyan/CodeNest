import { motion } from "motion/react";

const companies = [
  { name: "Google", className: "text-[#4285F4]" },
  { name: "Microsoft", className: "text-gray-700 dark:text-gray-200" },
  { name: "Meta", className: "text-[#0866FF]" },
  { name: "Amazon", className: "text-[#FF9900]" },
  { name: "GitHub", className: "text-gray-800 dark:text-gray-200" },
  { name: "Spotify", className: "text-[#1DB954]" },
];

const TrustedBy = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="flex flex-col items-center px-4 sm:px-12 lg:px-24 xl:px-40 gap-8 text-gray-700 dark:text-white/80"
    >
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-sm text-gray-500 dark:text-white/60"
      >
        Our graduates work at
      </motion.h3>

      <motion.div
        initial="hidden"
        whileInView="visible"
        transition={{ staggerChildren: 0.1 }}
        viewport={{ once: true }}
        className="flex items-center justify-center flex-wrap gap-x-10 gap-y-4"
      >
        {companies.map((company, index) => (
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4 }}
            key={index}
            className={`text-lg sm:text-xl font-bold ${company.className}`}
          >
            {company.name}
          </motion.span>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default TrustedBy;
