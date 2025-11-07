import React, { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import cd from "../assets/cardiology.jpeg";
import or from "../assets/ortho.jpeg";
import pd from "../assets/paedetrics.jpeg";
import cc from "../assets/circumcision.jpeg";
import bth from "../assets/birth.jpeg";
import rd from "../assets/radiology.jpg";

const Offered = () => {
  const offs = [
    { img: cd, title: "Cardiology", description: "We treat all heart-related diseases with expert care." },
    { img: or, title: "Orthopedics", description: "We correct bone, joint and musculoskeletal issues with precision." },
    { img: pd, title: "Pediatrics", description: "Got child health issues? Don’t worry — we’ve got you sorted." },
    { img: cc, title: "Circumcision", description: "We handle circumcision for children and adults in a safe, professional environment." },
    { img: bth, title: "Birth", description: "We support all kinds of births with compassionate maternal-care teams." },
    { img: rd, title: "Radiology", description: "We provide X-rays and full radiology services for accurate diagnosis." },
  ];

  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [inView, controls]);

  const cardVariant = {
    hidden: { opacity: 0, y: 60 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: i * 0.2, ease: "easeOut" },
    }),
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      className="mt-20 px-4 bg-green-400 p-6"
    >
      <h2 className="text-center text-lg text-blue-400 font-bold mb-8">
        Services We Offer
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {offs.map((service, index) => (
          <motion.div
            key={index}
            custom={index}
            variants={cardVariant}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 flex flex-col items-center text-center"
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-24 h-24 object-cover rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600">{service.description}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Offered;
