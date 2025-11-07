import React, { useState, useRef, useEffect } from "react";
import { motion, useAnimation, useInView } from "framer-motion";

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    secondName: "",
    phoneNumber: "",
    email: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking form submitted:", formData);
    setFormData({ firstName: "", secondName: "", phoneNumber: "", email: "" });
  };

  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [inView, controls]);

  const sectionVariant = {
    hidden: { opacity: 0, y: 50 },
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
      <motion.h2
        custom={0}
        variants={sectionVariant}
        className="text-center text-2xl text-green-500 font-bold mb-8"
      >
        Contact & Book a Visit
      </motion.h2>

      <div className="flex flex-col md:flex-row gap-8">
   
        <motion.div
          custom={1}
          variants={sectionVariant}
          className="w-full md:w-1/2 space-y-6"
        >
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4">Contact Information</h3>
            <p className="text-gray-700">
              <strong>Head Office (Mombasa):</strong> +254-777-8760
            </p>
            <p className="text-gray-700">
              <strong>Nairobi Branch:</strong> +254-800-7000
            </p>
            <p className="text-gray-700">
              <strong>Email:</strong> info@allsoapsclinic.co.ke
            </p>
            <p className="text-gray-700">
              <strong>Address:</strong> Diani, Mombasa County &amp; Nairobi City
            </p>
          </div>

          <motion.div
            custom={2}
            variants={sectionVariant}
            className="w-full h-64 rounded-lg overflow-hidden shadow-md"
          >
            <iframe
              title="Map – Diani Beach Location"
              src="https://www.google.com/maps?q=Diani+Beach+Kenya&output=embed"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </motion.div>

   
        <motion.div
          custom={3}
          variants={sectionVariant}
          className="w-full md:w-1/2 bg-white p-6 rounded-lg shadow-md"
        >
          <h3 className="text-xl font-semibold mb-4">Book A Visit</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-gray-700"
              >
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                id="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                required
              />
            </div>

            <div>
              <label
                htmlFor="secondName"
                className="block text-sm font-medium text-gray-700"
              >
                Second Name
              </label>
              <input
                type="text"
                name="secondName"
                id="secondName"
                value={formData.secondName}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                required
              />
            </div>

            <div>
              <label
                htmlFor="phoneNumber"
                className="block text-sm font-medium text-gray-700"
              >
                Phone Number
              </label>
              <input
                type="tel"
                name="phoneNumber"
                id="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                required
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                value={formData.email}
                onChange={handleChange}
                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                required
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="mt-2 w-full bg-green-500 text-white py-2 rounded-md hover:bg-green-600 transition"
            >
              Submit Booking
            </motion.button>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Contact;
