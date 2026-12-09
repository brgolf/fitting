"use client";

import { useEffect, useRef, useState } from "react";
import { readReservationReceipt, reservationReceiptKey, type ReservationReceipt } from "@/lib/reservation-receipt";
import { sitePath } from "@/lib/site-path";

export function ReservationReceiptDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const initialized = useRef(false);
  const [receipt, setReceipt] = useState<ReservationReceipt | null>(null);
  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    try {
      const raw = sessionStorage.getItem(reservationReceiptKey);
      sessionStorage.removeItem(reservationReceiptKey);
      setReceipt(readReservationReceipt(raw, new URLSearchParams(location.search).get("request"), Date.now()));
    } catch { /* The generic receipt remains available when browser storage is blocked. */ }
    dialog.current?.showModal();
  }, []);
  const dateLabel = receipt ? new Intl.DateTimeFormat("ko-KR", { timeZone:"Asia/Seoul", year:"numeric", month:"long", day:"numeric", weekday:"short" }).format(new Date(receipt.date + "T12:00:00+09:00")) : "";
  return <dialog ref={dialog} className="reservation-result" aria-labelledby="receipt-title" aria-describedby="receipt-note">
    <span className="receipt-check" aria-hidden="true">✓</span>
    <h2 id="receipt-title">예약 신청이 접수되었습니다.</h2>
    {receipt && <dl className="receipt-details">
      <div><dt>희망 방문일</dt><dd>{dateLabel}</dd></div>
      <div><dt>희망 시간</dt><dd>{receipt.time}</dd></div>
      <div><dt>전화번호</dt><dd>{receipt.phone}</dd></div>
    </dl>}
    <p id="receipt-note">매장에서 신청 내용을 확인한 후 연락드립니다.<br /><strong>방문 일정은 매장 확인 후 확정됩니다.</strong></p>
    <a className="button" href={sitePath("index.html")}>확인 · 홈페이지로 돌아가기</a>
    <button type="button" className="receipt-close" onClick={() => dialog.current?.close()}>접수 안내 페이지 보기</button>
  </dialog>;
}
