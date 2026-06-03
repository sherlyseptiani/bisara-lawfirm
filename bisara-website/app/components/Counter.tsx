'use client';

import { useCounter } from './hooks';

interface CounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
}

export default function Counter({ value, prefix = '', suffix = '' }: CounterProps) {
  const { ref, count } = useCounter(value);

  return (
    <span ref={ref}>
      {prefix}
      {count}
      {suffix}
    </span>
  );
}
