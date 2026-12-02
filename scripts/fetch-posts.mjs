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

await writeFile('data/posts.json', JSON.stringify({ updated: new Date().toISOString().slice(0, 10), posts }, null, 2) + '\n');
console.log(`운동 글 ${posts.length}개 저장`);
