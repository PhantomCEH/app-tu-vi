// tv-an-sao — An lá số Tử Vi Đẩu Số (Nam phái / Việt Nam) bằng TypeScript thuần.
// Phụ thuộc duy nhất: ./lich.ts (skill tv-lich). Mọi chỉ số cung là địa chi 0=Tý … 11=Hợi.
// Quy tắc đã đối chiếu với bảng "Cách an sao lập thành lá số tử vi trên giấy" (sonchu.vn, kho dữ liệu dự án)
// — xem references/quy-tac-an-sao.md. Chỗ các phái khác nhau đưa thành tuỳ chọn.

import {
  CAN, CHI, HANH_CHI, mod, napAm, canChiNam, sinhKhac, lapThongTinSinh,
  type Hanh, type DauVaoSinh, type TuyChonSinh, type ThongTinSinh,
} from './lich.ts';

// ───────────────────────────── Kiểu ─────────────────────────────

export type GioiTinh = 'nam' | 'nu';
export type DacTinh = 'M' | 'V' | 'Đ' | 'B' | 'H'; // Miếu, Vượng, Đắc, Bình hoà, Hãm
export type NhomSao =
  | 'chinh-tinh' | 'cat-tinh' | 'sat-tinh' | 'tu-hoa' | 'loc-ma'
  | 'vong-bac-si' | 'vong-thai-tue' | 'phu-tinh' | 'co-dinh';

export type Sao = {
  ten: string;
  nhom: NhomSao;
  hanh?: Hanh;
  dacTinh?: DacTinh; // 14 chính tinh: M/V/Đ/B/H; phụ tinh trong DAC_DIA_PHU: Đ/H
  goc?: string; // với Tứ Hoá: sao được hoá
};

export type Cung = {
  chi: number;
  tenChi: string;
  can: number;
  tenCan: string;
  hanhCung: Hanh;
  ten: string; // cung chức: Mệnh, Phụ Mẫu…
  laThan: boolean;
  daiVan: { tu: number; den: number }; // tuổi âm (tuổi mụ)
  tieuVan: number; // chi của năm mà tiểu vận đi qua cung này
  trangSinh: string;
  tuan: boolean;
  triet: boolean;
  sao: Sao[];
};

export type TuyChonAnSao = {
  /** Sinh tháng nhuận: 1–15 tháng đó / 16+ tháng sau (mặc định, đa số sách), như tháng đó, hoặc như tháng sau. */
  thangNhuan?: 'thang-hien-tai' | 'thang-sau' | 'chia-doi';
  /** Tứ Hoá can Canh (Lộc–Quyền–Khoa–Kỵ). Mặc định Dương–Vũ–Âm–Đồng. */
  tuHoaCanh?: 'duong-vu-am-dong' | 'duong-vu-dong-am' | 'duong-vu-phu-dong' | 'duong-vu-dong-tuong';
  /** Tứ Hoá can Nhâm: Khoa ở Tả Phù (mặc định, bảng truyền thống VN) hay Thiên Phủ (Toàn Thư / Trung Châu). */
  tuHoaNham?: 'luong-tu-phu-vu' | 'luong-tu-ta-vu';
  /** Tứ Hoá can Mậu: Khoa ở Hữu Bật (mặc định) hay Thái Dương. */
  tuHoaMau?: 'tham-am-bat-co' | 'tham-am-duong-co';
  /** Lưu Hà can Đinh/Canh/Tân: Thân–Thìn–Mão (mặc định), Thân–Mão–Thìn, hoặc Thìn–Thân–Mão (bảng cũ). */
  luuHa?: 'dinh-than-canh-thin' | 'dinh-than-canh-mao' | 'dinh-thin-canh-than';
  /** Tiểu hạn: nam thuận, nữ nghịch (mặc định) hay dương nam/âm nữ thuận, âm nam/dương nữ nghịch (Khảo Luận, Nghiệm Lý). */
  tieuHan?: 'nam-thuan-nu-nghich' | 'theo-am-duong';
  /** Hạn tháng: tháng Giêng tại lưu Đẩu Quân (mặc định) hay tại cung tiểu hạn của năm (Chỉ Nam, Khảo Luận, Lập Thành). */
  luuNguyet?: 'dau-quan' | 'tieu-han';
};

export type DauVaoLaSo = {
  namAm: number; thangAm: number; ngayAm: number; nhuan?: boolean;
  chiGio: number; // 0=Tý … 11=Hợi
  gioiTinh: GioiTinh;
  hoTen?: string;
};

