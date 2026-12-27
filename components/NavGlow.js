// Premium tabs: neon moving-light border, shine, and a blinking dot (like TV Mode).
// To make another tab premium, add one line: [href, main colour, second colour, third colour].
const TABS = [
  ['/padhai', '#FFD60A', '#FB923C', '#f472b6'],
  ['/academy', '#22d3ee', '#818cf8', '#f472b6'],
  ['/competitions', '#60a5fa', '#22d3ee', '#a78bfa'],
  ['/market', '#2bff88', '#22d3ee', '#facc15'],
  ['/arena', '#c77dff', '#f472b6', '#22d3ee'],
];
const A = (h) => `header.top nav.menu a[href="${h}"]`;
const list = (suffix = '') => TABS.map(([h]) => A(h) + suffix).join(',');

const rules = TABS.map(([href, c, c2, c3], i) => `
${A(href)}{--c:${c};--c2:${c2};--c3:${c3};animation-delay:${(-i * 0.7).toFixed(1)}s!important}
${A(href)}::before{animation-delay:${(-i * 1.1).toFixed(1)}s}
${A(href)}::after{animation-delay:${(-i * 0.25).toFixed(2)}s}`).join('');

const CSS = `
@property --nvg{syntax:'<angle>';inherits:false;initial-value:0deg}
${list()}{position:relative;isolation:isolate;border:0!important;border-radius:7px!important;margin:2px;color:#fff!important;font-size:1.04rem!important;letter-spacing:.07em!important;padding:.48rem 1.15rem!important;border-bottom:0!important;text-shadow:0 0 10px var(--c),0 1px 0 #000!important;background:linear-gradient(100deg,transparent 35%,rgba(255,255,255,.3) 50%,transparent 65%) no-repeat -120% 0/60% 100%,linear-gradient(180deg,color-mix(in srgb,var(--c) 26%,#14102e),#07050f)!important;box-shadow:0 0 14px color-mix(in srgb,var(--c) 50%,transparent)!important;animation:nvShine 3.4s ease-in-out infinite!important}
${list('::before')}{content:"";position:absolute;inset:-2.5px;border-radius:9px;padding:2.5px;z-index:-1;background:conic-gradient(from var(--nvg),var(--c),var(--c2),var(--c3),var(--c));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);mask-composite:exclude;animation:nvSpin 3s linear infinite}
${list('::after')}{content:"";position:absolute;top:-4px;right:-4px;width:9px;height:9px;border-radius:50%;background:var(--c);box-shadow:0 0 8px var(--c),0 0 0 2px #04020d;animation:nvDot 1.1s infinite}
${list(':hover')}{color:#fff!important;filter:brightness(1.25);transform:translateY(-2px) scale(1.06)}
${list(':hover::before')}{animation-duration:1.1s}
${rules}
@keyframes nvSpin{to{--nvg:360deg}}
@keyframes nvShine{0%{background-position:-120% 0,0 0}60%,100%{background-position:230% 0,0 0}}
@keyframes nvDot{50%{opacity:.2;transform:scale(.7)}}
@media (prefers-reduced-motion:reduce){${list()},${list('::before')},${list('::after')}{animation:none!important}}
`;

export default function NavGlow() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}
