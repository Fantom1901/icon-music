import { motion } from 'framer-motion';
import Link, { LinkProps } from 'next/link';
import React from 'react';

// Оборачиваем Link в motion
const MotionLink = motion.create(Link);

interface UnderlineLinkProps extends LinkProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const UnderlineLink: React.FC<UnderlineLinkProps> = ({
                                                              children,
                                                              className = '',
                                                              ...props
                                                            }) => {
  return (
    <MotionLink
      initial="rest"
      whileHover="hover"
      animate="rest"
      className={`relative inline-block font-medium text-white transition-colors duration-300 hover:text-[#f4b339] ${className}`}
      {...props}
    >
      <span>{children}</span>

      {/* Полоска, опускающаяся вниз */}
      <motion.span
        variants={{
          rest: { opacity: 0, y: -2, scaleX: 0 },
          hover: { opacity: 1, y: 2, scaleX: 1 },
        }}
        transition={{ duration: 0.1, ease: 'easeOut' }}
        className="absolute left-0 bottom-0 block h-[1px] w-full origin-center bg-[#f4b339]"
      />
    </MotionLink>
  );
};