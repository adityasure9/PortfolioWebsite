import React, {useEffect, useState} from "react";
import ReactDOM from "react-dom";
import "./EasterEggs.scss";

const calm = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const open = page =>
  window.location.assign(`${process.env.PUBLIC_URL}/${page}/`);

// Coming back with the browser's back button can restore the page as it was left
function useReset(reset) {
  useEffect(() => {
    const onShow = e => e.persisted && reset();
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, [reset]);
}

/* The egg in the footer: three taps and it hatches into the Phoenix page */
export function Egg() {
  const [taps, setTaps] = useState(0);
  const reset = React.useCallback(() => setTaps(0), []);
  useReset(reset);

  const tap = () => {
    if (taps >= 3) return;
    setTaps(taps + 1);
    if (taps === 2) setTimeout(() => open("phoenix"), calm() ? 0 : 750);
  };

  return (
    <button
      type="button"
      className={`egg egg-${taps}`}
      onClick={tap}
      aria-label={
        ["An egg", "The egg cracked", "It cracked more", "It hatches"][taps]
      }
    >
      <svg viewBox="0 0 48 60" key={taps} aria-hidden="true">
        <defs>
          <radialGradient id="eggShell" cx="38%" cy="30%" r="80%">
            <stop offset="0" stopColor="#fff3dc" />
            <stop offset=".55" stopColor="#f3b97a" />
            <stop offset="1" stopColor="#b9592b" />
          </radialGradient>
          <clipPath id="eggTop">
            <path d="M0 0H48V32L41 27L35 34L28 26L21 34L14 27L8 33L0 28Z" />
          </clipPath>
          <clipPath id="eggBase">
            <path d="M0 60H48V32L41 27L35 34L28 26L21 34L14 27L8 33L0 28Z" />
          </clipPath>
        </defs>
        <circle className="egg-glow" cx="24" cy="31" r="15" />
        {["eggBase", "eggTop"].map(half => (
          <g key={half} className={half} clipPath={`url(#${half})`}>
            <path
              d="M24 3C35 3 45 22 45 36C45 49 36 57 24 57S3 49 3 36C3 22 13 3 24 3Z"
              fill="url(#eggShell)"
            />
            <g fill="#8a3a1c" opacity=".45">
              <circle cx="17" cy="17" r="1.8" />
              <circle cx="30" cy="14" r="1.2" />
              <circle cx="35" cy="24" r="1.7" />
              <circle cx="12" cy="42" r="1.6" />
              <circle cx="27" cy="47" r="2" />
              <circle cx="37" cy="42" r="1.2" />
            </g>
          </g>
        ))}
        <path className="egg-crack one" d="M28 26L21 34L14 27" />
        <path className="egg-crack two" d="M14 27L8 33L3 30M28 26L35 34L41 27L45 30" />
      </svg>
    </button>
  );
}

/* The waving hand: tap it and it drops a marble, which rolls off to the Marble Tower */
export function Wave({children}) {
  const [from, setFrom] = useState(null);
  const ball = React.useRef(null);
  const reset = React.useCallback(() => setFrom(null), []);
  useReset(reset);

  useEffect(() => {
    if (!from) return undefined;
    const size = 26;
    const floor = window.innerHeight - size;
    let {x, y} = from;
    let vx = Math.min(260, (window.innerWidth - x) / 1.6);
    let vy = -260;
    let turn = 0;
    let bounces = 0;
    let last = performance.now();
    let frame;
    const step = now => {
      const dt = Math.min(0.03, (now - last) / 1000);
      last = now;
      vy += 2600 * dt;
      x += vx * dt;
      y += vy * dt;
      turn += (vx * dt) / (size / 2);
      if (y > floor) {
        y = floor;
        vy *= -0.55;
        bounces += 1;
      }
      if (ball.current) {
        ball.current.style.transform = `translate(${x}px, ${y}px) rotate(${turn}rad)`;
      }
      if (bounces < 4) frame = requestAnimationFrame(step);
      else open("marbles");
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [from]);

  const tap = e => {
    if (from) return;
    if (calm()) {
      open("marbles");
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    setFrom({x: r.left + r.width / 2 - 13, y: r.top + r.height / 2});
  };

  return (
    <button type="button" className="wave-button" onClick={tap} aria-label="Wave back">
      {children}
      {from &&
        ReactDOM.createPortal(
          <span ref={ball} className="egg-marble" aria-hidden="true" />,
          document.body
        )}
    </button>
  );
}
