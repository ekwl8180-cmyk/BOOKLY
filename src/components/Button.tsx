import type { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

type Props = Omit<HTMLMotionProps<'button'>, 'onDrag'> & { children: ReactNode; variant?: 'gold' | 'subtle' | 'ghost'; full?: boolean };
export function Button({ children, variant = 'gold', full = false, className = '', ...props }: Props) {
  return (
    <motion.button whileTap={{ scale: 0.98 }} className={`button button-${variant}${full ? ' button-full' : ''} ${className}`} {...props}>
      {children}
    </motion.button>
  );
}
