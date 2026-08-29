import { coursesData } from "../assets/assets";
import CourseCard from "./CourseCard";
import Title from "./Title";
import { motion } from "motion/react";

const Courses = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.2 }}
      id="courses"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title
        title="What we teach"
        desc="Structured, hands-on tracks that take you from fundamentals to a portfolio-ready developer."
      />

      <div className="grid sm:grid-cols-2 gap-5 max-w-4xl w-full">
        {coursesData.map((course, index) => (
          <CourseCard key={index} course={course} index={index} />
        ))}
      </div>
    </motion.div>
  );
};

export default Courses;
