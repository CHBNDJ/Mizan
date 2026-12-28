"use client";
import { useEffect, useState } from "react";

export default function IntroSplash() {
  const [show, setShow] = useState(true);
  const [leaving, setLeaving] = useState(false);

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
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hold = reduce ? 800 : 2600;
    const t1 = setTimeout(() => setLeaving(true), hold);
    const t2 = setTimeout(() => setShow(false), hold + 600);
    return () => {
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
        .mizan-intro{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;background:radial-gradient(circle at 50% 42%,#ffffff 0%,#EAF7F1 55%,#D3EFE4 100%);transition:opacity .6s ease;cursor:pointer}
        .mizan-intro.leaving{opacity:0}
        .mi-logo-wrap{position:relative;display:flex;align-items:center;justify-content:center}
        .mi-glow{position:absolute;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle,rgba(15,110,86,.16) 0%,rgba(15,110,86,0) 70%);opacity:0;animation:miGlow 1.4s ease-out .2s forwards;filter:blur(6px)}
        .mi-logo{width:170px;height:auto;opacity:0;transform:scale(.86);filter:blur(10px);animation:miFocus .9s cubic-bezier(.22,.9,.3,1) .1s forwards}
        .mi-name{display:flex;gap:.02em;font-size:36px;font-weight:500;letter-spacing:.16em;color:#0F6E56}
        .mi-name span{display:inline-block;opacity:0;transform:translateY(12px);animation:miUp .5s ease-out forwards}
        .mi-line{width:0;height:2px;background:#1D9E75;border-radius:2px;animation:miLine .5s ease-out 1.35s forwards}
        .mi-tag{opacity:0;font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#1D9E75;animation:miUp2 .5s ease-out 1.55s forwards}
        @keyframes miFocus{to{opacity:1;transform:scale(1);filter:blur(0)}}
        @keyframes miGlow{0%{opacity:0;transform:scale(.7)}60%{opacity:1}100%{opacity:.6;transform:scale(1)}}
        @keyframes miUp{to{opacity:1;transform:translateY(0)}}
        @keyframes miUp2{to{opacity:1;transform:translateY(0)}}
        @keyframes miLine{to{width:70px}}
        @media (prefers-reduced-motion: reduce){
          .mi-glow,.mi-logo,.mi-name span,.mi-line,.mi-tag{animation:none;opacity:1;transform:none;filter:none;width:70px}
        }
      `}</style>
      <div className="mi-logo-wrap">
        <div className="mi-glow" />
        <img className="mi-logo" src="/logo_transparent.png" alt="MIZAN" />
      </div>
      <div className="mi-name" aria-label="MIZAN">
        {"MIZAN".split("").map((ch, i) => (
          <span key={i} style={{ animationDelay: `${0.95 + i * 0.07}s` }}>
            {ch}
          </span>
        ))}
      </div>
      <div className="mi-line" />
      <div className="mi-tag">L&apos;annuaire juridique d&apos;Algérie</div>
    </div>
  );
}
