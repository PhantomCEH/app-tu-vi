// tv-lich — Âm lịch Việt Nam, can chi, tiết khí, nạp âm, giờ sinh chuẩn hoá.
// TypeScript thuần, không phụ thuộc ngoài; chạy trên trình duyệt và Node ≥ 22.6 (type stripping).
//
// Thuật toán đổi âm/dương lịch: Hồ Ngọc Đức (https://www.informatik.uni-leipzig.de/~duc/amlich/),
// dựa trên "Astronomical Algorithms" (Jean Meeus). Giữ ghi công khi dùng lại.

// ───────────────────────────── Hằng số ─────────────────────────────

export const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'] as const;
export const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'] as const;
export const HANH = ['Kim', 'Mộc', 'Thủy', 'Hỏa', 'Thổ'] as const;
export type Hanh = (typeof HANH)[number];

/** Hành của 12 địa chi (Tý Thủy, Sửu Thổ, Dần Mộc…). */
export const HANH_CHI: readonly Hanh[] = ['Thủy', 'Thổ', 'Mộc', 'Mộc', 'Thổ', 'Hỏa', 'Hỏa', 'Thổ', 'Kim', 'Kim', 'Thổ', 'Thủy'];
/** Hành của 10 thiên can. */
export const HANH_CAN: readonly Hanh[] = ['Mộc', 'Mộc', 'Hỏa', 'Hỏa', 'Thổ', 'Thổ', 'Kim', 'Kim', 'Thủy', 'Thủy'];

/** 24 tiết khí, chỉ số 0 = Xuân Phân (kinh độ mặt trời 0°), mỗi tiết 15°. */
export const TIET_KHI = [
  'Xuân Phân', 'Thanh Minh', 'Cốc Vũ', 'Lập Hạ', 'Tiểu Mãn', 'Mang Chủng',
  'Hạ Chí', 'Tiểu Thử', 'Đại Thử', 'Lập Thu', 'Xử Thử', 'Bạch Lộ',
  'Thu Phân', 'Hàn Lộ', 'Sương Giáng', 'Lập Đông', 'Tiểu Tuyết', 'Đại Tuyết',
  'Đông Chí', 'Tiểu Hàn', 'Đại Hàn', 'Lập Xuân', 'Vũ Thủy', 'Kinh Trập',
] as const;

export type NgayDuong = { nam: number; thang: number; ngay: number };
export type NgayAm = { nam: number; thang: number; ngay: number; nhuan: boolean };
export type CanChi = { can: number; chi: number; ten: string };

const PI = Math.PI;
const INT = Math.floor;
export const mod = (a: number, n: number) => ((a % n) + n) % n;

// ──────────────────────── Ngày Julius ────────────────────────

/** Số ngày Julius (JDN) của một ngày dương lịch (lịch Gregory từ 15/10/1582, Julius trước đó). */
export function jdTuNgay(ngay: number, thang: number, nam: number): number {
  const a = INT((14 - thang) / 12);
  const y = nam + 4800 - a;
  const m = thang + 12 * a - 3;
  let jd = ngay + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - INT(y / 100) + INT(y / 400) - 32045;
  if (jd < 2299161) jd = ngay + INT((153 * m + 2) / 5) + 365 * y + INT(y / 4) - 32083;
  return jd;
}

export function ngayTuJd(jd: number): NgayDuong {
  let b: number, c: number;
  if (jd > 2299160) {
    const a = jd + 32044;
    b = INT((4 * a + 3) / 146097);
    c = a - INT((b * 146097) / 4);
  } else {
    b = 0;
    c = jd + 32082;
  }
  const d = INT((4 * c + 3) / 1461);
  const e = c - INT((1461 * d) / 4);
  const m = INT((5 * e + 2) / 153);
  return {
    ngay: e - INT((153 * m + 2) / 5) + 1,
    thang: m + 3 - 12 * INT(m / 10),
    nam: b * 100 + d - 4800 + INT(m / 10),
  };
}

/** Thứ trong tuần: 0 = Chủ nhật … 6 = Thứ bảy. */
export const thuTrongTuan = (d: NgayDuong) => mod(jdTuNgay(d.ngay, d.thang, d.nam) + 1, 7);

// ──────────────────────── Thiên văn ────────────────────────

