'use client';
import { useEffect, useState } from 'react';

// Live cosmic wallpaper behind the header. A new scene every minute, with a soft cross-fade.
// Pure CSS (no images or video), so it stays light. Add ?cs=0 ... ?cs=5 to any page address to preview one scene.
const N = 6; // galaxy, supernova, black hole, nebula, pulsar, aurora
const pick = () => {
  try {
    const q = new URLSearchParams(window.location.search).get('cs');
    if (q !== null && /^\d$/.test(q)) return Number(q) % N;
  } catch (e) {}
  return Math.floor(Date.now() / 60000) % N;
};

function Scene({ n, out }) {
  return (
    <div className={`cs-l cs-s${n}${out ? ' out' : ''}`}>
      {n === 0 && (<><i className="cs-gal" /><i className="cs-gal g2" /></>)}
      {n === 1 && (<><i className="cs-sn" /><i className="cs-ring" /><i className="cs-ring r2" /></>)}
      {n === 2 && (<><i className="cs-disk" /><i className="cs-bh" /></>)}
      {n === 3 && (<><i className="cs-neb a" /><i className="cs-neb b" /><i className="cs-neb c" /></>)}
      {n === 4 && (<><i className="cs-pul" /><i className="cs-core" /></>)}
      {n === 5 && (<><i className="cs-au a" /><i className="cs-au b" /><i className="cs-au c" /></>)}
      <i className="cs-st" />
      <i className="cs-st s2" />
      <i className="cs-ss" />
      <i className="cs-ss s2" />
      <i className="cs-dim" />
    </div>
  );
}

export default function NavCosmos({ force }) {
  const [cur, setCur] = useState(typeof force === 'number' ? force : 0);
  const [prev, setPrev] = useState(null);
  useEffect(() => {
    if (typeof force === 'number') return undefined;
    let last = pick();
    setCur(last);
    const t = setInterval(() => {
      const n = pick();
      if (n !== last) { setPrev(last); setCur(n); last = n; setTimeout(() => setPrev(null), 1700); }
    }, 4000);
    return () => clearInterval(t);
  }, [force]);
  return (
    <div className="cs-root" aria-hidden="true">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {prev !== null && <Scene key={`p${prev}`} n={prev} out />}
      <Scene key={`c${cur}`} n={cur} />
    </div>
  );
}

const STARS = (a) => `radial-gradient(1.3px 1.3px at 8% 24%,#fff,transparent),radial-gradient(1px 1px at 21% 68%,#cfe,transparent),radial-gradient(1.6px 1.6px at 34% 38%,#fff,transparent),radial-gradient(1px 1px at 47% 82%,#fff,transparent),radial-gradient(1.4px 1.4px at 58% 18%,#fde68a,transparent),radial-gradient(1px 1px at 71% 58%,#fff,transparent),radial-gradient(1.5px 1.5px at 83% 30%,#bfdbfe,transparent),radial-gradient(1px 1px at 93% 76%,#fff,transparent)${a}`;

