import Link from 'next/link';
import { notFound } from 'next/navigation';
import { supabaseServer } from '@/lib/supabase/server';
import { saveCricketSetup } from '../../../cricket-actions';
import { addMatchPlayerById, addCricketGuest, goLiveCricket } from '@/app/admin/gzSetupActions';

export const dynamic = 'force-dynamic';

const ERRORS = {
  1: 'Match not found.',
  2: 'This match has already started, so the setup is locked.',
  3: 'Too many players picked for one team.',
  4: 'A player cannot play for both teams.',
  5: 'Could not save. Please try again.',
  10: 'Ye GZM ID kisi player ki nahi mili. ID check karo (jaise GZM-000052 ya sirf 52).',
  11: 'Ye player is competition me pehle se dusri team me hai. Foreign (guest) player ke roop me jodo.',
  12: 'Match shuru ho chuka hai, ab player nahi jud sakta.',
  13: 'Team chuno.',
  14: 'Player jod nahi paya. Dobara try karo.',
  15: 'Guest jod nahi paya. Naam likho aur dobara try karo.',
  16: 'Live karne se pehle toss aur dono teams ka playing XI Save setup karke save karo.',
};

async function allRows(make) {
  const out = [];
  for (let from = 0; from < 10000; from += 500) {
    const { data, error } = await make().range(from, from + 499);
    if (error) break;
    out.push(...(data || []));
    if (!data || data.length < 500) break;
  }
  return out;
}