/** Thời điểm (JD, giờ UT) sóc thứ k tính từ 1/1/1900. */
function soc(k: number): number {
  const T = k / 1236.85, T2 = T * T, T3 = T2 * T, dr = PI / 180;
  let jd1 = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3;
  jd1 += 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * dr);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3;
  const Mpr = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3;
  const F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  let C1 = (0.1734 - 0.000393 * T) * Math.sin(M * dr) + 0.0021 * Math.sin(2 * dr * M);
  C1 = C1 - 0.4068 * Math.sin(Mpr * dr) + 0.0161 * Math.sin(dr * 2 * Mpr);
  C1 = C1 - 0.0004 * Math.sin(dr * 3 * Mpr);
  C1 = C1 + 0.0104 * Math.sin(dr * 2 * F) - 0.0051 * Math.sin(dr * (M + Mpr));
  C1 = C1 - 0.0074 * Math.sin(dr * (M - Mpr)) + 0.0004 * Math.sin(dr * (2 * F + M));
  C1 = C1 - 0.0004 * Math.sin(dr * (2 * F - M)) - 0.0006 * Math.sin(dr * (2 * F + Mpr));
  C1 = C1 + 0.0010 * Math.sin(dr * (2 * F - Mpr)) + 0.0005 * Math.sin(dr * (2 * Mpr + M));
  const deltat = T < -11
    ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3
    : -0.000278 + 0.000265 * T + 0.000262 * T2;
  return jd1 + C1 - deltat;
}

/** Kinh độ hoàng đạo mặt trời (radian, 0..2π) tại thời điểm JD (UT). */
export function kinhDoMatTroi(jdn: number): number {
  const T = (jdn - 2451545.0) / 36525, T2 = T * T, dr = PI / 180;
  const M = 357.52910 + 35999.05030 * T - 0.0001559 * T2 - 0.00000048 * T * T2;
  const L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  let DL = (1.914600 - 0.004817 * T - 0.000014 * T2) * Math.sin(dr * M);
  DL += (0.019993 - 0.000101 * T) * Math.sin(dr * 2 * M) + 0.000290 * Math.sin(dr * 3 * M);
  let L = (L0 + DL) * dr;
  L -= PI * 2 * INT(L / (PI * 2));
  return L;
}

const ngaySoc = (k: number, tz: number) => INT(soc(k) + 0.5 + tz / 24);
/** Cung hoàng đạo (0..11, mỗi cung 30°) của mặt trời lúc 0h ngày `jd` theo giờ địa phương. */
const cungMatTroi = (jd: number, tz: number) => INT((kinhDoMatTroi(jd - 0.5 - tz / 24) / PI) * 6);

/** JDN ngày bắt đầu tháng 11 âm (tháng chứa Đông Chí) của năm dương `nam`. */
function thang11(nam: number, tz: number): number {
  const off = jdTuNgay(31, 12, nam) - 2415021;
  const k = INT(off / 29.530588853);
  let nm = ngaySoc(k, tz);
  if (cungMatTroi(nm, tz) >= 9) nm = ngaySoc(k - 1, tz);
  return nm;
}

/** Vị trí tháng nhuận (tính từ tháng 11) trong năm âm có 13 tháng. */
function viTriNhuan(a11: number, tz: number): number {
  const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0, i = 1;
  let arc = cungMatTroi(ngaySoc(k + i, tz), tz);
  do {
    last = arc;
    i++;
    arc = cungMatTroi(ngaySoc(k + i, tz), tz);
  } while (arc !== last && i < 14);
  return i - 1;
}

// ──────────────────────── Đổi lịch ────────────────────────

/**
 * Múi giờ dùng để TÍNH LỊCH âm (khác giờ pháp lý lúc sinh).
 * Lịch Việt Nam dùng UTC+7 từ 1968; trước đó (và lịch miền Nam tới 1975) theo UTC+8 như lịch Trung Hoa.
 * Mặc định: < 1968 → 8, còn lại → 7. Truyền `mien: 'nam'` để dùng +8 tới hết 1975.
 */
export function muiGioLichMacDinh(namDuong: number, mien: 'bac' | 'nam' = 'bac'): number {
  if (namDuong < 1968) return 8;
  if (mien === 'nam' && namDuong < 1976) return 8;
  return 7;
}

