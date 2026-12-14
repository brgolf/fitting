import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { normalizeReviews } from '../scripts/import-reviews.mjs';

const review = {author:'공개닉네임',date:'2026-12-12',text:'원문 <script> & 줄바꿈\n그대로',keywords:['친절해요'],type:'text'};
const input = {checkedAt:'2026-12-14',counts:{text:1,keyword:0},reviews:[review]};
test('incomplete and duplicate imports are rejected before replacing existing data', () => {
  assert.throws(()=>normalizeReviews({...input,counts:{text:2,keyword:0}}), /Incomplete/);
  assert.throws(()=>normalizeReviews({...input,counts:{text:2,keyword:0},reviews:[review,review]}), /Duplicate/);
  assert.throws(()=>normalizeReviews({...input,counts:{text:0,keyword:1}}), /mismatch/);
});
test('only public text fields are retained, verbatim, without customer images or profile links', () => {
  const result = normalizeReviews({...input,reviews:[{...review,photo:'private.jpg',profileUrl:'https://example.com/person'}]});
  assert.equal(result.reviews[0].text,review.text);
  assert.deepEqual(Object.keys(result.reviews[0]),['id','author','date','text','keywords','type']);
});
test('published snapshot matches both source category counts and contains no duplicates', async () => {
  const data = JSON.parse(await fs.readFile(new URL('../reviews.json',import.meta.url),'utf8'));
  assert.deepEqual(normalizeReviews(data),data);
});
