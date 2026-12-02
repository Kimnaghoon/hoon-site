// 티스토리 RSS를 읽어 운동 글만 data/posts.json 으로 저장합니다.
// GitHub Actions가 매일 실행합니다. 외부 패키지 없이 Node 20+ 만 있으면 됩니다.
import { readFile, writeFile } from 'node:fs/promises';

const site = JSON.parse(await readFile('data/site.json', 'utf8'));
const { rss, excludeCategories = [], includeCategories = [], limit = 6 } = site.journal;

const res = await fetch(rss, { headers: { 'User-Agent': 'Mozilla/5.0 (personal-site RSS reader)' } });
if (!res.ok) throw new Error(`RSS 요청 실패: ${res.status}`);
const xml = await res.text();

const decode = (s = '') => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;/g, "'").replace(/&amp;/g, '&').trim();
const tag = (block, name) => decode((block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`)) || [])[1]);
const tags = (block, name) => [...block.matchAll(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'g'))].map(m => decode(m[1]));
const startsWithAny = (cats, list) => cats.some(c => list.some(x => c === x || c.startsWith(x + '/')));

const posts = [];
for (const [, block] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
  const cats = tags(block, 'category');
  if (excludeCategories.length && startsWithAny(cats, excludeCategories)) continue;
  if (includeCategories.length && !startsWithAny(cats, includeCategories)) continue;
  const desc = tag(block, 'description');
  const img = (desc.match(/<img[^>]+src=["']([^"']+)["']/) || [])[1] || '';
  const d = new Date(tag(block, 'pubDate'));
  posts.push({
    title: tag(block, 'title'),
    category: cats[0] || '',
    date: isNaN(d) ? '' : new Date(d.getTime() + 9 * 3600e3).toISOString().slice(0, 10), // 한국시간
    url: tag(block, 'link'),
    thumb: img.startsWith('http') ? img : '',
  });
  if (posts.length >= limit) break;
}

// 인기글: 블로그 첫 화면의 '인기글' 목록에서 글 주소를 모으고, 글마다 제목·날짜·카테고리를 확인합니다.
// 실패해도 최신글은 그대로 저장합니다.
const popular = [];
try {
  const base = new URL(rss).origin;
  const UA = { headers: { 'User-Agent': 'Mozilla/5.0 (personal-site reader)' } };
  const home = await (await fetch(base + '/', UA)).text();
  let i = home.search(/id=["']popular["']/);
  if (i < 0) i = home.indexOf('<h2>인기글</h2>');
  if (i >= 0) {
    let chunk = home.slice(i);
    const end = chunk.indexOf('</ul>');
    if (end > 0) chunk = chunk.slice(0, end);
    const hrefs = [...new Set([...chunk.matchAll(/href=["']([^"']+)["']/g)].map(m => m[1])
      .map(h => h.startsWith('http') ? h : base + (h.startsWith('/') ? '' : '/') + h)
      .filter(h => h.startsWith(base)))].slice(0, 8);
    const meta = (html, p) => decode((html.match(new RegExp(`<meta[^>]+property=["']${p}["'][^>]+content=(["'])([\\s\\S]*?)\\1`)) || [])[2] || '').replace(/&#x27;|&#039;/g, "'");
    for (const url of hrefs) {
      const html = await (await fetch(url, UA)).text();
      const title = meta(html, 'og:title');
      const cat = decode((html.match(/"categoryLabel"\s*:\s*"([^"]*)"/) || [])[1] || '').replace(/\\\//g, '/');
      console.log('인기글 후보:', title, '| 카테고리:', cat || '(없음)');
      if (cat && excludeCategories.length && startsWithAny([cat], excludeCategories)) continue;
      const pub = meta(html, 'article:published_time');
      popular.push({
        title: title || url,
        category: cat,
        date: pub.slice(0, 10),
        url: url.split('?')[0].split('#')[0],
        thumb: meta(html, 'og:image'),
      });
      if (popular.length >= 4) break;
    }
  }
} catch (e) { console.log('인기글 수집 실패:', e.message); }

await writeFile('data/posts.json', JSON.stringify({ updated: new Date().toISOString().slice(0, 10), posts, popular }, null, 2) + '\n');
console.log(`운동 글 ${posts.length}개, 인기글 ${popular.length}개 저장`);
