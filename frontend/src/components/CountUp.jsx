import { useEffect, useRef, useState } from "react";

// Counts from 0 to the number when it scrolls into view.
// "5+" counts to 5 and keeps the "+". Words like "Full" stay as they are.
export default function CountUp({ value }) {
  const match = /^(\d+)(.*)$/.exec(String(value));
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";
  const ref = useRef(null);
  const [n, setN] = useState(target === null ? 0 : 0);

  useEffect(() => {
    if (target === null) return;
    const el = ref.current;
    const still =
      document.documentElement.dataset.motion === "off" || target > 1500;
    if (still || !("IntersectionObserver" in window)) {
      setN(target);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const run = (now) => {
          const t = Math.min((now - start) / 1300, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setN(Math.round(target * eased));
          if (t < 1) raf = requestAnimationFrame(run);
        };
        raf = requestAnimationFrame(run);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);

  // Years like 2027 should not count up from 0. Show them as they are.
  if (target === null || target > 1500) return <span ref={ref}>{value}</span>;
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}
