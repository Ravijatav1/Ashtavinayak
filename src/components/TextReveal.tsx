import { motion } from 'motion/react';
import React from 'react';

interface TextRevealProps {
  children: string | React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  type?: 'words' | 'fade-up';
}

export default function TextReveal({ 
  children, 
  className = '', 
  delay = 0, 
  duration = 0.9, 
  type = 'fade-up' 
}: TextRevealProps) {
  
  // Clean fade-up animation is best for nested React nodes
  if (type === 'fade-up' || typeof children !== 'string') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -8% 0px", amount: 0.05 }}
        transition={{
          duration: duration,
          delay: delay,
          ease: [0.16, 1, 0.3, 1] // Luxury high-contrast natural cubic easing
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  // Beautiful word-by-word staggered reveal
  const words = children.split(' ');

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04,
        delayChildren: delay,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: duration,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.span
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -8% 0px", amount: 0.05 }}
      className={`inline-flex flex-wrap ${className}`}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] py-0.5">
          <motion.span variants={wordVariants} className="inline-block">
            {word === '' ? '\u00A0' : word}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
