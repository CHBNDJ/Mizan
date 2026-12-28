"use client";
import { useEffect, useRef, useState } from "react";

export default function IntroSplash() {
  const [show, setShow] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [typed, setTyped] = useState(false);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [w, setW] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("mizan-intro") === "1";
    } catch {}
    if (seen) {
      setShow(false);
      return;
    }
    try {
      sessionStorage.setItem("mizan-intro", "1");
    } catch {}

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (measureRef.current) setW(measureRef.current.scrollWidth);
    const r = requestAnimationFrame(() => setTyped(true));

    const hold = reduce ? 900 : 2700;
    const t1 = setTimeout(() => setLeaving(true), hold);
    const t2 = setTimeout(() => setShow(false), hold + 600);
    return () => {
      cancelAnimationFrame(r);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!show) return null;

  const dismiss = () => {
    setLeaving(true);
    setTimeout(() => setShow(false), 600);
  };

  return (
    <div
      onClick={dismiss}
      className={`mizan-intro${leaving ? " leaving" : ""}`}
      role="presentation"
    >
      <style>{`
        .mizan-intro{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:radial-gradient(circle at 50% 44%,#ffffff 0%,#EAF7F1 60%,#D3EFE4 100%);transition:opacity .6s ease;cursor:pointer}
        .mizan-intro.leaving{opacity:0}
        .mi-row{display:inline-flex;align-items:center;position:relative}
        .mi-measure{position:absolute;left:0;top:0;opacity:0;pointer-events:none;white-space:nowrap}
        .mi-measure,.mi-type{font-family:Georgia,'Times New Roman',serif;font-size:clamp(40px,11vw,60px);font-weight:700;letter-spacing:.14em;color:#0F6E56}
        .mi-type{display:inline-block;white-space:nowrap;overflow:hidden;width:0;transition:width 1.1s steps(5,end)}
        .mi-caret{width:4px;height:clamp(40px,11vw,60px);background:#0F6E56;margin-left:6px;animation:miBlink .7s step-end infinite;border-radius:1px}
        .mi-tag{opacity:0;font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#1D9E75;animation:miTag .5s ease 1.4s forwards}
        @keyframes miBlink{50%{opacity:0}}
        @keyframes miTag{to{opacity:1}}
        @media (prefers-reduced-motion: reduce){
          .mi-type{transition:none}
          .mi-caret{animation:none}
          .mi-tag{animation:none;opacity:1}
        }
      `}</style>
      <div className="mi-row">
        <span ref={measureRef} className="mi-measure" aria-hidden="true">
          MIZAN
        </span>
        <span
          className="mi-type"
          style={{ width: typed ? w : 0 }}
          aria-label="MIZAN"
        >
          MIZAN
        </span>
        <span className="mi-caret" aria-hidden="true" />
      </div>
      <div className="mi-tag">L&apos;annuaire juridique d&apos;Algérie</div>
    </div>
  );
}
