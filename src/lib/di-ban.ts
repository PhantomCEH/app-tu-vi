// Dị bản và trường phái (rà soát KHO DU LIEU/HUYEN HOC, 2026). Chỉ để HIỂN THỊ so sánh:
// app vẫn an sao theo Nam phái; dữ liệu ở đây không đổi cách an hay luận.

export type DongDiBan = { muc: string; app: string; khac: string; nguon: string };

/** ĐX-66: hành, âm dương, miếu hãm có sách ghi khác. */
export const DI_BAN_SAO: DongDiBan[] = [
  { muc: 'Hành Thiên Lương', app: 'Mộc', khac: 'Thổ', nguon: 'Toàn Thư, Trung Châu, nhiều sách Việt' },
  { muc: 'Âm dương Thiên Phủ', app: 'Âm', khac: 'Dương', nguon: 'Toàn Thư, Trung Châu, Luận giải chính tinh' },
  { muc: 'Tham Lang', app: 'Âm Thủy', khac: 'Dương Mộc (đới Thủy)', nguon: 'Toàn Thư, Tinh Điển, Trung Châu' },
  { muc: 'Thất Sát', app: 'Dương Kim', khac: 'Âm Kim, hoặc Hỏa đới Kim', nguon: 'Trung Châu, Tinh Điển, Toàn Thư' },
  { muc: 'Tử Vi', app: 'Dương Thổ', khac: 'Âm Thổ', nguon: 'Tinh Quyết, Khâm Thiên' },
  { muc: 'Hóa Khoa / Hóa Quyền', app: 'Mộc', khac: 'Khoa: Thủy hoặc Kim; Quyền: Hỏa', nguon: 'Toàn Thư, Tinh Điển, Hoa Sơn' },
  { muc: 'Thiên Khốc', app: 'Thủy', khac: 'Kim hoặc Hỏa', nguon: 'Toàn Thư, VĐC, Tử Vân' },
  { muc: 'Văn Khúc, Hữu Bật, Lộc Tồn', app: 'Dương', khac: 'Âm', nguon: 'Tinh Điển, Tinh Quyết (Khảo Luận ghi Dương)' },
  { muc: 'Thiên Cơ ở Sửu, Mùi', app: 'Đắc', khac: 'Hãm', nguon: 'Toàn Thư, Trung Châu, Lập Thành' },
  { muc: 'Thái Âm ở Mùi', app: 'Đắc', khac: 'Hãm (thất huy)', nguon: 'Tinh Điển, Tử Vân, Đàm Đẩu Số' },
  { muc: 'Thái Dương ở Sửu', app: 'Đắc', khac: 'Thất huy', nguon: 'Tinh Điển' },
  { muc: 'Tham Lang ở Tý, Ngọ, Mão, Dậu', app: 'Hãm', khac: 'Vượng (nhưng phú vẫn chê)', nguon: 'Tinh Điển, Đàm Đẩu Số' },
  { muc: 'Thiên Tướng ở Thìn, Tuất', app: 'Vượng', khac: 'Hãm', nguon: 'Lập Thành' },
  { muc: 'Đà La đắc địa', app: 'Thìn Tuất Sửu Mùi', khac: 'Thêm Tỵ, Hợi (hoặc Dần Thân Tỵ Hợi)', nguon: 'Khảo Luận, Luận giải, Lập Thành' },
  { muc: 'Hỏa Tinh, Linh Tinh', app: 'Đắc Dần→Ngọ, hãm còn lại', khac: 'Miếu Dần Ngọ Tuất, hãm Thân Tý Thìn', nguon: 'Tinh Điển, Tinh Quyết, Trung Châu' },
  { muc: 'Văn Xương, Văn Khúc ở Tuất', app: 'Đắc', khac: 'Hãm', nguon: 'Toàn Thư, Trung Châu, Tinh Điển' },
  { muc: 'Thân chủ năm Tý', app: 'Linh Tinh', khac: 'Hỏa Tinh', nguon: 'Quách Ngọc Bội chú, VĐC' },
];

/** ĐX-73: cách an sao có sách làm khác. */
export const DI_BAN_AN_SAO: DongDiBan[] = [
  { muc: 'Khôi Việt năm Canh', app: 'Khôi Ngọ, Việt Dần', khac: 'Khôi Sửu, Việt Mùi', nguon: 'Lập Thành' },
  { muc: 'Hỏa Tinh, Linh Tinh', app: 'Hỏa và Linh đi ngược chiều nhau', khac: 'Cả hai đi thuận', nguon: 'Trung Châu' },
  { muc: 'Thiên Thương, Thiên Sứ', app: 'Thương ở Nô Bộc, Sứ ở Tật Ách', khac: 'Âm nam, dương nữ thì đổi chỗ', nguon: 'Trung Châu' },
  { muc: 'Tuần, Triệt', app: 'Một loại', khac: 'Chia "chính không" và "bàng không"', nguon: 'Trung Châu' },
  { muc: 'Khởi đại hạn', app: 'Từ cung Mệnh', khac: 'Từ Phụ Mẫu hoặc Huynh Đệ', nguon: 'La Hồng Tiên (Toàn Thư)' },
  { muc: 'Tứ Hoá năm Canh', app: 'Dương–Vũ–Âm–Đồng (chọn được)', khac: 'Đồng–Âm, Phủ–Đồng, Đồng–Tướng', nguon: 'Áo Bí, Trung Châu, Bắc phái' },
];

/** ĐX-76: khái niệm của các phái khác, để người đọc sách Trung Châu / Tứ Hoá tra nghĩa. */
export const KHAI_NIEM_PHAI_KHAC: { ten: string; phai: string; y: string }[] = [
  { ten: 'Không khố, lộ khố', phai: 'Trung Châu', y: 'Thiên Phủ không có Lộc, Khoa, phụ tá là "kho rỗng"; kho rỗng lại gặp sát, Kỵ, Không Kiếp là "kho lộ".' },
  { ten: 'Gặp Phủ xem Tướng', phai: 'Trung Châu', y: 'Luận Thiên Phủ phải xem Thiên Tướng ở tam hợp và ngược lại, vì hai sao luôn đi cùng nhau.' },
  { ten: 'Kiến tinh tầm ngẫu', phai: 'Trung Châu', y: 'Gặp một sao thì tìm sao đôi của nó (Tả–Hữu, Xương–Khúc, Khôi–Việt…): đủ đôi thì lực mới rõ.' },
  { ten: 'Phương pháp "phản ứng"', phai: 'Trung Châu', y: 'Sao của đại hạn được xem như tác động lên bản chất cung gốc, không tách rời lá số gốc.' },
  { ten: 'Điệt lộc, lộc trọng', phai: 'Trung Châu', y: 'Lộc của gốc, đại vận, năm chồng lên nhau là "điệt lộc"; quá nhiều lộc lại sinh chuyện.' },
  { ten: 'Phi hoá', phai: 'Tứ Hoá (Khâm Thiên)', y: 'Lấy can của một cung để hoá sao vào cung khác, xem quan hệ giữa hai việc.' },
  { ten: 'Tự hoá', phai: 'Tứ Hoá (Khâm Thiên)', y: 'Can của cung hoá chính sao nằm trong cung đó: việc của cung tự sinh tự tiêu.' },
  { ten: 'Lộc theo Kỵ', phai: 'Tứ Hoá (Khâm Thiên)', y: 'Lộc ở đâu thì xem Kỵ đi đâu: cái được ở chỗ này thường kéo theo cái mất ở chỗ khác.' },
];