export type LaSo = {
  dauVao: DauVaoLaSo;
  thongTinSinh?: ThongTinSinh;
  tuyChon: Required<TuyChonAnSao>;
  canNam: number; chiNam: number; tenNam: string;
  amDuong: 'Dương Nam' | 'Âm Nam' | 'Dương Nữ' | 'Âm Nữ';
  thuan: boolean; // dương nam / âm nữ
  thangTinh: number; // tháng dùng để an sao sau khi xử lý nhuận
  banMenh: { hanh: Hanh; ten: string };
  cuc: { so: number; hanh: Hanh; ten: string };
  quanHeMenhCuc: string;
  amDuongLy: 'Âm dương thuận lý' | 'Âm dương nghịch lý';
  menh: number; than: number; thanCu: string;
  menhChu: string; thanChu: string;
  cung: Cung[]; // chỉ số = địa chi
};

// ───────────────────────────── Bảng ─────────────────────────────

export const TEN_CUNG = ['Mệnh', 'Phụ Mẫu', 'Phúc Đức', 'Điền Trạch', 'Quan Lộc', 'Nô Bộc', 'Thiên Di', 'Tật Ách', 'Tài Bạch', 'Tử Tức', 'Phu Thê', 'Huynh Đệ'] as const;
const SO_CUC: Record<Hanh, number> = { Thủy: 2, Mộc: 3, Kim: 4, Thổ: 5, Hỏa: 6 };
const TEN_CUC: Record<number, string> = { 2: 'Thủy Nhị Cục', 3: 'Mộc Tam Cục', 4: 'Kim Tứ Cục', 5: 'Thổ Ngũ Cục', 6: 'Hỏa Lục Cục' };

export const HANH_SAO: Record<string, Hanh> = {
  'Tử Vi': 'Thổ', 'Thiên Cơ': 'Mộc', 'Thái Dương': 'Hỏa', 'Vũ Khúc': 'Kim', 'Thiên Đồng': 'Thủy', 'Liêm Trinh': 'Hỏa',
  'Thiên Phủ': 'Thổ', 'Thái Âm': 'Thủy', 'Tham Lang': 'Thủy', 'Cự Môn': 'Thủy', 'Thiên Tướng': 'Thủy',
  'Thiên Lương': 'Mộc', 'Thất Sát': 'Kim', 'Phá Quân': 'Thủy',
  'Tả Phù': 'Thổ', 'Hữu Bật': 'Thủy', 'Văn Xương': 'Kim', 'Văn Khúc': 'Thủy', 'Thiên Khôi': 'Hỏa', 'Thiên Việt': 'Hỏa',
  'Kình Dương': 'Kim', 'Đà La': 'Kim', 'Hỏa Tinh': 'Hỏa', 'Linh Tinh': 'Hỏa', 'Địa Không': 'Hỏa', 'Địa Kiếp': 'Hỏa',
  'Lộc Tồn': 'Thổ', 'Thiên Mã': 'Hỏa',
};

/**
 * Miếu/vượng/đắc/bình/hãm của 14 chính tinh, thứ tự Tý→Hợi (hệ thống phổ biến ở Việt Nam).
 * Đã đối chiếu 168/168 ô với sonchu.vn "Chương 15: Đặc tính sao" và "Đặc tính của các tinh đẩu",
 * cùng loạt bài từng sao (chương 23–36), lyso.vn "Danh mục tra cứu sao" — xem references/doi-chieu-mieu-ham.md.
 */
export const MIEU_HAM: Record<string, string> = {
  //            Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi
  'Tử Vi':      'B Đ M B V M M Đ M B V B',
  'Thiên Cơ':   'Đ Đ H M M V Đ Đ V M M H',
  'Thái Dương': 'H Đ V V V M M Đ H H H H',
  'Vũ Khúc':    'V M V Đ M H V M V Đ M H',
  'Thiên Đồng': 'V H M Đ H Đ H H M H H Đ',
  'Liêm Trinh': 'V Đ V H M H V Đ V H M H',
  'Thiên Phủ':  'M B M B V Đ M Đ M B V Đ',
  'Thái Âm':    'V Đ H H H H H Đ V M M M',
  'Tham Lang':  'H M Đ H V H H M Đ H V H',
  'Cự Môn':     'V H V M H H V H Đ M H Đ',
  'Thiên Tướng':'V Đ M H V Đ V Đ M H V Đ',
  'Thiên Lương':'V Đ V V M H M Đ V H M H',
  'Thất Sát':   'M Đ M H H V M Đ M H H V',
  'Phá Quân':   'M V H H Đ H M V H H Đ H',
};

/**
 * Phụ tinh: các cung ĐẮC ĐỊA (nguồn: cùng hai bài "Đặc tính sao" ở trên, khớp nhau từng chữ).
 * `hamConLai`: nguồn có nói hãm địa → các cung còn lại ghi 'H'; nếu không, chỉ ghi 'Đ' và để trống chỗ khác.
 */
