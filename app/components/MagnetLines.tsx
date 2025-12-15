"use client";

import { useRef } from "react";

interface MagnetLinesProps {
  lines?: number;
  strength?: number;
}

export default function MagnetLines({
  lines = 6,
  strength = 30,
}: MagnetLinesProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || !containerRef.current) return;

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const children = containerRef.current.children;

    Array.from(children).forEach((line, index) => {
      const factor = (index + 1) / lines;
      (line as HTMLElement).style.transform = `translate(
        ${x / strength}px,
        ${(y / strength) * factor}px
      )`;
    });
  };

  const reset = () => {
    if (!containerRef.current) return;

    Array.from(containerRef.current.children).forEach((line) => {
      (line as HTMLElement).style.transform = "translate(0, 0)";
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      className="w-full max-w-md p-6 space-y-3 border rounded-xl"
    >
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="h-[2px] bg-gray-800 rounded-full transition-transform duration-200"
        />
      ))}
    </div>
  );
}
