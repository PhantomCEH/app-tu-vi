// Hồ sơ sinh của một người → lá số; mã hoá vào hash URL (không gửi lên máy chủ) và lưu sổ trên máy.
import { lapLaSo, TUY_CHON_MAC_DINH, type GioiTinh, type LaSo, type TuyChonAnSao } from './an-sao.ts';
import { duongSangAm, type TuyChonSinh, type CheDoGio } from './lich.ts';
import { timNoiSinh, NUOC_NGOAI } from './noi-sinh.ts';

export type TuyChonLaSo = {
  cheDoGio: CheDoGio;
  gioTyMuon: 'ngay-sau' | 'ngay-hien-tai';
} & Required<TuyChonAnSao>;

export const TUY_CHON_LA_SO_MAC_DINH: TuyChonLaSo = {
  cheDoGio: 'mui-gio-chuan',
  gioTyMuon: 'ngay-sau',
  ...TUY_CHON_MAC_DINH,
};

export type HoSo = {
  hoTen?: string;
  gioiTinh: GioiTinh;
  lich: 'duong' | 'am';
  nam: number; thang: number; ngay: number; nhuan?: boolean;
  gio: number; phut: number;
  noiSinh: string; // mã trong NOI_SINH hoặc NUOC_NGOAI
  tuyChon?: Partial<TuyChonLaSo>; // chỉ lưu phần khác mặc định
};

export type HoSoDaLuu = HoSo & { id: string; taoLuc: number };

/** Lập lá số từ hồ sơ (nơi sinh quyết định miền, kinh độ; nước ngoài dùng giờ địa phương). */
export function lapLaSoTuHoSo(hs: HoSo): LaSo {
  const tc = { ...TUY_CHON_LA_SO_MAC_DINH, ...hs.tuyChon };
  const ns = timNoiSinh(hs.noiSinh);
  const tuyChonSinh: TuyChonSinh = hs.noiSinh === NUOC_NGOAI
    ? { cheDoGio: 'dong-ho', gioTyMuon: tc.gioTyMuon }
    : { cheDoGio: tc.cheDoGio, gioTyMuon: tc.gioTyMuon, mien: ns?.mien ?? 'bac', kinhDo: ns?.kinhDo };
  const ls = lapLaSo(
    { lich: hs.lich, nam: hs.nam, thang: hs.thang, ngay: hs.ngay, nhuan: hs.nhuan, gio: hs.gio, phut: hs.phut, gioiTinh: hs.gioiTinh, hoTen: hs.hoTen },
    tuyChonSinh,
    { thangNhuan: tc.thangNhuan, tuHoaCanh: tc.tuHoaCanh, tuHoaNham: tc.tuHoaNham, tuHoaMau: tc.tuHoaMau, luuHa: tc.luuHa, tieuHan: tc.tieuHan, luuNguyet: tc.luuNguyet },
  );
  if (hs.noiSinh === NUOC_NGOAI) ls.thongTinSinh?.ghiChu.unshift('Sinh ở nước ngoài: dùng giờ đồng hồ địa phương nơi sinh.');
  return ls;
}

// ───────────── Mã hoá hash: #l=d&d=1990-05-15&h=14:30&g=nam&ns=HN&t=Tên&o=cg:mat-troi,tn:chia-doi ─────────────

const KHOA_TC: Record<string, keyof TuyChonLaSo> = { cg: 'cheDoGio', ty: 'gioTyMuon', tn: 'thangNhuan', hc: 'tuHoaCanh', hn: 'tuHoaNham', hm: 'tuHoaMau', lh: 'luuHa', th: 'tieuHan', lng: 'luuNguyet' };
const p2 = (n: number) => String(n).padStart(2, '0');

export function maHoaHoSo(hs: HoSo): string {
  const q = new URLSearchParams();
  q.set('l', hs.lich === 'am' ? 'a' : 'd');
  q.set('d', `${hs.nam}-${p2(hs.thang)}-${p2(hs.ngay)}`);
  if (hs.nhuan) q.set('nh', '1');
  q.set('h', `${p2(hs.gio)}:${p2(hs.phut)}`);
  q.set('g', hs.gioiTinh);
  q.set('ns', hs.noiSinh);
  if (hs.hoTen) q.set('t', hs.hoTen);
  const o = Object.entries(KHOA_TC)
    .filter(([, k]) => hs.tuyChon?.[k] !== undefined && hs.tuyChon[k] !== TUY_CHON_LA_SO_MAC_DINH[k])
    .map(([ma, k]) => `${ma}:${hs.tuyChon![k]}`);
  if (o.length) q.set('o', o.join(','));
  return q.toString();
}

