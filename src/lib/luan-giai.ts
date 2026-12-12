// tv-luan-giai — bộ máy luận giải lá số theo luật (không dùng AI): ghép tri thức (tv-tri-thuc) theo vị trí sao trên lá số
// (tv-an-sao). Mỗi đoạn luận đều kèm `canCu` (vì sao có câu đó) để người dùng kiểm tra được.
//
// Nguyên tắc lời văn: tham khảo, "thường / dễ / nên"; không phán về sinh tử, bệnh nặng, kiện tụng chắc chắn.
import { tamPhuongTuChinh, luuNien, type LaSo, type Cung, type Sao, type DacTinh } from './an-sao.ts';
import { mod, CAN, CHI, canChiNam } from './lich.ts';
import { CHINH_TINH, CUNG_TRI_THUC, CACH_CUC, BO_SAO, TU_HOA_Y, THAN_TRI_THUC, traSao, type CachCuc, type TinhChat, type BoSao } from './tri-thuc.ts';
import { traChinhTinhCung } from './chinh-tinh-cung.ts';

export type Doan = { tieuDe: string; noiDung: string; tinhChat: TinhChat; canCu: string[] };

export type XuHuong = 'thuan' | 'trung-binh' | 'tro-ngai';
export const TEN_XU_HUONG: Record<XuHuong, string> = { thuan: 'Thuận lợi', 'trung-binh': 'Trung bình', 'tro-ngai': 'Nhiều trở ngại' };

export type LuanCung = {
  chi: number; ten: string; tenChi: string; laThan: boolean;
  chu: string; // cung này nói về gì
  muonTu?: number; // vô chính diệu: chi cung xung chiếu được mượn
  doan: Doan[];
  diem: number; xuHuong: XuHuong;
  saoKhac: string[]; // sao không có đoạn riêng
};

export type KetQuaCachCuc = { cach: CachCuc; canCu: string };

export type LuanVan = {
  nam: number; tenNam: string; tuoi: number;
  daiVan?: { chi: number; ten: string; tu: number; den: number; xuHuong: XuHuong };
  tieuVan: { chi: number; ten: string };
  doan: Doan[];
  /** 12 tháng âm của năm xem (lưu nguyệt), tháng Giêng tại cung lưu Đẩu Quân. */
  thang: LuanThang[];
};
export type LuanThang = {
  thang: number; canChi: string; chi: number; tenChi: string; cung: string;
  xuHuong: XuHuong; diem: number; noiDung: string; canCu: string[];
};

export type LuanGiai = {
  tongQuan: Doan[];
  boSao?: BoSao;
  cachCuc: KetQuaCachCuc[];
  cung: LuanCung[]; // bắt đầu từ Mệnh, theo thứ tự 12 cung chức
  van?: LuanVan;
};

const NGUON_NGUYEN_TAC = 'sonchu.vn/nghien-cuu/nhung-nguyen-tac-dau-tien-de-giai-doan-la-so-tu-vi.md';
const TEN_MUC: Record<DacTinh, string> = { M: 'miếu', V: 'vượng', Đ: 'đắc địa', B: 'bình hoà', H: 'hãm' };
const SANG = (d?: DacTinh) => d === 'M' || d === 'V' || d === 'Đ';

// ───────────────────────────── Tiện ích tra cứu ─────────────────────────────

const coSao = (c: Cung, ten: string) => c.sao.some((s) => s.ten === ten);
const chinhTinh = (c: Cung) => c.sao.filter((s) => s.nhom === 'chinh-tinh');
const viTri = (ls: LaSo, ten: string) => ls.cung.findIndex((c) => coSao(c, ten));
const tenCacSao = (ss: Sao[]) => ss.map((s) => s.ten).join(', ');
const cungChuc = (ls: LaSo, ten: string) => ls.cung.find((c) => c.ten === ten)!;
const hoaGoc = (ls: LaSo, hoa: string) => ls.cung.flatMap((c) => c.sao).find((s) => s.ten === hoa)?.goc;
const SAT = ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp'];
const coSatTinh = (c: Cung) => c.sao.some((s) => SAT.includes(s.ten));
const giap = (ls: LaSo, chi: number, a: string, b: string) => {
  const t = ls.cung[mod(chi - 1, 12)], p = ls.cung[mod(chi + 1, 12)];
  return (coSao(t, a) && coSao(p, b)) || (coSao(t, b) && coSao(p, a));
};

// ───────────────────────────── Luận một cung ─────────────────────────────

/** Sao có đoạn luận riêng (còn lại chỉ liệt kê tên). */
const SAO_LUAN = new Set([
  'Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh', 'Địa Không', 'Địa Kiếp',
  'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt', 'Tả Phù', 'Hữu Bật', 'Lộc Tồn', 'Thiên Mã',
  'Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ',
  'Thiên Hình', 'Thiên Riêu', 'Đào Hoa', 'Hồng Loan', 'Thiên Hỷ', 'Thiên Khốc', 'Thiên Hư', 'Tang Môn', 'Bạch Hổ',
  'Đại Hao', 'Tiểu Hao', 'Cô Thần', 'Quả Tú', 'Thiên Không', 'Long Trì', 'Phượng Các', 'Tam Thai', 'Bát Tọa',
  'Ân Quang', 'Thiên Quý', 'Thiên Đức', 'Nguyệt Đức', 'Giải Thần', 'Thiên Y', 'Hoa Cái', 'Quốc Ấn', 'Thai Phụ', 'Phong Cáo',
]);