export const DAC_DIA_PHU: Record<string, { dac: string; hamConLai: boolean }> = {
  'Kình Dương': { dac: 'Thìn Tuất Sửu Mùi', hamConLai: true },
  'Đà La': { dac: 'Thìn Tuất Sửu Mùi', hamConLai: true }, // dị bản: thêm Tỵ Hợi (Khảo Luận, Luận giải)
  // Hỏa Linh, Xương Khúc: gần như mọi sách đều có "hãm địa" → các cung còn lại là hãm (Tử Vi Khảo Luận).
  'Hỏa Tinh': { dac: 'Dần Mão Thìn Tỵ Ngọ', hamConLai: true },
  'Linh Tinh': { dac: 'Dần Mão Thìn Tỵ Ngọ', hamConLai: true },
  'Văn Xương': { dac: 'Thìn Tuất Sửu Mùi Tỵ Hợi', hamConLai: true },
  'Văn Khúc': { dac: 'Thìn Tuất Sửu Mùi Tỵ Hợi', hamConLai: true },
  'Địa Không': { dac: 'Dần Thân Tỵ Hợi', hamConLai: true },
  'Địa Kiếp': { dac: 'Dần Thân Tỵ Hợi', hamConLai: true },
  'Hóa Kỵ': { dac: 'Thìn Tuất Sửu Mùi', hamConLai: true },
  'Đại Hao': { dac: 'Dần Thân Mão Dậu', hamConLai: false },
  'Tiểu Hao': { dac: 'Dần Thân Mão Dậu', hamConLai: false },
  'Tang Môn': { dac: 'Dần Thân Mão Dậu', hamConLai: true },
  'Bạch Hổ': { dac: 'Dần Thân Mão Dậu', hamConLai: true },
  'Thiên Khốc': { dac: 'Tý Ngọ Mão Dậu Sửu Mùi', hamConLai: false },
  'Thiên Hư': { dac: 'Tý Ngọ Mão Dậu Sửu Mùi', hamConLai: false },
  'Thiên Mã': { dac: 'Tỵ Dần Thân', hamConLai: false },
  'Thiên Hình': { dac: 'Dần Thân Mão Dậu', hamConLai: false },
  'Thiên Riêu': { dac: 'Dần Mão Dậu Tuất', hamConLai: true },
  // Bổ sung theo Tử Vi Khảo Luận (Hoàng Thường – Hàm Chương)
  'Tả Phù': { dac: 'Thìn Tuất Sửu Mùi', hamConLai: false },
  'Hữu Bật': { dac: 'Thìn Tuất Sửu Mùi', hamConLai: false },
  'Thiên Không': { dac: 'Dần Thân Tỵ Hợi', hamConLai: true },
  'Thanh Long': { dac: 'Thìn Tuất Sửu Mùi', hamConLai: false },
};
/** Đắc/hãm của phụ tinh tại cung `chi` (undefined nếu nguồn không nói). */
export function dacTinhPhu(ten: string, chi: number): DacTinh | undefined {
  const b = DAC_DIA_PHU[ten];
  if (!b) return undefined;
  if (b.dac.split(' ').includes(CHI[chi])) return 'Đ';
  return b.hamConLai ? 'H' : undefined;
}

/** Tứ Hoá theo can: [Lộc, Quyền, Khoa, Kỵ]. */
function bangTuHoa(o: Required<TuyChonAnSao>): string[][] {
  const canh: Record<string, string[]> = {
    'duong-vu-am-dong': ['Thái Dương', 'Vũ Khúc', 'Thái Âm', 'Thiên Đồng'],
    'duong-vu-dong-am': ['Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Thái Âm'],
    'duong-vu-phu-dong': ['Thái Dương', 'Vũ Khúc', 'Thiên Phủ', 'Thiên Đồng'],
    'duong-vu-dong-tuong': ['Thái Dương', 'Vũ Khúc', 'Thiên Đồng', 'Thiên Tướng'],
  };
  return [
    ['Liêm Trinh', 'Phá Quân', 'Vũ Khúc', 'Thái Dương'], // Giáp
    ['Thiên Cơ', 'Thiên Lương', 'Tử Vi', 'Thái Âm'], // Ất
    ['Thiên Đồng', 'Thiên Cơ', 'Văn Xương', 'Liêm Trinh'], // Bính
    ['Thái Âm', 'Thiên Đồng', 'Thiên Cơ', 'Cự Môn'], // Đinh
    ['Tham Lang', 'Thái Âm', o.tuHoaMau === 'tham-am-duong-co' ? 'Thái Dương' : 'Hữu Bật', 'Thiên Cơ'], // Mậu
    ['Vũ Khúc', 'Tham Lang', 'Thiên Lương', 'Văn Khúc'], // Kỷ
    canh[o.tuHoaCanh], // Canh
    ['Cự Môn', 'Thái Dương', 'Văn Khúc', 'Văn Xương'], // Tân
    ['Thiên Lương', 'Tử Vi', o.tuHoaNham === 'luong-tu-ta-vu' ? 'Tả Phù' : 'Thiên Phủ', 'Vũ Khúc'], // Nhâm
    ['Phá Quân', 'Cự Môn', 'Thái Âm', 'Tham Lang'], // Quý
  ];
}

