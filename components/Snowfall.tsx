import React, { useEffect, useState } from 'react';

const Snowfall: React.FC = () => {
  const [snowflakes, setSnowflakes] = useState<Array<{ id: number; left: string; animationDuration: string; animationDelay: string; size: string }>>([]);

  useEffect(() => {
    // Generate random snowflakes on mount
    const flakes = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}vw`,
      animationDuration: `${Math.random() * 15 + 10}s`, // Between 10s and 25s
      animationDelay: `-${Math.random() * 20}s`, // Negative delay to start mid-animation
      size: `${Math.random() * 0.8 + 0.5}rem`,
    }));
    setSnowflakes(flakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden h-screen w-screen" aria-hidden="true">
      {snowflakes.map((flake) => (
        <div
          key={flake.id}
          className="absolute top-[-2rem] text-white/20 animate-snow"
          style={{
            left: flake.left,
            fontSize: flake.size,
            animationDuration: flake.animationDuration,
            animationDelay: flake.animationDelay,
          }}
        >
          ❄
        </div>
      ))}
    </div>
  );
};

export default Snowfall;