/** Điểm thô của một sao (chỉ để gắn nhãn xu hướng cung, không phải "chấm điểm số mệnh"). */
function diemSao(s: Sao): number {
  if (s.nhom === 'chinh-tinh') return s.dacTinh === 'H' ? -2 : s.dacTinh === 'B' ? 0 : 2;
  const t = traSao(s.ten);
  if (!t || !SAO_LUAN.has(s.ten)) return 0;
  if (s.ten === 'Hóa Kỵ') return s.dacTinh === 'Đ' ? -0.5 : -2;
  if (t.tinhChat === 'hung') return s.dacTinh === 'Đ' ? 0 : -1;
  if (t.tinhChat === 'cat') return ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Lộc Tồn'].includes(s.ten) ? 1.5 : 1;
  return 0;
}

const xuHuong = (d: number): XuHuong => (d >= 3 ? 'thuan' : d <= -2 ? 'tro-ngai' : 'trung-binh');

function doanChinhTinh(s: Sao, c: Cung, muon = false): Doan {
  const t = CHINH_TINH[s.ten];
  const muc = s.dacTinh ? TEN_MUC[s.dacTinh] : '';
  const sang = SANG(s.dacTinh);
  const loi = s.dacTinh === 'B' ? `Bình hoà: tốt xấu tuỳ các sao đi kèm. ${t.tot}` : sang ? t.tot : t.xau;
  return {
    tieuDe: `${s.ten}${muc ? ` (${muc})` : ''}${muon ? ' — mượn từ cung xung chiếu' : ''}`,
    noiDung: loi,
    tinhChat: s.dacTinh === 'H' ? 'hung' : s.dacTinh === 'B' ? 'trung' : 'cat',
    canCu: [`${s.ten} ${muc || ''} tại ${c.tenChi}`.trim() + (muon ? ' (cung xung chiếu, dùng khi cung gốc vô chính diệu)' : ''), `Chủ ${t.chu}`],
  };
}

function doanPhuTinh(s: Sao, c: Cung): Doan | null {
  const t = traSao(s.ten);
  if (!t || !SAO_LUAN.has(s.ten)) return null;
  const tot = s.dacTinh === 'Đ' || (s.dacTinh !== 'H' && t.tinhChat !== 'hung');
  const hoa = s.ten.startsWith('Hóa ') && s.goc ? ` (hoá ${s.goc})` : '';
  return {
    tieuDe: `${s.ten}${hoa}${s.dacTinh === 'Đ' ? ' (đắc địa)' : s.dacTinh === 'H' ? ' (hãm)' : ''}`,
    noiDung: s.ten.startsWith('Hóa ') ? `${TU_HOA_Y[s.ten][0].toUpperCase()}${TU_HOA_Y[s.ten].slice(1)}. ${tot ? t.tot : t.xau}` : tot ? t.tot : t.xau,
    tinhChat: tot ? (t.tinhChat === 'hung' ? 'trung' : t.tinhChat) : 'hung',
    canCu: [`${s.ten} tại ${c.tenChi}${s.dacTinh ? ` (${s.dacTinh === 'Đ' ? 'đắc địa' : 'hãm'})` : ''}`],
  };
}

/**
 * Chính tinh xét theo cung chức (bảng tv-tri-thuc/chinh-tinh-cung): `c` là cung đang luận, `noiSao` là cung chứa sao
 * (khác `c` khi vô chính diệu mượn xung chiếu). Sao nào không có mục thì dùng nghĩa chung (doanChinhTinh).
 */
function doanChinhTinhTheoCung(ss: Sao[], c: Cung, noiSao: Cung, muon = false): Doan[] {
  const kq = c.ten === 'Mệnh' ? [] : traChinhTinhCung(c.ten, ss.map((s) => s.ten), noiSao.tenChi);
  const daCo = new Set(kq.flatMap((k) => k.sao));
  const doan = kq.map((k): Doan => {
    const sao = k.sao.map((t) => ss.find((s) => s.ten === t)!);
    const nhan = sao.map((s) => `${s.ten}${s.dacTinh ? ` (${TEN_MUC[s.dacTinh]})` : ''}`).join(', ');
    return {
      tieuDe: `${nhan} ở cung ${c.ten}${muon ? ' — mượn từ cung xung chiếu' : ''}`,
      noiDung: k.y,
      // nguồn đã chia theo vị trí nên lời văn tự mang tốt/xấu; không tô màu theo miếu/hãm để khỏi vênh với lời
      tinhChat: 'trung',
      canCu: [`${k.sao.join(' + ')} tại ${noiSao.tenChi}, cung ${c.ten}${k.sao.length > 1 ? ' (đồng cung)' : ''}`, k.nguon],
    };
  });
  return [...doan, ...ss.filter((s) => !daCo.has(s.ten)).map((s) => doanChinhTinh(s, noiSao, muon))];
}

