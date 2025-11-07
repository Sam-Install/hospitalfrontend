import React, { useRef, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

const Trust = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [inView, controls]);

  const variants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className='mt-20'
    >
      <motion.h1
        variants={variants}
        className='text-center text-blue-500 font-bold text-2xl'
      >
        Why You Should Consider Us
      </motion.h1>

      <motion.h2
        variants={variants}
        className='text-center text-green-400 font-semibold text-xl mt-6'
      >
        Your Health — Our Priority
      </motion.h2>

      <motion.p
        variants={variants}
        className='text-center text-gray-700 max-w-2xl mx-auto mt-4'
      >
        At our AllSoaps hospital, we combine expert care, cutting-edge technology and a deeply personal approach to deliver results you can trust. With thousands of patients served, two convenient locations and a track-record of success, you’re in safe hands. We believe in treating you as a whole person — not just a case — offering timely appointments, clear communication and compassionate support every step of the way. Choose us for healthcare where your wellbeing comes first.
      </motion.p>
    </motion.div>
  );
};

export default Trust;