const C = (ten: string) => CHI.indexOf(ten as any);
const bang = (s: string) => s.trim().split(/\s+/).map(C);

// Sao an theo can năm (chỉ số = can Giáp..Quý)
const LOC_TON = bang('Dần Mão Tỵ Ngọ Tỵ Ngọ Thân Dậu Hợi Tý');
const KHOI = bang('Sửu Tý Hợi Hợi Sửu Tý Ngọ Ngọ Mão Mão');
const VIET = bang('Mùi Thân Dậu Dậu Mùi Thân Dần Dần Tỵ Tỵ');
const THIEN_QUAN = bang('Mùi Thìn Tỵ Dần Mão Dậu Hợi Dậu Tuất Ngọ');
const THIEN_PHUC = bang('Dậu Thân Tý Hợi Mão Dần Ngọ Tỵ Ngọ Tỵ');
/** Lưu Hà: cả 7 nguồn có bảng đủ đều an Đinh ở Thân; Canh/Tân chia hai luồng. Bảng Đinh Thìn/Canh Thân chỉ còn là dị bản. */
const LUU_HA: Record<NonNullable<TuyChonAnSao['luuHa']>, number[]> = {
  'dinh-than-canh-thin': bang('Dậu Tuất Mùi Thân Tỵ Ngọ Thìn Mão Hợi Dần'),
  'dinh-than-canh-mao': bang('Dậu Tuất Mùi Thân Tỵ Ngọ Mão Thìn Hợi Dần'),
  'dinh-thin-canh-than': bang('Dậu Tuất Mùi Thìn Tỵ Ngọ Thân Mão Hợi Dần'),
};
/** Văn Xương / Văn Khúc lưu theo can: Xương khởi Tỵ đi thuận, Khúc khởi Dậu đi nghịch, bỏ tứ mộ (Trung Châu). */
const LUU_XUONG = bang('Tỵ Ngọ Thân Dậu Thân Dậu Hợi Tý Dần Mão');
const LUU_KHUC = bang('Dậu Thân Ngọ Tỵ Ngọ Tỵ Mão Dần Tý Hợi');
const THIEN_TRU = bang('Tỵ Ngọ Tý Tỵ Ngọ Thân Dần Ngọ Dậu Tuất');

const VONG_BAC_SI = ['Bác Sĩ', 'Lực Sĩ', 'Thanh Long', 'Tiểu Hao', 'Tướng Quân', 'Tấu Thư', 'Phi Liêm', 'Hỷ Thần', 'Bệnh Phù', 'Đại Hao', 'Phục Binh', 'Quan Phủ'];
const VONG_THAI_TUE = ['Thái Tuế', 'Thiếu Dương', 'Tang Môn', 'Thiếu Âm', 'Quan Phù', 'Tử Phù', 'Tuế Phá', 'Long Đức', 'Bạch Hổ', 'Phúc Đức', 'Điếu Khách', 'Trực Phù'];
export const VONG_TRANG_SINH = ['Tràng Sinh', 'Mộc Dục', 'Quan Đới', 'Lâm Quan', 'Đế Vượng', 'Suy', 'Bệnh', 'Tử', 'Mộ', 'Tuyệt', 'Thai', 'Dưỡng'];
const KHOI_TRANG_SINH: Record<number, number> = { 2: 8, 5: 8, 3: 11, 4: 5, 6: 2 }; // Thủy/Thổ Thân, Mộc Hợi, Kim Tỵ, Hỏa Dần

const MENH_CHU = ['Tham Lang', 'Cự Môn', 'Lộc Tồn', 'Văn Khúc', 'Liêm Trinh', 'Vũ Khúc', 'Phá Quân', 'Vũ Khúc', 'Liêm Trinh', 'Văn Khúc', 'Lộc Tồn', 'Cự Môn'];
const THAN_CHU = ['Linh Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ', 'Hỏa Tinh', 'Thiên Tướng', 'Thiên Lương', 'Thiên Đồng', 'Văn Xương', 'Thiên Cơ'];

/** Nhóm tam hợp của chi: 0 Thân-Tý-Thìn, 1 Tỵ-Dậu-Sửu, 2 Dần-Ngọ-Tuất, 3 Hợi-Mão-Mùi. */
const tamHop = (chi: number) => [0, 1, 2, 3, 0, 1, 2, 3, 0, 1, 2, 3][chi];
const theoTamHop = (chi: number, [thanTyThin, tyDauSuu, danNgoTuat, hoiMaoMui]: string[]) =>
  C([thanTyThin, tyDauSuu, danNgoTuat, hoiMaoMui][tamHop(chi)]);

// ───────────────────────────── Thuật toán ─────────────────────────────