export default async function CricketSetup({ params, searchParams }) {
  const sb = supabaseServer();
  const { data: m } = await sb.from('matches')
    .select('id,status,competition_id,cr_overs,cr_players,cr_wide_run,cr_noball_run,cr_toss_choice,cr_xi_a,cr_xi_b,toss_winner_team_id,team_a:teams!matches_team_a_id_fkey(id,name),team_b:teams!matches_team_b_id_fkey(id,name)')
    .eq('id', params.id).maybeSingle();
  if (!m || !m.cr_overs) notFound();
  const { data: regs } = await sb.from('competition_players')
    .select('team_id,players(id,player_code,full_name,is_guest)')
    .eq('competition_id', m.competition_id).in('team_id', [m.team_a.id, m.team_b.id]).order('created_at');
  const locked = m.status !== 'scheduled';
  const max = m.cr_players || 11;
  const setupSaved = !!(m.toss_winner_team_id && m.cr_toss_choice && (m.cr_xi_a || []).length && (m.cr_xi_b || []).length);
  // players who can still be added by GZM ID: real players not yet registered in this competition
  let addable = [];
  if (!locked) {
    const { data: inComp } = await sb.from('competition_players').select('player_id').eq('competition_id', m.competition_id);
    const taken = new Set((inComp || []).map((r) => r.player_id));
    const all = await allRows(() => sb.from('players').select('id,player_code,full_name,is_guest').not('player_code', 'is', null).order('player_code'));
    addable = all.filter((p) => !p.is_guest && !taken.has(p.id));
  }
  const side = (team, key, xi) => {
    const list = (regs || []).filter((r) => r.team_id === team.id && r.players);
    const chosen = new Set((xi || []).map(String));
    return (
      <section className="panel">
        <h3>{team.name} <span className="muted">({chosen.size}/{max} picked)</span></h3>
        {list.length === 0 && <p className="muted">Is team me abhi koi player nahi. Upar se GZM ID se jodo, ya foreign player jodo.</p>}
        {list.map((r) => (
          <p key={r.players.id} style={{ margin: '.35rem 0' }}>
            <label><input type="checkbox" name={key} value={r.players.id} defaultChecked={chosen.has(String(r.players.id))} disabled={locked} /> {r.players.full_name} <span className="muted">{r.players.is_guest ? 'Guest (foreign)' : r.players.player_code}</span></label>
          </p>
        ))}
      </section>
    );
  };
  return (
    <main className="wrap" style={{ maxWidth: 720 }}>
      <p><Link href={`/admin/competitions/${m.competition_id}/matches`}>← Matches</Link></p>
      <h1>{m.team_a.name} vs {m.team_b.name}</h1>
      <p className="muted">{m.cr_overs} overs · {max} a side · Wide run {m.cr_wide_run ? 'On' : 'Off'} · No-ball run {m.cr_noball_run ? 'On' : 'Off'}</p>
      {searchParams.error && <div className="err">{ERRORS[searchParams.error] || 'Something went wrong.'}</div>}
      {searchParams.ok && <div className="warn">Setup saved.</div>}
      {searchParams.added === '1' && <div className="warn">Player jud gaya. Neeche us team ki list me tick karo aur Save setup dabao.</div>}
      {searchParams.added === '2' && <div className="warn">Ye player pehle se is team me hai.</div>}
      {searchParams.guest && <div className="warn">Foreign player jud gaya. Neeche tick karo aur Save setup dabao.</div>}
      {searchParams.live && <div className="warn">Match LIVE ho gaya. Home page par live strip dikhne lagegi.</div>}
      {locked && <div className="warn">The match has started. The playing XI and toss can no longer be changed.</div>}
      {!locked && (
        <section className="panel">
          <h3>➕ GZM ID se player jodo</h3>
          <p className="muted">Jo player is team me nahi hai, uski GZM ID likho ya list se chuno. Isse page reload hota hai, to pehle toss ya tick kiya ho to Save setup kar lo.</p>
          <form action={addMatchPlayerById} style={{ display: 'flex', gap: '.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <input type="hidden" name="match_id" value={m.id} />
            <select name="team_id" aria-label="Team" defaultValue={m.team_a.id} style={{ width: 'auto' }}>
              <option value={m.team_a.id}>{m.team_a.name}</option>
              <option value={m.team_b.id}>{m.team_b.name}</option>
            </select>
            <input name="gzm" list="gz-addable" placeholder="GZM ID (jaise GZM-000052 ya 52) ya naam" aria-label="GZM ID" required autoComplete="off" style={{ flex: 1, minWidth: 200 }} />
            <datalist id="gz-addable">
              {addable.map((p) => <option key={p.id} value={`${p.player_code} — ${p.full_name}`} />)}
            </datalist>
            <button type="submit">Player jodo</button>
          </form>
        </section>
      )}
      {!locked && (
        <details open className="panel">
          <summary style={{ fontSize: '1.2rem', fontWeight: 800, cursor: 'pointer' }}>🌍 Foreign player (guest) jodo</summary>
          <p className="muted">Bahar ke player ke liye jiski GZM ID nahi hai. Sirf naam chahiye. Guest ko niche tick karke XI me rakh sakte ho.</p>
          <form action={addCricketGuest} style={{ display: 'flex', gap: '.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <input type="hidden" name="match_id" value={m.id} />
            <select name="team_id" aria-label="Guest ki team" defaultValue={m.team_a.id} style={{ width: 'auto' }}>
              <option value={m.team_a.id}>{m.team_a.name}</option>
              <option value={m.team_b.id}>{m.team_b.name}</option>
            </select>
            <input name="name" placeholder="Guest player ka naam" aria-label="Guest player ka naam" required style={{ flex: 1, minWidth: 160 }} />
            <button type="submit">Guest jodo</button>
          </form>
        </details>
      )}
      <form action={saveCricketSetup}>
        <input type="hidden" name="match_id" value={m.id} />
        <section className="panel">
          <h3>Toss</h3>
          <div className="row">
            <div><label htmlFor="toss_winner">Won by</label>
              <select id="toss_winner" name="toss_winner" defaultValue={m.toss_winner_team_id ?? ''} disabled={locked}>
                <option value="">Not decided</option>
                <option value={m.team_a.id}>{m.team_a.name}</option>
                <option value={m.team_b.id}>{m.team_b.name}</option>
              </select></div>
            <div><label htmlFor="toss_choice">Chose to</label>
              <select id="toss_choice" name="toss_choice" defaultValue={m.cr_toss_choice ?? ''} disabled={locked}>
                <option value="">Not decided</option>
                <option value="bat">Bat first</option>
                <option value="bowl">Bowl first</option>
              </select></div>
          </div>
        </section>
        {side(m.team_a, 'xi_a', m.cr_xi_a)}
        {side(m.team_b, 'xi_b', m.cr_xi_b)}
        {!locked && <p><button type="submit">Save setup</button></p>}
      </form>
      {!locked && (
        <section className="panel" style={{ marginTop: '1rem' }}>
          <h3>🔴 Match LIVE karo</h3>
          <p className="muted">Match pehli gend par apne aap live hota hai. Strip pehle dikhani ho (jaise stream shuru karte waqt) to yahan se live kar do. Live karne ke baad setup lock ho jata hai, isliye pehle toss aur dono XI save karo.</p>
          {setupSaved ? (
            <form action={goLiveCricket}>
              <input type="hidden" name="match_id" value={m.id} />
              <button type="submit">🔴 Abhi LIVE karo</button>
            </form>
          ) : <p className="warn">Pehle toss aur dono teams ka XI Save setup se save karo, phir ye button chalega.</p>}
        </section>
      )}
    </main>
  );
}