export function duongSangAm(d: NgayDuong, tz = 7): NgayAm {
  const dayNumber = jdTuNgay(d.ngay, d.thang, d.nam);
  const k = INT((dayNumber - 2415021.076998695) / 29.530588853);
  let monthStart = ngaySoc(k + 1, tz);
  if (monthStart > dayNumber) monthStart = ngaySoc(k, tz);
  let a11 = thang11(d.nam, tz);
  let b11 = a11;
  let lunarYear: number;
  if (a11 >= monthStart) {
    lunarYear = d.nam;
    a11 = thang11(d.nam - 1, tz);
  } else {
    lunarYear = d.nam + 1;
    b11 = thang11(d.nam + 1, tz);
  }
  const lunarDay = dayNumber - monthStart + 1;
  const diff = INT((monthStart - a11) / 29);
  let leap = false;
  let lunarMonth = diff + 11;
  if (b11 - a11 > 365) {
    const leapDiff = viTriNhuan(a11, tz);
    if (diff >= leapDiff) {
      lunarMonth = diff + 10;
      if (diff === leapDiff) leap = true;
    }
  }
  if (lunarMonth > 12) lunarMonth -= 12;
  if (lunarMonth >= 11 && diff < 4) lunarYear -= 1;
  return { nam: lunarYear, thang: lunarMonth, ngay: lunarDay, nhuan: leap };
}

/** Trả `null` nếu ngày âm không tồn tại (vd. đòi tháng nhuận ở năm không nhuận tháng đó). */
export function amSangDuong(a: NgayAm, tz = 7): NgayDuong | null {
  let a11: number, b11: number;
  if (a.thang < 11) {
    a11 = thang11(a.nam - 1, tz);
    b11 = thang11(a.nam, tz);
  } else {
    a11 = thang11(a.nam, tz);
    b11 = thang11(a.nam + 1, tz);
  }
  const k = INT(0.5 + (a11 - 2415021.076998695) / 29.530588853);
  let off = a.thang - 11;
  if (off < 0) off += 12;
  if (b11 - a11 > 365) {
    const leapOff = viTriNhuan(a11, tz);
    let leapMonth = leapOff - 2;
    if (leapMonth < 0) leapMonth += 12;
    if (a.nhuan && a.thang !== leapMonth) return null;
    if (a.nhuan || off >= leapOff) off += 1;
  } else if (a.nhuan) {
    return null;
  }
  const monthStart = ngaySoc(k + off, tz);
  const res = ngayTuJd(monthStart + a.ngay - 1);
  // chặn ngày 30 ở tháng thiếu
  const back = duongSangAm(res, tz);
  if (back.thang !== a.thang || back.ngay !== a.ngay || back.nhuan !== a.nhuan) return null;
  return res;
}

/** Tháng nhuận của năm âm (1..12) hoặc 0 nếu không nhuận. */
export function thangNhuanCuaNam(namAm: number, tz = 7): number {
  for (let m = 1; m <= 12; m++) if (amSangDuong({ nam: namAm, thang: m, ngay: 1, nhuan: true }, tz)) return m;
  return 0;
}

/** Số ngày của tháng âm (29 hoặc 30). */
export function soNgayThangAm(a: Omit<NgayAm, 'ngay'>, tz = 7): number {
  return amSangDuong({ ...a, ngay: 30 }, tz) ? 30 : 29;
}

// ──────────────────────── Can chi ────────────────────────

const tenCC = (can: number, chi: number) => `${CAN[can]} ${CHI[chi]}`;
export const canChi = (can: number, chi: number): CanChi => ({ can, chi, ten: tenCC(can, chi) });

/** Can chi năm ÂM lịch (đổi năm ở Tết, không phải Lập Xuân). */
export const canChiNam = (namAm: number) => canChi(mod(namAm + 6, 10), mod(namAm + 8, 12));
/** Can chi tháng âm (tháng nhuận dùng can chi của tháng chính trước nó). */
export const canChiThang = (namAm: number, thangAm: number) =>
  canChi(mod(namAm * 12 + thangAm + 3, 10), mod(thangAm + 1, 12));
