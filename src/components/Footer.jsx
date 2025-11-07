import React, { useRef, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'framer-motion';
import { FaHospitalSymbol } from "react-icons/fa";
import { NavLink } from 'react-router-dom';

export const Footer = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) controls.start('visible');
  }, [inView, controls]);

  const variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, staggerChildren: 0.2, ease: 'easeOut' }
    },
  };

  return (
    <motion.div
      ref={ref}
      variants={variants}
      initial="hidden"
      animate={controls}
      className='mt-20'
    >
      <motion.footer
        variants={variants}
        className="px-6 md:px-16 lg:px-24 xl:px-32 pt-8 w-full text-gray-500"
      >
        <motion.div
          variants={variants}
          className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-500/30 pb-6"
        >
       
          <motion.div variants={variants} className="md:max-w-lg">
            <div className='flex items-center gap-2 p-2'>
              <FaHospitalSymbol className='h-6 w-6 text-blue-600' />
              <h1 className='text-green-600 text-xl font-bold'>AllSoapsClinic</h1>
            </div>
            <p className="mt-4 text-sm">
              Based in Diani (Mombasa) and Nairobi, our hospital is dedicated to helping as many people as possible, with compassionate, expert care in each facility. We believe in personalised treatments, modern technology and welcoming environments—because you deserve a healthcare partner who treats you as family.
            </p>
          </motion.div>

         
          <motion.div variants={variants} className="flex-1 flex flex-col sm:flex-row items-start md:justify-end gap-12">
            <motion.div variants={variants}>
              <h2 className="font-semibold mb-5 text-gray-800">Company</h2>
              <ul className="text-sm space-y-1">
                <NavLink to='/' className='block hover:text-green-500'>Home</NavLink>
                <NavLink to='/about' className='block hover:text-green-500'>About</NavLink>
                <NavLink to='/doctors' className='block hover:text-green-500'>Doctors</NavLink>
                <NavLink to='/services' className='block hover:text-green-500'>Services</NavLink>
                <NavLink to='/contact' className='block hover:text-green-500'>Contact</NavLink>
              </ul>
            </motion.div>

            <motion.div variants={variants}>
              <h2 className="font-semibold mb-5 text-gray-800">Get in Touch</h2>
              <div className="text-sm space-y-2">
                <p>Mombasa: +254-777-8760</p>
                <p>Nairobi: +254-800-7000</p>
                <p>Email: info@allsoapsclinic.co.ke</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.p
          variants={variants}
          className="pt-4 text-center text-xs md:text-sm pb-5"
        >
          &copy; {new Date().getFullYear()} AllSoapsClinic. All rights reserved.
        </motion.p>
      </motion.footer>
    </motion.div>
  );
};
