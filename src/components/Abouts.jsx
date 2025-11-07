import React, { useRef, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import ab from '../assets/abouth.jpeg';

const Abouts = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [inView, controls]);

  const containerVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 1,
        when: "beforeChildren",
        staggerChildren: 0.3
      }
    }
  };

  const childVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
  };

  return (
    <motion.div
      className="mt-20 px-4"
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={controls}
    >
      <motion.h1
        className="text-center text-2xl text-green-400 font-bold mb-8"
        variants={childVariants}
      >
        About Us
      </motion.h1>

      <motion.div
        className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12"
        variants={childVariants}
      >
        <motion.div className="w-full md:w-1/2" variants={childVariants}>
          <img
            src={ab}
            alt="Kenyan Hospital"
            className="w-150 h-100 object-cover rounded-lg shadow-md"
          />
        </motion.div>

        <motion.div className="w-full md:w-1/2 text-center md:text-left" variants={childVariants}>
          <h2 className="text-lg font-semibold mb-4">Who We Are</h2>
          <p className="text-gray-700 max-w-2xl mx-auto">
            With state-of-the-art facilities located in Diani and Nairobi, our hospital stands firmly on the principle of helping as many people as possible. We believe that everyone deserves compassionate, expert care—no matter where they come from or what their circumstances. Our dedicated team works tirelessly to deliver personalised treatment, access to the latest medical technology, and a welcoming environment so that each patient receives the support they need on their journey to recovery.
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Abouts;