/** Vị trí Tử Vi theo số cục và ngày âm. */
export function viTriTuVi(cuc: number, ngay: number): number {
  let k = 0;
  while ((ngay + k) % cuc !== 0) k++;
  const q = (ngay + k) / cuc;
  const p = 2 + (q - 1);
  return mod(k % 2 === 0 ? p + k : p - k, 12);
}

/** Can của cung theo can năm (ngũ hổ độn: Giáp/Kỷ khởi Bính Dần…). */
export const canCung = (canNam: number, chi: number) => mod((canNam % 5) * 2 + 2 + mod(chi - 2, 12), 10);

export const TUY_CHON_MAC_DINH: Required<TuyChonAnSao> = {
  thangNhuan: 'chia-doi',
  tuHoaCanh: 'duong-vu-am-dong',
  tuHoaNham: 'luong-tu-ta-vu',
  tuHoaMau: 'tham-am-bat-co',
  luuHa: 'dinh-than-canh-thin',
  tieuHan: 'nam-thuan-nu-nghich',
  luuNguyet: 'dau-quan',
};

export function anLaSo(dv: DauVaoLaSo, tuyChon: TuyChonAnSao = {}): LaSo {
  const o = { ...TUY_CHON_MAC_DINH, ...tuyChon };
  if (dv.thangAm < 1 || dv.thangAm > 12 || dv.ngayAm < 1 || dv.ngayAm > 30 || dv.chiGio < 0 || dv.chiGio > 11)
    throw new Error('Đầu vào âm lịch không hợp lệ');

  const ccNam = canChiNam(dv.namAm);
  const canNam = ccNam.can, chiNam = ccNam.chi;
  const duong = canNam % 2 === 0;
  const nam = dv.gioiTinh === 'nam';
  const thuan = duong === nam; // dương nam hoặc âm nữ
  const huong = thuan ? 1 : -1;

  let m = dv.thangAm;
  if (dv.nhuan) {
    if (o.thangNhuan === 'thang-sau' || (o.thangNhuan === 'chia-doi' && dv.ngayAm > 15)) m = (m % 12) + 1;
  }
  const g = dv.chiGio, d = dv.ngayAm;

  // Mệnh, Thân
  const menh = mod(2 + (m - 1) - g, 12);
  const than = mod(2 + (m - 1) + g, 12);

  // Cục
  const naCuc = napAm(canCung(canNam, menh), menh);
  const soCuc = SO_CUC[naCuc.hanh];
  const banMenh = napAm(canNam, chiNam);

  const cung: Cung[] = Array.from({ length: 12 }, (_, chi) => {
    const can = canCung(canNam, chi);
    const thuTu = mod(chi - menh, 12);
    const buocDaiVan = mod((chi - menh) * huong, 12);
    return {
      chi, tenChi: CHI[chi], can, tenCan: CAN[can], hanhCung: HANH_CHI[chi],
      ten: TEN_CUNG[thuTu], laThan: chi === than,
      daiVan: { tu: soCuc + 10 * buocDaiVan, den: soCuc + 10 * buocDaiVan + 9 },
      tieuVan: 0, trangSinh: '', tuan: false, triet: false, sao: [],
    };
  });
  const them = (chi: number, ten: string, nhom: NhomSao, extra: Partial<Sao> = {}) => {
    const s: Sao = { ten, nhom, ...extra };
    if (HANH_SAO[ten] && !s.hanh) s.hanh = HANH_SAO[ten];
    const dt = s.dacTinh ?? dacTinhPhu(ten, mod(chi, 12));
    if (dt) s.dacTinh = dt;
    cung[mod(chi, 12)].sao.push(s);
  };

  // 14 chính tinh
  const tv = viTriTuVi(soCuc, d);
  const tp = mod(4 - tv, 12);
  const chinh: Array<[string, number]> = [
    ['Tử Vi', tv], ['Thiên Cơ', tv - 1], ['Thái Dương', tv - 3], ['Vũ Khúc', tv - 4], ['Thiên Đồng', tv - 5], ['Liêm Trinh', tv - 8],
    ['Thiên Phủ', tp], ['Thái Âm', tp + 1], ['Tham Lang', tp + 2], ['Cự Môn', tp + 3], ['Thiên Tướng', tp + 4],
    ['Thiên Lương', tp + 5], ['Thất Sát', tp + 6], ['Phá Quân', tp + 10],
  ];
  for (const [ten, vt] of chinh) {
    const chi = mod(vt, 12);
    them(chi, ten, 'chinh-tinh', { dacTinh: MIEU_HAM[ten].split(' ')[chi] as DacTinh });
  }

  // Lộc Tồn, Kình, Đà, vòng Bác Sĩ
  const loc = LOC_TON[canNam];
  them(loc, 'Lộc Tồn', 'loc-ma');
  them(loc + 1, 'Kình Dương', 'sat-tinh');
  them(loc - 1, 'Đà La', 'sat-tinh');
  VONG_BAC_SI.forEach((ten, i) => them(loc + huong * i, ten, 'vong-bac-si'));
  them(loc + 8, 'Quốc Ấn', 'phu-tinh');
  them(loc + 5, 'Đường Phù', 'phu-tinh');
  them(loc + 3, 'Lưu Niên Văn Tinh', 'phu-tinh');

  // Sao theo can năm
  them(KHOI[canNam], 'Thiên Khôi', 'cat-tinh');
  them(VIET[canNam], 'Thiên Việt', 'cat-tinh');
  them(THIEN_QUAN[canNam], 'Thiên Quan', 'phu-tinh');
  them(THIEN_PHUC[canNam], 'Thiên Phúc', 'phu-tinh');
  them(LUU_HA[o.luuHa][canNam], 'Lưu Hà', 'phu-tinh');
  them(THIEN_TRU[canNam], 'Thiên Trù', 'phu-tinh');

  // Sao theo chi năm
  VONG_THAI_TUE.forEach((ten, i) => them(chiNam + i, ten, 'vong-thai-tue'));
  them(chiNam + 1, 'Thiên Không', 'phu-tinh');
  them(theoTamHop(chiNam, ['Dần', 'Hợi', 'Thân', 'Tỵ']), 'Thiên Mã', 'loc-ma');
  them(theoTamHop(chiNam, ['Dậu', 'Ngọ', 'Mão', 'Tý']), 'Đào Hoa', 'phu-tinh');
  them(theoTamHop(chiNam, ['Thìn', 'Sửu', 'Tuất', 'Mùi']), 'Hoa Cái', 'phu-tinh');
  them(theoTamHop(chiNam, ['Tỵ', 'Dần', 'Hợi', 'Thân']), 'Kiếp Sát', 'phu-tinh');
  them(4 + chiNam, 'Long Trì', 'phu-tinh');
  them(10 - chiNam, 'Phượng Các', 'phu-tinh');
  them(10 - chiNam, 'Giải Thần', 'phu-tinh');
  them(6 - chiNam, 'Thiên Khốc', 'phu-tinh');
  them(6 + chiNam, 'Thiên Hư', 'phu-tinh');
  them(9 + chiNam, 'Thiên Đức', 'phu-tinh');
  them(5 + chiNam, 'Nguyệt Đức', 'phu-tinh');
  them(3 - chiNam, 'Hồng Loan', 'phu-tinh');
  them(9 - chiNam, 'Thiên Hỷ', 'phu-tinh');
  const coQua = [[2, 10], [2, 10], [5, 1], [5, 1], [5, 1], [8, 4], [8, 4], [8, 4], [11, 7], [11, 7], [11, 7], [2, 10]][chiNam];
  them(coQua[0], 'Cô Thần', 'phu-tinh');
  them(coQua[1], 'Quả Tú', 'phu-tinh');
  them([5, 1, 9][chiNam % 3], 'Phá Toái', 'phu-tinh'); // Tý Ngọ Mão Dậu→Tỵ, Thìn Tuất Sửu Mùi→Sửu, Dần Thân Tỵ Hợi→Dậu

  // Hoả, Linh
  const khoiHoa = theoTamHop(chiNam, ['Dần', 'Mão', 'Sửu', 'Dậu']);
  const khoiLinh = theoTamHop(chiNam, ['Tuất', 'Tuất', 'Mão', 'Tuất']);
  them(khoiHoa + huong * g, 'Hỏa Tinh', 'sat-tinh');
  them(khoiLinh - huong * g, 'Linh Tinh', 'sat-tinh');

  // Sao theo tháng
  const taPhu = mod(4 + (m - 1), 12), huuBat = mod(10 - (m - 1), 12);
  them(taPhu, 'Tả Phù', 'cat-tinh');
  them(huuBat, 'Hữu Bật', 'cat-tinh');
  them(9 + (m - 1), 'Thiên Hình', 'phu-tinh');
  them(1 + (m - 1), 'Thiên Riêu', 'phu-tinh');
  them(1 + (m - 1), 'Thiên Y', 'phu-tinh');
  them(8 + (m - 1), 'Thiên Giải', 'phu-tinh');
  them(7 + (m - 1), 'Địa Giải', 'phu-tinh');
  them(C(['Tuất', 'Tỵ', 'Thìn', 'Dần', 'Mùi', 'Mão', 'Hợi', 'Mùi', 'Dần', 'Ngọ', 'Tuất', 'Dần'][m - 1]), 'Thiên Nguyệt', 'phu-tinh');
  them(C(['Tỵ', 'Thân', 'Dần', 'Hợi'][(m - 1) % 4]), 'Thiên Vu', 'phu-tinh');
  them(C(['Dần', 'Tý', 'Tuất', 'Thân', 'Ngọ', 'Thìn'][(m - 1) % 6]), 'Âm Sát', 'phu-tinh');
  them(8 + 2 * Math.floor((m - 1) / 2), 'Nguyệt Giải', 'phu-tinh');

  // Sao theo giờ
  const xuong = mod(10 - g, 12), khuc = mod(4 + g, 12);
  them(xuong, 'Văn Xương', 'cat-tinh');
  them(khuc, 'Văn Khúc', 'cat-tinh');
  them(11 - g, 'Địa Không', 'sat-tinh');
  them(11 + g, 'Địa Kiếp', 'sat-tinh');
  them(6 + g, 'Thai Phụ', 'phu-tinh');
  them(2 + g, 'Phong Cáo', 'phu-tinh');

  // Sao theo ngày
  them(taPhu + (d - 1), 'Tam Thai', 'phu-tinh');
  them(huuBat - (d - 1), 'Bát Tọa', 'phu-tinh');
  them(xuong + (d - 1) - 1, 'Ân Quang', 'phu-tinh');
  them(khuc - (d - 1) + 1, 'Thiên Quý', 'phu-tinh');

  // Cố định / theo cung
  them(chiNam - (m - 1) + g, 'Đẩu Quân', 'co-dinh');
  them(menh + chiNam, 'Thiên Tài', 'co-dinh');
  them(than + chiNam, 'Thiên Thọ', 'co-dinh');
  them(4, 'Thiên La', 'co-dinh');
  them(10, 'Địa Võng', 'co-dinh');
  them(menh + 5, 'Thiên Thương', 'co-dinh');
  them(menh + 7, 'Thiên Sứ', 'co-dinh');

  // Tứ Hoá (gắn vào cung có sao gốc)
  const tenHoa = ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'];
  bangTuHoa(o)[canNam].forEach((goc, i) => {
    const c = cung.find((x) => x.sao.some((s) => s.ten === goc))!;
    const h: Sao = { ten: tenHoa[i], nhom: 'tu-hoa', goc };
    const dt = dacTinhPhu(tenHoa[i], c.chi);
    if (dt) h.dacTinh = dt;
    c.sao.push(h);
  });

  // Vòng Tràng Sinh
  const khoiTS = KHOI_TRANG_SINH[soCuc];
  VONG_TRANG_SINH.forEach((ten, i) => { cung[mod(khoiTS + huong * i, 12)].trangSinh = ten; });

  // Tuần, Triệt
  const chiGiap = mod(chiNam - canNam, 12);
  cung[mod(chiGiap + 10, 12)].tuan = true;
  cung[mod(chiGiap + 11, 12)].tuan = true;
  const triet = mod(8 - 2 * (canNam % 5), 12);
  cung[triet].triet = true;
  cung[triet + 1].triet = true;

  // Tiểu vận: Dần-Ngọ-Tuất khởi Thìn, Thân-Tý-Thìn Tuất, Tỵ-Dậu-Sửu Mùi, Hợi-Mão-Mùi Sửu; nam thuận, nữ nghịch
  // (tuỳ chọn: theo âm dương như đại vận)
  const khoiTV = theoTamHop(chiNam, ['Tuất', 'Mùi', 'Thìn', 'Sửu']);
  const tvThuan = o.tieuHan === 'theo-am-duong' ? thuan : nam;
  for (let k = 0; k < 12; k++) cung[mod(khoiTV + (tvThuan ? k : -k), 12)].tieuVan = mod(chiNam + k, 12);

  const qh = sinhKhac(naCuc.hanh, banMenh.hanh);
  const quanHeMenhCuc = {
    'binh-hoa': 'Mệnh Cục bình hoà', sinh: 'Cục sinh Mệnh', 'duoc-sinh': 'Mệnh sinh Cục', khac: 'Cục khắc Mệnh', 'bi-khac': 'Mệnh khắc Cục',
  }[qh];

  return {
    dauVao: dv, tuyChon: o, canNam, chiNam, tenNam: ccNam.ten,
    amDuong: `${duong ? 'Dương' : 'Âm'} ${nam ? 'Nam' : 'Nữ'}` as LaSo['amDuong'],
    thuan, thangTinh: m,
    banMenh, cuc: { so: soCuc, hanh: naCuc.hanh, ten: TEN_CUC[soCuc] }, quanHeMenhCuc,
    amDuongLy: (menh % 2 === 0) === duong ? 'Âm dương thuận lý' : 'Âm dương nghịch lý',
    menh, than, thanCu: cung[than].ten,
    menhChu: MENH_CHU[menh], thanChu: THAN_CHU[chiNam],
    cung,
  };
}

