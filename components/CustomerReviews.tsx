"use client";
import { useState } from "react";
import data from "@/reviews.json";
import { sitePath } from "@/lib/site-path";

export function CustomerReviews() {
  const [expanded, setExpanded] = useState(false);
  const [filter, setFilter] = useState("all");
  const reviews = data.reviews
    .filter(review => filter === "all" || review.type === filter)
    .toSorted((a, b) =>
      Number(b.photos.length > 0) - Number(a.photos.length > 0) ||
      b.date.localeCompare(a.date)
    );
  return (
    <section className="section customer-reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="reviews-heading">
        <div>
          <p className="eyebrow">네이버 방문 리뷰</p>
          <h2 id="reviews-title">고객이 남긴 방문 이야기.</h2>
          <p>피팅부터 그립 교체까지, 직접 방문한 고객의 후기를 확인해 보세요.</p>
        </div>
        <a className="review-source-link" href={data.source} target="_blank" rel="noopener noreferrer">네이버에서 리뷰 보기 ↗</a>
      </div>
      <div className="review-filters" aria-label="리뷰 종류 선택">
        {[["all", `전체 ${data.reviews.length}`], ["text", `방문 후기 ${data.counts.text}`], ["keyword", `키워드·별점 ${data.counts.keyword}`]].map(([value, label]) => (
          <button type="button" key={value} aria-pressed={filter === value} onClick={() => { setFilter(value); setExpanded(false); }}>{label}</button>
        ))}
      </div>
      <div className="review-grid" id="customer-review-list">
        {reviews.map((review, index) => (
          <article className="review-card" key={review.id} hidden={!expanded && index >= 5}>
            <div className="review-byline">
              <strong>{review.author.includes("*") ? review.author : `${review.author.slice(0, 2)}***`}</strong>
              <time dateTime={review.date}>{review.date.replaceAll("-", ".")}</time>
            </div>
            {review.photos.length > 0 && <div className="review-photos" aria-label="리뷰 첨부 사진">
              {review.photos.map((photo, photoIndex) => <button key={photo.src} type="button" data-photo={sitePath(photo.src)} aria-label={`리뷰 첨부 사진 ${photoIndex + 1} 크게 보기`}><img src={sitePath(photo.src)} alt={`${review.date} 방문 리뷰 첨부 사진 ${photoIndex + 1}`} width={320} height={240} loading="lazy" decoding="async" />{review.photos.length > 1 && <span className="review-photo-count" aria-hidden="true">{photoIndex + 1} / {review.photos.length}</span>}</button>)}
            </div>}
            {review.text ? (
              <details className="review-full-text">
                <summary><span>{review.text}</span><small>더보기</small></summary>
                <p>{review.text}</p>
              </details>
            ) : <p className="review-keyword-label">고객이 선택한 방문 키워드</p>}
            <ul className="review-keywords" aria-label="선택한 리뷰 키워드">{review.keywords.map(keyword => <li key={keyword}>{keyword}</li>)}</ul>
            <a href={data.source} target="_blank" rel="noopener noreferrer" className="review-original">출처 · 네이버 플레이스 ↗</a>
          </article>
        ))}
      </div>
      {reviews.length > 5 && <button className="reviews-more" type="button" aria-controls="customer-review-list" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? "리뷰 접기 −" : `전체 ${reviews.length}건 펼쳐 보기 +`}</button>}
      <p className="reviews-updated">네이버 공개 방문 리뷰 · {data.checkedAt.replaceAll("-", ".")} 확인</p>
    </section>
  );
}
