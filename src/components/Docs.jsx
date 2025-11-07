import React, { useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import md from "../assets/madam.jpg";
import kn from "../assets/keni.jpg";
import bth from "../assets/abouth.jpeg";

const Docs = () => {
  const docs = [
    { img: md, title: "Mads Soon", description: "Head of Orthopedic" },
    { img: kn, title: "Keny Kenia", description: "Head of Nurses" },
    { img: bth, title: "Salsa Saks", description: "Head of Radiology" },
    { img: kn, title: "Xinx Xuu", description: "Head Doctor" },
    { img: bth, title: "Mads Soon", description: "Head of Cardiology" },
    { img: md, title: "Midi Mid", description: "Head Paediatrics" },
    { img: bth, title: "Kas Kso", description: "Head of Delivery" },
    { img: md, title: "Vivo Vix", description: "General Doctor" },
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
      className="mt-20 px-4"
    >
      <h2 className="text-center text-green-500 text-2xl font-bold mb-8">
        Our Medical Team
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {docs.map((doc, index) => (
          <motion.div
            key={index}
            custom={index}
            variants={cardVariant}
            className="flex flex-col items-center bg-white rounded-lg shadow-md hover:shadow-lg transition overflow-hidden"
          >
            <img
              src={doc.img}
              alt={doc.title}
              className="h-64 w-full object-cover"
            />
            <div className="p-3 text-center">
              <h3 className="text-black font-bold mb-1">{doc.title}</h3>
              <p className="text-gray-600 text-sm">{doc.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Docs;
