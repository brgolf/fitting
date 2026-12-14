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
test('only public review fields are retained, verbatim, without profile images or profile links', () => {
  const result = normalizeReviews({...input,reviews:[{...review,photo:'private.jpg',profileUrl:'https://example.com/person'}]});
  assert.equal(result.reviews[0].text,review.text);
  assert.deepEqual(Object.keys(result.reviews[0]),['id','author','date','text','keywords','type','photos']);
  assert.deepEqual(result.reviews[0].photos,[]);
});
test('photo attachments accept local assets and reject profile images or unsafe paths', () => {
  const photo={src:'assets/review-photo-0123456789abcdef0123.webp',source:'https://pup-review-phinf.pstatic.net/public-review/photo.jpg'};
  const result=normalizeReviews({...input,reviews:[{...review,photos:[photo]}]});
  assert.deepEqual(result.reviews[0].photos,[photo]);
  assert.equal(result.reviews[0].id,normalizeReviews(input).reviews[0].id);
  assert.throws(()=>normalizeReviews({...input,reviews:[{...review,photos:[{...photo,src:'../../private.jpg'}]}]}),/photo path/);
  assert.throws(()=>normalizeReviews({...input,reviews:[{...review,photos:[{...photo,source:'https://phinf.pstatic.net/contact/avatar.jpg'}]}]}),/attachment source/);
});
test('published snapshot matches both source category counts and contains no duplicates', async () => {
  const data = JSON.parse(await fs.readFile(new URL('../reviews.json',import.meta.url),'utf8'));
  assert.deepEqual(normalizeReviews(data),data);
  await Promise.all(data.reviews.flatMap(review=>review.photos.map(async photo=>{
    const file=await fs.readFile(new URL('../public/'+photo.src,import.meta.url));
    assert.equal(file.toString('ascii',8,12),'WEBP');
  })));
});