/** Luận một cung (theo chi). */
export function luanCung(ls: LaSo, chi: number): LuanCung {
  const c = ls.cung[chi];
  const ct = CUNG_TRI_THUC[c.ten];
  const doan: Doan[] = [];
  let diem = 0;
  let muonTu: number | undefined;

  const chinh = chinhTinh(c);
  if (chinh.length) {
    doan.push(...doanChinhTinhTheoCung(chinh, c, c));
    for (const s of chinh) diem += diemSao(s);
  } else {
    muonTu = mod(chi + 6, 12);
    const xc = ls.cung[muonTu];
    doan.push({
      tieuDe: 'Vô chính diệu',
      noiDung: `Cung không có chính tinh nên mượn chính tinh cung xung chiếu (${xc.tenChi}: ${tenCacSao(chinhTinh(xc)) || 'cũng vô chính diệu'}) để luận; sức ảnh hưởng yếu hơn, việc của cung này hay phụ thuộc hoàn cảnh.`
        + (c.tuan || c.triet ? ' Có Tuần/Triệt án ngữ: nhiều sách cho là "vô chính diệu đắc Tuần Triệt" lại hoá hay.' : ''),
      tinhChat: 'trung',
      canCu: [`Cung ${c.tenChi} không có chính tinh`, 'sonchu.vn/nghien-cuu/chuong-15-vo-chinh-dieu.md'],
    });
    doan.push(...doanChinhTinhTheoCung(chinhTinh(xc), c, xc, true));
    for (const s of chinhTinh(xc)) diem += diemSao(s) / 2;
  }

  const saoKhac: string[] = [];
  const phu = c.sao.filter((s) => s.nhom !== 'chinh-tinh');
  // thứ tự: Tứ Hoá, cát, hung, còn lại
  const thuTu = (s: Sao) => (s.nhom === 'tu-hoa' ? 0 : traSao(s.ten)?.tinhChat === 'cat' ? 1 : traSao(s.ten)?.tinhChat === 'hung' ? 2 : 3);
  for (const s of [...phu].sort((a, b) => thuTu(a) - thuTu(b))) {
    const d = doanPhuTinh(s, c);
    if (d) { doan.push(d); diem += diemSao(s); } else saoKhac.push(s.ten);
  }

  if (c.tuan || c.triet) {
    const ten = [c.tuan && 'Tuần', c.triet && 'Triệt'].filter(Boolean).join(' và ');
    doan.push({
      tieuDe: `${ten} án ngữ`,
      noiDung: `${ten} làm sao tốt trong cung kém đi và sao xấu bớt hại; việc của cung này hay có "sự bất thường", chậm hoặc trắc trở lúc đầu.`
        + (c.triet && c.tuan ? ' Thường nói Triệt nặng ở tuổi trẻ, Tuần rõ hơn về sau.' : c.triet ? ' Thường nói Triệt ảnh hưởng mạnh ở tuổi trẻ (trước khoảng 30 tuổi).' : ' Thường nói Tuần ảnh hưởng rõ hơn về sau (sau khoảng 30 tuổi).'),
      tinhChat: 'trung',
      canCu: [`${ten} tại ${c.tenChi}`, 'sonchu.vn/nghien-cuu/chuong-12-tuan-va-tiet.md'],
    });
  }

  return { chi, ten: c.ten, tenChi: c.tenChi, laThan: c.laThan, chu: ct?.chu ?? '', muonTu, doan, diem: Math.round(diem * 10) / 10, xuHuong: xuHuong(diem), saoKhac };
}

// ───────────────────────────── Cách cục ─────────────────────────────

type BoNhan = (ls: LaSo) => string | null; // trả căn cứ nếu thành cách

const menhC = (ls: LaSo) => ls.cung[ls.menh];
const chiMenh = (ls: LaSo, ...chi: string[]) => chi.includes(menhC(ls).tenChi);
const menhCo = (ls: LaSo, ...ten: string[]) => ten.every((t) => coSao(menhC(ls), t));
const tp = (ls: LaSo) => tamPhuongTuChinh(ls.menh);
const tpKhongMenh = (ls: LaSo) => tp(ls).slice(1);

