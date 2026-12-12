// Định tuyến URL sạch (History API). Dùng chung cho client (App) và server (tiêu đề, 404).
import { traMuc, tieuDeWiki } from './wiki.ts';

export type Trang = 'lap' | 'la-so' | 'so' | 'lich' | 'wiki' | 'gioi-thieu';

export const TRANG: Record<Trang, { duong: string; ten: string; tenNgan: string; tieuDe: string; moTa: string }> = {
  lap: { duong: '/', ten: 'Lập lá số', tenNgan: 'Lập', tieuDe: 'Lập lá số tử vi', moTa: 'Lập lá số tử vi theo ngày giờ sinh, âm lịch Việt Nam, đại vận, tiểu vận, lưu niên.' },
  'la-so': { duong: '/la-so', ten: 'Lá số', tenNgan: 'Lá số', tieuDe: 'Lá số tử vi', moTa: 'Lá số tử vi 12 cung.' },
  so: { duong: '/so', ten: 'Sổ lá số', tenNgan: 'Sổ', tieuDe: 'Sổ lá số của tôi', moTa: 'Các lá số đã lưu trên máy của bạn.' },
  lich: { duong: '/lich', ten: 'Lịch âm', tenNgan: 'Lịch', tieuDe: 'Lịch âm dương', moTa: 'Lịch âm dương Việt Nam: can chi, tiết khí, giờ hoàng đạo.' },
  wiki: { duong: '/wiki', ten: 'Wiki sao', tenNgan: 'Wiki', tieuDe: 'Wiki sao tử vi', moTa: 'Tra cứu ý nghĩa 14 chính tinh, các phụ tinh, 12 cung và cách cục tử vi, có dẫn nguồn.' },
  'gioi-thieu': { duong: '/gioi-thieu', ten: 'Giới thiệu', tenNgan: 'Giới thiệu', tieuDe: 'Giới thiệu', moTa: 'Cách tính, trường phái, quyền riêng tư.' },
};

/** Đường dẫn → trang; null nếu không có (404). Bỏ dấu "/" cuối. */
export function docDuongDan(pathname: string): Trang | null {
  const p = pathname.replace(/\/+$/, '') || '/';
  const wiki = p.match(/^\/wiki\/([a-z0-9-]+)$/);
  if (wiki) return traMuc(wiki[1]) ? 'wiki' : null;
  return (Object.keys(TRANG) as Trang[]).find((t) => TRANG[t].duong === p) ?? null;
}

/** Tiêu đề, mô tả, đường chuẩn của một đường dẫn (trang wiki chi tiết có tiêu đề riêng); null nếu 404. */
export function thongTinTrang(pathname: string): { trang: Trang; tieuDe: string; moTa: string; duong: string } | null {
  const t = docDuongDan(pathname);
  if (!t) return null;
  const p = pathname.replace(/\/+$/, '') || '/';
  const w = t === 'wiki' && p !== '/wiki' ? tieuDeWiki(p.slice(6)) : undefined;
  return { trang: t, tieuDe: w?.tieuDe ?? TRANG[t].tieuDe, moTa: w?.moTa ?? TRANG[t].moTa, duong: w ? p : TRANG[t].duong };
}

/** Trang hiện trên thanh điều hướng (Lá số chỉ mở qua form/sổ). */
export const TRANG_DIEU_HUONG: Trang[] = ['lap', 'so', 'lich', 'wiki', 'gioi-thieu'];

/** Chuyển trang không tải lại (History API, chỉ chạy trên trình duyệt). `duong` có thể kèm #hash. */
export function diToi(duong: string, thay = false) {
  if (duong === location.pathname + location.hash) return;
  history[thay ? 'replaceState' : 'pushState'](null, '', duong);
  dispatchEvent(new PopStateEvent('popstate'));
}
