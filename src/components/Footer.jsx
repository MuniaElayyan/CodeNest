import { useState } from "react";
import assets from "../assets/assets";
import { motion } from "motion/react";
import toast from "react-hot-toast";

const NEWSLETTER_EMAIL = "muniaelayyan2024@gmail.com";

const Footer = ({ theme }) => {
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  const onSubscribe = async (event) => {
    event.preventDefault();

    if (!subscribeEmail) return;

    setSubscribing(true);
    const sendingToast = toast.loading("Subscribing...");

    try {
      const formData = new FormData();
      formData.append("email", subscribeEmail);
      formData.append("_subject", "New newsletter subscriber - codeNest");
      formData.append("_captcha", "false");
      formData.append("_template", "table");

      const response = await fetch(
        `https://formsubmit.co/ajax/${NEWSLETTER_EMAIL}`,
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        }
      );

      toast.dismiss(sendingToast);

      if (response.ok) {
        toast.success("You're subscribed! We'll keep you updated with the latest news.");
        setSubscribeEmail("");
      } else {
        toast.error("Something went wrong, please try again.");
      }
    } catch (error) {
      toast.dismiss(sendingToast);
      toast.error(error.message);
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-slate-50 dark:bg-gray-900 pt-10 mt-20 sm:mt-40 px-4 sm:px-10 lg:px-24 xl:px-40"
    >
      <div className="flex justify-between lg:items-center max-lg:flex-col gap-10">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-5 text-sm text-gray-700 dark:text-gray-400"
        >
          <motion.img
            src={theme === "dark" ? assets.logo_dark : assets.logo}
            alt="logo"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="w-32 sm:w-44"
          />

          <p className="max-w-md">
            Project-based courses that turn beginners into confident,
            hireable developers.
          </p>

          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <a className="hover:text-primary" href="#hero">
                Home
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#courses">
                Courses
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#projects">
                Projects
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#graduates">
                Graduates
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#reviews">
                Reviews
              </a>
            </li>
            <li>
              <a className="hover:text-primary" href="#contact-us">
                Contact Us
              </a>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-gray-600 dark:text-gray-400"
        >
          <h3 className="font-semibold">Stay Updated</h3>

          <p className="text-sm mt-2 mb-6">
            Subscribe for the latest news and updates.
          </p>

          <form onSubmit={onSubscribe} className="flex gap-2 text-sm">
            <input
              type="email"
              value={subscribeEmail}
              onChange={(e) => setSubscribeEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full p-3 text-sm outline-none rounded dark:text-gray-200 bg-transparent border border-gray-300 dark:border-gray-500"
            />

            <button
              type="submit"
              disabled={subscribing}
              className="bg-primary text-white rounded px-6 hover:scale-103 transition-all disabled:opacity-60"
            >
              Subscribe
            </button>
          </form>
        </motion.div>
      </div>

      <hr className="border-gray-300 dark:border-gray-600 my-6" />

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="pb-6 text-sm text-gray-500 flex justify-between items-center gap-4 flex-wrap"
      >
        <p>Copyright 2026 © codeNest. All rights reserved.</p>

        <div className="flex items-center gap-4">
          {[assets.facebook_icon, assets.twitter_icon, assets.instagram_icon, assets.linkedin_icon].map(
            (icon, i) => (
              <motion.img
                key={i}
                src={icon}
                alt="social"
                whileHover={{ y: -4, scale: 1.15 }}
                transition={{ duration: 0.25 }}
                className="cursor-pointer"
              />
            )
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Footer;