export const NHAN_DIEN: Record<string, BoNhan> = {
  'tu-phu-dong-cung': (ls) => (menhCo(ls, 'Tử Vi', 'Thiên Phủ') ? `Tử Vi, Thiên Phủ cùng ở Mệnh (${menhC(ls).tenChi})` : null),
  'phu-tuong-trieu-vien': (ls) => {
    const a = viTri(ls, 'Thiên Phủ'), b = viTri(ls, 'Thiên Tướng');
    return a !== b && tpKhongMenh(ls).includes(a) && tpKhongMenh(ls).includes(b) ? `Thiên Phủ ở ${ls.cung[a].ten}, Thiên Tướng ở ${ls.cung[b].ten} chiếu Mệnh` : null;
  },
  'tu-phu-trieu-vien': (ls) => {
    const a = viTri(ls, 'Tử Vi'), b = viTri(ls, 'Thiên Phủ');
    return a !== b && tpKhongMenh(ls).includes(a) && tpKhongMenh(ls).includes(b) ? `Tử Vi ở ${ls.cung[a].ten}, Thiên Phủ ở ${ls.cung[b].ten} chiếu Mệnh` : null;
  },
  'minh-chau-xuat-hai': (ls) => (chiMenh(ls, 'Mùi') && !chinhTinh(menhC(ls)).length && ls.cung[viTri(ls, 'Thái Dương')].tenChi === 'Mão' && ls.cung[viTri(ls, 'Thái Âm')].tenChi === 'Hợi'
    ? 'Mệnh Mùi vô chính diệu, Thái Dương Mão, Thái Âm Hợi' : null),
  'nhat-nguyet-tinh-minh': (ls) => {
    const a = viTri(ls, 'Thái Dương'), b = viTri(ls, 'Thái Âm');
    const sang = (i: number, t: string) => ['M', 'V'].includes(ls.cung[i].sao.find((s) => s.ten === t)!.dacTinh ?? '');
    return a !== b && tp(ls).includes(a) && tp(ls).includes(b) && sang(a, 'Thái Dương') && sang(b, 'Thái Âm')
      ? `Thái Dương (${ls.cung[a].tenChi}) và Thái Âm (${ls.cung[b].tenChi}) miếu/vượng cùng hội Mệnh` : null;
  },
  'nhat-chieu-loi-mon': (ls) => (chiMenh(ls, 'Mão') && menhCo(ls, 'Thái Dương') ? 'Thái Dương thủ Mệnh tại Mão' : null),
  'nguyet-lang-thien-mon': (ls) => (chiMenh(ls, 'Hợi') && menhCo(ls, 'Thái Âm') ? 'Thái Âm thủ Mệnh tại Hợi' : null),
  'cu-co-dong-lam': (ls) => (chiMenh(ls, 'Mão', 'Dậu') && menhCo(ls, 'Cự Môn', 'Thiên Cơ') ? `Cự Môn, Thiên Cơ thủ Mệnh tại ${menhC(ls).tenChi}` : null),
  'co-nguyet-dong-luong': (ls) => {
    const BO = ['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'];
    const cs = tp(ls).flatMap((i) => chinhTinh(ls.cung[i]).map((s) => s.ten));
    const co = BO.filter((t) => cs.includes(t));
    return cs.length && cs.every((t) => BO.includes(t)) && co.length >= 3 ? `Tam phương tứ chính chỉ có ${co.join(', ')}` : null;
  },
  'thach-trung-an-ngoc': (ls) => (chiMenh(ls, 'Tý', 'Ngọ') && menhCo(ls, 'Cự Môn') ? `Cự Môn thủ Mệnh tại ${menhC(ls).tenChi}` : null),
  'nhat-le-trung-thien': (ls) => (chiMenh(ls, 'Ngọ') && menhCo(ls, 'Thái Dương') ? 'Thái Dương thủ Mệnh tại Ngọ' : null),
  'cu-nhat-dong-cung': (ls) => (chiMenh(ls, 'Dần', 'Thân') && menhCo(ls, 'Cự Môn', 'Thái Dương') ? `Cự Môn, Thái Dương thủ Mệnh tại ${menhC(ls).tenChi}` : null),
  'nguyet-sinh-thuong-hai': (ls) => (chiMenh(ls, 'Tý') && menhCo(ls, 'Thiên Đồng', 'Thái Âm') ? 'Thiên Đồng, Thái Âm thủ Mệnh tại Tý' : null),
  'nhat-nguyet-chieu-bich': (ls) => {
    const dt = cungChuc(ls, 'Điền Trạch');
    return ['Sửu', 'Mùi'].includes(dt.tenChi) && coSao(dt, 'Thái Dương') && coSao(dt, 'Thái Âm') ? `Thái Dương, Thái Âm ở Điền Trạch tại ${dt.tenChi}` : null;
  },
  'tham-vu-dong-hanh': (ls) => (chiMenh(ls, 'Sửu', 'Mùi') && menhCo(ls, 'Vũ Khúc', 'Tham Lang') ? `Vũ Khúc, Tham Lang thủ Mệnh tại ${menhC(ls).tenChi}` : null),
  'nhat-nguyet-giap-menh': (ls) => {
    if (!giap(ls, ls.menh, 'Thái Dương', 'Thái Âm')) return null;
    const ham = ['Thái Dương', 'Thái Âm'].some((t) => ls.cung[viTri(ls, t)].sao.find((s) => s.ten === t)!.dacTinh === 'H');
    return ham ? null : 'Thái Dương, Thái Âm (không hãm) ở hai cung kẹp Mệnh';
  },
  'anh-tinh-nhap-mieu': (ls) => (chiMenh(ls, 'Tý', 'Ngọ') && menhCo(ls, 'Phá Quân') ? `Phá Quân thủ Mệnh tại ${menhC(ls).tenChi}` : null),
  'that-sat-trieu-dau': (ls) => (chiMenh(ls, 'Tý', 'Ngọ', 'Dần', 'Thân') && menhCo(ls, 'Thất Sát') ? `Thất Sát thủ Mệnh tại ${menhC(ls).tenChi}` : null),
  'ma-dau-doi-kiem': (ls) => (chiMenh(ls, 'Ngọ') && menhCo(ls, 'Kình Dương') ? 'Kình Dương thủ Mệnh tại Ngọ' : null),
  'tam-ky-gia-hoi': (ls) => {
    const o = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa'].map((h) => viTri(ls, h));
    return o.every((i) => tp(ls).includes(i)) ? `Hóa Lộc, Quyền, Khoa ở ${o.map((i) => ls.cung[i].ten).join(', ')}` : null;
  },
  'hung-tu-trieu-vien': (ls) => (chiMenh(ls, 'Thân', 'Mùi') && menhCo(ls, 'Liêm Trinh') && !coSatTinh(menhC(ls)) ? `Liêm Trinh thủ Mệnh tại ${menhC(ls).tenChi}, không sát tinh đồng cung` : null),
  'loc-hop-uyen-uong': (ls) => {
    for (const ten of ['Mệnh', 'Tài Bạch']) { const c = cungChuc(ls, ten); if (coSao(c, 'Lộc Tồn') && coSao(c, 'Hóa Lộc')) return `Lộc Tồn, Hóa Lộc cùng ở ${ten}`; }
    return null;
  },
  'song-loc-trieu-vien': (ls) => {
    const m = menhC(ls), t = cungChuc(ls, 'Tài Bạch');
    return (coSao(m, 'Lộc Tồn') && coSao(t, 'Hóa Lộc')) || (coSao(m, 'Hóa Lộc') && coSao(t, 'Lộc Tồn')) ? 'Lộc Tồn và Hóa Lộc chia ở Mệnh và Tài Bạch' : null;
  },
  'loc-ma-giao-tri': (ls) => {
    const ma = viTri(ls, 'Thiên Mã');
    for (const ten of ['Mệnh', 'Tài Bạch']) {
      const c = cungChuc(ls, ten);
      if ((coSao(c, 'Lộc Tồn') || coSao(c, 'Hóa Lộc')) && tamPhuongTuChinh(c.chi).slice(1).includes(ma)) return `Lộc ở ${ten}, Thiên Mã ở ${ls.cung[ma].ten} chiếu về`;
    }
    return null;
  },
  'ta-huu-dong-cung': (ls) => (chiMenh(ls, 'Sửu', 'Mùi') && menhCo(ls, 'Tả Phù', 'Hữu Bật') ? `Tả Phù, Hữu Bật cùng ở Mệnh tại ${menhC(ls).tenChi}` : null),
  'toa-quy-huong-quy': (ls) => {
    const m = menhC(ls), d = cungChuc(ls, 'Thiên Di');
    return (coSao(m, 'Thiên Khôi') && coSao(d, 'Thiên Việt')) || (coSao(m, 'Thiên Việt') && coSao(d, 'Thiên Khôi')) ? 'Khôi, Việt chia ở Mệnh và Thiên Di' : null;
  },
  'van-que-van-hoa': (ls) => (chiMenh(ls, 'Sửu', 'Mùi') && menhCo(ls, 'Văn Xương', 'Văn Khúc') ? `Văn Xương, Văn Khúc cùng ở Mệnh tại ${menhC(ls).tenChi}` : null),
  'menh-vo-chinh-dieu': (ls) => (chinhTinh(menhC(ls)).length ? null : `Cung Mệnh (${menhC(ls).tenChi}) không có chính tinh`),
  'ta-huu-giap-menh': (ls) => (giap(ls, ls.menh, 'Tả Phù', 'Hữu Bật') ? 'Tả Phù, Hữu Bật ở hai cung kẹp Mệnh' : null),
  'xuong-khuc-giap-menh': (ls) => (giap(ls, ls.menh, 'Văn Xương', 'Văn Khúc') ? 'Văn Xương, Văn Khúc ở hai cung kẹp Mệnh' : null),
  'kinh-da-giap-menh': (ls) => (giap(ls, ls.menh, 'Kình Dương', 'Đà La') ? 'Kình Dương, Đà La ở hai cung kẹp Mệnh' : null),
  'khong-kiep-giap-menh': (ls) => (giap(ls, ls.menh, 'Địa Không', 'Địa Kiếp') ? 'Địa Không, Địa Kiếp ở hai cung kẹp Mệnh' : null),
  'hoa-linh-giap-menh': (ls) => (giap(ls, ls.menh, 'Hỏa Tinh', 'Linh Tinh') ? 'Hỏa Tinh, Linh Tinh ở hai cung kẹp Mệnh' : null),
};

