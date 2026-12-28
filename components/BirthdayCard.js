import Link from 'next/link';
import Avatar from '@/components/Avatar';
import { wishFor } from '@/lib/birthday';

const CSS = `
.bd-wrap{max-width:1080px;margin:.8rem auto 0;padding:0 1rem;display:grid;gap:.9rem}
.bd{position:relative;overflow:hidden;display:grid;grid-template-columns:auto 1fr;gap:1.1rem;align-items:center;padding:1.1rem 1.2rem;border-radius:24px;color:#FFF7E0;border:3px solid #FFD60A;border-bottom-width:7px;background:radial-gradient(circle at 90% 0,rgba(244,114,182,.45),transparent 55%),radial-gradient(circle at 0 100%,rgba(34,211,238,.3),transparent 55%),linear-gradient(150deg,#2a0b3d,#12041f 70%);box-shadow:0 0 34px rgba(255,214,10,.45),0 16px 30px -12px #000;animation:bdGlow 2.6s ease-in-out infinite}
.bd-ph{position:relative;width:118px;height:118px;border-radius:50%;padding:4px;background:conic-gradient(#FFD60A,#F472B6,#22D3EE,#FFD60A);box-shadow:0 0 26px rgba(255,214,10,.7)}
.bd-ph>*{width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:top;display:grid;place-items:center;background:#1b0830;font-size:2.8rem;font-weight:900;color:#FFD60A}
.bd-cake{position:absolute;right:-6px;bottom:-4px;font-size:2rem;filter:drop-shadow(0 3px 4px #000);animation:bdBob 1.8s ease-in-out infinite}
.bd-k{display:inline-block;padding:.2rem .8rem;border-radius:999px;font-weight:900;font-size:.78rem;letter-spacing:.16em;text-transform:uppercase;color:#2a0b3d;background:linear-gradient(90deg,#FFD60A,#F472B6)}
.bd h3{margin:.35rem 0 .1rem;font-size:clamp(1.7rem,7vw,2.6rem);line-height:1;color:#FFE27A;text-shadow:0 2px 0 #7a0c4a,0 0 20px rgba(255,214,10,.55)}
.bd-sub{font-weight:800;color:#F9A8D4;margin:0 0 .3rem}
.bd-msg{margin:0 0 .6rem;line-height:1.5;color:#FDEFD0}
.bd-go{display:inline-block;padding:.5rem 1.1rem;border-radius:4px;font-weight:900;text-transform:uppercase;letter-spacing:.08em;font-size:.82rem;text-decoration:none;color:#2a0b3d;background:linear-gradient(180deg,#FFF3B0,#FFD60A);box-shadow:4px 4px 0 #7a5200}
.bd-c{position:absolute;top:-24px;font-size:1.4rem;opacity:.85;animation:bdFall 6s linear infinite;pointer-events:none}
.bd-c:nth-of-type(1){left:6%;animation-delay:0s}.bd-c:nth-of-type(2){left:24%;animation-delay:-2s;font-size:1.1rem}.bd-c:nth-of-type(3){left:52%;animation-delay:-4s}.bd-c:nth-of-type(4){left:74%;animation-delay:-1s;font-size:1.2rem}.bd-c:nth-of-type(5){left:92%;animation-delay:-3s}
@keyframes bdFall{to{transform:translateY(220px) rotate(300deg);opacity:0}}
@keyframes bdBob{50%{transform:translateY(-4px) rotate(8deg)}}
@keyframes bdGlow{0%,100%{box-shadow:0 0 20px rgba(255,214,10,.3),0 16px 30px -12px #000}50%{box-shadow:0 0 44px rgba(255,214,10,.8),0 16px 30px -12px #000}}
@media(max-width:560px){.bd{grid-template-columns:1fr;text-align:center;justify-items:center}.bd-ph{width:104px;height:104px}}
`;
const EMOJI = ['🎉', '🎈', '✨', '🎊', '🎂'];

// list: [{ player_code, full_name, photo_url, village, age }]. Shows nothing when the list is empty.
export default function BirthdayCard({ list, hi }) {
  const items = Array.isArray(list) ? list.slice(0, 4) : [];
  if (!items.length) return null;
  const day = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
  const t = (en, h) => (hi ? h : en);
  return (
    <div className="bd-wrap">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {items.map((p, i) => (
        <section className="bd" key={p.player_code}>
          {EMOJI.map((e, k) => <span key={k} className="bd-c" aria-hidden="true">{e}</span>)}
          <div className="bd-ph">
            {p.photo_url ? <Avatar thumb="md" src={p.photo_url} alt={p.full_name} /> : <span>{String(p.full_name || '?')[0]}</span>}
            <span className="bd-cake" aria-hidden="true">🎂</span>
          </div>
          <div>
            <span className="bd-k">🎉 {t('Happy Birthday', 'जन्मदिन मुबारक')}</span>
            <h3>{p.full_name}</h3>
            <p className="bd-sub">{p.age > 0 ? t(`Turns ${p.age} today`, `आज ${p.age} साल के हुए`) : t('Birthday today', 'आज जन्मदिन')}{p.village ? ` · ${p.village}` : ''}</p>
            <p className="bd-msg">{wishFor(i, hi, day)}</p>
            <Link className="bd-go" href={`/players/${p.player_code}`}>{t('See profile →', 'प्रोफ़ाइल देखें →')}</Link>
          </div>
        </section>
      ))}
    </div>
  );
}
