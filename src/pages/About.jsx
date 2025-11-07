import React, { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import at from "../assets/about.jpeg";

const About = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [inView, controls]);

  const leftVariant = {
    hidden: { opacity: 0, x: -80 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  const rightVariant = {
    hidden: { opacity: 0, x: 80 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 1, ease: "easeOut", delay: 0.2 },
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      className="mt-20 px-4"
    >
      <div className="flex flex-col md:flex-row items-center gap-8">
   
        <motion.div
          variants={leftVariant}
          className="w-full md:w-1/2"
        >
          <img
            src={at}
            alt="Hospital in Diani & Nairobi"
            className="w-150 h-100 object-cover rounded-lg shadow-md"
          />
        </motion.div>

        {/* Text section */}
        <motion.div
          variants={rightVariant}
          className="w-full md:w-1/2"
        >
          <h2 className="text-2xl font-semibold text-green-500 mb-4">
            About Our Hospital
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Located in the scenic region of Diani in Mombasa County and in the
            vibrant city of Nairobi, our hospital is dedicated to one clear
            mission: helping as many people as possible live healthier, happier
            lives. With two state-of-the-art facilities, a compassionate team of
            specialists and cutting-edge medical technology, we offer
            personalised care that puts you first.
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            We specialise in comprehensive health services, including surgery,
            diagnostics and maternal care — all delivered with care in both
            English and Kiswahili. With over 10,000 patients served and a 99%
            treatment success rate, our commitment goes beyond treatment: we
            believe everyone deserves the best possible healthcare.
          </p>
          <p className="mt-6">
            <a
              href="/contact"
              className="text-blue-600 font-semibold hover:underline"
            >
              Book your appointment today &rarr;
            </a>
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;
