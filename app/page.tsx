import type { Metadata } from "next";
import { PageStyles } from "@/components/PageStyles";
import { sitePath } from "@/lib/site-path";
import { HomeHeader } from "@/components/HomeHeader";
import { ReservationBooking } from "@/components/ReservationBooking";
import { ReservationForm } from "@/components/ReservationForm";
import { PhotoDialog } from "@/components/PhotoDialog";
import { BlogPosts } from "@/components/BlogPosts";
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
      <PageStyles navigation planning />
      <HomeHeader />
      <main>
        <section className="hero" id="home">
          <div className="hero-storefront">
            <img
              src={sitePath("assets/storefront-hero.webp")}
              alt="바른골프피팅센터 동래점 매장 입구"
              width={1280}
              height={960}
              fetchPriority="high"
            />
          </div>
          <div className="hero-copy">
            <div className="hero-intro">
              <p className="eyebrow">BUSAN SAJIK / DATA-DRIVEN GOLF FITTING</p>
              <p className="studio-name">부산 동래 바른골프피팅센터</p>
              <p className="hero-domain">www.busanfitting.com</p>
              <h1>
                데이터로 증명하는
                <br />
                <em>골프피팅</em>
              </h1>
            </div>
            <div
              className="equipment-logos"
              role="group"
              aria-label="분석 장비 브랜드 FlightScope와 QED"
            >
              <div className="equipment-brand equipment-brand-flightscope">
                <span className="flightscope-logo-window">
                  <img
                    src={sitePath("assets/flightscope-official-brand.png")}
                    alt="FlightScope"
                    width={600}
                    height={200}
                  />
                </span>
              </div>
              <div className="equipment-brand equipment-brand-qed">
                <img
                  src={sitePath("assets/qed-brand-supplied.png")}
                  alt="QED"
                  width={447}
                  height={447}
                />
              </div>
            </div>
            <p className="lead">
              스윙 분석부터 샤프트·헤드 최적 조합까지.
              <br />
              정밀한 데이터로 당신에게 맞는 클럽을 찾습니다.
            </p>
            <a className="button" href="tel:050713905980">
              전화 상담 연결하기 <span>↗</span>
            </a>
            <p className="hero-hours">
              <span className="hours-range">평일 11:00–20:00</span>{" / "}
              <span className="hours-range">토·일 11:00–18:00</span>
              <br />
              사직야구장 맞은편 · 지하 2~3층 무료주차 (삼정자이언츠파크)
            </p>
          <a className="hero-map" href="https://map.naver.com/p/entry/place/1759569518" target="_blank" rel="noopener noreferrer" aria-label="매장 약도 보기 · 네이버 지도 열기">
            <img src={sitePath("assets/store-location-map.png")} width={764} height={557} alt="사직야구장 맞은편 삼정자이언츠파크 매장 위치 약도" decoding="async" />
            <div><strong>사직야구장 맞은편</strong><span>삼정자이언츠파크 2층 210호</span><small>지하 2·3층 무료주차 · 네이버 지도 ↗</small></div>
          </a>
          </div>
          <ReservationBooking><aside className="quick-booking" aria-labelledby="booking-title">
            <p className="eyebrow">RESERVATION / 100% 예약제</p>
            <h2 id="booking-title">시타 및 피팅 예약</h2>
            <p className="booking-intro">
              희망 일정을 작성하면 매장에 예약 신청 메일이 전송됩니다.
            </p>
            <ReservationForm />
            <a
              className="naver-booking"
              href="https://pcmap.place.naver.com/place/1759569518/booking"
              target="_blank"
              rel="noopener noreferrer"
            >
              <strong aria-hidden="true">N</strong> 네이버예약 ↗
            </a>
            <a className="booking-phone" href="tel:050713905980">
              전화로 예약하기 · 0507-1390-5980 ↗
            </a>
          </aside></ReservationBooking>
        </section>
        <div className="service-strip">
          <a className="first-visit-link" href="#faq"><span>피팅이 처음이라면<small>첫 방문 · 준비물 안내</small></span><span aria-hidden="true">↗</span></a>
          <a href="#programs">
            <span>
              맞춤 클럽 피팅<small>드라이버 · 아이언 · 풀백</small>
            </span>
            <span>↗</span>
          </a>
          <a href="#care">
            <span>
              그립 교체 &amp; 클럽 케어<small>손에 맞는 감각과 세팅</small>
            </span>
            <span>↗</span>
          </a>
          <a href="#visit">
            <span>
              방문안내<small>지하 2·3층 무료 주차</small>
            </span>
            <span>↗</span>
          </a>
          <div className="service-contact-actions">
            <a className="button mobile-hero-call" href="tel:050713905980">전화 상담 연결하기 <span aria-hidden="true">↗</span></a>
            <a className="naver-booking" href="https://pcmap.place.naver.com/place/1759569518/booking" target="_blank" rel="noopener noreferrer">네이버예약 ↗</a>
            <a className="kakao-chat" id="floating-contact" href="https://pf.kakao.com/_BxaZVn/chat" target="_blank" rel="noopener noreferrer">카카오톡 상담 ↗</a>
          </div>
        </div>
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
            <p>같은 클럽도 누구의 손에 쥐어지느냐에 따라 달라집니다.</p>
            <div className="measurement-benefit">
              <h3>서로 다른 방식으로, 한 단계 더 세밀하게.</h3>
              <p>FlightScope와 QED의 측정 데이터를 함께 살펴 스윙과 샷의 특성을 분석하고, 고객님께 맞는 클럽 조합을 찾아드립니다.</p>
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
              현재 클럽의 불편함을 알려 주세요. 스윙과 클럽 상태를 확인해 피팅 방향을 안내합니다.
            </p>
            <a href="tel:050713905980">피팅 상담 문의 0507-1390-5980 ↗</a>
          </div>

        </div>
        <section className="process section" id="process">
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
              <a className="card" href="#consult" data-program="드라이버 피팅">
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
                  드라이버·우드·유틸리티의 탄도와 스핀, 방향성의 균형을 찾습니다.
                </p>
              </a>
              <a className="card" href="#consult" data-program="아이언 피팅">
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
              <a className="card" href="#consult" data-program="풀백 피팅">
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
                    클럽 상태를 점검해 샤프트 교체·세팅 조정 등 필요한 작업을 안내합니다.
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
          <aside className="service-guidance" aria-labelledby="service-guidance-title">
            <div><h3 id="service-guidance-title">어떤 피팅이 필요한지 모르셔도 괜찮습니다.</h3><p>현재 사용하는 클럽과 불편한 점을 알려주시면 상담 방향을 안내해 드립니다.</p></div>
            <div className="service-guidance-actions">
              <a className="button guidance-phone" href="tel:050713905980">내 클럽 전화 상담 ↗</a>
              <a className="button" href="#consult" aria-haspopup="dialog" aria-controls="booking-dialog">방문 상담 예약 ↗</a>
            </div>
          </aside>
        </div>

        <section className="section menu-note" id="fitting-price">

          <h2>소요 시간 · 비용 안내</h2>
          <div className="info-columns">
            <article>
              <h3>소요 시간</h3>
              <p>
                상담, 시타 범위와 작업 내용에 따라 달라집니다. 원하는 프로그램과
                방문 일정을 알려주시면 필요한 시간을 확인해 드립니다.
              </p>
            </article>
            <article>
              <h3>비용 안내</h3>
              <p>
                피팅 범위, 교체 부품 및 작업 내용에 따라 견적을 안내합니다.
                작업을 진행하기 전에 구성과 비용을 확인해 주세요.
              </p>
            </article>
          </div>
          <a href="tel:050713905980">시간과 비용 전화 문의 ↗</a>
        </section>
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
        <section className="section" id="journal" aria-labelledby="journal-title">
          <div className="blog-list-heading" id="cases">
            <div><h2 id="journal-title">피팅 사례 · 블로그</h2><p>매장의 피팅 이야기와 클럽·샤프트·그립 소식을 만나보세요.</p></div>
            <a href="https://blog.naver.com/yhjo0720" target="_blank" rel="noopener noreferrer">블로그 전체 글 보기 ↗</a>
          </div>
          <BlogPosts />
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
                  <a className="button" href="tel:050713905980">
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
                    전화 문의 <span>↗</span>
                  </a>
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
                <p>
                  삼정자이언츠파크 · 2층 210호
                  <br />
                  약도 이미지를 눌러 네이버 지도에서 위치와 길찾기를 확인하세요.
                </p>
              </div>
            </div>
          </section>
        </div>
        <section className="section fitting-faq" id="faq">
          <div>

            <h2>피팅이 처음이라면.</h2>
            <p>방문 전에 궁금한 내용을 확인해 보세요.</p>
          </div>
          <div className="faq-list">
            <details open>
              <summary>초보자도 피팅 상담을 받을 수 있나요?</summary>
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
                희망 프로그램, 점검 범위 및 작업 내용에 따라 달라집니다. 방문 전
                전화로 상담해 주세요. 확인되지 않은 일괄 가격이나 소요 시간을
                안내하지 않습니다.
              </p>
            </details>
            <details>
              <summary>그립 교체와 수리는 바로 가능한가요?</summary>
              <p>
                부품 재고와 클럽 상태, 당일 작업 일정에 따라 달라집니다. 필요한
                작업과 클럽 모델을 알려주시면 가능 여부를 확인해 드립니다.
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
                <div><dt>예약</dt><dd><a href="#consult" aria-haspopup="dialog" aria-controls="booking-dialog">방문 예약 신청</a> 또는 <a href="tel:050713905980">0507-1390-5980</a>으로 희망 일정을 알려 주세요. 매장 확인 후 방문 일정이 확정됩니다.</dd></div>
              </dl>
            </details>
          </div>
        </section>
        <section className="section menu-note booking-summary" id="booking" aria-labelledby="booking-guide-title">
          <div id="contact"><h2 id="booking-guide-title">시타 및 피팅 예약</h2><p>희망 일시와 품목을 남겨 주세요. 매장 확인 후 방문 일정이 확정됩니다.</p></div>
          <a className="button" href="#consult">예약 신청하기 ↗</a>
        </section>
        <section className="section news-section" id="news">
          <p className="eyebrow">매장 소식</p>
          <h2>소식</h2>
          <details>
            <summary>
              홈페이지 메뉴 개편 안내 <small>2026.10.30</small>
            </summary>
            <p>
              센터 소개, 피팅 안내, 제품 안내, 피팅 사례, 예약·상담, 소식의 여섯
              메뉴에서 필요한 정보를 찾아볼 수 있습니다.
            </p>
          </details>
          <p>진행 중인 이벤트는 등록되어 있지 않습니다.</p>
          <a href="#journal">센터 이야기 보기 ↗</a>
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
            사이트 내 주문·결제 기능은 없습니다. 온라인 예약 신청은 이메일로
            전달되며 매장 확인 후 확정됩니다.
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
      <a className="sticky-booking" href="#consult" aria-haspopup="dialog" aria-controls="booking-dialog">시타·피팅 예약 신청 <span aria-hidden="true">↗</span></a>
      <nav className="mobile-contact" aria-label="빠른 예약 및 상담">
        <a className="mobile-reservation" href="#consult" aria-haspopup="dialog" aria-controls="booking-dialog">예약 신청</a>
        <a className="mobile-phone" href="tel:050713905980">전화 상담</a>
        <a className="mobile-naver" href="https://pcmap.place.naver.com/place/1759569518/booking" target="_blank" rel="noopener noreferrer">네이버예약</a>
        <a className="mobile-kakao" href="https://pf.kakao.com/_BxaZVn/chat" target="_blank" rel="noopener noreferrer">카카오톡 상담</a>
      </nav>
    </>
  );
}