/** Giải mã hash; trả null nếu thiếu/sai trường bắt buộc. */
export function giaiMaHoSo(hash: string): HoSo | null {
  const q = new URLSearchParams(hash.replace(/^#/, ''));
  const d = q.get('d')?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const h = q.get('h')?.match(/^(\d{2}):(\d{2})$/);
  const g = q.get('g');
  if (!d || !h || (g !== 'nam' && g !== 'nu')) return null;
  const [nam, thang, ngay] = d.slice(1).map(Number);
  const [gio, phut] = h.slice(1).map(Number);
  if (thang < 1 || thang > 12 || ngay < 1 || ngay > 31 || gio > 23 || phut > 59) return null;
  const tuyChon: Partial<TuyChonLaSo> = {};
  for (const cap of (q.get('o') ?? '').split(',').filter(Boolean)) {
    const [ma, v] = cap.split(':');
    const k = KHOA_TC[ma];
    if (k) (tuyChon as Record<string, string>)[k] = v;
  }
  const ns = q.get('ns') ?? 'HN';
  const hs: HoSo = {
    lich: q.get('l') === 'a' ? 'am' : 'duong', nam, thang, ngay, nhuan: q.get('nh') === '1' || undefined,
    gio, phut, gioiTinh: g, noiSinh: ns === NUOC_NGOAI || timNoiSinh(ns) ? ns : 'HN',
    hoTen: q.get('t')?.slice(0, 80) || undefined,
    tuyChon: Object.keys(tuyChon).length ? tuyChon : undefined,
  };
  for (const k of Object.keys(hs) as (keyof HoSo)[]) if (hs[k] === undefined) delete hs[k];
  return hs;
}

// ───────────── Sổ lá số (localStorage) ─────────────

export type KhoLuu = Pick<Storage, 'getItem' | 'setItem'>;
const KHOA_SO = 'tuvi.soLaSo.v1';

export function docSo(kho: KhoLuu): HoSoDaLuu[] {
  try {
    const v = JSON.parse(kho.getItem(KHOA_SO) ?? '[]');
    return Array.isArray(v) ? v.filter((x) => x && typeof x.id === 'string' && giaiMaHoSo(maHoaHoSo(x))) : [];
  } catch {
    return [];
  }
}

const giongNhau = (a: HoSo, b: HoSo) => maHoaHoSo(a) === maHoaHoSo(b);

/** Thêm vào sổ (bỏ qua nếu đã có hồ sơ y hệt). Trả danh sách mới. */
export function luuVaoSo(kho: KhoLuu, hs: HoSo, bayGio = Date.now()): HoSoDaLuu[] {
  const ds = docSo(kho);
  if (ds.some((x) => giongNhau(x, hs))) return ds;
  const moi = [{ ...hs, id: `${bayGio.toString(36)}${Math.random().toString(36).slice(2, 6)}`, taoLuc: bayGio }, ...ds].slice(0, 200);
  kho.setItem(KHOA_SO, JSON.stringify(moi));
  return moi;
}

export function xoaKhoiSo(kho: KhoLuu, id: string): HoSoDaLuu[] {
  const moi = docSo(kho).filter((x) => x.id !== id);
  kho.setItem(KHOA_SO, JSON.stringify(moi));
  return moi;
}

export const daCoTrongSo = (kho: KhoLuu, hs: HoSo) => docSo(kho).some((x) => giongNhau(x, hs));

/** Năm âm lịch hiện tại (dùng làm năm xem mặc định). */
export function namAmHienTai(bayGio = new Date()): number {
  return duongSangAm({ nam: bayGio.getFullYear(), thang: bayGio.getMonth() + 1, ngay: bayGio.getDate() }).nam;
}

/** Tên tệp an toàn từ họ tên ("Nguyễn Văn A" → "la-so-nguyen-van-a.png"). */
export function tenTepAnh(hoTen?: string): string {
  const s = (hoTen ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `la-so${s ? '-' + s : ''}.png`;
}