export function nhanDienCachCuc(ls: LaSo): KetQuaCachCuc[] {
  const kq: KetQuaCachCuc[] = [];
  for (const cach of CACH_CUC) {
    const canCu = NHAN_DIEN[cach.id]?.(ls);
    if (canCu) kq.push({ cach, canCu });
  }
  return kq;
}

/** Bộ sao của Mệnh (theo chính tinh thủ Mệnh, hoặc cung xung chiếu nếu vô chính diệu). */
export function boSaoMenh(ls: LaSo): BoSao | undefined {
  const c = chinhTinh(menhC(ls)).length ? menhC(ls) : ls.cung[mod(ls.menh + 6, 12)];
  const ten = chinhTinh(c).map((s) => s.ten);
  if (ten.includes('Cự Môn') && ten.includes('Thái Dương')) return BO_SAO.find((b) => b.id === 'cu-nhat');
  return BO_SAO.find((b) => ten.some((t) => b.sao.includes(t)) && b.id !== 'cu-nhat') ?? BO_SAO.find((b) => ten.some((t) => b.sao.includes(t)));
}

// ───────────────────────────── Tổng quan ─────────────────────────────

const Y_MENH_CUC: Record<string, { y: string; tc: TinhChat }> = {
  'Mệnh Cục bình hoà': { y: 'Hành của bản Mệnh và Cục giống nhau: cân bằng, thuận.', tc: 'cat' },
  'Cục sinh Mệnh': { y: 'Cục sinh Mệnh: được hỗ trợ, thuận. (Các sách khác nhau về việc Cục sinh Mệnh hay Mệnh sinh Cục tốt hơn.)', tc: 'cat' },
  'Mệnh sinh Cục': { y: 'Mệnh sinh Cục: tương sinh, nhìn chung thuận; có sách cho là bản thân phải bỏ nhiều công sức.', tc: 'cat' },
  'Cục khắc Mệnh': { y: 'Cục khắc Mệnh: là yếu tố giảm, lá số dù tốt cũng kém đi một phần; thường phải cố gắng nhiều hơn.', tc: 'hung' },
  'Mệnh khắc Cục': { y: 'Mệnh khắc Cục: là yếu tố giảm, thường vất vả hơn để đạt điều mình muốn.', tc: 'hung' },
};

