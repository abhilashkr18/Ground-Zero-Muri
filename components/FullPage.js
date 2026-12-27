'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// Home: sab kuch dikhta hai.
// Tournament pages: upar ka menu aur niche ka footer chhupte hain, sirf Home button rehta hai.
// Baaki sab pages: upar ka naya menu (header) dikhta hai, footer chhupa rehta hai.
const FOOTER_OFF = `body>footer.foot{display:none !important}`;
const TOURNAMENT = `
body>header.top,body>footer.foot{display:none !important}
body{padding-top:calc(60px + env(safe-area-inset-top,0px))}
.fp-home{position:fixed;right:12px;top:calc(10px + env(safe-area-inset-top,0px));z-index:60;display:flex;align-items:center;gap:.4rem;height:44px;padding:0 1.1rem;border-radius:999px;border:3px solid #22D3EE;background:#0b0716;color:#fff;font-weight:900;text-decoration:none;box-shadow:0 0 16px rgba(34,211,238,.7)}
@media print{.fp-home{display:none}body{padding-top:0}}
`;
const isTournament = (p) => p.startsWith('/tournament') || p.startsWith('/admin/tournament');

export default function FullPage() {
  const path = usePathname();
  // Home pe sab kuch dikhe; TV aur overlay screen ko chhedna nahi
  if (!path || path === '/' || path.startsWith('/tv') || path.startsWith('/overlay')) return null;
  if (isTournament(path)) {
    return (
      <>
        <style dangerouslySetInnerHTML={{ __html: TOURNAMENT }} />
        <Link href="/" className="fp-home">🏠 Home</Link>
      </>
    );
  }
  return <style dangerouslySetInnerHTML={{ __html: FOOTER_OFF }} />;
}
