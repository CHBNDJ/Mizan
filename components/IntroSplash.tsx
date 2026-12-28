"use client";
import { useEffect, useRef, useState } from "react";

const SUB = "Le premier annuaire juridique d'Algérie";
const M_MS = 1700;
const S_MS = 3100;

function fireIntroDone() {
  const w = window as any;
  if (w.__mizanIntroDone) return;
  w.__mizanIntroDone = true;
  window.dispatchEvent(new Event("mizan:introDone"));
}

export default function IntroSplash() {
  const [show, setShow] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [typed, setTyped] = useState(false);
  const [mDone, setMDone] = useState(false);
  const [sDone, setSDone] = useState(false);
  const mRef = useRef<HTMLSpanElement>(null);
  const sRef = useRef<HTMLSpanElement>(null);
  const [wm, setWm] = useState(0);
  const [ws, setWs] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("mizan-intro") === "1";
    } catch {}
    if (seen) {
      fireIntroDone();
      setShow(false);
      return;
    }
    try {
      sessionStorage.setItem("mizan-intro", "1");
    } catch {}

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (mRef.current) setWm(mRef.current.scrollWidth);
    if (sRef.current) setWs(sRef.current.scrollWidth);
    const r = requestAnimationFrame(() => setTyped(true));

    const tm = setTimeout(() => setMDone(true), reduce ? 60 : M_MS);
    const ts = setTimeout(() => setSDone(true), reduce ? 90 : S_MS);
    const hold = reduce ? 1200 : 4200;
    const t1 = setTimeout(() => {
      setLeaving(true);
      fireIntroDone();
    }, hold);
    const t2 = setTimeout(() => setShow(false), hold + 650);
    return () => {
      cancelAnimationFrame(r);
      clearTimeout(tm);
      clearTimeout(ts);
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!show) return null;

  const dismiss = () => {
    setLeaving(true);
    fireIntroDone();
    setTimeout(() => setShow(false), 650);
  };

  return (
    <div
      onClick={dismiss}
      className={`mizan-intro${leaving ? " leaving" : ""}`}
      role="presentation"
    >
      <style>{`
        .mizan-intro{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:24px;text-align:center;background:linear-gradient(135deg,#ccfbf1 0%,#ffffff 50%,#ccfbf1 100%);opacity:1;transition:opacity .6s ease;cursor:pointer}
        .dark .mizan-intro{background:#1c1c1e}
        .mizan-intro.leaving{opacity:0}
        .mi-row,.mi-tagrow{display:inline-flex;align-items:center;position:relative}
        .mi-measure,.mi-tag-measure{position:absolute;left:0;top:0;opacity:0;pointer-events:none;white-space:nowrap}
        .mi-measure,.mi-type{font-size:clamp(60px,17vw,128px);font-weight:700;letter-spacing:.06em;line-height:1;color:#0F6E56}
        .dark .mi-type{color:#6fcf9f}
        .mi-type{display:inline-block;white-space:nowrap;overflow:hidden;width:0;transition:width 1.7s steps(5,end)}
        .mi-caret{width:5px;height:clamp(56px,15vw,118px);background:#0F6E56;margin-left:8px;animation:miBlink .7s step-end infinite;border-radius:2px}
        .dark .mi-caret{background:#6fcf9f}
        .mi-tag-measure,.mi-tag{font-size:clamp(14px,4vw,24px);font-weight:700;color:#0F6E56;letter-spacing:.01em}
        .dark .mi-tag{color:#6fcf9f}
        .mi-tag{display:inline-block;white-space:nowrap;overflow:hidden;width:0;transition:width 3.1s steps(38,end)}
        .mi-tag-caret{width:3px;height:clamp(16px,4.2vw,26px);background:#0F6E56;margin-left:5px;animation:miBlink .7s step-end infinite;border-radius:1px}
        .dark .mi-tag-caret{background:#6fcf9f}
        @keyframes miBlink{50%{opacity:0}}
        @media (prefers-reduced-motion: reduce){
          .mi-type,.mi-tag{transition:none}
          .mi-caret,.mi-tag-caret{animation:none}
        }
      `}</style>
      <div className="mi-row">
        <span ref={mRef} className="mi-measure" aria-hidden="true">MIZAN</span>
        <span className="mi-type" style={{ width: typed ? wm : 0 }} aria-label="MIZAN">MIZAN</span>
        {!mDone && <span className="mi-caret" aria-hidden="true" />}
      </div>
      <div className="mi-tagrow">
        <span ref={sRef} className="mi-tag-measure" aria-hidden="true">{SUB}</span>
        <span className="mi-tag" style={{ width: typed ? ws : 0 }}>{SUB}</span>
        {!sDone && <span className="mi-tag-caret" aria-hidden="true" />}
      </div>
    </div>
  );
}
