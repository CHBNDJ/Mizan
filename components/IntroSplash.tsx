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

    const hold = reduce ? 1000 : 3000;
    const t1 = setTimeout(() => setLeaving(true), hold);
    const t2 = setTimeout(() => setShow(false), hold + 800);
    return () => {
      cancelAnimationFrame(r);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!show) return null;

  const dismiss = () => {
    setLeaving(true);
    setTimeout(() => setShow(false), 800);
  };

  return (
    <div
      onClick={dismiss}
      className={`mizan-intro${leaving ? " leaving" : ""}`}
      role="presentation"
    >
      <style>{`
        .mizan-intro{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:24px;text-align:center;background:linear-gradient(135deg,#ccfbf1 0%,#ffffff 50%,#ccfbf1 100%);transition:transform .8s cubic-bezier(.76,0,.24,1),opacity .6s ease .15s;cursor:pointer}
        .dark .mizan-intro{background:#1c1c1e}
        .mizan-intro.leaving{transform:translateY(-100%);opacity:0}
        .mi-row{display:inline-flex;align-items:center;position:relative}
        .mi-measure{position:absolute;left:0;top:0;opacity:0;pointer-events:none;white-space:nowrap}
        .mi-measure,.mi-type{font-size:clamp(60px,17vw,128px);font-weight:700;letter-spacing:.06em;line-height:1;color:#0F6E56}
        .dark .mi-type{color:#6fcf9f}
        .mi-type{display:inline-block;white-space:nowrap;overflow:hidden;width:0;transition:width 1.1s steps(5,end)}
        .mi-caret{width:5px;height:clamp(56px,15vw,118px);background:#0F6E56;margin-left:8px;animation:miBlink .7s step-end infinite;border-radius:2px}
        .dark .mi-caret{background:#6fcf9f}
        .mi-tag{opacity:0;font-size:clamp(16px,4.5vw,24px);color:#334155;animation:miTag .6s ease 1.5s forwards}
        .dark .mi-tag{color:#A8A8A6}
        .mi-tag strong{color:#0F6E56;font-weight:700}
        .dark .mi-tag strong{color:#6fcf9f}
        .mizan-intro.leaving .mi-caret{animation:none;opacity:0}
        @keyframes miBlink{50%{opacity:0}}
        @keyframes miTag{to{opacity:1}}
        @media (prefers-reduced-motion: reduce){
          .mi-type{transition:none}
          .mi-caret{animation:none}
          .mi-tag{animation:none;opacity:1}
          .mizan-intro{transition:opacity .5s ease}
          .mizan-intro.leaving{transform:none;opacity:0}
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
      <div className="mi-tag">
        Le <strong>premier annuaire juridique d&apos;Algérie</strong>
      </div>
    </div>
  );
}
