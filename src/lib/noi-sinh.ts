// Nơi sinh: 63 tỉnh/thành (tên trước sáp nhập 2025 — người dùng nhớ nơi sinh theo tên cũ),
// kinh độ tỉnh lỵ (≈, đủ cho giờ mặt trời: sai 0,1° = 0,4 phút) và miền theo lịch sử múi giờ 1955–1975.
// "nam" = phía nam vĩ tuyến 17 (Việt Nam Cộng hoà dùng giờ +8 1960–6/1975, lịch +8 tới 1975).

export type NoiSinh = { ma: string; ten: string; kinhDo: number; mien: 'bac' | 'nam'; ghiChu?: string };

const B = (ma: string, ten: string, kinhDo: number): NoiSinh => ({ ma, ten, kinhDo, mien: 'bac' });
const N = (ma: string, ten: string, kinhDo: number): NoiSinh => ({ ma, ten, kinhDo, mien: 'nam' });

export const NOI_SINH: NoiSinh[] = [
  B('HN', 'Hà Nội', 105.85), B('HG', 'Hà Giang', 104.98), B('CB', 'Cao Bằng', 106.25), B('BK', 'Bắc Kạn', 105.83),
  B('TQ', 'Tuyên Quang', 105.22), B('LCA', 'Lào Cai', 103.97), B('DB', 'Điện Biên', 103.02), B('LCH', 'Lai Châu', 103.47),
  B('SL', 'Sơn La', 103.91), B('YB', 'Yên Bái', 104.87), B('HB', 'Hòa Bình', 105.34), B('TNG', 'Thái Nguyên', 105.84),
  B('LS', 'Lạng Sơn', 106.76), B('QNI', 'Quảng Ninh', 107.08), B('BG', 'Bắc Giang', 106.19), B('PT', 'Phú Thọ', 105.40),
  B('VP', 'Vĩnh Phúc', 105.60), B('BN', 'Bắc Ninh', 106.07), B('HD', 'Hải Dương', 106.33), B('HP', 'Hải Phòng', 106.68),
  B('HY', 'Hưng Yên', 106.05), B('TB', 'Thái Bình', 106.34), B('HNA', 'Hà Nam', 105.92), B('ND', 'Nam Định', 106.17),
  B('NB', 'Ninh Bình', 105.97), B('TH', 'Thanh Hóa', 105.78), B('NA', 'Nghệ An', 105.68), B('HT', 'Hà Tĩnh', 105.90),
  B('QB', 'Quảng Bình', 106.60),
  { ...N('QT', 'Quảng Trị', 107.10), ghiChu: 'Vĩnh Linh (bắc sông Bến Hải) thuộc miền Bắc trước 1975 — chọn "Miền Bắc" nếu sinh ở đó' },
  N('TTH', 'Thừa Thiên Huế', 107.59), N('DNG', 'Đà Nẵng', 108.21), N('QNA', 'Quảng Nam', 108.47), N('QNG', 'Quảng Ngãi', 108.80),
  N('BDI', 'Bình Định', 109.22), N('PY', 'Phú Yên', 109.32), N('KH', 'Khánh Hòa', 109.19), N('NT', 'Ninh Thuận', 108.99),
  N('BTH', 'Bình Thuận', 108.10), N('KT', 'Kon Tum', 108.00), N('GL', 'Gia Lai', 108.00), N('DLK', 'Đắk Lắk', 108.05),
  N('DNO', 'Đắk Nông', 107.69), N('LD', 'Lâm Đồng', 108.44), N('BP', 'Bình Phước', 106.90), N('TNI', 'Tây Ninh', 106.10),
  N('BDU', 'Bình Dương', 106.65), N('DNA', 'Đồng Nai', 106.82), N('BRVT', 'Bà Rịa – Vũng Tàu', 107.17), N('HCM', 'TP. Hồ Chí Minh', 106.70),
  N('LA', 'Long An', 106.41), N('TG', 'Tiền Giang', 106.36), N('BTR', 'Bến Tre', 106.38), N('TV', 'Trà Vinh', 106.34),
  N('VL', 'Vĩnh Long', 105.97), N('DT', 'Đồng Tháp', 105.63), N('AG', 'An Giang', 105.44), N('KG', 'Kiên Giang', 105.08),
  N('CT', 'Cần Thơ', 105.78), N('HGI', 'Hậu Giang', 105.47), N('ST', 'Sóc Trăng', 105.97), N('BL', 'Bạc Liêu', 105.72),
  N('CM', 'Cà Mau', 105.15),
];

/** Mã đặc biệt: sinh ở nước ngoài → dùng nguyên giờ đồng hồ địa phương nơi sinh. */
export const NUOC_NGOAI = 'NN';

export const timNoiSinh = (ma: string) => NOI_SINH.find((n) => n.ma === ma);

/** Bỏ dấu tiếng Việt để tìm kiếm ("ha noi" → Hà Nội). */
export const boDau = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
