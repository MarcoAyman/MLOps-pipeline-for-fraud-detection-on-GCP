import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface CardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export const Card = ({ children, className = '', delay = 0 }: CardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      whileHover={{ y: -5, boxShadow: "0 20px 40px -10px rgba(66, 133, 244, 0.1)" }}
      className={`bg-dark-card border border-dark-border rounded-xl p-6 md:p-8 backdrop-blur-sm backdrop-filter ${className}`}
    >
      {children}
    </motion.div>
  );
};
