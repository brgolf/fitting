import type { Metadata } from "next";
import { PageStyles } from "@/components/PageStyles";
import { sitePath } from "@/lib/site-path";
import { HomeHeader } from "@/components/HomeHeader";
import { PhotoDialog } from "@/components/PhotoDialog";
import { BlogPosts } from "@/components/BlogPosts";
import { CustomerReviews } from "@/components/CustomerReviews";
import { primarySiteUrl } from "@/lib/seo";

const title = "부산 동래 바른골프피팅센터 | 정밀 골프 피팅·시타 예약";
const description =
  "부산 동래구 사직동 바른골프피팅센터에서 FlightScope·QED 스윙 분석, 드라이버·아이언 맞춤 피팅, 그립 교체를 받으세요. 시타와 방문 상담을 예약할 수 있습니다.";
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const naverVerification = process.env.NAVER_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${primarySiteUrl}/` },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "바른골프피팅센터 동래점",
    url: `${primarySiteUrl}/`,
    title,
    description,
    images: [
      {
        url: "/assets/storefront-hero.webp",
        width: 1280,
        height: 960,
        alt: "바른골프피팅센터 동래점 매장 입구",
      },
    ],
  },
  verification: {
    google: googleVerification,
    other: naverVerification
      ? { "naver-site-verification": naverVerification }
      : undefined,
  },
};

const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${primarySiteUrl}/#store`,
  name: "바른골프피팅센터 동래점",
  url: `${primarySiteUrl}/`,
  image: `${primarySiteUrl}/assets/storefront-hero.webp`,
  telephone: "+82-507-1390-5980",
  address: {
    "@type": "PostalAddress",
    streetAddress: "사직북로 4, 삼정자이언츠파크 2층 210호",
    addressLocality: "동래구",
    addressRegion: "부산광역시",
    addressCountry: "KR",
  },
  openingHours: ["Mo-Fr 11:00-20:00", "Sa-Su 11:00-18:00"],
  hasMap: "https://map.naver.com/p/entry/place/1759569518",
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json">
        {JSON.stringify(business).replace(/</g, "\\u003c")}
      </script>
      <PageStyles navigation planning winter />
      <HomeHeader />
      <main>
        <section className="hero cinematic-hero fitting-room-hero" id="home">
          <div className="cinematic-background static-golf-background" aria-hidden="true"><img src={sitePath("assets/fitting-room-hero-local.png")} alt="" width={1792} height={1024} fetchPriority="high" /></div>
          <div className="cinematic-content">
            <p className="cinematic-eyebrow">BUSAN SAJIK / DATA-DRIVEN GOLF FITTING</p>
            <p className="cinematic-studio">부산 동래 바른골프피팅센터</p>
            <h1>데이터로 증명하는<br />골프피팅</h1>
            <div className="cinematic-brands" aria-label="FlightScope와 QED 정밀 측정 장비">
              <span className="cinematic-brand-fs"><img src={sitePath("assets/flightscope-official-brand.png")} alt="FlightScope" width={600} height={200} /></span>
              <span className="cinematic-brand-qed"><img src={sitePath("assets/qed-brand-supplied.png")} alt="QED" width={447} height={447} /></span>
            </div>
            <p className="cinematic-description">스윙 분석부터 샤프트·헤드 최적 조합까지.<br />레이더와 초고속 카메라로 나에게 맞는 클럽을 찾습니다.</p>
            <div className="cinematic-actions">
              <a className="naver-reservation-button" href="https://pcmap.place.naver.com/place/1759569518/booking" target="_blank" rel="noopener noreferrer">네이버예약 <span aria-hidden="true">↗</span></a>
              <a className="cinematic-phone" href="tel:050713905980">전화 상담 <span aria-hidden="true">↗</span></a>
              <a className="button kakao-consult-button" href="https://pf.kakao.com/_BxaZVn/chat" target="_blank" rel="noopener noreferrer">카카오톡 상담 <span aria-hidden="true">↗</span></a>
            </div>
            <p className="cinematic-hours">평일 11:00–20:00 / 토·일 11:00–18:00</p>
            <p className="cinematic-parking">사직야구장 맞은편 삼정자이언츠파크 2층 210호<br />지하 2·3층 무료주차</p>
            <p className="cinematic-domain">www.busanfitting.com</p>

          </div>
          <div className="cinematic-bottom"><span>100% 예약제</span><span>FlightScope &amp; QED 정밀 데이터 분석</span><span>삼정자이언츠파크 2층 210호</span></div>
        </section>
        <nav className="service-strip" aria-label="피팅 및 방문 안내">
          <a className="first-visit-link" href="#faq"><span>피팅이 처음이라면<small>시작 전 궁금한 점</small></span><span aria-hidden="true">↗</span></a>
          <a href="#programs"><span>맞춤 클럽 피팅<small>나에게 맞는 피팅 찾기</small></span><span aria-hidden="true">↗</span></a>
          <a href="#care"><span>그립 교체·클럽 케어<small>교체와 수리 안내</small></span><span aria-hidden="true">↗</span></a>
          <a href="#visit"><span>방문 안내<small>위치·무료주차 확인</small></span><span aria-hidden="true">↗</span></a>
        </nav>
        <section className="about section" id="about">
          <div className="philosophy-visual">
            <p className="eyebrow">
              <svg
                className="ui-icon "
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M20 3C9 2 3 7 4 14c1 6 7 8 12 3 4-4 4-9 4-14ZM5 20 16 8"></path>
              </svg>
              피팅 철학
            </p>
            <figure className="philosophy-model-kit">
              <div className="philosophy-artwork">
                <img
                  src={sitePath("assets/philosophy-thinking.png")}
                  alt="턱에 손을 대고 생각하는 골퍼와 골프 장비 모델 키트"
                  fetchPriority="high"
                  decoding="async"
                />
                <span
                  className="philosophy-head-cover"
                  aria-hidden="true"
                ></span>
                <img
                  className="philosophy-head-motion"
                  aria-hidden="true"
                  src={sitePath("assets/philosophy-thinking.png")}
                  alt=""
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
            </figure>
          </div>
          <div>
            <h2>
              클럽을 바꾸기 전에,
              <br />
              <span>당신을 먼저 이해합니다.</span>
            </h2>
            <div className="measurement-benefit">
              <h3>서로 다른 방식으로, 한 단계 더 세밀하게.</h3>
              <p>FlightScope와 QED. 서로 다른 두 시선으로 스윙을 분석합니다.</p>
            </div>
            <div className="measurement-methods" aria-label="장비 측정 방식">
              <article className="measurement-card">
                <div
                  className={
                    "method-logo equipment-brand equipment-brand-flightscope"
                  }
                >
                  <span className="flightscope-logo-window">
                    <img
                      src={sitePath("assets/flightscope-official-brand.png")}
                      alt="FlightScope"
                      width={600}
                      height={200}
                    />
                  </span>
                </div>
                <h3>도플러 레이더 기반</h3>
                <p>
                  도플러 레이더로 공을 추적해 속도와 탄도를 분석합니다.
                </p>
              </article>
              <article className="measurement-card">
                <div className="method-logo equipment-brand equipment-brand-qed">
                  <img
                    src={sitePath("assets/qed-brand-supplied.png")}
                    alt="QED"
                    width={447}
                    height={447}
                  />
                </div>
                <h3>초고속 카메라 기반</h3>
                <p>
                  두 대의 고속 카메라로 타격 순간의 공과 클럽을 분석합니다.
                </p>
              </article>
            </div>
          </div>
        </section>
        <div className="consultation-process">
        <div className="section menu-note" id="fitter">
          <div className="fitter-copy">

            <h2>클럽의 고민을 함께 살펴봅니다.</h2>
            <p>
              스윙을 보고, 데이터를 읽고, 나에게 맞게.
            </p>
            <a href="tel:050713905980">피팅 상담 문의 0507-1390-5980 ↗</a>
          </div>

        </div>
        <section className="process section" id="process">
          <div className="process-content">
          <div>
            <p className="eyebrow">
              <svg
                className="ui-icon "
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M5 3v5m0 4v9M12 3v10m0 4v4M19 3v2m0 4v12"></path>
                <circle cx="5" cy="10" r="2"></circle>
                <circle cx="12" cy="15" r="2"></circle>
                <circle cx="19" cy="7" r="2"></circle>
              </svg>
              피팅 과정
            </p>
            <h2>
              감각을 데이터로.{" "}
              <br />
              데이터를 <em>확신으로.</em>
            </h2>
            <p>
              충분히 듣고, 정밀하게 분석하고,
              <br />
              직접 경험하며 맞춰갑니다.
            </p>
          </div>
          <ol>
            <li>
              <div>
                <h3 className="icon-heading">
                  <svg
                    className="ui-icon heading-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M21 11a9 8 0 0 1-9 8H5l-3 3V11a9 8 0 0 1 19 0Z"></path>
                    <path d="M7 10h10M7 14h6"></path>
                  </svg>
                  상담 &amp; 클럽 체크
                </h3>
                <p>플레이 스타일과 고민, 현재 사용하는 클럽을 확인합니다.</p>
              </div>
            </li>
            <li>
              <div>
                <h3 className="icon-heading">
                  <svg
                    className="ui-icon heading-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M4 3v17h17M8 15l4-5 4 2 5-7"></path>
                  </svg>
                  스윙 데이터 분석
                </h3>
                <p>
                  FlightScope·QED 데이터를 바탕으로 볼스피드, 발사각, 스핀과 샷
                  패턴을 분석합니다.
                </p>
              </div>
            </li>
            <li>
              <div>
                <h3 className="icon-heading">
                  <svg
                    className="ui-icon heading-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M5 3v5m0 4v9M12 3v10m0 4v4M19 3v2m0 4v12"></path>
                    <circle cx="5" cy="10" r="2"></circle>
                    <circle cx="12" cy="15" r="2"></circle>
                    <circle cx="19" cy="7" r="2"></circle>
                  </svg>
                  테스트 &amp; 맞춤 피팅
                </h3>
                <p>헤드와 샤프트 조합을 비교하며 적합한 세팅을 찾습니다.</p>
              </div>
            </li>
            <li>
              <div>
                <h3 className="icon-heading">
                  <svg
                    className="ui-icon heading-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <circle cx="12" cy="12" r="9"></circle>
                    <path d="m8 12 3 3 5-6"></path>
                  </svg>
                  최종 세팅 &amp; 피드백
                </h3>
                <p>완성된 클럽을 점검하고 사용 방향을 안내합니다.</p>
              </div>
            </li>
          </ol>
          </div>
        </section>
          <figure className="fitter-swing">
            <img
              src={sitePath("assets/fitting-swing-sequence.gif")}
              alt="실내 피팅 타석에서 골프 스윙을 연속 동작으로 보여주는 영상"
              width={358}
              height={358}
              loading="lazy"
            />
          </figure>
        </div>
        <div className="fitting-services">
          <section className="section" id="programs" aria-labelledby="programs-title">
            <div className="section-top">
              <div>
                <p className="eyebrow">
                  <svg
                    className="ui-icon "
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="m16 2-6 14M10 16c-3-2-7 0-7 3 0 2 5 3 8 1l2-2-3-2Z"></path>
                  </svg>
                  맞춤 피팅
                </p>
                <h2 id="programs-title">당신의 골프에 맞는 선택.</h2>
              </div>
              <p>스윙 데이터를 바탕으로 새로운 클럽 조합을 찾습니다.</p>
            </div>
            <div className="cards">
              <a className="card" href="https://pcmap.place.naver.com/place/1759569518/booking" target="_blank" rel="noopener noreferrer" data-program="드라이버 피팅">
                <div className="program-photo">
                  <img
                    src={sitePath("assets/driver-fitting-itobori.png")}
                    alt="이토보리 드라이버 헤드"
                    width={580}
                    height={664}
                    loading="lazy"
                    className="driver-product-photo"
                  />
                </div>
                <p className="service-concern">비거리·방향성이 고민이라면</p>
                <h3 className="icon-heading">
                  <svg
                    className="ui-icon heading-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M5 21V3m0 1c5-4 9 4 14 0v9c-5 4-9-4-14 0"></path>
                  </svg>
                  드라이버 피팅
                </h3>
                <p>
                  탄도·스핀·방향성의 균형을 찾습니다.
                </p>
              </a>
              <a className="card" href="https://pcmap.place.naver.com/place/1759569518/booking" target="_blank" rel="noopener noreferrer" data-program="아이언 피팅">
                <div className="program-photo">
                  <img
                    src={sitePath("assets/itobori-5.jpg")}
                    alt="이토보리 아이언 제품 구성"
                    width={966}
                    height={644}
                    loading="lazy"
                  />
                </div>
                <p className="service-concern">아이언 거리 간격이 일정하지 않다면</p>
                <h3 className="icon-heading">
                  <svg
                    className="ui-icon heading-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <circle cx="12" cy="12" r="9"></circle>
                    <circle cx="12" cy="12" r="5"></circle>
                    <circle cx="12" cy="12" r="1"></circle>
                  </svg>
                  아이언 · 웨지 피팅
                </h3>
                <p>
                  거리 간격과 라이각을 세밀하게 조정합니다.
                </p>
              </a>
              <a className="card" href="https://pcmap.place.naver.com/place/1759569518/booking" target="_blank" rel="noopener noreferrer" data-program="풀백 피팅">
                <div className="program-photo">
                  <img
                    src={sitePath("assets/fullbag-fitting.jpg")}
                    alt="드라이버부터 아이언까지 구성한 맞춤 골프 클럽 세트"
                    loading="lazy"
                    className="fullbag-product-photo"
                  />
                </div>
                <p className="service-concern">클럽 전체의 구성을 점검하고 싶다면</p>
                <h3 className="icon-heading">
                  <svg
                    className="ui-icon heading-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <rect x="5" y="7" width={14} height={14} rx="3"></rect>
                    <path d="M9 7V3m4 4V2m4 5V4M5 13h14M9 17h6"></path>
                  </svg>
                  풀백 피팅
                </h3>
                <p>
                  클럽 전체의 연결과 밸런스를 설계합니다.
                </p>
              </a>
            </div>
          </section>
          <section className="section care fitting-care" id="care" aria-labelledby="care-title">
            <div className="section-top">
              <div>
                <p className="eyebrow">클럽 관리·수리</p>
                <h2 id="care-title">익숙한 클럽에도, 새로운 감각을.</h2>
              </div>
              <p>사용 중인 클럽의 그립·부품·상태를 점검하고 관리합니다.</p>
            </div>
            <div className="care-grid">
              <article>
                <div className="care-photo-crop">
                  <img
                    src={sitePath("assets/grip-replacement.jpg")}
                    alt="샤프트에 장착된 회색 골프 그립 클로즈업"
                    loading="lazy"
                  />
                </div>
                <div>

                  <p className="service-concern">그립이 미끄럽거나 두께가 불편하다면</p>
                  <h3>그립 교체</h3>
                  <p>
                    마모와 두께를 확인하고, 손에 맞는 촉감과 그립을 비교합니다.
                  </p>
                  <a href="tel:050713905980">그립 교체 문의 ↗</a>
                </div>
              </article>
              <article>
                <div className="care-photo-crop">
                  <img
                    src={sitePath("assets/club-check-pro-swing.png")}
                    alt={
                      "실내 피팅 타석에서 스윙하며 클럽 데이터를 점검하는 모습"
                    }
                    loading="lazy"
                    className="club-consultation-photo"
                    width={384}
                    height={512}
                  />
                </div>
                <div>

                  <p className="service-concern">샤프트 교체나 수리가 필요하다면</p>
                  <h3>클럽 점검 &amp; 수리 상담</h3>
                  <p>
                    클럽 상태에 맞는 수리와 세팅을 안내합니다.
                  </p>
                  <a href="tel:050713905980">클럽 상태 상담 ↗</a>
                </div>
              </article>
            </div>
            <p className="care-note">
              작업 가능 여부, 비용, 부품 재고와 소요 시간은 클럽 상태 확인 및 상담
              후 안내합니다.
            </p>
          </section>
          <a className="service-guidance service-guidance-call" href="tel:050713905980" aria-label="무엇부터 할지 고민이라면 전화 상담 0507-1390-5980">
            <div><h3>무엇부터 할지 고민이라면.</h3><p>클럽과 고민만 알려 주세요. 함께 방향을 찾겠습니다.</p></div>
            <span className="guidance-call-label">전화 상담 · 0507-1390-5980 ↗</span>
          </a>
        </div>

        <div className="studio-products">
        <section
          className="studio section compact-showcase"
          id="studio"
          aria-labelledby="studio-title"
        >
          <div className="section-top">
            <div>
              <p className="eyebrow">
                <svg
                  className="ui-icon "
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="m8 5 2-2h4l2 2h4a2 2 0 0 1 2 2v12H2V7a2 2 0 0 1 2-2Z"></path>
                  <circle cx="12" cy="12" r="4"></circle>
                </svg>
                매장 안내
              </p>
              <h2 id="studio-title">당신의 골프를 위한 공간.</h2>
            </div>
            <p>
              다양한 그립과 샤프트, 그리고 편안한 상담 공간.
              <br />
              BFGOLF의 매장을 둘러보세요.
            </p>
          </div>
          <details className="studio-equipment-details"><summary>시설·장비 안내 보기</summary><div className="equipment-summary">
            <article>
              <p className="eyebrow">FLIGHTSCOPE</p>
              <h3>조합을 비교하고 검증하다</h3>
              <p>
                론치모니터 데이터를 비교하며 스윙에 맞는 헤드와 샤프트 조합을
                찾습니다.
              </p>
            </article>
            <article>
              <p className="eyebrow">QED</p>
              <h3>스윙을 숫자로 이해하다</h3>
              <p>
                볼스피드, 발사각, 스핀량 등 정량 데이터를 바탕으로 현재의 샷을
                살펴봅니다.
              </p>
            </article>
            <article>
              <p className="eyebrow">ACCESS</p>
              <h3>사직야구장 맞은편</h3>
              <p>
                자이언츠파크 2층 210호. 지하 2~3층 무료 주차로 편하게
                방문하세요.
              </p>
            </article>
          </div>
          </details>
