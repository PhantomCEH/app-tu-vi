// Wiki tra cứu: mỗi sao, cung, cách cục là một mục có slug (URL /wiki/<slug>), tìm kiếm không dấu,
// và các liên kết chéo (sao ↔ cung chức ↔ cách cục ↔ miếu hãm). Chỉ ghép dữ liệu sẵn có, không thêm lời mới.
import { CHINH_TINH, PHU_TINH, CUNG_TRI_THUC, CACH_CUC, BO_SAO, type SaoTriThuc, type CachCuc, type CungTriThuc } from './tri-thuc.ts';
import { CHINH_TINH_CUNG, CHINH_TINH_THU_TU, DIA_CHI, type YCung } from './chinh-tinh-cung.ts';
import { MIEU_HAM, DAC_DIA_PHU, TEN_CUNG } from './an-sao.ts';

export type LoaiMuc = 'chinh-tinh' | 'phu-tinh' | 'cung' | 'cach-cuc';
export const TEN_LOAI: Record<LoaiMuc, string> = { 'chinh-tinh': 'Chính tinh', 'phu-tinh': 'Phụ tinh', cung: 'Cung', 'cach-cuc': 'Cách cục' };
export type MucWiki = { loai: LoaiMuc; slug: string; ten: string; tom: string; tim: string };

