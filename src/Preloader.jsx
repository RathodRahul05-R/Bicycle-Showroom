import { useEffect, useState, useRef } from 'react';
import { subscribeLoading } from './loadingTracker';

const MAX_PRELOADER_WAIT_MS = 2500;

// Circular wheel-outline loader: tracks the first active bike (Ridge) via
// Three.js DefaultLoadingManager + GLB download + shader compile, with a hard
// 2.8s max timeout so the instant hero WebP poster is never blocked behind a hang.
export default function Preloader() {
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);
  const targetRef = useRef(0);

  useEffect(() => {
    let raf;
    let lastTime = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.1, Math.max(0.008, (now - lastTime) / 1000));
      lastTime = now;

      setPercent((p) => {
        const target = targetRef.current;
        if (target >= 100 && p >= 99.5) return 100;
        const speed = target >= 100 ? 12 : 7;
        const alpha = 1 - Math.exp(-speed * dt);
        const next = p + (target - p) * alpha;
        return target >= 100 && next >= 99 ? 100 : Math.min(next, target);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const unsubscribe = subscribeLoading((snapshot) => {
      targetRef.current = Math.max(targetRef.current, snapshot.progress);
    });

    // Hard 2.8s fallback timeout so slow networks/GPUs never stall at 89%
    const maxTimer = setTimeout(() => {
      targetRef.current = 100;
      setPercent(100);
    }, MAX_PRELOADER_WAIT_MS);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(maxTimer);
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (percent >= 100 && !done) {
      setDone(true);
    }
  }, [percent, done]);

  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setHidden(true), 400);
    return () => clearTimeout(t);
  }, [done]);

  if (hidden) return null;

  const shown = Math.floor(percent);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percent / 100);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black transition-opacity duration-400 ease-out ${
        done ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative w-[180px] h-[180px] flex items-center justify-center">
        <svg width="180" height="180" viewBox="0 0 180 180" className="-rotate-90">
          {/* static faint wheel outline */}
          <circle cx="90" cy="90" r={radius} fill="none" stroke="#ffffff14" strokeWidth="2" />
          {/* spokes, like a bicycle wheel */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * Math.PI) / 6;
            const x1 = 90 + Math.cos(angle) * 14;
            const y1 = 90 + Math.sin(angle) * 14;
            const x2 = 90 + Math.cos(angle) * (radius - 4);
            const y2 = 90 + Math.sin(angle) * (radius - 4);
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#ffffff10"
                strokeWidth="1"
              />
            );
          })}
          <circle cx="90" cy="90" r="14" fill="none" stroke="#ffffff1a" strokeWidth="2" />

          {/* animated progress ring */}
          <circle
            cx="90"
            cy="90"
            r={radius}
            fill="none"
            stroke="#ef4444"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ filter: 'drop-shadow(0 0 6px #ef444499)' }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-white text-3xl tabular-nums leading-none">
            {shown}
            <span className="text-lg align-top">%</span>
          </span>
          <span className="text-gray-500 text-[10px] tracking-[0.3em] uppercase mt-2">
            Speactra
          </span>
        </div>
      </div>
    </div>
  );
}
