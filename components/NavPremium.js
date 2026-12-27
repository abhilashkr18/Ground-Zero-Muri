// Header layout: slim top row (logo, alerts, Join Us) and a compact tab area below.
// Important tabs are bigger and brighter, quiet tabs are smaller. Premium tabs live in NavGlow.js.
const A = (h) => `header.top nav.menu a[href="${h}"]`;
const ORDER = [
  ['/', -9], ['/auction', 1], ['/kpl', 2], ['.tvnav', 3], ['.khnav', 4], ['/padhai', 5], ['/academy', 6], ['/competitions', 7], ['/market', 8], ['/arena', 9],
  ['/fantasy', 10], ['/daily-spin', 11], ['/mohalla', 12], ['/tournaments', 13], ['/leaderboard', 14], ['/compare', 15], ['/alumni', 16], ['/fund', 17], ['/events', 18], ['/ground', 19],
  ['/players', 20], ['/today', 21], ['/gallery', 22], ['/videos', 23], ['/archive', 24], ['/sports', 25], ['/about', 26], ['/search', 27],
];
const sel = (k) => (k.startsWith('.') ? `header.top nav.menu a${k}` : A(k));
const orders = ORDER.map(([k, o]) => `${sel(k)}{order:${o}}`).join('\n');
// Tabs that keep their own colours (shrunk only): Auction, KPL, Fund, Compare, TV Mode, Khabar. Premium tabs: see NavGlow.js.
const PLUS = ['/', '/fantasy', '/daily-spin', '/mohalla', '/tournaments', '/leaderboard', '/alumni'];
const CALM = ['/events', '/ground', '/players', '/today', '/gallery', '/videos', '/archive', '/sports', '/about', '/search'];
const plus = PLUS.map(sel).join(',');
const calm = CALM.map(sel).join(',');

const CSS = `
header.top{background:#04020d!important}
header.top:before{opacity:.22}
header.top .wrap{padding:.4rem 1rem .55rem;gap:.35rem .6rem;align-items:center}
header.top .wrap>a:first-child{order:0;flex:none;display:flex;align-items:center}
header.top .logo-img{height:34px;border-radius:6px}
header.top .pb{order:1;margin-left:auto;padding:.3rem .7rem;font-size:.78rem;border-bottom-width:3px;box-shadow:0 2px 0 rgba(0,0,0,.5),0 0 12px rgba(255,214,10,.4)}
header.top .join{order:2;margin:0;padding:.4rem 1.05rem;font-size:.88rem}
header.top nav.menu{order:5;flex:0 0 100%;width:100%;padding:.15rem 0 0}
header.top nav.menu a:not(.gzvn){order:30;width:auto!important;min-height:0!important;padding:.3rem .78rem!important;font-size:.86rem!important;letter-spacing:.05em!important;border-radius:6px!important;border-bottom-width:3px!important}
header.top nav.menu a.tvnav,header.top nav.menu a.khnav{font-size:.95rem!important;padding:.3rem .9rem!important;gap:.4rem}
header.top nav.menu a.khnav{border-width:2px!important;border-bottom-width:4px!important}
header.top nav.menu a.tvnav{border-bottom-width:4px!important}
${plus}{background:linear-gradient(180deg,rgba(24,18,58,.9),rgba(8,6,22,.95))!important;color:#fff!important;border-width:1px!important;border-bottom-width:3px!important;border-color:color-mix(in srgb,var(--c) 75%,transparent)!important;box-shadow:0 0 10px color-mix(in srgb,var(--c) 28%,transparent)!important}
${calm}{background:rgba(10,8,28,.55)!important;color:#b9c3e8!important;border:1px solid rgba(255,255,255,.14)!important;border-bottom-width:2px!important;font-size:.8rem!important;padding:.26rem .65rem!important;text-shadow:none!important;box-shadow:none!important;animation:none!important}
${calm}{--c:#8aa0ff}
${calm.split(',').map((s) => s + ':hover').join(',')}{background:rgba(138,160,255,.22)!important;color:#fff!important;border-color:rgba(138,160,255,.6)!important}
${orders}
header.top nav.menu a.gzvn.gzvn{order:-11}
header.top nav.menu a.khnav{transform:none}
@media(min-width:900px){
 header.top nav.menu{display:flex!important;flex-wrap:wrap;justify-content:center;align-items:center;gap:.4rem;overflow:visible;-webkit-mask-image:none;mask-image:none}
}
@media(max-width:899px){
 header.top .logo-img{height:30px}
 header.top nav.menu{padding-top:.25rem}
 header.top nav.menu a:not(.gzvn){padding:.3rem .7rem!important;font-size:.82rem!important}
}
`;

export default function NavPremium() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}