/** Lập lá số từ ngày giờ sinh (dương hoặc âm lịch) — gọi tv-lich để chuẩn hoá giờ và đổi lịch. */
export function lapLaSo(
  sinh: DauVaoSinh & { gioiTinh: GioiTinh; hoTen?: string },
  tuyChonSinh: TuyChonSinh = {},
  tuyChon: TuyChonAnSao = {},
): LaSo {
  const tt = lapThongTinSinh(sinh, tuyChonSinh);
  const ls = anLaSo({
    namAm: tt.am.nam, thangAm: tt.am.thang, ngayAm: tt.am.ngay, nhuan: tt.am.nhuan,
    chiGio: tt.chiGio, gioiTinh: sinh.gioiTinh, hoTen: sinh.hoTen,
  }, tuyChon);
  ls.thongTinSinh = tt;
  return ls;
}

// ───────────────────────────── Tra cứu & vận hạn ─────────────────────────────

/** Cung (địa chi) chứa sao `ten`, hoặc -1. */
export const timSao = (ls: LaSo, ten: string) => ls.cung.findIndex((c) => c.sao.some((s) => s.ten === ten));
/** Cung theo tên cung chức. */
export const cungTheoTen = (ls: LaSo, ten: (typeof TEN_CUNG)[number]) => ls.cung.find((c) => c.ten === ten)!;
/** Tam phương tứ chính của một cung: [bản cung, xung chiếu, tam hợp 1, tam hợp 2]. */
export const tamPhuongTuChinh = (chi: number) => [chi, mod(chi + 6, 12), mod(chi + 4, 12), mod(chi + 8, 12)];