/** Can chi ngày theo JDN. */
export const canChiNgayJd = (jd: number) => canChi(mod(jd + 9, 10), mod(jd + 1, 12));
export const canChiNgay = (d: NgayDuong) => canChiNgayJd(jdTuNgay(d.ngay, d.thang, d.nam));
/** Chi giờ từ giờ đồng hồ 0..23: 23h–0h59 = Tý (0), 1h–2h59 = Sửu (1)… */
export const chiGio = (gio: number) => mod(INT((gio + 1) / 2), 12);
/** Can chi giờ từ can ngày và chi giờ (ngũ thử độn). */
export const canChiGio = (canNgay: number, chi: number) => canChi(mod((canNgay % 5) * 2 + chi, 10), chi);

/** Vị trí 0..59 trong vòng lục thập hoa giáp. */
export const viTriLucThap = (can: number, chi: number) => mod(6 * can - 5 * chi, 60);

/** Giờ hoàng đạo theo chi ngày: trả mảng chi giờ (6 giờ tốt). */
export function gioHoangDao(chiNgay: number): number[] {
  // Khởi Thanh Long: Tý/Ngọ→Thân, Sửu/Mùi→Tuất, Dần/Thân→Tý, Mão/Dậu→Dần, Thìn/Tuất→Thìn, Tỵ/Hợi→Ngọ
  const khoi = mod(8 + (chiNgay % 6) * 2, 12);
  const tot = [0, 1, 4, 5, 7, 10]; // Thanh Long, Minh Đường, Kim Quỹ, Kim Đường(Bảo Quang), Ngọc Đường, Tư Mệnh
  return tot.map((i) => mod(khoi + i, 12)).sort((a, b) => a - b);
}

// ──────────────────────── Nạp âm ────────────────────────

const NAP_AM_HANH: readonly Hanh[] = [
  'Kim', 'Hỏa', 'Mộc', 'Thổ', 'Kim', 'Hỏa', 'Thủy', 'Thổ', 'Kim', 'Mộc',
  'Thủy', 'Thổ', 'Hỏa', 'Mộc', 'Thủy', 'Kim', 'Hỏa', 'Mộc', 'Thổ', 'Kim',
  'Hỏa', 'Thủy', 'Thổ', 'Kim', 'Mộc', 'Thủy', 'Thổ', 'Hỏa', 'Mộc', 'Thủy',
];
const NAP_AM_TEN = [
  'Hải Trung Kim', 'Lư Trung Hỏa', 'Đại Lâm Mộc', 'Lộ Bàng Thổ', 'Kiếm Phong Kim', 'Sơn Đầu Hỏa',
  'Giản Hạ Thủy', 'Thành Đầu Thổ', 'Bạch Lạp Kim', 'Dương Liễu Mộc', 'Tuyền Trung Thủy', 'Ốc Thượng Thổ',
  'Tích Lịch Hỏa', 'Tùng Bách Mộc', 'Trường Lưu Thủy', 'Sa Trung Kim', 'Sơn Hạ Hỏa', 'Bình Địa Mộc',
  'Bích Thượng Thổ', 'Kim Bạch Kim', 'Phú Đăng Hỏa', 'Thiên Hà Thủy', 'Đại Trạch Thổ', 'Thoa Xuyến Kim',
  'Tang Đố Mộc', 'Đại Khê Thủy', 'Sa Trung Thổ', 'Thiên Thượng Hỏa', 'Thạch Lựu Mộc', 'Đại Hải Thủy',
];
export function napAm(can: number, chi: number): { hanh: Hanh; ten: string } {
  if ((can + chi) % 2 !== 0) throw new Error(`Can chi không hợp lệ: ${CAN[can]} ${CHI[chi]}`);
  const i = INT(viTriLucThap(can, chi) / 2);
  return { hanh: NAP_AM_HANH[i], ten: NAP_AM_TEN[i] };
}

/** Quan hệ ngũ hành từ a tới b. */
export function sinhKhac(a: Hanh, b: Hanh): 'binh-hoa' | 'sinh' | 'duoc-sinh' | 'khac' | 'bi-khac' {
  const sinh: Record<Hanh, Hanh> = { Mộc: 'Hỏa', Hỏa: 'Thổ', Thổ: 'Kim', Kim: 'Thủy', Thủy: 'Mộc' };
  const khac: Record<Hanh, Hanh> = { Mộc: 'Thổ', Thổ: 'Thủy', Thủy: 'Hỏa', Hỏa: 'Kim', Kim: 'Mộc' };
  if (a === b) return 'binh-hoa';
  if (sinh[a] === b) return 'sinh';
  if (sinh[b] === a) return 'duoc-sinh';
  if (khac[a] === b) return 'khac';
  return 'bi-khac';
}

