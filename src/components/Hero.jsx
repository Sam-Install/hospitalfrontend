import React from 'react';
import { motion } from 'framer-motion';
import hx from '../assets/herox.jpeg';
import { NavLink } from 'react-router-dom';

const variants = {
  enter: { opacity: 0, x: 100 },
  center: { opacity: 1, x: 0 },
};

const transition = {
  duration: 1
};

const Hero = () => {
  return (
    <div className='flex flex-col border'>
      <motion.div
        initial="enter"
        animate="center"
        variants={variants}
        transition={transition}
        className='flex flex-col sm:flex-row gap-4 text-center justify-center items-center'
      >
        <div className='w-full sm:w-1/2'>
          <h1 className='text-blue-600 text-2xl mb-2 p-2 font-bold'>
            Welcome To AllSoapsHospital
          </h1>
          <h2 className='text-black text-xl mb-2'>Where Your Health matters</h2>
          <p className='text-green-400 text-lg'>
            AllSoaps Hospital is your one step solution to all your health problems, visit us, book a call and let us solve your health issue
          </p>
          <div className='space-x-4 mt-4'>
            <button className='bg-orange-400 text-white text-sm rounded px-4 py-1 hover:bg-yellow-500'>
              Talk To Us
            </button>
            <NavLink to='/about'>
              <button className='bg-green-600 text-white text-sm px-4 py-1 rounded hover:bg-yellow-500'>
                Explore
              </button>
            </NavLink>
          </div>
        </div>

        <div className='w-full sm:w-1/2'>
          <img src={hx} alt="coast-hospital" className='w-full h-full object-cover' />
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