export type LuuNien = {
  nam: number; tenNam: string; tuoi: number;
  daiVan: number; // chi cung đại vận
  tieuVan: number; // chi cung tiểu vận
  luuThaiTue: number;
  sao: Array<{ ten: string; chi: number }>; // sao lưu (tiền tố "L.")
  /** Sao lưu của đại vận (tiền tố "ĐV."): Tứ Hoá, Lộc Tồn, Kình, Đà, Khôi, Việt, Xương, Khúc theo can cung đại vận; Mã theo chi. */
  daiVanSao: Array<{ ten: string; chi: number }>;
  daiVanCan?: number;
};

/** Sao lưu theo một can (và chi để an Thiên Mã), với tiền tố `tien`. */
function saoLuuTheoCan(ls: LaSo, can: number, chi: number, tien: string, coThem: boolean) {
  const loc = LOC_TON[can];
  const sao: Array<{ ten: string; chi: number }> = [
    { ten: `${tien}Lộc Tồn`, chi: loc },
    { ten: `${tien}Kình Dương`, chi: mod(loc + 1, 12) },
    { ten: `${tien}Đà La`, chi: mod(loc - 1, 12) },
    { ten: `${tien}Thiên Mã`, chi: theoTamHop(chi, ['Dần', 'Hợi', 'Thân', 'Tỵ']) },
  ];
  if (coThem) sao.push(
    { ten: `${tien}Thiên Khôi`, chi: KHOI[can] }, { ten: `${tien}Thiên Việt`, chi: VIET[can] },
    { ten: `${tien}Văn Xương`, chi: LUU_XUONG[can] }, { ten: `${tien}Văn Khúc`, chi: LUU_KHUC[can] },
  );
  ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ'].forEach((ten, i) => {
    sao.push({ ten: `${tien}${ten}`, chi: timSao(ls, bangTuHoa(ls.tuyChon)[can][i]) });
  });
  return sao;
}

