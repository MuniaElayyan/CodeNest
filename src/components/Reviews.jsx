import Title from "./Title";
import { reviewsData } from "../assets/assets";
import { motion } from "motion/react";

const Star = ({ filled }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill={filled ? "#FBBF24" : "none"}
    stroke="#FBBF24"
    strokeWidth="1.5"
  >
    <path d="M12 2L14.9 8.6L22 9.3L16.7 14.1L18.2 21.2L12 17.6L5.8 21.2L7.3 14.1L2 9.3L9.1 8.6L12 2Z" />
  </svg>
);

const Reviews = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.15 }}
      id="reviews"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title
        title="What our students say"
        desc="Real feedback from learners who turned practice into progress."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
        {reviewsData.map((review, index) => (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            viewport={{ once: true }}
            key={index}
            className="flex flex-col gap-4 p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900"
          >
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} filled />
              ))}
            </div>

            <p className="text-sm italic opacity-80">&ldquo;{review.quote}&rdquo;</p>

            <div className="flex items-center gap-3 mt-2 pt-4 border-t border-gray-100 dark:border-gray-700">
              <img
                src={review.image}
                alt={review.name}
                className="w-10 h-10 rounded-full object-cover"
              />

              <div>
                <h4 className="text-sm font-bold">{review.name}</h4>
                <p className="text-xs opacity-60">{review.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Reviews;
