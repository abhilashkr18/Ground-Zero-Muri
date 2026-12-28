import { sendWebPush } from '@/lib/webpush';

// Kind lines for the birthday card. One is picked by the day, so every birthday gets a different one.
export const WISH_EN = [
  'Wishing you a year full of runs, wickets and great memories.',
  'May every day on the ground feel like a final won.',
  'Play hard, dream big. The whole ground is celebrating you today.',
  'Another year older, another year stronger. Keep shining, champion.',
  'Cake first, practice later. Today the ground belongs to you.',
  'May your game rise and your smile stay. Happy birthday from the whole family.',
];
export const WISH_HI = [
  'आपका नया साल रन, विकेट और यादगार पलों से भरा रहे।',
  'मैदान का हर दिन फाइनल जीतने जैसा हो।',
  'खेलो दिल से, सपने बड़े रखो। आज पूरा मैदान आपके साथ जश्न मना रहा है।',
  'एक साल और बड़े, और ज़्यादा मज़बूत। यूँ ही चमकते रहो चैंपियन।',
  'पहले केक, फिर प्रैक्टिस। आज मैदान आपका है।',
  'आपका खेल निखरता रहे और मुस्कान बनी रहे। पूरे परिवार की तरफ़ से जन्मदिन मुबारक।',
];
export const wishFor = (i, hi, dayKey) => {
  const L = hi ? WISH_HI : WISH_EN;
  const seed = Number(String(dayKey || '').replace(/\D/g, '').slice(-4)) || 0;
  return L[(seed + i) % L.length];
};
const first = (n) => String(n || '').trim().split(/\s+/)[0] || 'Champion';

// Sends the birthday alert once a day. The database hands out the subscriptions only to the first call of the day,
// so a second visitor, or a refresh, does nothing. It never throws.
export async function sendBirthdayPush(sb, ms = 4500) {
  const run = async () => {
    try {
      const { data } = await sb.rpc('gz_bday_take');
      if (!data || !Array.isArray(data.subs) || !data.subs.length || !Array.isArray(data.people) || !data.people.length) return { sent: 0 };
      const names = data.people.map((p) => first(p.full_name));
      const list = names.length > 2 ? `${names.slice(0, 2).join(', ')} and ${names.length - 2} more` : names.join(' and ');
      const day = new Date(Date.now() + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
      const payload = {
        title: names.length > 1 ? '🎂 Birthdays at Ground Zero!' : `🎂 Happy Birthday ${names[0]}!`,
        body: names.length > 1 ? `Today we celebrate ${list}. Send your wishes! 🎉` : `Today is ${list}'s birthday. Wish our champion! 🎉`,
        url: '/',
        tag: `bday-${day}`,
        renotify: false,
      };
      let sent = 0;
      for (let i = 0; i < data.subs.length; i += 25) {
        const res = await Promise.all(data.subs.slice(i, i + 25).map((s) => sendWebPush(s, payload, { ttl: 6 * 3600 })));
        sent += res.filter((st) => st >= 200 && st < 300).length;
      }
      return { sent };
    } catch { return { sent: 0, error: true }; }
  };
  return Promise.race([run(), new Promise((r) => setTimeout(() => r({ sent: 0, slow: true }), ms))]);
}