/** Vận hạn của năm âm `namXem`: cung đại vận, tiểu vận, và các sao lưu chính. */
export function luuNien(ls: LaSo, namXem: number): LuuNien {
  const cc = canChiNam(namXem);
  const tuoi = namXem - ls.dauVao.namAm + 1;
  const daiVan = ls.cung.find((c) => tuoi >= c.daiVan.tu && tuoi <= c.daiVan.den)?.chi ?? -1;
  const tieuVan = ls.cung.find((c) => c.tieuVan === cc.chi)!.chi;
  const [loc, kinh, da, ma, ...hoa] = saoLuuTheoCan(ls, cc.can, cc.chi, 'L.', false);
  const sao: Array<{ ten: string; chi: number }> = [
    { ten: 'L.Thái Tuế', chi: cc.chi }, loc, kinh, da, ma,
    { ten: 'L.Tang Môn', chi: mod(cc.chi + 2, 12) },
    { ten: 'L.Bạch Hổ', chi: mod(cc.chi + 8, 12) },
    { ten: 'L.Thiên Khốc', chi: mod(6 - cc.chi, 12) },
    { ten: 'L.Thiên Hư', chi: mod(6 + cc.chi, 12) },
    ...hoa,
  ];
  const daiVanCan = daiVan >= 0 ? ls.cung[daiVan].can : undefined;
  const daiVanSao = daiVanCan === undefined ? [] : saoLuuTheoCan(ls, daiVanCan, daiVan, 'ĐV.', true);
  return { nam: namXem, tenNam: cc.ten, tuoi, daiVan, tieuVan, luuThaiTue: cc.chi, sao, daiVanSao, daiVanCan };
}