export const boDau = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
export const taoSlug = (s: string) => boDau(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const mucSao = (s: SaoTriThuc, loai: LoaiMuc): MucWiki => ({
  loai, slug: taoSlug(s.ten), ten: s.ten, tom: `Chủ ${s.chu}.`,
  tim: boDau([s.ten, s.chu, ...s.danhHieu, ...s.tuKhoa, s.hanh].join(' ')),
});
const mucCung = (c: CungTriThuc): MucWiki => ({
  loai: 'cung', slug: 'cung-' + taoSlug(c.ten), ten: `Cung ${c.ten}`, tom: `Nói về ${c.chu}.`, tim: boDau(['cung', c.ten, c.chu, ...c.xem].join(' ')),
});
const mucCach = (c: CachCuc): MucWiki => ({
  loai: 'cach-cuc', slug: 'cach-' + taoSlug(c.ten), ten: c.ten, tom: c.y, tim: boDau(['cach', c.ten, c.dieuKien, c.y].join(' ')),
});

export const MUC_WIKI: MucWiki[] = [
  ...Object.values(CHINH_TINH).map((s) => mucSao(s, 'chinh-tinh')),
  ...Object.values(PHU_TINH).map((s) => mucSao(s, 'phu-tinh')),
  ...TEN_CUNG.map((t) => mucCung(CUNG_TRI_THUC[t])),
  ...CACH_CUC.map(mucCach),
];
const THEO_SLUG = new Map(MUC_WIKI.map((m) => [m.slug, m]));
const THEO_TEN = new Map(MUC_WIKI.map((m) => [m.ten, m]));

export const duongWiki = (m?: MucWiki) => (m ? `/wiki/${m.slug}` : '/wiki');
export const traMuc = (slug: string) => THEO_SLUG.get(slug);
/** Mục của một sao/cung theo tên hiển thị ("Tử Vi", "Cung Quan Lộc", "L.Hóa Kỵ" → Hóa Kỵ). */
export const mucTheoTen = (ten: string) => THEO_TEN.get(ten.replace(/^L\./, '').replace(/\s*\((Đ|H)\)$/, '')) ?? THEO_TEN.get(`Cung ${ten}`);

/** Tìm không dấu: mọi từ đều phải có; tên khớp đầu xếp trước, rồi tên chứa, rồi nội dung. */
export function timWiki(q: string, loai?: LoaiMuc): MucWiki[] {
  const tu = boDau(q).split(/\s+/).filter(Boolean);
  const ds = MUC_WIKI.filter((m) => (!loai || m.loai === loai) && tu.every((t) => m.tim.includes(t)));
  if (!tu.length) return ds;
  const cau = tu.join(' ');
  const hang = (m: MucWiki) => { const t = boDau(m.ten); return t.startsWith(cau) ? 0 : t.includes(cau) ? 1 : 2; };
  return ds.map((m, i) => [m, hang(m), i] as const).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map((x) => x[0]);
}

/** Miếu/vượng/đắc/bình/hãm theo 12 chi (chính tinh), hoặc các chi đắc địa (18 phụ tinh có trong bảng). */
export function mieuHam(ten: string): { chi: string; muc: string }[] | undefined {
  const dong = MIEU_HAM[ten];
  if (dong) return dong.split(/\s+/).map((muc, i) => ({ chi: DIA_CHI[i], muc }));
  const p = DAC_DIA_PHU[ten];
  if (!p) return undefined;
  const dac = p.dac.split(/\s+/);
  return DIA_CHI.map((chi) => ({ chi, muc: dac.includes(chi) ? 'Đ' : p.hamConLai ? 'H' : '' }));
}

export type SaoOCung = { cung: string; nguon: string; muc: { cung?: string; voi?: string; y: string; tai?: string[] }[] };
/** Ý nghĩa của một chính tinh ở 11 cung chức (mục riêng và mục đồng cung với sao khác). */
export function saoOCung(ten: string): SaoOCung[] {
  return Object.values(CHINH_TINH_CUNG).map((b) => ({
    cung: b.ten, nguon: b.nguon,
    muc: Object.entries(b.muc).filter(([k]) => k.split('+').includes(ten)).flatMap(([k, ds]: [string, YCung[]]) =>
      ds.map((m) => ({ voi: k.split('+').find((x) => x !== ten), y: m.y, tai: m.tai }))),
  })).filter((x) => x.muc.length);
}

/** Chính tinh ở một cung chức (để trang cung liệt kê 14 sao). */
export function cungCoSao(tenCung: string): { sao: string; voi?: string; y: string; tai?: string[] }[] {
  const b = CHINH_TINH_CUNG[tenCung];
  if (!b) return [];
  return Object.entries(b.muc)
    .sort(([a], [c]) => CHINH_TINH_THU_TU.indexOf(a.split('+')[0] as never) - CHINH_TINH_THU_TU.indexOf(c.split('+')[0] as never) || a.length - c.length)
    .flatMap(([k, ds]) => ds.map((m) => ({ sao: k.split('+')[0], voi: k.split('+')[1], y: m.y, tai: m.tai })));
}

/** Cách cục có nhắc tên sao trong điều kiện. */
export const cachCucCuaSao = (ten: string) => CACH_CUC.filter((c) => c.dieuKien.includes(ten) || c.ten.includes(ten));
/** Bộ chính tinh chứa sao. */
export const boSaoCua = (ten: string) => BO_SAO.find((b) => b.sao.includes(ten));
/** Sao (chính/phụ) được nhắc trong một đoạn văn — dùng để gắn link. Tên dài khớp trước. */
export const TEN_SAO_DAI_TRUOC = MUC_WIKI.filter((m) => m.loai === 'chinh-tinh' || m.loai === 'phu-tinh').map((m) => m.ten).sort((a, b) => b.length - a.length);

/** Tiêu đề + mô tả cho trang /wiki/<slug> (server dùng cho <title>, meta description). */
export function tieuDeWiki(slug: string): { tieuDe: string; moTa: string } | undefined {
  const m = traMuc(slug);
  if (!m) return undefined;
  const loai = m.loai === 'chinh-tinh' || m.loai === 'phu-tinh' ? `Sao ${m.ten}` : m.loai === 'cach-cuc' ? `Cách ${m.ten}` : m.ten;
  const s = CHINH_TINH[m.ten] ?? PHU_TINH[m.ten];
  const them = s ? ` ${s.tot}` : m.loai === 'cung' ? ` Xem ${CUNG_TRI_THUC[m.ten.slice(5)].xem.join(', ')}.` : '';
  const du = `${loai}${s ? ` (hành ${s.hanh})` : ''}: ${m.tom}${them}`;
  return { tieuDe: `${loai} trong tử vi`, moTa: du.length <= 160 ? du : du.slice(0, 158).replace(/[\s,;:]+\S*$/, '') + '…' };
}
