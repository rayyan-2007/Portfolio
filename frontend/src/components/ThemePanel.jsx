import { useEffect, useRef, useState } from "react";
import { Palette, X } from "lucide-react";
import { THEMES } from "../data.js";

function Seg({ label, hint, value, options, onChange }) {
  return (
    <div className="fx-row">
      <div>
        <b>{label}</b>
        <small>{hint}</small>
      </div>
      <div className="seg" role="group" aria-label={label}>
        {options.map(([v, text]) => (
          <button
            key={v}
            type="button"
            className={value === v ? "on" : ""}
            onClick={() => onChange(v)}
          >
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function ThemePanel({ theme, setTheme, fx, setFx }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const set = (key) => (value) => setFx({ ...fx, [key]: value });

  return (
    <div className="theme-dock" ref={ref}>
      {open && (
        <div
          className="theme-panel glass"
          role="dialog"
          aria-label="Theme settings"
        >
          <div className="tp-head">
            <h3>Appearance</h3>
            <button
              className="icon-btn"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>

          <div className="theme-grid">
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`theme-card ${theme === t.id ? "active" : ""}`}
                onClick={() => setTheme(t.id)}
                aria-pressed={theme === t.id}
              >
                <span
                  className="swatch"
                  style={{
                    background: `linear-gradient(135deg, ${t.colors[0]}, ${t.colors[1]})`,
                  }}
                />
                <span className="t-name">{t.name}</span>
                <span className="t-mode">{t.dark ? "Dark" : "Light"}</span>
              </button>
            ))}
          </div>

          <div className="fx-list">
            <Seg
              label="Glow"
              hint="Neon light around cards"
              value={fx.glow}
              options={[
                ["off", "Off"],
                ["soft", "Soft"],
                ["strong", "Strong"],
              ]}
              onChange={set("glow")}
            />
            <Seg
              label="Glass blur"
              hint="Frosted glass cards"
              value={fx.glass}
              options={[
                ["on", "On"],
                ["off", "Off"],
              ]}
              onChange={set("glass")}
            />
            <Seg
              label="Background glow"
              hint="Soft moving colours"
              value={fx.aurora}
              options={[
                ["on", "On"],
                ["off", "Off"],
              ]}
              onChange={set("aurora")}
            />
            <Seg
              label="Particles"
              hint="Glowing dots network"
              value={fx.particles}
              options={[
                ["on", "On"],
                ["off", "Off"],
              ]}
              onChange={set("particles")}
            />
            <Seg
              label="Animations"
              hint="Movement and effects"
              value={fx.motion}
              options={[
                ["on", "On"],
                ["off", "Off"],
              ]}
              onChange={set("motion")}
            />
          </div>
        </div>
      )}

      <button
        className="dock-btn glow-btn"
        onClick={() => setOpen(!open)}
        aria-label="Change theme and effects"
        aria-expanded={open}
      >
        <Palette size={20} />
      </button>
    </div>
  );
}
