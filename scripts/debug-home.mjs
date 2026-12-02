const html = await (await fetch('https://craz-hoon.tistory.com/', { headers: { 'User-Agent': 'Mozilla/5.0 (personal-site reader)' } })).text();
console.log('LEN', html.length);
let i = -1; const idx = [];
while ((i = html.indexOf('인기글', i + 1)) >= 0) idx.push(i);
console.log('IDX', idx.join(','));
for (const k of idx.slice(0, 3)) console.log('SNIP', k, JSON.stringify(html.slice(k - 200, k + 1500)));
