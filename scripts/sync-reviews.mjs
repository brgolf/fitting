import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { normalizeReviews } from './import-reviews.mjs';

const SOURCE = 'https://m.place.naver.com/place/1759569518/review/visitor';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function sourceCounts(headings) {
  const compact = headings.map(s => s.replace(/\s/g, ''));
  const text = Number(compact.map(s => s.match(/^리뷰(\d+)안내/)).find(Boolean)?.[1]);
  const keyword = Number(compact.map(s => s.match(/^키워드·별점리뷰(\d+)/)).find(Boolean)?.[1]);
  if (![text, keyword].every(n => Number.isSafeInteger(n) && n >= 0 && n <= 5000) || text + keyword < 1) throw new Error('Public review category counts are unavailable');
  return {text, keyword};
}

export function koreanVisitDate(value) {
  const match = value?.match(/(\d{4})년\s*(\d{1,2})월\s*(\d{1,2})일/);
  if (!match) throw new Error('Missing full public visit date');
  return `${match[1]}-${match[2].padStart(2,'0')}-${match[3].padStart(2,'0')}`;
}

export function validateCollection(snapshot, counts, checkedAt) {
  if (snapshot.pendingPhotos !== 0) throw new Error('Photo lazy loading is incomplete; previous reviews retained');
  if (snapshot.rows.length !== counts.text + counts.keyword) throw new Error('Incomplete public review list; previous reviews retained');
  return normalizeReviews({checkedAt,counts,reviews:snapshot.rows.map((r,index)=>({author:r.author,date:koreanVisitDate(r.date),text:r.text,keywords:r.keywords,type:index < counts.text ? 'text':'keyword',photos:[]}))});
}

async function appendReviews(page, target) {
  for (let step = 0; step < 1000; step++) {
    const before = await page.locator('li.place_apply_pui').count();
    if (before === target) return;
    if (before > target) throw new Error('Review list count exceeds its public heading');
    const button = page.getByRole('button',{name:'펼쳐서 더보기',exact:true});
    await button.waitFor({state:'visible',timeout:15000});
    await button.click();
    await page.waitForFunction(n=>document.querySelectorAll('li.place_apply_pui').length > n,before,{timeout:20000});
  }
  throw new Error('Public review pagination exceeded limit');
}

// Only rendered public DOM is read. No hidden state, private API, proxy,
// fingerprint changes, authentication, or CAPTCHA bypass is used.
async function collectPublicReviews() {
  const {chromium} = await import('playwright');
  const browser = await chromium.launch();
  const page = await browser.newPage({viewport:{width:1280,height:900}});
  page.setDefaultTimeout(30000);
  try {
    const response = await page.goto(SOURCE,{waitUntil:'domcontentloaded',timeout:45000});
    if (!response?.ok()) throw new Error(`Naver public page returned HTTP ${response?.status()}; no bypass attempted`);
    await page.locator('li.place_apply_pui').first().waitFor({state:'attached'});
    const counts = sourceCounts(await page.getByRole('heading').allTextContents());
    await appendReviews(page, counts.text);
    if (counts.keyword > 0) {
      await page.getByRole('button',{name:'펼쳐보기',exact:true}).click();
      await page.waitForFunction(n=>document.querySelectorAll('li.place_apply_pui').length > n,counts.text);
      await appendReviews(page, counts.text + counts.keyword);
    }
    await page.keyboard.press('Control+Home');
    await page.waitForFunction(()=>document.scrollingElement.scrollTop < 10);
    for (let step = 0; step < 1500; step++) {
      const before = await page.evaluate(()=>({y:scrollY,height:document.scrollingElement.scrollHeight,viewport:innerHeight}));
      await page.mouse.wheel(0, before.viewport * .75);
      await page.waitForFunction(y=>scrollY > y || scrollY + innerHeight >= document.scrollingElement.scrollHeight - 2,before.y);
      // Allow layout/intersection observers to render the newly visible photos.
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
      const after = await page.evaluate(()=>({y:scrollY,height:document.scrollingElement.scrollHeight,viewport:innerHeight}));
      if (after.y + after.viewport >= after.height - 2 && after.height === before.height) break;
      if (step === 1499) throw new Error('Public photo traversal exceeded limit');
    }
    const snapshot = await page.evaluate(()=>({
      pendingPhotos:document.querySelectorAll('li.place_apply_pui > .lazyload-wrapper .lazyload-placeholder').length,
      rows:Array.from(document.querySelectorAll('li.place_apply_pui')).map(e=>({
        author:e.querySelector('.pui__NMi-Dp')?.textContent?.trim() || '',
        date:e.innerText.match(/\d{4}년\s*\d{1,2}월\s*\d{1,2}일/)?.[0] || '',
        text:e.querySelector('[data-pui-click-code="rvshowmore"]')?.innerText.trim() || '',
        keywords:Array.from(e.querySelectorAll('[data-pui-click-code="keywordmore"] li')).map(k=>k.innerText.trim()),
        photoSources:Array.from(e.querySelectorAll('img[alt="방문자리뷰사진"]')).map(img=>img.currentSrc || img.src)
      }))
    }));
    return {snapshot, counts};
  } finally { await browser.close(); }
}

