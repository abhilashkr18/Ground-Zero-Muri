// Header layout: slim top row (logo, alerts, Join Us) and a compact tab area below.
// Important tabs are bigger and brighter, quiet tabs are smaller. Premium tabs live in NavGlow.js.
const A = (h) => `header.top nav.menu a[href="${h}"]`;
const ORDER = [
  ['/', -9], ['/auction', 1], ['/kpl', 2], ['.tvnav', 3], ['.khnav', 4], ['/padhai', 5], ['/academy', 6], ['/competitions', 7], ['/market', 8], ['/arena', 9],
  ['/fantasy', 10], ['/daily-spin', 11], ['/mohalla', 12], ['/tournaments', 13], ['/leaderboard', 14], ['/compare', 15], ['/alumni', 16], ['/fund', 17], ['/events', 18], ['/ground', 19],
  ['/players', -5], ['/today', 21], ['/gallery', 22], ['/videos', 23], ['/archive', 24], ['/sports', 25], ['/about', 26], ['/search', 27],
];
const sel = (k) => (k.startsWith('.') ? `header.top nav.menu a${k}` : A(k));
const orders = ORDER.map(([k, o]) => `${sel(k)}{order:${o}}`).join('\n');
// Tabs that keep their own colours (shrunk only): Auction, KPL, Fund, Compare, TV Mode, Khabar. Premium tabs: see NavGlow.js.
const PLUS = ['/', '/fantasy', '/daily-spin', '/mohalla', '/tournaments', '/leaderboard', '/alumni'];
const CALM = [['/events', '#22D3EE'], ['/ground', '#34D399'], ['/today', '#FBBF24'], ['/gallery', '#F472B6'], ['/videos', '#FB7185'], ['/archive', '#A78BFA'], ['/sports', '#60A5FA'], ['/about', '#FB923C'], ['/search', '#2DD4BF']];
const plus = PLUS.map(sel).join(',');
const calm = CALM.map(([h]) => sel(h)).join(',');
const calmColors = CALM.map(([h, c]) => `${sel(h)}{--c:${c}}`).join('\n');

