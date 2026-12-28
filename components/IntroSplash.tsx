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
    const hold = reduce ? 700 : 2200;
    const t1 = setTimeout(() => setLeaving(true), hold);
    const t2 = setTimeout(() => setShow(false), hold + 500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (!show) return null;

  const dismiss = () => {
    setLeaving(true);
    setTimeout(() => setShow(false), 500);
  };

  return (
    <div
      onClick={dismiss}
      className={`mizan-intro${leaving ? " leaving" : ""}`}
      role="presentation"
    >
      <style>{`
        .mizan-intro{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:linear-gradient(135deg,#E1F5EE 0%,#ffffff 50%,#E1F5EE 100%);transition:opacity .5s ease;cursor:pointer}
        .mizan-intro.leaving{opacity:0}
        .mi-logo{width:150px;height:auto;color:#0F6E56}
        .mi-m{opacity:0;transform-origin:center;animation:miM .6s ease-out .1s forwards}
        .mi-bal{opacity:0;animation:miBal .55s cubic-bezier(.34,1.3,.64,1) .5s forwards}
        .mi-name{opacity:0;font-size:34px;font-weight:500;letter-spacing:.14em;color:#0F6E56;animation:miUp .5s ease-out 1s forwards}
        .mi-tag{opacity:0;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#1D9E75;animation:miUp .5s ease-out 1.25s forwards}
        @keyframes miM{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}
        @keyframes miBal{from{opacity:0;transform:translateY(-14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes miUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
        @media (prefers-reduced-motion: reduce){
          .mi-m,.mi-bal,.mi-name,.mi-tag{animation:none;opacity:1}
        }
      `}</style>
      <svg className="mi-logo" viewBox="0 0 200 150" aria-label="MIZAN">
        <polyline className="mi-m" points="44,126 44,30 100,104 156,30 156,126" fill="none" stroke="currentColor" strokeWidth="26" strokeLinejoin="miter" />
        <g className="mi-bal" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="100" cy="42" r="4.5" fill="currentColor" stroke="none" />
          <path d="M78 52 Q100 44 122 52" />
          <line x1="100" y1="45" x2="100" y2="98" />
          <line x1="78" y1="52" x2="71" y2="70" strokeWidth="3" /><line x1="78" y1="52" x2="85" y2="70" strokeWidth="3" />
          <path d="M67 70 Q78 82 89 70" fill="currentColor" stroke="none" /><line x1="67" y1="70" x2="89" y2="70" strokeWidth="3" />
          <line x1="122" y1="52" x2="115" y2="70" strokeWidth="3" /><line x1="122" y1="52" x2="129" y2="70" strokeWidth="3" />
          <path d="M111 70 Q122 82 133 70" fill="currentColor" stroke="none" /><line x1="111" y1="70" x2="133" y2="70" strokeWidth="3" />
          <line x1="93" y1="100" x2="107" y2="100" strokeWidth="4" />
        </g>
      </svg>
      <div className="mi-name">MIZAN</div>
      <div className="mi-tag">L&apos;annuaire juridique d&apos;Algérie</div>
    </div>
  );
}
