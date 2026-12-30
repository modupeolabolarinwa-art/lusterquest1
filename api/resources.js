// Reads the "Resources" tab of the LusterQuest website Google Sheet and passes the visible rows to the site.
// The sheet must be shared as "Anyone with the link: Viewer".
// Its ID is kept in Vercel, under Settings > Environment Variables, as RESOURCES_SHEET_ID.
const SHEET_ID = process.env.RESOURCES_SHEET_ID;
const TABS = ['business transformation', 'change and culture', 'sustainability and esg', 'social impact and philanthropy'];

function parseCsv(text) {
  const rows = [[]]; let cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c !== '"') cell += c; else if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false; }
    else if (c === '"') quoted = true;
    else if (c === ',') { rows.at(-1).push(cell); cell = ''; }
    else if (c === '\n') { rows.at(-1).push(cell); cell = ''; rows.push([]); }
    else if (c !== '\r') cell += c;
  }
  rows.at(-1).push(cell);
  return rows;
}

const driveId = u => (u.match(/^https:\/\/drive\.google\.com\/(?:file\/d\/|open\?(?:.*&)?id=|uc\?(?:.*&)?id=)([\w-]+)/) || [])[1];

function safeLink(value) {
  const v = value.trim();
  if (/^#[\w-]+$/.test(v)) return v;
  const id = driveId(v);
  if (id) return `https://drive.google.com/uc?export=download&id=${id}`;
  try { const u = new URL(v); return u.protocol === 'https:' ? u.href : ''; } catch { return ''; }
}

function toResources(csv) {
  const [head, ...rows] = parseCsv(csv);
  const col = name => head.findIndex(h => h.trim().toLowerCase() === name);
  const at = { title: col('title'), type: col('type'), area: col('service area'), text: col('description'), link: col('link'), price: col('price'), image: col('image'), show: col('show on site') };
  if (at.title < 0 || at.show < 0) throw new Error('Missing Title or Show on site column');
  const get = (r, k) => (at[k] < 0 ? '' : r[at[k]] || '').trim();
  return rows.filter(r => get(r, 'title') && /^(yes|true)$/i.test(get(r, 'show'))).map(r => {
    const image = get(r, 'image'), id = driveId(image);
    return {
      title: get(r, 'title'), type: get(r, 'type') || 'Template', area: TABS.indexOf(get(r, 'area').toLowerCase()), text: get(r, 'text'),
      link: safeLink(get(r, 'link')), price: get(r, 'price'), image: id ? `https://drive.google.com/thumbnail?id=${id}&sz=w800` : safeLink(image).replace(/^#.*/, '')
    };
  });
}

module.exports = async (req, res) => {
  try {
    const r = await fetch(`https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&headers=1&sheet=Resources`);
    if (!r.ok || !/csv/.test(r.headers.get('content-type') || '')) throw new Error('Sheet is not readable. Check that it is shared by link.');
    const list = toResources(await r.text());
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=600');
    res.status(200).json(list);
  } catch (e) {
    console.error(e);
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: 'Resources could not be loaded' });
  }
};
module.exports.toResources = toResources;
