"use client";

import { useEffect, useState } from "react";
function stableCoord(value: number) {
  return Number(value.toFixed(3));
}

export function HeroClock() {
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setMounted(true);
    const tick = () => setNow(new Date());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hours = mounted && now ? now.getHours() % 12 : 0;
  const minutes = mounted && now ? now.getMinutes() : 0;
  const seconds = mounted && now ? now.getSeconds() : 0;
  const hourAngle = hours * 30 + minutes * 0.5;
  const minuteAngle = minutes * 6 + seconds * 0.1;
  const secondAngle = seconds * 6;

  return (
    <div className="flex flex-col items-center">
      <div className="relative aspect-square w-[5.5rem] sm:w-[7rem] lg:w-[8.75rem] drop-shadow-[0_2px_12px_rgba(0,0,0,0.25)]">
        <svg viewBox="0 0 100 100" className="h-full w-full" role="img" aria-label="Live analog clock">
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="rgba(229,214,189,0.5)"
            strokeWidth="1.2"
          />
          {Array.from({ length: 12 }).map((_, i) => {
            const a = ((i * 30 - 90) * Math.PI) / 180;
            const x1 = stableCoord(50 + Math.cos(a) * 37);
            const y1 = stableCoord(50 + Math.sin(a) * 37);
            const x2 = stableCoord(50 + Math.cos(a) * 42);
            const y2 = stableCoord(50 + Math.sin(a) * 42);
            return (
              <line
                key={`tick-${i}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={i % 3 === 0 ? "rgba(248,241,229,0.9)" : "rgba(229,214,189,0.45)"}
                strokeWidth={i % 3 === 0 ? 1.8 : 1.1}
                strokeLinecap="round"
              />
            );
          })}
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="32"
            stroke="#f8f1e5"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ transform: `rotate(${hourAngle}deg)`, transformOrigin: "50px 50px" }}
          />
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="24"
            stroke="#ece0ca"
            strokeWidth="2"
            strokeLinecap="round"
            style={{ transform: `rotate(${minuteAngle}deg)`, transformOrigin: "50px 50px" }}
          />
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="20"
            stroke="#c9a86c"
            strokeWidth="1.1"
            strokeLinecap="round"
            style={{ transform: `rotate(${secondAngle}deg)`, transformOrigin: "50px 50px" }}
          />
          <circle cx="50" cy="50" r="2.6" fill="#f9f3e9" />
        </svg>
      </div>
    </div>
  );
}
