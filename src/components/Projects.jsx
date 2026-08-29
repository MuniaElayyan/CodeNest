import Title from "./Title";
import { projectsData } from "../assets/assets";
import { motion } from "motion/react";

const Projects = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.15 }}
      id="projects"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title
        title="Student projects"
        desc="Real projects built by our students during live courses and capstone weeks."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {projectsData.map((project, index) => (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.15 }}
            viewport={{ once: true }}
            key={index}
            className="flex flex-col rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:scale-102 duration-500 transition-all"
          >
            <div className="overflow-hidden">
              <motion.img
                src={project.image}
                alt={project.title}
                whileHover={{ scale: 1.12, rotate: 1 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="w-full aspect-[4/3] object-cover"
              />
            </div>

            <div className="p-5 flex flex-col gap-2">
              <p className="text-xs font-semibold text-primary">
                {project.track}
              </p>

              <h3 className="font-bold">{project.title}</h3>

              <p className="text-sm opacity-70">{project.description}</p>

              <div className="flex flex-wrap gap-2 mt-2">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Projects;
