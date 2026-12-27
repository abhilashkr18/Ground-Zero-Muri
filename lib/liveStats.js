import { playerStats } from '@/lib/tournament';

async function all(query) {
  const out = [];
  for (let from = 0; ; from += 1000) {
    const { data } = await query().range(from, from + 999);
    out.push(...(data || []));
    if (!data || data.length < 1000) return out;
  }
}

// Website pe score hue saare completed cricket matches ke stats, GZM code ke hisaab se
export async function liveStats(sb) {
  const matches = await all(() => sb.from('matches').select('*').eq('status', 'completed').not('cr_overs', 'is', null).order('id'));
  if (!matches.length) return {};
  const ids = matches.map((m) => m.id);
  const balls = await all(() => sb.from('cricket_balls').select('*').in('match_id', ids).order('match_id').order('innings').order('seq').order('id'));
  const bm = {};
  for (const b of balls) (bm[String(b.match_id)] ||= []).push(b);
  const xi = (m) => [...(m.cr_xi_a || []), ...(m.cr_xi_b || [])].map(String);
  const pids = [...new Set(matches.flatMap(xi))];
  const players = pids.length ? await all(() => sb.from('players').select('id,player_code,full_name').in('id', pids).order('id')) : [];
  const pmap = Object.fromEntries(players.map((p) => [String(p.id), p]));
  const stats = new Map(playerStats({ matches, bm, pmap }).list.map((s) => [String(s.id), s]));
  const played = {};
  for (const m of matches) if (bm[String(m.id)]) for (const id of new Set(xi(m))) played[id] = (played[id] || 0) + 1;
  const out = {};
  for (const p of players) {
    const id = String(p.id);
    if (/ \(Sub\)$/.test(p.full_name || '') || !played[id]) continue;
    const s = stats.get(id) || {};
    out[p.player_code] = {
      Matches: played[id], Runs: s.runs || 0, Wickets: s.w || 0, Sixes: s.sixes || 0, Fours: s.fours || 0,
      Catches: s.ct || 0, 'Highest score': s.hs || 0, best: s.bb ? `${s.bb.w}/${s.bb.r}` : '-',
    };
  }
  return out;
}
