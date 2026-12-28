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
    const t2 = setTimeout(() => setShow(false), hold + 750);
    return () => {
      cancelAnimationFrame(r);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!show) return null;

  const dismiss = () => {
    setLeaving(true);
    setTimeout(() => setShow(false), 750);
  };

  return (
    <div
      onClick={dismiss}
      className={`mizan-intro${leaving ? " leaving" : ""}`}
      role="presentation"
    >
      <style>{`
        .mizan-intro{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:24px;text-align:center;background:linear-gradient(135deg,#ccfbf1 0%,#ffffff 50%,#ccfbf1 100%);transform:scale(1);opacity:1;transition:transform .7s cubic-bezier(.4,0,.2,1),opacity .65s ease;cursor:pointer}
        .dark .mizan-intro{background:#1c1c1e}
        .mizan-intro.leaving{opacity:0;transform:scale(1.12)}
        .mi-row{display:inline-flex;align-items:center;position:relative}
        .mi-measure{position:absolute;left:0;top:0;opacity:0;pointer-events:none;white-space:nowrap}
        .mi-measure,.mi-type{font-size:clamp(60px,17vw,128px);font-weight:700;letter-spacing:.06em;line-height:1;color:#0F6E56}
        .dark .mi-type{color:#6fcf9f}
        .mi-type{display:inline-block;white-space:nowrap;overflow:hidden;width:0;transition:width 1.1s steps(5,end)}
        .mi-caret{width:5px;height:clamp(56px,15vw,118px);background:#0F6E56;margin-left:8px;animation:miBlink .7s step-end infinite;border-radius:2px}
        .dark .mi-caret{background:#6fcf9f}
        .mi-tag{opacity:0;transform:translateY(18px);filter:blur(4px);font-size:clamp(16px,4.5vw,24px);color:#0F6E56;animation:miTag .7s cubic-bezier(.22,.9,.3,1) 1.6s forwards}
        .dark .mi-tag{color:#6fcf9f}
        .mi-tag strong{font-weight:700}
        .mizan-intro.leaving .mi-caret{animation:none;opacity:0}
        @keyframes miBlink{50%{opacity:0}}
        @keyframes miTag{to{opacity:1;transform:translateY(0);filter:blur(0)}}
        @media (prefers-reduced-motion: reduce){
          .mi-type{transition:none}
          .mi-caret{animation:none}
          .mi-tag{animation:none;opacity:1;transform:none;filter:none}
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