function tongQuan(ls: LaSo): Doan[] {
  const m = luanCung(ls, ls.menh);
  const d: Doan[] = [];
  const chinh = chinhTinh(menhC(ls));
  d.push({
    tieuDe: 'Cung Mệnh',
    noiDung: chinh.length
      ? `Mệnh tại ${menhC(ls).tenChi} có ${chinh.map((s) => `${s.ten}${s.dacTinh ? ` (${TEN_MUC[s.dacTinh]})` : ''}`).join(', ')}. Nét chính: ${chinh.map((s) => CHINH_TINH[s.ten].tuKhoa.join(', ')).join('; ')}. Xu hướng chung: ${TEN_XU_HUONG[m.xuHuong].toLowerCase()}.`
      : `Mệnh tại ${menhC(ls).tenChi} vô chính diệu, mượn chính tinh cung Thiên Di để luận. Xu hướng chung: ${TEN_XU_HUONG[m.xuHuong].toLowerCase()}.`,
    tinhChat: m.xuHuong === 'thuan' ? 'cat' : m.xuHuong === 'tro-ngai' ? 'hung' : 'trung',
    canCu: [`Điểm thô cung Mệnh ${m.diem} (chính tinh sáng +2, hãm −2; cát tinh +1, sát tinh −1…)`],
  });
  const tpc = tamPhuongTuChinh(ls.menh).slice(1).map((i) => ls.cung[i]);
  d.push({
    tieuDe: 'Tam phương tứ chính',
    noiDung: tpc.map((c) => `${c.ten}: ${tenCacSao(chinhTinh(c)) || 'vô chính diệu'}`).join(' · ') + '. Mệnh luôn được xem cùng ba cung này.',
    tinhChat: 'trung',
    canCu: ['Tài Bạch, Quan Lộc (tam hợp) và Thiên Di (xung chiếu) của cung Mệnh'],
  });
  const mc = Y_MENH_CUC[ls.quanHeMenhCuc];
  if (mc) d.push({ tieuDe: `${ls.banMenh.ten} – ${ls.cuc.ten}`, noiDung: mc.y, tinhChat: mc.tc, canCu: [`Bản mệnh ${ls.banMenh.hanh}, ${ls.cuc.ten}`, NGUON_NGUYEN_TAC] });
  d.push({
    tieuDe: ls.amDuongLy,
    noiDung: ls.amDuongLy === 'Âm dương thuận lý' ? 'Âm dương của tuổi và của cung Mệnh hợp nhau: là yếu tố thuận.' : 'Âm dương của tuổi và của cung Mệnh nghịch nhau: là yếu tố giảm nhẹ.',
    tinhChat: ls.amDuongLy === 'Âm dương thuận lý' ? 'cat' : 'trung',
    canCu: [`${ls.amDuong}, Mệnh tại ${menhC(ls).tenChi}`, NGUON_NGUYEN_TAC],
  });
  const than = ls.cung[ls.than];
  d.push({
    tieuDe: `Thân cư ${ls.thanCu}`,
    noiDung: `${THAN_TRI_THUC} Thân ở cung ${ls.thanCu} nên về sau ${CUNG_TRI_THUC[ls.thanCu]?.chu ?? ''} là phần được chú tâm nhiều.`,
    tinhChat: 'trung',
    canCu: [`Cung an Thân tại ${than.tenChi}`],
  });
  return d;
}

// ───────────────────────────── Vận hạn ─────────────────────────────

const HOA_LUU: Record<string, string> = {
  'Hóa Lộc': 'thuận lợi hơn, dễ có lợi', 'Hóa Quyền': 'mình chủ động, có tiếng nói hơn',
  'Hóa Khoa': 'dễ được giúp, có tiếng tốt', 'Hóa Kỵ': 'dễ vướng mắc, hiểu lầm, phải bỏ nhiều công hơn',
};
const SAO_LUU_XAU = ['L.Kình Dương', 'L.Đà La', 'L.Tang Môn', 'L.Bạch Hổ', 'L.Thiên Khốc', 'L.Thiên Hư'];

