import type { CSSProperties } from 'react';

export function RollingText({ children }: { children: string }) {
  return (
    <span className="roll" aria-label={children}>
      {Array.from(children).map((letter, index) => (
        <span key={index} className="roll-c" aria-hidden="true" style={{ '--c': index } as CSSProperties}>
          {letter}
        </span>
      ))}
    </span>
  );
}
