import { motion } from "motion/react";

const icons = {
  frontend: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 9H21" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 21H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 18V21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  backend: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="18" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="3" y="15" width="18" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="7" cy="6" r="1" fill="currentColor" />
      <circle cx="7" cy="18" r="1" fill="currentColor" />
      <path d="M12 9V15" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  mobile: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="6" y="2" width="12" height="20" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M11 18H13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  data: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 19V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M12 19V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M20 19V13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M2 19H22" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
};

const CourseCard = ({ course, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      viewport={{ once: true }}
      className="flex items-start gap-5 p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:shadow-xl hover:shadow-gray-100 dark:hover:shadow-white/5 transition-all"
    >
      <div className="shrink-0 w-12 h-12 flex items-center justify-center rounded-full bg-primary/10 text-primary">
        {icons[course.icon]}
      </div>

      <div>
        <h3 className="font-bold">{course.title}</h3>
        <p className="text-sm mt-1.5 opacity-70">{course.description}</p>
      </div>
    </motion.div>
  );
};

export default CourseCard;