async function savePhotos(data, snapshot) {
  const {default:sharp} = await import('sharp');
  const tasks = data.reviews.flatMap((review,index)=>(snapshot.rows[index].photoSources || []).map(source=>({review,source})));
  let next = 0;
  const results = await Promise.allSettled(Array.from({length:3},async()=>{
    while (next < tasks.length) {
      const {review,source} = tasks[next++];
      const hash = crypto.createHash('sha256').update(source).digest('hex').slice(0,20);
      const photo = {src:`assets/review-photo-${hash}.webp`,source};
      // Validate public attachment hosts before any network or filesystem access.
      normalizeReviews({checkedAt:data.checkedAt,counts:{text:1,keyword:0},reviews:[{...review,type:'text',photos:[photo]}]});
      const output = path.join(ROOT,'public',photo.src);
      if (!await fs.stat(output).then(s=>s.size>0).catch(()=>false)) {
        const response = await fetch(source,{signal:AbortSignal.timeout(30000),redirect:'error'});
        if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) throw new Error(`Public attachment HTTP ${response.status}`);
        const bytes = Buffer.from(await response.arrayBuffer());
        if (bytes.length > 10 * 1024 * 1024) throw new Error('Public attachment exceeds size limit');
        await sharp(bytes).rotate().resize({width:1200,height:1200,fit:'inside',withoutEnlargement:true}).webp({quality:84}).toFile(output+'.next');
        await fs.rename(output+'.next',output);
      }
      review.photos.push(photo);
    }
  }));
  for (const result of results) if (result.status === 'rejected') throw result.reason;
  // Download completion order must not create daily diffs.
  for (const review of data.reviews) review.photos.sort((a,b)=>a.source.localeCompare(b.source));
}

export async function writeVerifiedSnapshot(data, output) {
  const verified = normalizeReviews(data);
  const previous = JSON.parse(await fs.readFile(output,'utf8'));
  const comparable = value => JSON.stringify({...value,checkedAt:'',reviews:value.reviews.map(r=>({...r,photos:[...r.photos].sort((a,b)=>a.source.localeCompare(b.source))}))});
  if (comparable(previous) === comparable(verified)) return false;
  await fs.writeFile(output+'.next',JSON.stringify(verified,null,2)+'\n');
  await fs.rename(output+'.next',output);
  return true;
}

export async function syncReviews() {
  const checkedAt = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const {snapshot,counts} = await collectPublicReviews();
  const data = validateCollection(snapshot,counts,checkedAt);
  await savePhotos(data,snapshot);
  const changed = await writeVerifiedSnapshot(data,path.join(ROOT,'reviews.json'));
  const message = `Naver visitor reviews verified: ${data.reviews.length} reviews, ${data.reviews.reduce((n,r)=>n+r.photos.length,0)} photos. ${changed ? 'Updated.' : 'No changes.'}`;
  console.log(message);
  if (process.env.GITHUB_STEP_SUMMARY) await fs.appendFile(process.env.GITHUB_STEP_SUMMARY,message+'\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  syncReviews().catch(error=>{console.error(`Review sync failed; existing review data retained. ${error.message}`);process.exitCode=1;});
}