// ──────────────────────── Tiết khí ────────────────────────

/** Tiết khí của ngày `d`: tiết đang hiệu lực lúc cuối ngày (ngày giao tiết mang tên tiết mới). */
export function tietKhi(d: NgayDuong, tz = 7): { so: number; ten: string } {
  const jd = jdTuNgay(d.ngay, d.thang, d.nam);
  const so = INT(kinhDoMatTroi(jd + 0.5 - tz / 24) / (PI / 12));
  return { so, ten: TIET_KHI[so] };
}

/** Ngày dương (giờ địa phương) mặt trời vào tiết khí `so` trong năm dương `nam`. */
export function ngayVaoTiet(nam: number, so: number, tz = 7): NgayDuong {
  // ước lượng: Xuân Phân ≈ 20/3, mỗi tiết ≈ 15,2 ngày
  let jd = jdTuNgay(20, 3, nam) + INT(so * 15.2184);
  if (so >= 19) jd -= 365; // Tiểu Hàn → Kinh Trập rơi vào đầu năm dương
  const goc = (j: number) => mod(INT(kinhDoMatTroi(j + 0.5 - tz / 24) / (PI / 12)) - so, 24); // cuối ngày j
  while (goc(jd) === 0) jd--; // lùi tới trước tiết
  while (goc(jd) !== 0) jd++; // tiến tới ngày đầu tiết
  return ngayTuJd(jd);
}

// ──────────────────────── Giờ sinh ────────────────────────

export type Mien = 'bac' | 'nam';
export type CheDoGio =
  | 'dong-ho' // dùng nguyên giờ đồng hồ người dùng nhập
  | 'mui-gio-chuan' // quy giờ pháp lý lịch sử về UTC+7 (mặc định)
  | 'mat-troi'; // giờ mặt trời thực theo kinh độ + phương trình thời gian

/** [thời điểm bắt đầu theo giờ địa phương 'YYYY-MM-DD HH:MM', độ lệch UTC (phút)] — tzdata Asia/Ho_Chi_Minh. */
const LICH_SU_MUI_GIO_NAM: Array<[string, number]> = [
  ['0000-01-01 00:00', 426.5], // LMT +7:06:30
  ['1911-05-01 00:00', 420],
  ['1942-12-31 23:00', 480],
  ['1945-03-14 23:00', 540],
  ['1945-09-02 00:00', 420],
  ['1947-04-01 00:00', 480],
  ['1955-07-01 01:00', 420],
  ['1959-12-31 23:00', 480],
  ['1975-06-13 00:00', 420],
];
/** Miền Bắc: như miền Nam tới 2/9/1945, sau đó +7 liên tục (theo ghi chú tzdata; cần đối chiếu nếu có tư liệu). */
const LICH_SU_MUI_GIO_BAC: Array<[string, number]> = [
  ['0000-01-01 00:00', 426.5],
  ['1911-05-01 00:00', 420],
  ['1942-12-31 23:00', 480],
  ['1945-03-14 23:00', 540],
  ['1945-09-02 00:00', 420],
];

const phutTuyetDoi = (d: NgayDuong, gio: number, phut: number) =>
  jdTuNgay(d.ngay, d.thang, d.nam) * 1440 + gio * 60 + phut;

function parseMoc(s: string) {
  const [ngay, gio] = s.split(' ');
  const [y, mo, da] = ngay.split('-').map(Number);
  const [h, mi] = gio.split(':').map(Number);
  return phutTuyetDoi({ nam: y, thang: mo, ngay: da }, h, mi);
}

