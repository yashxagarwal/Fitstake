import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { formatCurrency } from '../../utils';

export const AnimatedNumber = ({ value }: { value: number }) => {
  const [displayValue, setDisplayValue] = useState(value);
  const [isBlurring, setIsBlurring] = useState(false);
  const [color, setColor] = useState('text-white');

  useEffect(() => {
    if (value !== displayValue) {
      const isIncrease = value > displayValue;
      setColor(isIncrease ? 'text-green-400' : 'text-red-400');
      setIsBlurring(true);
      
      // Change the number exactly when the blur is at its peak
      const timeout1 = setTimeout(() => {
        setDisplayValue(value);
      }, 150); 

      // Remove blur and reset color
      const timeout2 = setTimeout(() => {
        setIsBlurring(false);
        setColor('text-white');
      }, 300);

      return () => {
        clearTimeout(timeout1);
        clearTimeout(timeout2);
      };
    }
  }, [value, displayValue]);

  return (
    <motion.span
      animate={{
        filter: isBlurring ? 'blur(8px)' : 'blur(0px)',
        opacity: isBlurring ? 0.6 : 1,
        scale: isBlurring ? 0.96 : 1,
      }}
      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
      className={`inline-block transition-colors duration-300 ${color}`}
    >
      {formatCurrency(displayValue)}
    </motion.span>
  );
};
