/* Latest Instagram posts for the gallery.
   Connect ONE of these in Vercel > Project > Settings > Environment Variables:
   - IG_TOKEN:   Instagram API access token (free, from a Meta developer app)
   - BEHOLD_URL: JSON feed URL from behold.so                                  */
const reviews = require('./_reviews.js');
module.exports = async (req, res) => {
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') { res.statusCode = 405; return res.end(); }
  if (/[?&]rating=1/.test(req.url || '')) return reviews(req, res); // shares this function (Hobby plan: 12-function limit)
  const token = process.env.IG_TOKEN, behold = process.env.BEHOLD_URL;
  const https = (value) => { try { const u = new URL(value); return u.protocol === 'https:' && !u.username && !u.password; } catch (_) { return false; } };
  try {
    let posts = [];
    if (token) {
      const r = await fetch('https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=14&access_token=' + encodeURIComponent(token));
      const j = await r.json();
      if (!r.ok) throw new Error((j.error && j.error.message) || 'Instagram error');
      posts = (j.data || []).map(p => ({ type: p.media_type, img: p.media_type === 'VIDEO' ? p.thumbnail_url : p.media_url, link: p.permalink, caption: p.caption || '' }));
    } else if (behold) {
      const r = await fetch(behold);
      const j = await r.json();
      const list = Array.isArray(j) ? j : (j.posts || []);
      posts = list.map(p => ({ type: p.mediaType, img: (p.sizes && p.sizes.medium && p.sizes.medium.mediaUrl) || p.thumbnailUrl || p.mediaUrl, link: p.permalink, caption: p.caption || '' }));
    } else {
      res.statusCode = 204; return res.end();
    }
    res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=86400');
    res.setHeader('Content-Type', 'application/json');
    res.statusCode = 200;
    res.end(JSON.stringify({ posts: posts.filter(p => https(p.img) && https(p.link)).slice(0, 14) }));
  } catch (e) {
    res.statusCode = 502;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Gallery temporarily unavailable' }));
  }
};
