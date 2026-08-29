import Title from "./Title";
import assets, { graduatesData } from "../assets/assets";
import { motion } from "motion/react";

const Graduates = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.15 }}
      id="graduates"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title
        title="Our graduates"
        desc="A few of the developers who trained with us and landed their first roles."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {graduatesData.map((grad, index) => (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.15 }}
            viewport={{ once: true }}
            key={index}
            className="flex flex-col rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:scale-102 duration-500 transition-all"
          >
            <div className="relative overflow-hidden">
              <motion.img
                src={grad.image}
                alt={grad.name}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-full aspect-[4/5] object-cover"
              />

              <span className="absolute top-3 right-3 text-xs font-semibold bg-white/90 dark:bg-gray-900/90 text-gray-800 dark:text-white px-3 py-1.5 rounded-full shadow">
                {grad.salary}
              </span>
            </div>

            <div className="p-5 flex flex-col gap-3">
              <div>
                <h3 className="font-bold">{grad.name}</h3>
                <p className="text-sm text-primary font-medium">{grad.role}</p>
              </div>

              <a
                href={grad.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 text-sm font-semibold hover:text-primary hover:underline transition-colors"
              >
                {grad.company}
              </a>

              <p className="text-xs opacity-60">
                Completed: {grad.completed}
              </p>

              <a
                href={`tel:${grad.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 text-sm font-medium text-primary"
              >
                <img src={assets.phone_icon} alt="phone" className="w-4" />
                {grad.phone}
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
        className="text-xs text-center opacity-50 max-w-xl"
      >
        Graduate contact details and compensation should only be published
        with the graduate's explicit permission. The profiles shown here are
        sample data for the demo.
      </motion.p>
    </motion.div>
  );
};

export default Graduates;
