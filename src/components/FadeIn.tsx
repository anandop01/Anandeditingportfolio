import React, { CSSProperties, ReactNode } from 'react';
import { motion } from 'framer-motion';

type ElementType = 'div' | 'nav' | 'section' | 'header' | 'p' | 'h1' | 'h2' | 'span' | 'article';

const motionComponents = {
  div: motion.create('div'),
  nav: motion.create('nav'),
  section: motion.create('section'),
  header: motion.create('header'),
  p: motion.create('p'),
  h1: motion.create('h1'),
  h2: motion.create('h2'),
  span: motion.create('span'),
  article: motion.create('article'),
};

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className = '',
  style,
}) => {
  const Component = motionComponents[as];

  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </Component>
  );
};