export function luanVan(ls: LaSo, namXem: number): LuanVan {
  const ln = luuNien(ls, namXem);
  const doan: Doan[] = [];
  const dv = ln.daiVan >= 0 ? ls.cung[ln.daiVan] : undefined;
  let daiVan: LuanVan['daiVan'];
  if (dv) {
    const lc = luanCung(ls, dv.chi);
    daiVan = { chi: dv.chi, ten: dv.ten, tu: dv.daiVan.tu, den: dv.daiVan.den, xuHuong: lc.xuHuong };
    doan.push({
      tieuDe: `Đại vận ${dv.daiVan.tu}–${dv.daiVan.den} tuổi tại cung ${dv.ten}`,
      noiDung: `Mười năm này chịu ảnh hưởng của cung ${dv.ten} (${tenCacSao(chinhTinh(dv)) || 'vô chính diệu'}): ${TEN_XU_HUONG[lc.xuHuong].toLowerCase()}. Việc về ${CUNG_TRI_THUC[dv.ten]?.chu ?? ''} nổi bật hơn.`,
      tinhChat: lc.xuHuong === 'thuan' ? 'cat' : lc.xuHuong === 'tro-ngai' ? 'hung' : 'trung',
      canCu: [`Tuổi âm ${ln.tuoi} nằm trong đại vận ${dv.daiVan.tu}–${dv.daiVan.den} tại ${dv.tenChi}`, `Điểm thô cung ${lc.diem}`],
    });
  }
  const tv = ls.cung[ln.tieuVan];
  doan.push({
    tieuDe: `Tiểu vận năm ${ln.tenNam} tại cung ${tv.ten}`,
    noiDung: `Trong năm, việc về ${CUNG_TRI_THUC[tv.ten]?.chu ?? tv.ten} được chú ý nhiều.`,
    tinhChat: 'trung',
    canCu: [`Tiểu vận năm ${ln.tenNam} đi qua cung ${tv.tenChi}`],
  });
  if (ln.luuThaiTue === ls.chiNam) {
    doan.push({ tieuDe: 'Năm tuổi', noiDung: 'Năm nay trùng chi năm sinh: thường nên thận trọng, giữ sức khoẻ và tránh quyết định vội.', tinhChat: 'trung', canCu: [`Chi năm ${ln.tenNam} trùng chi năm sinh ${ls.tenNam}`] });
  }
  for (const s of ln.sao.filter((x) => x.ten.startsWith('L.Hóa ') && x.chi >= 0)) {
    const c = ls.cung[s.chi];
    const ten = s.ten.slice(2);
    doan.push({
      tieuDe: `${ten} lưu vào cung ${c.ten}`,
      noiDung: `Năm nay, chuyện ${CUNG_TRI_THUC[c.ten]?.chu ?? c.ten}: ${HOA_LUU[ten]}.`,
      tinhChat: ten === 'Hóa Kỵ' ? 'hung' : 'cat',
      canCu: [`${s.ten} (theo can năm ${ln.tenNam}) tại ${c.tenChi}`],
    });
  }
  const xau = ln.sao.filter((s) => SAO_LUU_XAU.includes(s.ten) && (s.chi === ls.menh || s.chi === ln.tieuVan));
  if (xau.length) {
    doan.push({
      tieuDe: 'Sao lưu cần để ý',
      noiDung: `${xau.map((s) => s.ten).join(', ')} rơi vào ${[...new Set(xau.map((s) => (s.chi === ls.menh ? 'cung Mệnh' : 'cung tiểu vận')))].join(' và ')}: năm có thể nhiều việc gấp, buồn phiền hoặc va chạm; nên cẩn trọng, giữ hoà khí.`,
      tinhChat: 'hung',
      canCu: xau.map((s) => `${s.ten} tại ${ls.cung[s.chi].tenChi}`),
    });
  }
  doan.push({
    tieuDe: 'Cách đọc hạn tháng',
    noiDung: 'Hạn năm là chính, hạn tháng chỉ thêm bớt: năm tốt mà tháng xấu thì không đáng lo; năm xấu mà tháng tốt thì phần tốt cũng giảm.',
    tinhChat: 'trung',
    canCu: [NGUON_NAM_THANG],
  });
  return { nam: ln.nam, tenNam: ln.tenNam, tuoi: ln.tuoi, daiVan, tieuVan: { chi: tv.chi, ten: tv.ten }, doan, thang: luanThang(ls, namXem) };
}

// ───────────────────────────── Hạn tháng ─────────────────────────────

const NGUON_LUU_NGUYET = 'sonchu.vn/nghien-cuu/tu-vi-dau-so-menh-van-phan-tich.md';
const NGUON_NAM_THANG = 'sonchu.vn/nghien-cuu/luan-doan-van-han-trong-la-so-tu-vi.md';

/**
 * Cung tháng Giêng của năm xem (lưu Đẩu Quân): từ cung lưu niên (chi năm xem) đếm nghịch đến tháng sinh,
 * rồi từ đó kể là giờ Tý đếm thuận đến giờ sinh. Tháng sau đi thuận từng cung.
 */
export const cungThangGieng = (ls: LaSo, namXem: number) => mod(canChiNam(namXem).chi - (ls.thangTinh - 1) + ls.dauVao.chiGio, 12);

const LOI_SAO_LUU: Record<string, string> = {
  'L.Hóa Lộc': 'có Hoá Lộc lưu: dễ có lợi, việc trôi chảy hơn',
  'L.Hóa Quyền': 'có Hoá Quyền lưu: mình chủ động, có tiếng nói',
  'L.Hóa Khoa': 'có Hoá Khoa lưu: dễ được giúp, giữ được tiếng tốt',
  'L.Hóa Kỵ': 'có Hoá Kỵ lưu: dễ vướng mắc, hiểu lầm; nên làm chậm mà chắc',
  'L.Lộc Tồn': 'có Lộc Tồn lưu: tiền bạc ổn định hơn',
  'L.Thiên Mã': 'có Thiên Mã lưu: hay đi lại, thay đổi',
};
const DIEM_SAO_LUU: Record<string, number> = { 'L.Hóa Lộc': 1.5, 'L.Hóa Quyền': 1, 'L.Hóa Khoa': 1, 'L.Lộc Tồn': 1, 'L.Hóa Kỵ': -2 };

