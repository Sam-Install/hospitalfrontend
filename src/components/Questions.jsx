import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { useInView } from 'framer-motion';
import qt from '../assets/question.jpeg';

const faqs = [
  {
    question: "How do I book an appointment?",
    answer: "You can book online via our website or call our Diani (Mombasa) or Nairobi locations. Our team will assist you with available times and services."
  },
  {
    question: "Which insurance providers do you accept?",
    answer: "We accept a wide range of Kenyan health insurance providers. If your insurer isn’t listed, contact us and we’ll help clarify the coverage or offer alternative payment options."
  },
  {
    question: "What is your success rate for surgeries?",
    answer: "We maintain a 99% success rate across our two hospitals, thanks to specialist teams, modern equipment and personalised care."
  },
  {
    question: "How many locations do you have?",
    answer: "We operate two convenient locations: one in Diani (Mombasa) and one in Nairobi, making healthcare accessible across Kenya."
  },
  {
    question: "Is there free parking at your facilities?",
    answer: "Yes — both hospitals offer secure free parking for patients and visitors. Ask at reception when you arrive and you’ll be directed accordingly."
  }
];

const AccordionItem = ({ faq, isOpen, onClick }) => {
  return (
    <div className='mb-4 border-b pb-4'>
      <motion.button
        onClick={onClick}
        className='w-full text-left flex justify-between items-center text-lg font-semibold text-blue-500'
        initial={false}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {faq.question}
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          ▼
        </motion.span>
      </motion.button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className='mt-2 text-gray-700 overflow-hidden'
          >
            <p className='mt-2'>{faq.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Questions = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const sectionControls = useAnimation();
  const sectionRef = useRef(null);
  const sectionInView = useInView(sectionRef, { once: true });

  useEffect(() => {
    if (sectionInView) {
      sectionControls.start('visible');
    }
  }, [sectionInView, sectionControls]);

  const toggleOpen = index => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, staggerChildren: 0.2 } }
  };

  return (
    <motion.div
      ref={sectionRef}
      variants={sectionVariants}
      initial="hidden"
      animate={sectionControls}
      className='mt-20 px-4'
    >
      <motion.h1 variants={sectionVariants} className='text-center text-green-500 mb-6 text-xl'>
        Frequently Asked Questions
      </motion.h1>

      <motion.div
        variants={sectionVariants}
        className='flex flex-col md:flex-row items-center justify-center gap-8'
      >
        <motion.div variants={sectionVariants} className='w-full md:w-1/2'>
          <img
            src={qt}
            alt="FAQ"
            className='w-100 max-w-xs h-100 object-cover rounded-lg shadow-lg mx-auto'
          />
        </motion.div>

        <motion.div variants={sectionVariants} className='w-full md:w-1/2'>
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => toggleOpen(index)}
            />
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Questions;
