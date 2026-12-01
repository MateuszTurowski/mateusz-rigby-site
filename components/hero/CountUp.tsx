"use client";

import { useEffect, useRef, useState } from "react";

/** Liczy w górę pierwszą liczbę w tekście, gdy element wejdzie w widok. Reszta tekstu bez zmian. */
export default function CountUp({ text }: { text: string }) {
  const m = text.match(/^(\d+)(.*)$/);
  const target = m ? Number(m[1]) : 0;
  const rest = m ? m[2] : text;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!m || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const dur = 900 + target * 12;
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / dur);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      setN(0);
      raf = requestAnimationFrame(step);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  if (!m) return <span>{text}</span>;
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {rest}
    </span>
  );
}
