import React, { useEffect, useState, useRef } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'framer-motion';

const StatItem = ({ end, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      controls.start('visible');

      let start = 0;
      const duration = 2; // seconds
      const fps = 60;
      const increment = end / (duration * fps);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 1000 / fps);

      return () => clearInterval(timer);
    }
  }, [inView, end, controls]);

  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } }
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={controls}
      className="text-center"
    >
      <span className="text-4xl font-extrabold text-gray-800">
        {count}{suffix}
      </span>
      <p className="mt-2 text-gray-600">{label}</p>
    </motion.div>
  );
};

const Stats = () => {
  const headingControls = useAnimation();
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true });

  useEffect(() => {
    if (headingInView) {
      headingControls.start('visible');
    }
  }, [headingInView, headingControls]);

  const headingVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1 } }
  };

  return (
    <motion.div className='mt-20'>
      <motion.h1
        ref={headingRef}
        variants={headingVariants}
        initial="hidden"
        animate={headingControls}
        className='text-2xl text-green-400 text-center mt-2 font-bold'
      >
        Our STATS
      </motion.h1>
      <motion.p
        variants={headingVariants}
        initial="hidden"
        animate={headingControls}
        className='text-center'
      >
        We boast of successful statistics that show how many lives we have impacted in our society
      </motion.p>

      <div className='mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6'>
        <StatItem end={10000} suffix="+" label="Patients" />
        <StatItem end={5000} suffix="+" label="Successful Surgeries" />
        <StatItem end={2} label="Locations" />
        <StatItem end={99} suffix="%" label="Successful Treatments" />
      </div>
    </motion.div>
  );
};

export default Stats;
