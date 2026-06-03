'use client';

import { useState, useEffect, useRef } from 'react';

export function useScrolled(threshold = 40) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}

const REDUCED = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function useReveal(delay?: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(REDUCED);

  useEffect(() => {
    if (REDUCED) return;
    const el = ref.current;
    if (!el) return;

    const show = () => setIsVisible(true);

    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) show(); },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);

    // Fallback for offscreen/throttled contexts
    const iv = setInterval(() => {
      if (!isVisible && el.getBoundingClientRect().top < window.innerHeight * 0.94) {
        show();
      }
    }, 160);

    return () => {
      io.disconnect();
      clearInterval(iv);
    };
  }, [isVisible]);

  const delayClass = delay ? ` d${delay}` : '';
  const className = `reveal${delayClass} ${isVisible ? 'in' : ''}`;

  return { ref, className };
}

export function useCounter(value: number, duration = 1600) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (REDUCED) {
      setCount(value);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const inViewport = () => {
      const r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.94 && r.bottom > -40;
    };

    const run = () => {
      if (started.current || !inViewport()) return;
      started.current = true;

      const start = performance.now();
      const ease = (t: number) => 1 - Math.pow(1 - t, 3);

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        setCount(value * ease(t));
        if (t < 1) requestAnimationFrame(tick);
        else setCount(value);
      };

      requestAnimationFrame(tick);

      // Fallback
      setTimeout(() => {
        if (!started.current) setCount(value);
      }, 450);
    };

    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) run(); }, { threshold: 0.4 });
    io.observe(el);

    return () => io.disconnect();
  }, [value, duration]);

  return { ref, count: Math.round(count) };
}

export function useTheme() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const stored = localStorage.getItem('bisara-theme') as 'dark' | 'light' | null;
    if (stored) setTheme(stored);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('bisara-theme', theme);
    } catch (e) {}
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return { theme, toggleTheme };
}
