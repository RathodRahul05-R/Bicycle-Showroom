import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export default function AnimatedNumber({
  value,
  duration = 1.2,
  prefix = '',
  suffix = '',
  decimals = 0,
  className = '',
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const elRef = useRef(null);
  const targetNum = typeof value === 'number' ? value : parseFloat(value) || 0;

  useEffect(() => {
    let tween;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const obj = { val: 0 };
            tween = gsap.to(obj, {
              val: targetNum,
              duration: duration,
              ease: 'power2.out',
              onUpdate: () => {
                setDisplayValue(obj.val);
              },
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (elRef.current) observer.observe(elRef.current);

    return () => {
      observer.disconnect();
      if (tween) tween.kill();
    };
  }, [targetNum, duration]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.floor(displayValue).toLocaleString();

  return (
    <span ref={elRef} className={`inline-block ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
