import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {sourceCounts,koreanVisitDate,validateCollection,writeVerifiedSnapshot} from '../scripts/sync-reviews.mjs';

test('source counts use both visitor lists, not the overall count including blog reviews',()=>{
  assert.deepEqual(sourceCounts(['리뷰 161','리뷰85 안내 사진/영상 리뷰만','키워드·별점 리뷰61 펼쳐보기']),{text:85,keyword:61});
  assert.throws(()=>sourceCounts(['리뷰 161']),/counts/);
  assert.equal(koreanVisitDate('방문일 2026년 3월 1일 일요일'),'2026-03-01');
});
test('partial or lazy-loaded collections cannot replace the existing snapshot',async()=>{
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'review-sync-'));
  const output=path.join(dir,'reviews.json');
  const raw=await fs.readFile(new URL('../reviews.json',import.meta.url),'utf8');
  await fs.writeFile(output,raw);
  try {
    assert.throws(()=>validateCollection({pendingPhotos:1,rows:[]},{text:85,keyword:61},'2026-12-15'),/lazy loading/);
    assert.throws(()=>validateCollection({pendingPhotos:0,rows:[]},{text:85,keyword:61},'2026-12-15'),/Incomplete/);
    await assert.rejects(writeVerifiedSnapshot({checkedAt:'2026-12-15',counts:{text:85,keyword:61},reviews:[]},output));
    assert.equal(await fs.readFile(output,'utf8'),raw);
    const unchanged=JSON.parse(raw);
    unchanged.checkedAt=new Date(Date.parse(unchanged.checkedAt+'T00:00:00Z')+86400000).toISOString().slice(0,10);
    assert.equal(await writeVerifiedSnapshot(unchanged,output),false);
    assert.equal(await fs.readFile(output,'utf8'),raw);
  } finally {await fs.rm(dir,{recursive:true,force:true});}
});
