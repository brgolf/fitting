import fs from 'node:fs/promises';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';

export function normalizeReviews(input) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.checkedAt)) throw new Error('Missing verification date');
  const counts = {text: input.counts?.text, keyword: input.counts?.keyword};
  if (Object.values(counts).some(n => !Number.isSafeInteger(n) || n < 0) || counts.text + counts.keyword < 1) throw new Error('Invalid source counts');
  if (!Array.isArray(input.reviews) || input.reviews.length !== counts.text + counts.keyword) throw new Error('Incomplete review collection; keep previous data');
  const seen = new Set();
  const reviews = input.reviews.map(raw => {
    const {author, date, text, keywords, type} = raw;
    if (typeof author !== 'string' || !author.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date > input.checkedAt || typeof text !== 'string' || !Array.isArray(keywords) || keywords.some(k => typeof k !== 'string') || !['text','keyword'].includes(type)) throw new Error('Invalid review');
    const review = {author, date, text, keywords, type};
    const photos = raw.photos ?? [];
    if (!Array.isArray(photos) || photos.length > 30) throw new Error('Invalid review photos');
    const safePhotos = photos.map(photo => {
      if (!/^assets\/review-photo-[0-9a-f]{20}\.webp$/.test(photo.src)) throw new Error('Invalid local review photo path');
      const source = new URL(photo.source);
      if (source.protocol !== 'https:' || !['pup-review-phinf.pstatic.net','search.pstatic.net'].includes(source.hostname)) throw new Error('Invalid public attachment source');
      if (source.hostname === 'search.pstatic.net') {
        const nested = new URL(source.searchParams.get('src'));
        if (nested.protocol !== 'https:' || nested.hostname !== 'video-phinf.pstatic.net') throw new Error('Only public review video thumbnails are accepted');
      }
      return {src:photo.src,source:photo.source};
    });
    const id = crypto.createHash('sha256').update(JSON.stringify(review)).digest('hex').slice(0,20);
    if (seen.has(id)) throw new Error('Duplicate review; verify source before replacing data');
    seen.add(id);
    return {id, ...review, photos:safePhotos};
  });
  for (const type of ['text','keyword']) if (reviews.filter(r => r.type === type).length !== counts[type]) throw new Error('Source category count mismatch');
  return {source:'https://m.place.naver.com/place/1759569518/review/visitor', checkedAt:input.checkedAt, counts, reviews};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (!process.argv[2]) throw new Error('Usage: node scripts/import-reviews.mjs <complete-browser-export.json>');
  const result = normalizeReviews(JSON.parse(await fs.readFile(process.argv[2], 'utf8')));
  const output = new URL('../reviews.json', import.meta.url);
  const next = JSON.stringify(result, null, 2) + '\n';
  const previous = await fs.readFile(output, 'utf8').catch(() => '');
  if (previous !== next) {
    await fs.writeFile(new URL('../reviews.json.next', import.meta.url), next);
    await fs.rename(new URL('../reviews.json.next', import.meta.url), output);
  }
  console.log(`Verified ${result.reviews.length} reviews (${result.counts.text} text, ${result.counts.keyword} keyword).`);
}