const CSS = `
.cs-root{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:#04020d}
.cs-l{position:absolute;inset:0;overflow:hidden;animation:csIn 1.6s ease both}
.cs-l.out{animation:csOut 1.6s ease both}
.cs-l i{position:absolute;display:block}
.cs-dim{inset:0;background:linear-gradient(180deg,rgba(2,1,10,.1),rgba(2,1,10,.5))}
.cs-st{inset:0;background-image:${STARS('')};background-size:320px 120px;animation:csTw 4s ease-in-out infinite alternate}
.cs-st.s2{background-size:210px 90px;background-position:60px 30px;animation-duration:6s;animation-delay:-2s;opacity:.7}
.cs-ss{top:14%;left:-12%;width:110px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#fff);transform:rotate(16deg);opacity:0;animation:csShoot 9s linear infinite}
.cs-ss.s2{top:48%;animation-delay:-4.5s;width:80px}
.cs-s0{background:radial-gradient(ellipse 45% 160% at 80% 50%,rgba(168,85,247,.5),transparent 62%),radial-gradient(ellipse 35% 140% at 14% 40%,rgba(34,211,238,.32),transparent 66%),#070420}
.cs-gal{right:6%;top:-230px;width:560px;height:560px;border-radius:50%;opacity:.75;filter:blur(10px);background:conic-gradient(from 0deg,transparent 0,rgba(244,114,182,.55) 12%,transparent 25%,rgba(99,102,241,.6) 40%,transparent 55%,rgba(244,114,182,.5) 70%,transparent 85%);-webkit-mask:radial-gradient(circle,transparent 8%,#000 22%,transparent 70%);mask:radial-gradient(circle,transparent 8%,#000 22%,transparent 70%);animation:csSpin 70s linear infinite}
.cs-gal.g2{right:auto;left:8%;top:-300px;width:520px;height:520px;opacity:.45;animation-duration:110s;animation-direction:reverse;filter:blur(14px)}
.cs-s1{background:radial-gradient(ellipse 60% 200% at 70% 50%,rgba(220,38,38,.38),transparent 65%),#10030a}
.cs-sn{left:70%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:#fff;box-shadow:0 0 36px 16px #fff2b8,0 0 110px 50px #fb923c,0 0 240px 120px rgba(239,68,68,.55);animation:csPulse 3.2s ease-in-out infinite}
.cs-ring{left:70%;top:50%;width:30px;height:30px;margin:-15px;border-radius:50%;border:2px solid rgba(254,215,170,.7);animation:csRing 5s ease-out infinite}
.cs-ring.r2{animation-delay:-2.5s;border-color:rgba(248,113,113,.6)}
.cs-s2{background:radial-gradient(ellipse 50% 200% at 72% 50%,rgba(124,58,237,.35),transparent 65%),#05020f}
.cs-bh{left:72%;top:50%;width:84px;height:84px;margin:-42px;border-radius:50%;background:#000;box-shadow:0 0 0 5px rgba(253,186,116,.95),0 0 26px 10px rgba(251,146,60,.8),0 0 90px 36px rgba(244,63,94,.4)}
.cs-disk{left:calc(72% - 230px);top:50%;width:460px;height:36px;margin-top:-18px;border-radius:50%;filter:blur(5px);transform:rotate(-11deg);background:conic-gradient(from 0deg,#fde68a,#fb923c,#7c2d12,#fb923c,#fde68a,#f43f5e,#fde68a);animation:csDisk 7s linear infinite}
.cs-s3{background:#06041a}
.cs-neb{border-radius:50%;filter:blur(34px);opacity:.8}
.cs-neb.a{left:4%;top:-60%;width:46%;height:220%;background:radial-gradient(circle,rgba(236,72,153,.7),transparent 65%);animation:csDrift 24s ease-in-out infinite alternate}
.cs-neb.b{left:36%;top:-40%;width:42%;height:200%;background:radial-gradient(circle,rgba(34,211,238,.55),transparent 65%);animation:csDrift 30s ease-in-out infinite alternate-reverse}
.cs-neb.c{left:64%;top:-70%;width:44%;height:230%;background:radial-gradient(circle,rgba(139,92,246,.7),transparent 65%);animation:csDrift 27s ease-in-out infinite alternate}
.cs-s4{background:radial-gradient(ellipse 80% 220% at 50% 50%,rgba(14,116,144,.3),transparent 70%),#020817}
.cs-pul{left:50%;top:50%;width:1500px;height:1500px;margin:-750px;border-radius:50%;background:repeating-radial-gradient(circle,transparent 0 26px,rgba(34,211,238,.34) 27px 29px,transparent 30px 58px);animation:csTunnel 5s linear infinite;-webkit-mask:radial-gradient(circle,#000 0,transparent 55%);mask:radial-gradient(circle,#000 0,transparent 55%)}
.cs-core{left:50%;top:50%;width:10px;height:10px;margin:-5px;border-radius:50%;background:#fff;box-shadow:0 0 30px 14px rgba(103,232,249,.9),0 0 90px 40px rgba(99,102,241,.7);animation:csPulse 2.4s ease-in-out infinite}
.cs-s5{background:linear-gradient(180deg,#02040f,#06122a)}
.cs-au{left:-10%;width:120%;height:90%;top:-20%;filter:blur(18px);opacity:.75;transform-origin:50% 100%}
.cs-au.a{background:linear-gradient(90deg,transparent,rgba(52,211,153,.7),rgba(34,211,238,.6),transparent);animation:csWave 11s ease-in-out infinite alternate}
.cs-au.b{top:-5%;background:linear-gradient(90deg,transparent,rgba(167,139,250,.65),rgba(244,114,182,.5),transparent);animation:csWave 15s ease-in-out infinite alternate-reverse}
.cs-au.c{top:10%;height:60%;background:linear-gradient(90deg,rgba(34,211,238,.4),transparent 40%,rgba(52,211,153,.5));animation:csWave 19s ease-in-out infinite alternate}
@keyframes csIn{from{opacity:0}to{opacity:1}}
@keyframes csOut{from{opacity:1}to{opacity:0}}
@keyframes csTw{from{opacity:.45}to{opacity:1}}
@keyframes csSpin{to{transform:rotate(360deg)}}
@keyframes csPulse{50%{transform:scale(1.35);opacity:.85}}
@keyframes csRing{0%{transform:scale(.4);opacity:.9}100%{transform:scale(34);opacity:0}}
@keyframes csDisk{to{filter:blur(5px) hue-rotate(40deg)}}
@keyframes csDrift{to{transform:translate(9%,6%) scale(1.15)}}
@keyframes csTunnel{to{transform:scale(1.077)}}
@keyframes csWave{0%{transform:translateX(-6%) skewX(-8deg) scaleY(.8)}100%{transform:translateX(6%) skewX(8deg) scaleY(1.15)}}
@keyframes csShoot{0%{opacity:0;transform:translate(0,0) rotate(16deg)}4%{opacity:1}22%{opacity:0;transform:translate(1500px,420px) rotate(16deg)}100%{opacity:0}}
@media(prefers-reduced-motion:reduce){.cs-l *{animation:none!important}}
`;
