import { useEffect, useRef } from "react";

// A soft network of glowing dots behind the page.
// It uses the theme colour, stops when Animations or Particles are off,
// and pauses when the tab is hidden.
export default function Particles({ theme, enabled }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !enabled) return;
    const ctx = canvas.getContext("2d");
    const root = document.documentElement;
    const css = getComputedStyle(root);
    const color = css.getPropertyValue("--primary").trim() || "#ffffff";
    const accent = css.getPropertyValue("--accent").trim() || color;
    const isDark = css.colorScheme.includes("dark");

    let w = 0;
    let h = 0;
    let dots = [];
    let raf = 0;
    const mouse = { x: -9999, y: -9999 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(70, Math.floor((w * h) / 20000));
      dots = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.8,
        hot: i % 7 === 0,
      }));
    };

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      const base = isDark ? 0.55 : 0.4;

      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > w) d.vx *= -1;
        if (d.y < 0 || d.y > h) d.vy *= -1;
      }

      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        for (let j = i + 1; j < dots.length; j++) {
          const b = dots[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = dx * dx + dy * dy;
          if (dist < 14000) {
            ctx.globalAlpha = (1 - dist / 14000) * 0.22 * base * 2;
            ctx.strokeStyle = color;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        // link to the mouse
        const mx = a.x - mouse.x;
        const my = a.y - mouse.y;
        const md = mx * mx + my * my;
        if (md < 26000) {
          ctx.globalAlpha = (1 - md / 26000) * 0.5;
          ctx.strokeStyle = accent;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      // Dots. Bright ones get a cheap halo (no shadowBlur, it is slow).
      for (const d of dots) {
        ctx.fillStyle = d.hot ? accent : color;
        if (d.hot) {
          ctx.globalAlpha = base * 0.22;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r * 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = base;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    resize();
    frame();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [theme, enabled]);

  if (!enabled) return null;
  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
