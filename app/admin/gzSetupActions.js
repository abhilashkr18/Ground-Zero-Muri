'use server';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { addMatchGuest } from '@/app/admin/guest-actions';
import { supabaseServer } from '@/lib/supabase/server';

// go back to the page the form was sent from (the match setup page) with a message in the address
function back(q) {
  const h = headers();
  let path = '/admin';
  try {
    const u = new URL(h.get('referer') || '');
    if (u.host === h.get('host')) path = u.pathname;
  } catch {}
  redirect(`${path}?${q}`);
}

// add an existing player (by GZM ID) to one team of this match's competition
export async function addMatchPlayerById(fd) {
  const sb = supabaseServer();
  const { data: ok } = await sb.rpc('is_admin');
  if (!ok) redirect('/login');

  const matchId = String(fd.get('match_id') || '');
  const teamId = String(fd.get('team_id') || '');
  let code = String(fd.get('gzm') || '').split(' — ')[0].trim().toUpperCase();
  if (/^\d{1,6}$/.test(code)) code = 'GZM-' + code.padStart(6, '0');
  if (!/^[A-Z0-9-]{3,20}$/.test(code)) back('error=10');

  const { data: m } = await sb.from('matches').select('id,status,competition_id,team_a_id,team_b_id').eq('id', matchId).maybeSingle();
  if (!m) back('error=1');
  if (m.status !== 'scheduled') back('error=12');
  if (teamId !== String(m.team_a_id) && teamId !== String(m.team_b_id)) back('error=13');

  const { data: p } = await sb.from('players').select('id').eq('player_code', code).maybeSingle();
  if (!p) back('error=10');

  const { data: ex } = await sb.from('competition_players').select('team_id').eq('competition_id', m.competition_id).eq('player_id', p.id).limit(1);
  if (ex && ex.length) {
    if (String(ex[0].team_id) === teamId) back('added=2');
    back('error=11');
  }
  const { error } = await sb.from('competition_players').insert({ competition_id: m.competition_id, team_id: teamId, player_id: p.id });
  if (error) back('error=14');
  back('added=1');
}

// foreign (guest) player for a cricket match: uses the site's existing guest creation, then returns to the cricket setup page
export async function addCricketGuest(fd) {
  const sb = supabaseServer();
  const { data: ok } = await sb.rpc('is_admin');
  if (!ok) redirect('/login');
  let url = '';
  try {
    await addMatchGuest(fd);
  } catch (e) {
    const d = String((e && e.digest) || '');
    if (d.startsWith('NEXT_REDIRECT')) url = d.split(';')[2] || '';
    else throw e;
  }
  if (!url || /[?&]guest=1/.test(url)) back('guest=1');
  back('error=15');
}

// put a cricket match live (home page live strip) before the first ball, once toss and both XIs are saved
export async function goLiveCricket(fd) {
  const sb = supabaseServer();
  const { data: ok } = await sb.rpc('is_admin');
  if (!ok) redirect('/login');
  const id = String(fd.get('match_id') || '');
  const { data: m } = await sb.from('matches').select('id,status,competition_id,cr_overs,toss_winner_team_id,cr_toss_choice,cr_xi_a,cr_xi_b').eq('id', id).maybeSingle();
  if (!m || !m.cr_overs) back('error=1');
  if (m.status !== 'scheduled') back('error=2');
  if (!m.toss_winner_team_id || !m.cr_toss_choice || !(m.cr_xi_a || []).length || !(m.cr_xi_b || []).length) back('error=16');
  const { error } = await sb.from('matches').update({ status: 'live', started_at: new Date().toISOString() }).eq('id', id);
  if (error) back('error=5');
  revalidatePath('/');
  revalidatePath(`/matches/${id}`);
  revalidatePath(`/competitions/${m.competition_id}`);
  back('live=1');
}