/** Giai đoạn các nguồn ghi giờ pháp lý khác nhau (ĐX-74): [từ, đến (không gồm), áp dụng cho miền]. */
const GIAI_DOAN_CHUA_CHAC: Array<[string, string, Mien | 'ca-hai']> = [
  ['1945-03-14 00:00', '1945-04-01 00:00', 'ca-hai'], // chuyển sang giờ Tokyo (+9) không đồng loạt
  ['1945-09-02 00:00', '1947-04-01 00:00', 'nam'], // miền Nam: +7 hay vẫn +8/+9 tuỳ vùng
  ['1975-05-01 00:00', '1975-06-13 00:00', 'nam'], // miền Nam đổi về +7: nguồn ghi 1/5 hoặc 13/6/1975
];
/** Thời điểm sinh có nằm trong giai đoạn giờ pháp lý chưa chắc chắn không. */
export function muiGioChuaChac(d: NgayDuong, gio: number, phut: number, mien: Mien = 'bac'): boolean {
  const t = phutTuyetDoi(d, gio, phut);
  return GIAI_DOAN_CHUA_CHAC.some(([a, b, m]) => (m === 'ca-hai' || m === mien) && t >= parseMoc(a) && t < parseMoc(b));
}

/** Độ lệch UTC (phút) của giờ pháp lý tại Việt Nam ở thời điểm địa phương đã cho. */
export function doLechPhapLy(d: NgayDuong, gio: number, phut: number, mien: Mien = 'bac'): number {
  const bang = mien === 'nam' ? LICH_SU_MUI_GIO_NAM : LICH_SU_MUI_GIO_BAC;
  const t = phutTuyetDoi(d, gio, phut);
  let lech = bang[0][1];
  for (const [moc, l] of bang) if (t >= parseMoc(moc)) lech = l;
  return lech;
}

/** Phương trình thời gian (phút): giờ mặt trời thực − giờ mặt trời trung bình. Sai số < ~1 phút. */
export function phuongTrinhThoiGian(d: NgayDuong): number {
  const N = jdTuNgay(d.ngay, d.thang, d.nam) - jdTuNgay(0, 1, d.nam);
  const B = (2 * PI * (N - 81)) / 364;
  return 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
}

export type DauVaoSinh = {
  lich?: 'duong' | 'am';
  nam: number; thang: number; ngay: number;
  nhuan?: boolean; // khi nhập âm lịch
  gio: number; phut?: number; // giờ đồng hồ lúc sinh (giờ pháp lý tại nơi sinh)
};
export type TuyChonSinh = {
  cheDoGio?: CheDoGio; // mặc định 'mui-gio-chuan'
  mien?: Mien; // mặc định 'bac'
  kinhDo?: number; // độ Đông, cần cho 'mat-troi' (mặc định 105.85 – Hà Nội)
  gioTyMuon?: 'ngay-sau' | 'ngay-hien-tai'; // sinh 23h–24h: mặc định tính sang ngày sau
  muiGioLich?: number; // ép múi giờ tính âm lịch; mặc định theo muiGioLichMacDinh
};

export type ThongTinSinh = {
  dauVao: DauVaoSinh;
  /** ngày giờ dương lịch người dùng nhập (đã đổi từ âm nếu cần) */
  duongNhap: NgayDuong & { gio: number; phut: number };
  /** ngày giờ sau chuẩn hoá theo cheDoGio */
  duongChuan: NgayDuong & { gio: number; phut: number };
  /** ngày dương dùng để lấy ngày âm (đã cộng 1 nếu giờ Tý muộn) */
  duongTinhLich: NgayDuong;
  am: NgayAm;
  muiGioLich: number;
  chiGio: number;
  canChi: { nam: CanChi; thang: CanChi; ngay: CanChi; gio: CanChi };
  ghiChu: string[];
};

