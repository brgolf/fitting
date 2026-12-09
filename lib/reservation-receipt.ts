export const reservationReceiptKey = "bfgolf-reservation-receipt";
export type ReservationReceipt = { id: string; phone: string; date: string; time: string; createdAt: number };
export function readReservationReceipt(raw: string | null, id: string | null, now: number): ReservationReceipt | null {
  if (!raw || !id) return null;
  try {
    const value = JSON.parse(raw) as ReservationReceipt;
    if (value.id !== id || !Number.isFinite(value.createdAt) || now < value.createdAt || now - value.createdAt > 30 * 60 * 1000) return null;
    if (typeof value.phone !== "string" || !/^0[0-9\- ]{8,14}$/.test(value.phone) || !/^\d{4}-\d{2}-\d{2}$/.test(value.date) || !/^\d{2}:\d{2}$/.test(value.time)) return null;
    return value;
  } catch { return null; }
}
