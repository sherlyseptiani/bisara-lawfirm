'use client';

import { useReveal } from './hooks';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  as?: 'div' | 'li' | 'article' | 'section';
  className?: string;
  style?: React.CSSProperties;
}

export default function Reveal({ children, delay, as = 'div', className = '', style }: RevealProps) {
  const { ref, className: revealClass } = useReveal(delay);

  const combinedClassName = `${revealClass} ${className}`.trim();

  switch (as) {
    case 'li':
      return (
        <li ref={ref as any} className={combinedClassName} style={style}>
          {children}
        </li>
      );
    case 'article':
      return (
        <article ref={ref as any} className={combinedClassName} style={style}>
          {children}
        </article>
      );
    case 'section':
      return (
        <section ref={ref as any} className={combinedClassName} style={style}>
          {children}
        </section>
      );
    default:
      return (
        <div ref={ref as any} className={combinedClassName} style={style}>
          {children}
        </div>
      );
  }
}