/** Luận 12 tháng âm của năm xem: cung tháng, xu hướng cung, sao lưu năm rơi vào cung đó. */
export function luanThang(ls: LaSo, namXem: number): LuanThang[] {
  const ln = luuNien(ls, namXem);
  const gieng = cungThangGieng(ls, namXem);
  const canGieng = (canChiNam(namXem).can * 2 + 2) % 10; // Ngũ Hổ độn: Giáp/Kỷ khởi Bính Dần…
  return Array.from({ length: 12 }, (_, i) => {
    const chi = mod(gieng + i, 12);
    const c = ls.cung[chi];
    const lc = luanCung(ls, chi);
    const luu = ln.sao.filter((s) => s.chi === chi && (LOI_SAO_LUU[s.ten] || SAO_LUU_XAU.includes(s.ten)));
    let diem = lc.diem / 2;
    for (const s of luu) diem += DIEM_SAO_LUU[s.ten] ?? (SAO_LUU_XAU.includes(s.ten) ? -1 : 0);
    diem = Math.round(diem * 10) / 10;
    const xh = xuHuong(diem);
    const ct = chinhTinh(c);
    const xau = luu.filter((s) => SAO_LUU_XAU.includes(s.ten)).map((s) => s.ten);
    const y = [
      `Hạn tháng ở cung ${c.ten} (${ct.length ? tenCacSao(ct) : 'vô chính diệu'}): việc về ${CUNG_TRI_THUC[c.ten]?.chu ?? c.ten} nổi lên.`,
      ...luu.filter((s) => LOI_SAO_LUU[s.ten]).map((s) => LOI_SAO_LUU[s.ten][0].toUpperCase() + LOI_SAO_LUU[s.ten].slice(1) + '.'),
      xau.length ? `Gặp ${xau.join(', ')}: dễ có việc gấp, buồn phiền hoặc va chạm; nên giữ hoà khí.` : '',
    ].filter(Boolean).join(' ');
    return {
      thang: i + 1,
      canChi: `${CAN[(canGieng + i) % 10]} ${CHI[(2 + i) % 12]}`,
      chi, tenChi: c.tenChi, cung: c.ten, xuHuong: xh, diem, noiDung: y,
      canCu: [
        i === 0 ? `Tháng Giêng (lưu Đẩu Quân) tại ${c.tenChi}: từ cung năm ${ln.tenNam} đếm nghịch tháng sinh, thuận giờ sinh` : `Tháng ${i + 1}: thuận ${i} cung từ tháng Giêng`,
        `Cung ${c.ten}: ${TEN_XU_HUONG[lc.xuHuong].toLowerCase()} (điểm thô ${lc.diem})`,
        ...luu.map((s) => `${s.ten} (năm ${ln.tenNam}) tại ${c.tenChi}`),
        NGUON_LUU_NGUYET,
      ],
    };
  });
}

// ───────────────────────────── Tổng hợp ─────────────────────────────

/** Luận giải toàn bộ lá số; `namXem` (năm âm) để thêm phần vận hạn. */
export function luanGiai(ls: LaSo, namXem?: number): LuanGiai {
  const cung = Array.from({ length: 12 }, (_, i) => luanCung(ls, mod(ls.menh + i, 12)));
  return {
    tongQuan: tongQuan(ls),
    boSao: boSaoMenh(ls),
    cachCuc: nhanDienCachCuc(ls),
    cung,
    van: namXem ? luanVan(ls, namXem) : undefined,
  };
}

/** Xuất văn bản (Markdown) để in, chép hoặc gửi kèm. */
export function inVanBan(ls: LaSo, lg: LuanGiai): string {
  const dong: string[] = [];
  const doan = (d: Doan) => `- **${d.tieuDe}**: ${d.noiDung}`;
  dong.push(`# Luận giải lá số${ls.dauVao.hoTen ? ` – ${ls.dauVao.hoTen}` : ''}`, '', `${ls.amDuong} · năm ${ls.tenNam} · ${ls.banMenh.ten} · ${ls.cuc.ten}`, '');
  dong.push('## Tổng quan', ...lg.tongQuan.map(doan));
  if (lg.boSao) dong.push(`- **Bộ sao ${lg.boSao.ten}**: ${lg.boSao.y}`);
  if (lg.cachCuc.length) dong.push('', '## Cách cục', ...lg.cachCuc.map((k) => `- **${k.cach.ten}** (${k.canCu}): ${k.cach.y}`));
  if (lg.van) dong.push('', `## Vận hạn năm ${lg.van.tenNam} (${lg.van.tuoi} tuổi)`, ...lg.van.doan.map(doan));
  if (lg.van?.thang.length) {
    dong.push('', `### Hạn từng tháng (âm lịch) năm ${lg.van.tenNam}`, '', '| Tháng | Cung | Xu hướng | Ghi chú |', '|---|---|---|---|');
    for (const t of lg.van.thang) dong.push(`| ${t.thang} (${t.canChi}) | ${t.cung} (${t.tenChi}) | ${TEN_XU_HUONG[t.xuHuong]} | ${t.noiDung.replace(/\|/g, '/')} |`);
  }
  for (const c of lg.cung) {
    dong.push('', `## Cung ${c.ten}${c.laThan ? ' (Thân)' : ''} – ${c.tenChi}: ${TEN_XU_HUONG[c.xuHuong].toLowerCase()}`, `_${c.chu}_`, ...c.doan.map(doan));
    if (c.saoKhac.length) dong.push(`- Sao khác: ${c.saoKhac.join(', ')}`);
  }
  dong.push('', '---', 'Luận giải tự động theo quy tắc Tử Vi phổ thông, chỉ để tham khảo; không thay thế lời khuyên chuyên môn hay quyết định của bạn.');
  return dong.join('\n');
}