const CSS = `
header.top{background:#04020d!important}
header.top:before{opacity:.22}
header.top .wrap{padding:.4rem 1rem .55rem;gap:.35rem .6rem;align-items:center}
header.top .wrap>a:first-child{order:0;flex:none;display:flex;align-items:center}
header.top .logo-img{height:34px;border-radius:6px}
header.top .pb{order:1;margin-left:auto;padding:.3rem .7rem;font-size:.78rem;border-bottom-width:3px;box-shadow:0 2px 0 rgba(0,0,0,.5),0 0 12px rgba(255,214,10,.4)}
header.top .join{order:2;margin:0;padding:.4rem 1.05rem;font-size:.88rem}
header.top nav.menu{order:5;flex:0 0 100%;width:100%;padding:.15rem 0 0}
header.top nav.menu a:not(.gzvn){order:30;width:auto!important;min-height:40px!important;padding:.42rem .95rem!important;font-size:.98rem!important;letter-spacing:.06em!important;border-radius:7px!important;border-bottom-width:4px!important}
header.top nav.menu a.tvnav,header.top nav.menu a.khnav{font-size:1.05rem!important;padding:.42rem 1.05rem!important;gap:.4rem}
header.top nav.menu a.khnav{border-width:2px!important;border-bottom-width:4px!important}
header.top nav.menu a.tvnav{border-bottom-width:4px!important}
${plus}{background:linear-gradient(180deg,rgba(24,18,58,.9),rgba(8,6,22,.95))!important;color:#fff!important;border-width:1px!important;border-bottom-width:4px!important;border-color:color-mix(in srgb,var(--c) 75%,transparent)!important;box-shadow:0 0 10px color-mix(in srgb,var(--c) 28%,transparent)!important}
${calm}{background:linear-gradient(180deg,color-mix(in srgb,var(--c) 22%,#14102e),#080616)!important;color:#fff!important;border:1px solid color-mix(in srgb,var(--c) 80%,transparent)!important;border-bottom-width:4px!important;text-shadow:0 1px 0 #000!important;box-shadow:0 0 10px color-mix(in srgb,var(--c) 30%,transparent)!important;animation:none!important}
${calmColors}
${calm.split(',').map((s) => s + ':hover').join(',')}{background:linear-gradient(180deg,color-mix(in srgb,var(--c) 55%,#14102e),color-mix(in srgb,var(--c) 25%,#080616))!important;color:#fff!important;transform:translateY(-2px);box-shadow:0 0 18px color-mix(in srgb,var(--c) 70%,transparent)!important}
/* PLAYERS: the royal gold tab, the best one in the bar */
${A('/players')}{--g1:#fff3b0;--g2:#f5b820;--g3:#7a5200;position:relative;isolation:isolate;border:3px solid transparent!important;border-bottom-width:5px!important;border-radius:10px!important;padding:.5rem 1.5rem!important;font-size:1.18rem!important;letter-spacing:.14em!important;margin:0 .25rem;color:#ffe9a6!important;text-shadow:0 0 12px rgba(255,200,60,.9),0 2px 0 #000!important;background:linear-gradient(105deg,transparent 38%,rgba(255,244,190,.55) 50%,transparent 62%) no-repeat -130% 0/55% 100% padding-box,linear-gradient(180deg,#2b1c05,#0b0703 60%,#000) padding-box,conic-gradient(from var(--nvg),var(--g1),var(--g2),var(--g3),var(--g2),var(--g1),#fff,var(--g2),var(--g1)) border-box!important;box-shadow:0 0 18px rgba(245,184,32,.65),0 0 44px rgba(245,184,32,.3),inset 0 0 14px rgba(245,184,32,.25)!important;animation:plSpin 4s linear infinite,plShine 3.2s ease-in-out infinite,plGlow 2.2s ease-in-out infinite!important}
${A('/players')}::before{content:"👑";position:static;margin-right:.45rem;font-size:1.15em;filter:drop-shadow(0 0 6px #f5b820);animation:plCrown 2.2s ease-in-out infinite}
${A('/players')}::after{content:"";position:absolute;top:-5px;right:-5px;width:11px;height:11px;border-radius:50%;background:#fff3b0;box-shadow:0 0 10px #f5b820,0 0 0 2px #04020d;animation:nvDot 1s infinite}
${A('/players')}:hover{color:#fff!important;filter:brightness(1.3);transform:translateY(-3px) scale(1.07)}
@keyframes plSpin{to{--nvg:360deg}}
@keyframes plShine{0%{background-position:-130% 0,0 0,0 0}60%,100%{background-position:230% 0,0 0,0 0}}
@keyframes plGlow{50%{box-shadow:0 0 28px rgba(245,184,32,.95),0 0 64px rgba(245,184,32,.5),inset 0 0 18px rgba(245,184,32,.35)}}
@keyframes plCrown{50%{transform:translateY(-2px) rotate(-8deg) scale(1.12)}}
@media(prefers-reduced-motion:reduce){${A('/players')},${A('/players')}::before,${A('/players')}::after{animation:none!important}}
${orders}
header.top nav.menu a.gzvn.gzvn{order:-11}
header.top nav.menu a.khnav{transform:none}
@media(min-width:900px){
 header.top nav.menu{display:flex!important;flex-wrap:wrap;justify-content:center;align-items:center;gap:.5rem;overflow:visible;-webkit-mask-image:none;mask-image:none}
}
@media(max-width:899px){
 header.top .logo-img{height:30px}
 header.top nav.menu{padding-top:.25rem}
 header.top nav.menu a:not(.gzvn){padding:.4rem .8rem!important;font-size:.92rem!important;min-height:38px!important}
}
`;

export default function NavPremium() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}