/** Chuẩn hoá ngày giờ sinh → ngày âm + can chi, có ghi chú các bước điều chỉnh. */
export function lapThongTinSinh(v: DauVaoSinh, o: TuyChonSinh = {}): ThongTinSinh {
  const ghiChu: string[] = [];
  const cheDo = o.cheDoGio ?? 'mui-gio-chuan';
  const mien = o.mien ?? 'bac';
  const phut = v.phut ?? 0;
  if (!(v.gio >= 0 && v.gio <= 23 && phut >= 0 && phut <= 59)) throw new Error('Giờ sinh không hợp lệ');

  let duong: NgayDuong;
  if (v.lich === 'am') {
    const tz = o.muiGioLich ?? muiGioLichMacDinh(v.nam, mien);
    const r = amSangDuong({ nam: v.nam, thang: v.thang, ngay: v.ngay, nhuan: !!v.nhuan }, tz);
    if (!r) throw new Error('Ngày âm lịch không tồn tại');
    duong = r;
  } else {
    duong = { nam: v.nam, thang: v.thang, ngay: v.ngay };
    const back = ngayTuJd(jdTuNgay(v.ngay, v.thang, v.nam));
    if (back.ngay !== v.ngay || back.thang !== v.thang) throw new Error('Ngày dương lịch không tồn tại');
  }

  let t = phutTuyetDoi(duong, v.gio, phut);
  if (cheDo !== 'dong-ho') {
    const lech = doLechPhapLy(duong, v.gio, phut, mien);
    const utc = t - lech;
    if (cheDo === 'mui-gio-chuan') {
      t = utc + 420;
      if (lech !== 420) ghiChu.push(`Giờ pháp lý lúc đó là UTC${lech >= 0 ? '+' : ''}${lech / 60}; quy về UTC+7: ${lech > 420 ? 'lùi' : 'tiến'} ${Math.abs(lech - 420)} phút.`);
      if (muiGioChuaChac(duong, v.gio, phut, mien)) ghiChu.push('Lưu ý: giai đoạn này các nguồn ghi giờ pháp lý khác nhau. Nếu giờ sinh gần ranh giới hai giờ âm, nên lập thêm lá số với tuỳ chọn "Giữ nguyên giờ đồng hồ" để so.');
    } else {
      const kd = o.kinhDo ?? 105.85;
      if (o.kinhDo === undefined) ghiChu.push('Chưa có kinh độ nơi sinh, tạm dùng Hà Nội (105,85°Đ).');
      const eot = phuongTrinhThoiGian(duong);
      t = Math.round(utc + kd * 4 + eot);
      ghiChu.push(`Giờ mặt trời thực: UTC + ${(kd * 4).toFixed(1)} phút (kinh độ) ${eot >= 0 ? '+' : '−'} ${Math.abs(eot).toFixed(1)} phút (phương trình thời gian).`);
    }
  }
  const jdChuan = INT(t / 1440);
  const phutTrongNgay = t - jdChuan * 1440;
  const duongChuan = { ...ngayTuJd(jdChuan), gio: INT(phutTrongNgay / 60), phut: phutTrongNgay % 60 };

  let jdLich = jdChuan;
  if (duongChuan.gio === 23) {
    if ((o.gioTyMuon ?? 'ngay-sau') === 'ngay-sau') {
      jdLich += 1;
      ghiChu.push('Sinh sau 23h (giờ Tý muộn): tính sang ngày hôm sau.');
    } else {
      ghiChu.push('Sinh sau 23h (giờ Tý muộn): vẫn tính ngày hiện tại theo tuỳ chọn.');
    }
  }
  const duongTinhLich = ngayTuJd(jdLich);
  const tz = o.muiGioLich ?? muiGioLichMacDinh(duongTinhLich.nam, mien);
  if (tz !== 7) ghiChu.push(`Âm lịch năm ${duongTinhLich.nam} tính theo múi giờ +${tz} (lịch Việt Nam trước 1968${mien === 'nam' ? ' / miền Nam trước 1976' : ''}).`);
  const am = duongSangAm(duongTinhLich, tz);
  const cg = chiGio(duongChuan.gio);
  const ccNgay = canChiNgayJd(jdLich);
  return {
    dauVao: v,
    duongNhap: { ...duong, gio: v.gio, phut },
    duongChuan,
    duongTinhLich,
    am,
    muiGioLich: tz,
    chiGio: cg,
    canChi: {
      nam: canChiNam(am.nam),
      thang: canChiThang(am.nam, am.thang),
      ngay: ccNgay,
      gio: canChiGio(ccNgay.can, cg),
    },
    ghiChu,
  };
}

// ──────────────────────── Định dạng ────────────────────────

export const dinhDangAm = (a: NgayAm) =>
  `${String(a.ngay).padStart(2, '0')}/${String(a.thang).padStart(2, '0')}${a.nhuan ? ' (nhuận)' : ''} năm ${canChiNam(a.nam).ten}`;
export const dinhDangDuong = (d: NgayDuong) =>
  `${String(d.ngay).padStart(2, '0')}/${String(d.thang).padStart(2, '0')}/${d.nam}`;