<div className="studio-grid">
            <figure className="studio-item">
              <button
                className="studio-photo"
                type="button"
                data-photo={sitePath("assets/studio-fitting-bay.jpg")}
                aria-label={
                  "샤프트 진열대와 스크린 시타 장비를 갖춘 피팅 공간 크게 보기"
                }
              >
                <img
                  src={sitePath("assets/studio-fitting-bay.jpg")}
                  width={4000}
                  height={3000}
                  loading="lazy"
                  decoding="async"
                  alt="샤프트 진열대와 스크린 시타 장비를 갖춘 피팅 공간"
                />
                <span className="photo-expand" aria-hidden="true">
                  <svg
                    className="ui-icon "
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="m8 5 2-2h4l2 2h4a2 2 0 0 1 2 2v12H2V7a2 2 0 0 1 2-2Z"></path>
                    <circle cx="12" cy="12" r="4"></circle>
                  </svg>
                </span>
              </button>
              <figcaption>
                <span>LOUNGE</span>
                <h3>편안하게 시작하는 피팅 상담</h3>
              </figcaption>
            </figure>
            <figure className="studio-item">
              <button
                className="studio-photo"
                type="button"
                data-photo={sitePath("assets/studio-grips.jpg")}
                aria-label="다양한 색상과 형태의 골프 그립 진열 크게 보기"
              >
                <img
                  src={sitePath("assets/studio-grips.jpg")}
                  width={1400}
                  height={1050}
                  loading="lazy"
                  decoding="async"
                  alt="다양한 색상과 형태의 골프 그립 진열"
                />
                <span className="photo-expand" aria-hidden="true">
                  <svg
                    className="ui-icon "
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="m8 5 2-2h4l2 2h4a2 2 0 0 1 2 2v12H2V7a2 2 0 0 1 2-2Z"></path>
                    <circle cx="12" cy="12" r="4"></circle>
                  </svg>
                </span>
              </button>
              <figcaption>
                <span>GRIP COLLECTION</span>
                <h3>손끝의 감각까지, 다양한 그립</h3>
              </figcaption>
            </figure>
            <figure className="studio-item">
              <button
                className="studio-photo"
                type="button"
                data-photo={sitePath("assets/studio-shafts.jpg")}
                aria-label={
                  "매장 벽면을 따라 정돈된 골프 샤프트와 용품 크게 보기"
                }
              >
                <img
                  src={sitePath("assets/studio-shafts.jpg")}
                  width={1400}
                  height={1050}
                  loading="lazy"
                  decoding="async"
                  alt="매장 벽면을 따라 정돈된 골프 샤프트와 용품"
                />
                <span className="photo-expand" aria-hidden="true">
                  <svg
                    className="ui-icon "
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="m8 5 2-2h4l2 2h4a2 2 0 0 1 2 2v12H2V7a2 2 0 0 1 2-2Z"></path>
                    <circle cx="12" cy="12" r="4"></circle>
                  </svg>
                </span>
              </button>
              <figcaption>
                <span>SHAFT COLLECTION</span>
                <h3>스윙에 맞는 조합을 찾아서</h3>
              </figcaption>
            </figure>
          </div>
        </section>
        <section className="section product-guide compact-showcase" id="products">
          <p className="eyebrow">제품 안내</p>
          <h2>내 클럽을 이루는 세 가지 선택.</h2>
          <p>취급 제품과 재고, 주문 가능한 브랜드는 상담 시 확인해 주세요.</p>
          <div className="product-guide-grid">
            <article id="product-clubs">
              <img
                src={sitePath("assets/product-club-iron.jpg")}
                alt="실버 컬러 단조 아이언 헤드"
                loading="lazy"
                width={1200}
                height={1200}
              />
              <h3>클럽</h3>
              <details className="product-description"><summary>상세 안내</summary><p>
                헤드 형태와 구성, 원하는 샷을 함께 살펴봅니다. 다른 클럽 제품과
                피팅 체크 포인트는 이토보리 소개 글에서도 확인할 수 있습니다.
              </p>
              <a
                href="https://blog.naver.com/yhjo0720/224132949745"
                target="_blank"
                rel="noopener noreferrer"
              >
                이토보리 제품 소개 ↗
              </a>
            </details></article>
            <article id="product-shafts">
              <img
                src={sitePath("assets/product-shaft-ventus.jpg")}
                alt="잔디 위에 놓인 후지쿠라 벤투스 샤프트와 드라이버 헤드"
                loading="lazy"
              />
              <h3>샤프트</h3>
              <details className="product-description"><summary>상세 안내</summary><p>
                스윙 템포와 무게감, 기존 클럽의 사용감을 바탕으로 상담합니다.
                정확한 모델과 사양은 재고 확인 후 안내합니다.
              </p>
              <a href="tel:050713905980">샤프트 문의 ↗</a>
            </details></article>
            <article id="product-grips">
              <img
                src={sitePath("assets/grip-collection.jpg")}
                alt="블루·레드·카키·크림·네이비·오렌지 컬러의 골프 그립"
                loading="lazy"
                width={966}
                height={644}
              />
              <h3>그립</h3>
              <details className="product-description"><summary>상세 안내</summary><p>
                손에 맞는 두께와 질감, 선호하는 색상을 비교해 보세요. 그립 교체
                가능 여부와 비용은 전화로 확인할 수 있습니다.
              </p>
              <a href="#care">그립 교체 안내 ↗</a>
            </details></article>
          </div>
        </section>
        </div>
        <section className="section fitting-faq" id="faq">
          <div>

            <h2>피팅이 처음이라면.</h2>
            <p>방문 전에 궁금한 내용을 확인해 보세요.</p>
          </div>
          <div className="faq-list">
            <details>
              <summary>초보자도 피팅이 필요한가요?</summary>
              <p>
                네, 골프를 처음 시작하시는 분도 피팅 상담을 받으실 수 있습니다.
                키와 체격, 근력 등 신체 조건에 맞는 길이·무게·강도의 클럽으로
                시작하면 편안하게 기본 동작을 익히는 데 도움이 됩니다.
              </p>
              <p>
                몸에 맞지 않는 클럽을 사용하면 클럽의 문제를 자신의 스윙 탓으로
                생각하기 쉽습니다. 클럽에 억지로 몸을 맞추다 보면 불필요한 보상
                동작이 습관이 되거나, 연습한 만큼 실력이 늘지 않아 배우는 데
                더 많은 시간이 걸릴 수 있습니다.
              </p>
              <p>
                그래서 입문 단계에서도 클럽이 내 몸에 맞는지 먼저 확인하는 것이
                중요합니다. 피팅은 숙련된 골퍼만을 위한 과정이 아닙니다.
                처음부터 나에게 맞는 클럽으로 올바른 스윙을 배울 수 있도록,
                사용 중이거나 구매를 고민하는 클럽을 함께 점검해 보세요.
              </p>
            </details>
            <details>
              <summary>방문할 때 무엇을 가져가면 좋나요?</summary>
              <p className="visit-preparation-title"><strong>상담받을 클럽을 꼭 가져와 주세요.</strong></p>
              <dl className="visit-preparation">
                <div><dt>클럽</dt><dd>드라이버 피팅은 <strong>사용 중인 드라이버</strong>, 아이언 피팅은 <strong>사용 중인 아이언</strong>을 준비해 주세요. 전체 클럽 구성을 점검받으실 경우 <strong>골프백 전체</strong>를 가져오시면 됩니다.</dd></div>
                <div><dt>장갑</dt><dd>평소 사용하는 골프 장갑을 준비해 주세요.</dd></div>
                <div><dt>골프화</dt><dd>평소 착용하는 골프화를 준비해 주세요.</dd></div>
              </dl>
              <p>아직 클럽이 없는 입문자는 예약 시 말씀해 주세요.</p>
            </details>
            <details>
              <summary>피팅 비용과 시간은 얼마나 걸리나요?</summary>
              <p>
                피팅 및 시타는 보통 <strong>30분~1시간 정도</strong> 소요되며,
                스윙 분석비는 30,000원이며 샤프트·클럽 구매 시 차감됩니다. 희망 프로그램, 점검 범위 및 작업 내용에
                따라 비용과 소요 시간은 달라질 수 있습니다.
                방문 전 전화로 상담하시고, 진행 중인 이벤트와 혜택도 함께 확인해 주세요.
              </p>
            </details>
            <details>
              <summary>그립 교체와 수리는 바로 가능한가요?</summary>
              <p>
                <strong>당일 출고를 기본으로 합니다.</strong> 재고가 있는 제품의 교체 작업은
                보통 10~30분 정도 소요됩니다.
              </p>
              <p>
                <strong>그립 교체는 10개 기준 약 30분</strong>, <strong>샤프트 수리는 약 30분</strong>이
                소요됩니다. 부품 재고, 클럽 상태 및 당일 작업 일정에 따라 대기 시간과
                출고 일정은 달라질 수 있습니다.
              </p>
              <p>
                방문 전 필요한 작업과 클럽 모델을 알려주시면 재고와 당일 작업 가능 여부를
                확인해 드립니다.
              </p>
            </details>
            <details>
              <summary>주차와 방문 예약은 어떻게 하나요?</summary>
              <div className="faq-parking-highlight">
                <strong>지하 2층·3층 무료주차</strong>
                <p>삼정자이언츠파크 건물 지하 주차장을 이용해 주세요.</p>
              </div>
              <dl className="visit-preparation">
                <div><dt>매장</dt><dd>사직야구장 맞은편, <strong>삼정자이언츠파크 2층 210호</strong>입니다.</dd></div>
                <div><dt>예약</dt><dd><a className="naver-reservation-button" href="https://pcmap.place.naver.com/place/1759569518/booking" target="_blank" rel="noopener noreferrer">네이버예약</a> 또는 <a href="tel:050713905980">0507-1390-5980</a>으로 희망 일정을 알려 주세요. 매장 확인 후 방문 일정이 확정됩니다.</dd></div>
              </dl>
            </details>
          </div>
        </section>
        <CustomerReviews />
        <section className="section" id="journal" aria-labelledby="journal-title">
          <div className="blog-list-heading" id="cases">
            <div><h2 id="journal-title">피팅 사례 · 블로그</h2><p>매장의 피팅 이야기와 클럽·샤프트·그립 소식을 만나보세요.</p></div>
            <a href="https://blog.naver.com/yhjo0720" target="_blank" rel="noopener noreferrer">블로그 전체 글 보기 ↗</a>
          </div>
          <BlogPosts />
        </section>
        <section className="section menu-note" id="fitting-price">
          <details className="price-details"><summary>시간·비용 안내 <span>자세히 보기 +</span></summary>

          <div className="price-list-intro">
            <h3>피팅·수리 작업 요금 안내</h3>
            <p>스윙 분석 30,000원 · 피팅 및 시타 약 30분~1시간. 샤프트·클럽 구매 시 분석비가 차감됩니다.</p>
            <p><strong>그립 교체는 10개 기준 30분 내외</strong>, <strong>샤프트 교체·수리는 30분 내외</strong> 소요됩니다.</p>
            <p>클럽 상태, 부품 재고 및 당일 작업 일정에 따라 대기 시간과 실제 소요 시간은 달라질 수 있습니다.</p>
            <p>부품·그립 포함 여부와 작업별 요금은 아래 안내표를 확인해 주세요.</p>
          </div>
          <div className="repair-price-table-wrap">
            <table className="repair-price-table">
              <caption>피팅·수리 작업별 요금 및 포함·별도 안내</caption>
              <thead><tr><th scope="col">구분</th><th scope="col">세부 작업 항목</th><th scope="col">요금(원)</th><th scope="col">비고 (포함·별도 안내)</th></tr></thead>
              <tbody>
                <tr><td data-label="구분">스윙분석</td><th scope="row">정밀 스윙·데이터 분석</th><td data-label="요금(원)" className="repair-price-amount">30,000</td><td data-label="비고" className="repair-price-note">QED·FlightScope 계측 / 샤프트·클럽 구매 시 분석비 차감</td></tr>
                <tr><td data-label="구분">헤드</td><th scope="row">슬리브 교체 (부품 포함)</th><td data-label="요금(원)" className="repair-price-amount">30,000</td><td data-label="비고" className="repair-price-note">슬리브 부품 포함 (개당, 탈거·장착 공임 포함)</td></tr>
                <tr><td data-label="구분">헤드</td><th scope="row">헤드(슬리브) 분리 후 재조립</th><td data-label="요금(원)" className="repair-price-amount">20,000</td><td data-label="비고" className="repair-price-note">개당 / 분리·클리닝 및 재조립 공임 (부품·그립 별도)</td></tr>
                <tr><td data-label="구분">헤드</td><th scope="row">샤프트 + 헤드 단순 접착</th><td data-label="요금(원)" className="repair-price-amount">20,000</td><td data-label="비고" className="repair-price-note">개당 / 단순 접착 공임 (스윙웨이트·그립 별도)</td></tr>
                <tr><td data-label="구분">샤프트</td><th scope="row">드라이버 샤프트 피팅 조립</th><td data-label="요금(원)" className="repair-price-amount">50,000</td><td data-label="비고" className="repair-price-note">그립 별도 / 피팅 조립 공임 (샤프트 구매 시 별도 안내)</td></tr>
                <tr><td data-label="구분">샤프트</td><th scope="row">아이언 샤프트 피팅 조립</th><td data-label="요금(원)" className="repair-price-amount">40,000</td><td data-label="비고" className="repair-price-note">그립 별도 / 개당 피팅 조립 공임</td></tr>
                <tr><td data-label="구분">샤프트</td><th scope="row">샤프트 커팅 (단순)</th><td data-label="요금(원)" className="repair-price-amount">10,000</td><td data-label="비고" className="repair-price-note">그립 별도 / 개당 단순 길이 절단 공임</td></tr>
                <tr><td data-label="구분">샤프트</td><th scope="row">샤프트 커팅 + 스윙웨이트 재세팅</th><td data-label="요금(원)" className="repair-price-amount">20,000</td><td data-label="비고" className="repair-price-note">그립 별도 / 커팅 및 웨이트 보정 공임</td></tr>
                <tr><td data-label="구분">샤프트</td><th scope="row">샤프트 길이 연장</th><td data-label="요금(원)" className="repair-price-amount">30,000</td><td data-label="비고" className="repair-price-note">그립 별도 / 연장 부품 포함, 개당 공임</td></tr>
                <tr><td data-label="구분">샤프트</td><th scope="row">샤프트 내부 이물질·소리 제거</th><td data-label="요금(원)" className="repair-price-amount">10,000</td><td data-label="비고" className="repair-price-note">개당 / 그립 탈거·재장착 발생 시 별도</td></tr>
                <tr><td data-label="구분">그립</td><th scope="row">일반 그립 교체 (신규 장착)</th><td data-label="요금(원)" className="repair-price-amount">7,000</td><td data-label="비고" className="repair-price-note">그립 별도 / 개당 장착 공임 (그립 구매 시 별도 안내)</td></tr>
                <tr><td data-label="구분">그립</td><th scope="row">리그립 (미파손 탈착 + 재장착)</th><td data-label="요금(원)" className="repair-price-amount">10,000</td><td data-label="비고" className="repair-price-note">기존 그립 재사용 탈·장착 공임 (개당, 상태에 따라 상이)</td></tr>
                <tr><td data-label="구분">그립</td><th scope="row">퍼터 그립 교체 (신규 장착)</th><td data-label="요금(원)" className="repair-price-amount">15,000</td><td data-label="비고" className="repair-price-note">그립 별도 / 개당 장착 공임</td></tr>
                <tr><td data-label="구분">기타</td><th scope="row">스윙웨이트 조정 (무게추·납)</th><td data-label="요금(원)" className="repair-price-amount">10,000</td><td data-label="비고" className="repair-price-note">개당 조정 공임 (추가 무게추·부품 발생 시 별도)</td></tr>
                <tr><td data-label="구분">기타</td><th scope="row">라이 &amp; 로프트 각도 조정 (벤딩)</th><td data-label="요금(원)" className="repair-price-amount">20,000</td><td data-label="비고" className="repair-price-note">개당 벤딩 조정 공임 (아이언·웨지 기준, 헤드 상태에 따라 상이)</td></tr>
              </tbody>
            </table>
          </div>
          <aside className="repair-work-notices" aria-labelledby="repair-work-notices-title">
            <h3 id="repair-work-notices-title">현장 안내 및 샤프트 커팅 고지 사항</h3>
            <ul>
              <li><strong>현장 안내:</strong> 클럽 파손 상태나 특수 모델 여부에 따라 작업 가능 여부 및 최종 견적이 달라질 수 있습니다. 방문 전 예약을 권장합니다.</li>
              <li><strong>샤프트 커팅 원상복구 불가 고지:</strong> 고객 요청 스펙에 따라 절단(커팅)된 샤프트는 물리적 원상복구가 불가하며, 작업 동의 후 진행된 커팅 건은 단순 변심에 의한 교환·환불 및 원복 청구가 제한됩니다. (전자상거래법·민법상 주문 제작·가공 특례 기준)</li>
              <li><strong>공인 규칙 및 제조사 보증(A/S):</strong> 임의 길이 변경(퍼터 제외 최대 48인치 초과 등) 시 USGA·R&amp;A 공인 클럽 규격에 저촉될 수 있으며, 브랜드 공식 제조사의 무상 보증(A/S) 대상에서 제외될 수 있습니다.</li>
            </ul>
          </aside>
          <p className="price-list-note">클럽 상태, 특수 모델 및 부품 재고에 따라 작업 가능 여부와 최종 견적이 달라질 수 있습니다. 방문 전 작업 내용과 진행 중인 이벤트를 확인해 주세요.</p>
          <a href="tel:050713905980">시간과 비용 전화 문의 ↗</a>
          </details>
        </section>
        <div className="section store-location" id="visit">
          <section className="visit-info" aria-labelledby="visit-title">
            <p className="eyebrow">
              <svg
                className="ui-icon "
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              오시는 길
            </p>
            <h2 id="visit-title">부산 동래 바른골프피팅센터 오시는 길</h2>
            <div className="visit-grid">
              <div className="visit-details">
                <dl>
                  <dt>
                    <svg
                      className="ui-icon "
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    주소
                  </dt>
                  <dd>
                    부산 동래구 사직북로 4, 자이언츠파크 2층 210호 (사직야구장
                    맞은편)
                  </dd>
                  <dt>
                    <svg
                      className="ui-icon "
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path
                        d={
                          "M5 3h4l2 5-3 2a15 15 0 0 0 6 6l2-3 5 2v4c0 2-2 3-4 2C9 19 5 15 3 7c-1-2 0-4 2-4Z"
                        }
                      ></path>
                    </svg>
                    문의 전화
                  </dt>
                  <dd>
                    <a className="visit-phone" href="tel:050713905980">
                      0507-1390-5980 ↗
                    </a>
                  </dd>
                  <dt>
                    <svg
                      className="ui-icon "
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <rect x="3" y="3" width={18} height={18} rx="4"></rect>
                      <path d="M9 18V6h4a4 4 0 0 1 0 8H9"></path>
                    </svg>
                    주차 안내
                  </dt>
                  <dd>지하 2층 · 지하 3층 무료 주차</dd>
                  <dt>영업시간</dt>
                  <dd>
                    평일 11:00 ~ 20:00
                    <br />
                    토·일요일 11:00 ~ 18:00
                    <br />
                    100% 예약제 · 상시 상담
                  </dd>
                </dl>
                <p>
                  건물 2층 210호로 방문해 주세요.
                  <br />
                  피팅 상담과 방문 문의는 전화로 연락해 주세요.
                </p>
                <div className="visit-actions">

                  <a
                    className="direction-button kakao-direction"
                    href={
                      "https://map.kakao.com/link/to/%EB%B0%94%EB%A5%B8%EA%B3%A8%ED%94%84%ED%94%BC%ED%8C%85%EC%84%BC%ED%84%B0%20%EB%8F%99%EB%9E%98%EC%A0%90,35.1962645950225,129.06135929353"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      className="ui-icon "
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <circle cx="5" cy="5" r="2"></circle>
                      <circle cx="19" cy="19" r="2"></circle>
                      <path d="M7 5h9a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h9"></path>
                    </svg>
                    카카오맵 길찾기 ↗
                  </a>
                  <a
                    className="direction-button naver-direction"
                    href={
                      "https://m.map.naver.com/route.nhn?menu=route&ename=%EB%B0%94%EB%A5%B8%EA%B3%A8%ED%94%84%ED%94%BC%ED%8C%85%EC%84%BC%ED%84%B0%20%EB%8F%99%EB%9E%98%EC%A0%90&ex=129.06135929353&ey=35.1962645950225&pathType=0"
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      className="ui-icon "
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <circle cx="5" cy="5" r="2"></circle>
                      <circle cx="19" cy="19" r="2"></circle>
                      <path d="M7 5h9a4 4 0 0 1 0 8H8a3 3 0 0 0 0 6h9"></path>
                    </svg>
                    네이버지도 길찾기 ↗
                  </a>
                </div>
              </div>
              <div className="visit-map">
                <div className="map-store-label">
                  <span className="map-pin">
                    <svg
                      className="ui-icon "
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </span>
                  <div>
                    <strong>부산 동래 바른골프피팅센터</strong>
                    <small>삼정자이언츠파크 2층 210호</small>
                  </div>
                </div>
                <div className="visit-visuals">
                  <a
                    className="static-store-map"
                    href="https://map.naver.com/p/entry/place/1759569518"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="부산 동래 바른골프피팅센터 네이버 지도 열기"
                  >
                    <img
                      src={sitePath("assets/store-location-map.png")}
                      width={764}
                      height={557}
                      loading="lazy"
                      decoding="async"
                      alt={
                        "사직야구장 맞은편 자이언츠파크의 부산 동래 바른골프피팅센터 위치 약도"
                      }
                    />
                    <span>이미지를 누르면 네이버 지도가 열립니다 ↗</span>
                  </a>
                  <figure className="visit-storefront">
                    <a
                      href={sitePath("assets/storefront-visit-clean.png")}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="매장 사진 원본 크기로 보기 (새 창)"
                    >
                    <img
                      src={sitePath("assets/storefront-visit-clean.png")}
                      width={1456}
                      height={1088}
                      loading="lazy"
                      decoding="async"
                      alt="바른골프피팅센터 동래점의 간판과 매장 출입구"
                    />
                    </a>
                    <figcaption>
                      <strong>매장 입구</strong>
                      <span>삼정자이언츠파크<br />2층 210호</span>
                      <span>사진을 누르면 원본 크기로 볼 수 있습니다 ↗</span>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </section>
        </div>
        <section className="section booking-contact" id="booking" aria-labelledby="booking-contact-title">
          <h2 id="booking-contact-title">예약·상담</h2>
          <p>방문 일정은 네이버예약에서, 클럽과 작업 관련 문의는 전화로 상담해 주세요.</p>
          <div className="booking-contact-actions">
            <a className="button naver-reservation-button" href="https://pcmap.place.naver.com/place/1759569518/booking" target="_blank" rel="noopener noreferrer">네이버예약 ↗</a>
            <a className="button" href="tel:050713905980">전화 상담 · 0507-1390-5980 ↗</a>
            <a className="button kakao-consult-button" href="https://pf.kakao.com/_BxaZVn/chat" target="_blank" rel="noopener noreferrer">카카오톡 상담 ↗</a>
          </div>
        </section>
      </main>
      <footer className="business-footer">
        <a className="logo" href={sitePath("index.html")}>
          BF<span>GOLF</span>
          <small>FITTING STUDIO</small>
        </a>
        <div className="business-details">
          <strong>바른골프피팅센터 동래점</strong>
          <p>
            대표자: 조영훈 <span>사업자등록번호: 711-75-00485</span>
          </p>
          <p>
            사업장 소재지: 부산광역시 동래구 사직북로 4, 2층 210호 (사직동,
            삼정자이언츠파크)
          </p>
          <p>
            전화: <a href="tel:050713905980">0507-1390-5980</a>{" "}
            <span>호스팅: Vercel</span>
          </p>
          <p>
            본 홈페이지는 매장·제품 소개 및 상담 준비를 위한 안내 사이트입니다.
            사이트 내 주문·결제 기능은 없습니다. 방문 예약은 네이버예약에서 진행합니다.
          </p>
          <p>
            이메일: <a href="mailto:yhjo0720@naver.com">yhjo0720@naver.com</a>
          </p>
          <div className="legal-links">
            <a href={sitePath("privacy.html")}>개인정보 처리 안내</a>
            <a href={sitePath("site-guide.html")}>사이트 이용 안내</a>
            <a href={sitePath("index.html#visit")}>오시는 길</a>
          </div>
          <small>© 2026 BFGOLF.</small>
        </div>
      </footer>
      <PhotoDialog />
    </>
  );
}
