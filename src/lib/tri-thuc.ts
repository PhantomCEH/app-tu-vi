// tv-tri-thuc — dữ liệu tri thức Tử Vi (Nam phái, Việt Nam) cho luận giải.
//
// NGUYÊN TẮC
// - Dữ kiện (Nam/Bắc đẩu, âm dương, ngũ hành, danh hiệu, "chủ …", điều kiện cách cục) lấy theo nguồn trong KHO DU LIEU,
//   ghi ở trường `nguon` (đường dẫn tương đối trong kho). Đã đối chiếu: references/doi-chieu-tri-thuc.md.
// - Lời diễn giải (`tot`, `xau`, `y`) là văn tự soạn, NGẮN, viết theo lối "thường / dễ / nên" — không chép nguyên văn bài
//   của các trang (bản quyền) và không phán chắc chắn về bệnh tật, tai nạn, sinh tử.
// - Không phụ thuộc tv-an-sao: tên sao trùng đúng với tên an-sao.ts sinh ra (vd. "Tả Phù", "Hóa Kỵ").

export type Hanh = 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';
export type TinhChat = 'cat' | 'hung' | 'trung';

export type SaoTriThuc = {
  ten: string;
  dau?: 'Nam Đẩu' | 'Bắc Đẩu' | 'Nam Bắc Đẩu' | 'Trung Thiên';
  amDuong?: 'Âm' | 'Dương';
  hanh: Hanh;
  hanhPhu?: Hanh; // "đới …"
  danhHieu: string[]; // Đế tinh, Tài tinh…
  chu: string; // "chủ …" theo nguồn
  tinhChat: TinhChat;
  tuKhoa: string[]; // từ khoá ngắn để hiển thị
  tot: string; // khi sáng sủa / gặp sao hợp
  xau: string; // khi hãm / gặp sát tinh
  hop?: string[]; // sao làm tốt thêm
  ky?: string[]; // sao làm xấu đi
  nguon: string[];
};

const C15 = 'sonchu.vn/nghien-cuu/chuong-15-dac-tinh-sao.md';
const DT = 'sonchu.vn/nghien-cuu/dac-tinh-cua-cac-tinh-dau-trong-la-so-tu-vi.md';
const CC = 'sonchu.vn/nghien-cuu/chuong-11-cach-cuc-tinh-giai.md';

// ───────────────────────────── 14 chính tinh ─────────────────────────────

const chinh = (ten: string, dau: SaoTriThuc['dau'], amDuong: 'Âm' | 'Dương', hanh: Hanh, danhHieu: string[], chu: string,
  tinhChat: TinhChat, tuKhoa: string[], tot: string, xau: string, hop: string[], ky: string[], them: string[] = []): SaoTriThuc =>
  ({ ten, dau, amDuong, hanh, danhHieu, chu, tinhChat, tuKhoa, tot, xau, hop, ky, nguon: [C15, DT, ...them] });

export const CHINH_TINH: Record<string, SaoTriThuc> = Object.fromEntries([
  chinh('Tử Vi', 'Nam Bắc Đẩu', 'Dương', 'Thổ', ['Đế tinh'], 'uy quyền, tài lộc, phúc đức', 'cat',
    ['lãnh đạo', 'tự trọng', 'nghiêm trang'],
    'Có khí chất người đứng đầu, đứng đắn, được nể trọng; cung nào có Tử Vi sáng thì việc của cung đó thường có chỗ dựa.',
    'Ở Tý, Ngọ… nếu bình hoà hay gặp Kình, Đà, Không, Kiếp, Tuần, Triệt thì uy lực giảm, dễ tự cao mà thiếu người giúp.',
    ['Thiên Phủ', 'Thiên Tướng', 'Tả Phù', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt', 'Lộc Tồn', 'Thiên Mã', 'Thất Sát'],
    ['Kình Dương', 'Đà La', 'Địa Không', 'Địa Kiếp'], ['sonchu.vn/nghien-cuu/chuong-8-cung-menh-tu-vi.md']),
  chinh('Thiên Cơ', 'Nam Đẩu', 'Âm', 'Mộc', ['Thiện tinh'], 'huynh đệ, phúc thọ', 'cat',
    ['mưu trí', 'linh hoạt', 'khéo tay'],
    'Nhanh trí, giỏi tính toán, kế hoạch; hợp công việc cần suy nghĩ, kỹ thuật, tham mưu.',
    'Khi hãm dễ suy nghĩ nhiều mà thiếu quyết đoán, hay thay đổi, tính toán vụn vặt.',
    ['Thái Âm', 'Thiên Lương', 'Cự Môn', 'Văn Xương', 'Văn Khúc', 'Hóa Khoa'], ['Hóa Kỵ', 'Đà La', 'Linh Tinh']),
  chinh('Thái Dương', 'Nam Đẩu', 'Dương', 'Hỏa', ['Quý tinh'], 'quan lộc; tượng cha, chồng, người nam trong nhà', 'cat',
    ['quang minh', 'hào phóng', 'danh tiếng'],
    'Sáng sủa thì cởi mở, rộng rãi, thích giúp người, dễ có danh; tốt cho việc công, việc cần xuất hiện trước đám đông.',
    'Hãm (ban đêm, từ Thân tới Tý) thì vất vả hơn, hay lo cho người khác mà mình thiệt, cần để ý sức khoẻ mắt và quan hệ với cha. Đang sáng mà gặp Hóa Kỵ thì nhiều sách cho là không hại, có khi thêm đẹp.',
    ['Thái Âm', 'Thiên Lương', 'Hóa Lộc', 'Hóa Quyền', 'Văn Xương', 'Văn Khúc'], ['Hóa Kỵ', 'Đà La', 'Thiên Hình'],
    ['sonchu.vn/nghien-cuu/chuong-10-cung-menh-thai-duong.md']),
  chinh('Vũ Khúc', 'Bắc Đẩu', 'Âm', 'Kim', ['Tài tinh'], 'tài lộc', 'cat',
    ['quyết đoán', 'thực tế', 'tài chính'],
    'Cứng rắn, làm việc dứt khoát, có đầu óc về tiền bạc; hợp tài chính, kinh doanh, kỹ thuật.',
    'Hãm (Tỵ, Hợi) dễ cố chấp, nóng vội trong chuyện tiền; mang tính cô độc nên chuyện tình cảm hay muộn hoặc lạnh.',
    ['Thiên Phủ', 'Thiên Tướng', 'Lộc Tồn', 'Hóa Lộc', 'Tả Phù', 'Hữu Bật'], ['Phá Quân', 'Kình Dương', 'Hóa Kỵ', 'Địa Kiếp']),
  chinh('Thiên Đồng', 'Nam Đẩu', 'Dương', 'Thủy', ['Phúc tinh'], 'phúc thọ', 'cat',
    ['ôn hoà', 'hưởng thụ', 'dễ gần'],
    'Hiền hoà, vui vẻ, dễ được người thương; có phúc, gặp khó thường có lối ra.',
    'Hãm thì hay thay đổi, thiếu bền chí, dễ an phận hoặc ngại khó.',
    ['Thái Âm', 'Thiên Lương', 'Hóa Lộc', 'Hóa Quyền'], ['Hóa Kỵ', 'Kình Dương', 'Hỏa Tinh', 'Linh Tinh'],
    ['sonchu.vn/nghien-cuu/chuong-12-cung-menh-thien-dong.md', 'sonchu.vn/nghien-cuu/thien-dong-luan-phan-1.md']),
  chinh('Liêm Trinh', 'Bắc Đẩu', 'Âm', 'Hỏa', ['Tù tinh', 'Đào hoa thứ hai'], 'quan lộc, hình ngục', 'trung',
    ['nguyên tắc', 'mạnh mẽ', 'đa tình'],
    'Sáng sủa thì thẳng thắn, có nguyên tắc, làm việc có kỷ luật; hợp ngành nghề có quy chế, chính quyền, quân đội.',
    'Hãm hoặc gặp sát tinh, Hóa Kỵ, Thiên Hình thì dễ dính thị phi, kiện tụng, rắc rối giấy tờ; tính khí khắt khe.',
    ['Thiên Phủ', 'Thiên Tướng', 'Lộc Tồn', 'Văn Xương', 'Hóa Lộc'], ['Hóa Kỵ', 'Thiên Hình', 'Kình Dương', 'Đà La', 'Phá Quân'],
    ['sonchu.vn/nghien-cuu/chuong-13-cung-menh-liem-trinh.md', 'sonchu.vn/nghien-cuu/y-nghia-sao-liem-trinh.md']),
  chinh('Thiên Phủ', 'Nam Đẩu', 'Âm', 'Thổ', ['Tài tinh', 'Quyền tinh'], 'tài lộc, uy quyền, điền trạch', 'cat',
    ['ổn định', 'giữ của', 'chu đáo'],
    'Ổn trọng, biết lo xa, khéo quản lý và giữ tiền của; là "kho" của lá số.',
    'Gặp Tuần, Triệt, Không, Kiếp thì "kho trống": làm ra mà khó giữ, hay lo lắng về tài chính.',
    ['Tử Vi', 'Thiên Tướng', 'Lộc Tồn', 'Tả Phù', 'Hữu Bật', 'Văn Xương', 'Văn Khúc'], ['Địa Không', 'Địa Kiếp'],
    ['sonchu.vn/nghien-cuu/chuong-14-cung-menh-thien-phu.md']),
  chinh('Thái Âm', 'Bắc Đẩu', 'Âm', 'Thủy', ['Phú tinh'], 'điền trạch, tài lộc; tượng mẹ, vợ, người nữ trong nhà', 'cat',
    ['dịu dàng', 'tinh tế', 'tích luỹ'],
    'Sáng sủa (ban đêm, từ Thân tới Tý) thì điềm đạm, tinh tế, giỏi tích luỹ tài sản, nhà đất.',
    'Hãm thì hay đa cảm, ưu tư, tài chính lên xuống; cần để ý quan hệ với mẹ hoặc vợ. Đang sáng mà gặp Hóa Kỵ thì nhiều sách cho là không hại.',
    ['Thái Dương', 'Thiên Đồng', 'Thiên Cơ', 'Hóa Lộc', 'Hóa Khoa'], ['Hóa Kỵ', 'Kình Dương', 'Đà La'],
    ['sonchu.vn/nghien-cuu/chuong-15-cung-menh-thai-am.md']),
  chinh('Tham Lang', 'Bắc Đẩu', 'Âm', 'Thủy', ['Đào hoa tinh', 'Hung tinh'], 'hoạ phúc, uy quyền', 'trung',
    ['ham muốn', 'giao tiếp', 'đa tài'],
    'Sáng sủa thì giỏi giao tế, nhiều tài lẻ, có tham vọng và biết nắm cơ hội; phát muộn nhưng bền.',
    'Hãm dễ ham vui, nhiều dục vọng, tiêu xài rộng; gặp Đào, Hồng, Riêu càng nặng chuyện tình cảm. Riêng Tham Lang gặp Hóa Kỵ ở Thìn, Tuất, Sửu, Mùi thì có sách cho là lại giàu.',
    ['Hỏa Tinh', 'Linh Tinh', 'Vũ Khúc', 'Hóa Lộc', 'Hóa Quyền'], ['Hóa Kỵ', 'Đà La', 'Thiên Riêu', 'Đào Hoa'],
    ['sonchu.vn/nghien-cuu/chuong-16-cung-menh-tham-lang.md']),
  chinh('Cự Môn', 'Bắc Đẩu', 'Âm', 'Thủy', ['Ám tinh'], 'ngôn ngữ, thị phi', 'trung',
    ['ăn nói', 'phân tích', 'đa nghi'],
    'Sáng sủa thì lý lẽ sắc bén, giỏi ăn nói, nghiên cứu; hợp nghề dùng lời nói: luật, giảng dạy, truyền thông.',
    'Hãm hoặc gặp Hóa Kỵ thì dễ thị phi, hiểu lầm, nói nhiều thành lỗi; hay nghi ngờ người khác. Gặp Lộc Tồn (nhất là ở Tỵ, Hợi) thì nhiều sách cho là có tài mà chưa gặp thời; Hóa Lộc thì tốt.',
    ['Thái Dương', 'Thiên Cơ', 'Hóa Lộc', 'Hóa Quyền'], ['Hóa Kỵ', 'Kình Dương', 'Đà La'],
    ['sonchu.vn/nghien-cuu/chuong-17-cung-menh-cu-mon.md']),
  chinh('Thiên Tướng', 'Nam Đẩu', 'Dương', 'Thủy', ['Ấn tinh', 'Quyền tinh', 'Dũng tinh'], 'quan lộc, phúc thiện', 'cat',
    ['chính trực', 'trách nhiệm', 'giúp người'],
    'Ngay thẳng, có trách nhiệm, thích bênh vực người yếu; hợp vai trò quản lý, điều phối.',
    'Gặp Tuần, Triệt, hoặc bị Hóa Kỵ và Thiên Lương (hay Hóa Kỵ và Kình Dương) kẹp hai bên ("Hình Kỵ giáp Ấn") thì dễ mất quyền, bị liên luỵ vì việc của người khác.',
    ['Tử Vi', 'Thiên Phủ', 'Lộc Tồn', 'Hóa Lộc'], ['Kình Dương', 'Hóa Kỵ', 'Địa Không', 'Địa Kiếp', 'Thiên Hình', 'Hỏa Tinh', 'Linh Tinh'],
    ['sonchu.vn/nghien-cuu/chuong-18-cung-menh-thien-tuong.md']),
  chinh('Thiên Lương', 'Nam Đẩu', 'Âm', 'Mộc', ['Thọ tinh', 'Ấm tinh'], 'phụ mẫu, phúc thọ', 'cat',
    ['che chở', 'đạo đức', 'từng trải'],
    'Hiền lành, có tâm giúp người, hay được che chở khi gặp nạn; hợp y tế, giáo dục, pháp lý, công tác xã hội.',
    'Hãm thì hay lo chuyện bao đồng, thích lên lớp người khác; gặp Thiên Mã dễ phiêu bạt.',
    ['Thái Dương', 'Thiên Cơ', 'Thiên Đồng', 'Văn Xương', 'Hóa Lộc'], ['Kình Dương', 'Đà La', 'Hóa Kỵ'],
    ['sonchu.vn/nghien-cuu/chuong-19-cung-menh-thien-luong.md']),
  chinh('Thất Sát', 'Nam Đẩu', 'Dương', 'Kim', ['Quyền tinh', 'Dũng tinh'], 'uy vũ, sát phạt', 'trung',
    ['quyết liệt', 'độc lập', 'mạo hiểm'],
    'Gan dạ, dám làm, chịu được áp lực; hợp môi trường cạnh tranh, khởi nghiệp, quân sự, kỹ thuật.',
    'Hãm hoặc gặp nhiều sát tinh thì nóng nảy, liều lĩnh, cuộc đời lên xuống mạnh; nên giữ an toàn khi đi lại, vận động.',
    ['Tử Vi', 'Lộc Tồn', 'Hóa Lộc', 'Hóa Quyền', 'Tả Phù', 'Hữu Bật'], ['Kình Dương', 'Đà La', 'Hỏa Tinh', 'Linh Tinh'],
    ['sonchu.vn/nghien-cuu/chuong-20-cung-menh-that-sat.md']),
  chinh('Phá Quân', 'Bắc Đẩu', 'Âm', 'Thủy', ['Hung tinh', 'Hao tinh'], 'phu thê, hao tán', 'trung',
    ['đổi mới', 'phá cách', 'thẳng thắn'],
    'Dám phá cái cũ làm cái mới, thích thay đổi, tiên phong; hợp công việc cải tổ, sáng tạo.',
    'Hãm dễ bốc đồng, tiêu hao, hay bỏ dở giữa chừng; quan hệ vợ chồng cần nhẫn nại. Gặp Văn Xương, Văn Khúc thường bất lợi (có học mà khó thành); ngoại lệ: Phá Quân ở Tý Ngọ có Tả Hữu, Vũ Phá ở Tỵ Hợi.',
    ['Tử Vi', 'Lộc Tồn', 'Hóa Lộc', 'Hóa Quyền'], ['Hóa Kỵ', 'Kình Dương', 'Đà La', 'Địa Không', 'Địa Kiếp', 'Văn Xương', 'Văn Khúc'],
    ['sonchu.vn/nghien-cuu/chuong-21-cung-menh-pha-quan.md', 'sonchu.vn/nghien-cuu/ban-ve-sao-pha-quan-phan-1.md']),
].map((s) => [s.ten, s]));

// ───────────────────────────── Phụ tinh ─────────────────────────────

const phu = (ten: string, hanh: Hanh, tinhChat: TinhChat, chu: string, tuKhoa: string[], tot: string, xau: string,
  o: Partial<Pick<SaoTriThuc, 'dau' | 'amDuong' | 'hanhPhu' | 'danhHieu' | 'hop' | 'ky' | 'nguon'>> = {}): SaoTriThuc =>
  ({ ten, hanh, tinhChat, chu, tuKhoa, tot, xau, danhHieu: o.danhHieu ?? [], ...o, nguon: o.nguon ?? [C15, DT] });

export const PHU_TINH: Record<string, SaoTriThuc> = Object.fromEntries([
  // Lục sát
  phu('Kình Dương', 'Kim', 'hung', 'sát phạt', ['quyết liệt', 'va chạm'],
    'Đắc địa (Thìn, Tuất, Sửu, Mùi) thì gan dạ, quả quyết, làm nhanh.', 'Hãm thì nóng nảy, dễ xung đột, tai nạn do vội vàng.',
    { dau: 'Bắc Đẩu', amDuong: 'Dương', hanhPhu: 'Hỏa', danhHieu: ['Sát tinh', 'Hình tinh'] }),
  phu('Đà La', 'Kim', 'hung', 'sát phạt', ['trì trệ', 'dây dưa'],
    'Đắc địa (Thìn, Tuất, Sửu, Mùi) thì bền bỉ, kiên trì.', 'Hãm thì việc kéo dài, vướng víu, dễ ấm ức trong lòng.',
    { dau: 'Bắc Đẩu', amDuong: 'Âm', hanhPhu: 'Hỏa', danhHieu: ['Sát tinh', 'Kỵ tinh'] }),
  phu('Hỏa Tinh', 'Hỏa', 'hung', 'sát phạt', ['bộc phát', 'nóng'],
    'Đắc địa (Dần, Mão, Thìn, Tỵ, Ngọ) thì nhanh nhạy, dám làm; gặp Tham Lang có thể phát nhanh.', 'Ngoài đắc địa dễ nóng giận, việc đến nhanh đi nhanh.',
    { dau: 'Nam Đẩu', amDuong: 'Dương', hanhPhu: 'Kim', danhHieu: ['Sát tinh'] }),
  phu('Linh Tinh', 'Hỏa', 'hung', 'sát phạt', ['âm ỉ', 'thâm trầm'],
    'Đắc địa (Dần, Mão, Thìn, Tỵ, Ngọ) thì sâu sắc, có mưu.', 'Ngoài đắc địa dễ buồn bực âm thầm, trở ngại khó thấy trước.',
    { dau: 'Nam Đẩu', amDuong: 'Âm', hanhPhu: 'Kim', danhHieu: ['Sát tinh'] }),
  phu('Địa Không', 'Hỏa', 'hung', 'sát, phá tán', ['hư không', 'ý tưởng lạ'],
    'Đắc địa (Dần, Thân, Tỵ, Hợi) thì nhiều ý tưởng khác người, có thể phát bất ngờ.', 'Hãm thì dễ hao tán, kế hoạch đổ vỡ, được rồi lại mất.',
    { amDuong: 'Âm', danhHieu: ['Sát tinh'] }),
  phu('Địa Kiếp', 'Hỏa', 'hung', 'sát, phá tán', ['biến động', 'mất mát'],
    'Đắc địa (Dần, Thân, Tỵ, Hợi) thì gan, dám làm lớn, phát nhanh.', 'Hãm thì hao tài, việc bị cướp công hoặc mất mát bất ngờ.',
    { amDuong: 'Dương', danhHieu: ['Sát tinh'] }),
  // Lục cát
  phu('Văn Xương', 'Kim', 'cat', 'văn chương, mỹ thuật, khoa giáp', ['học vấn', 'giấy tờ'],
    'Thông minh, hiếu học, có khiếu văn chương, thi cử thuận.', 'Gặp sát tinh, Hóa Kỵ thì học hành, giấy tờ dễ trục trặc.',
    { dau: 'Nam Đẩu', amDuong: 'Dương', hanhPhu: 'Thổ', danhHieu: ['Văn tinh'] }),
  phu('Văn Khúc', 'Thủy', 'cat', 'văn chương, mỹ thuật, khoa giáp', ['nghệ thuật', 'ăn nói'],
    'Có khiếu nghệ thuật, ăn nói duyên dáng, học nhanh.', 'Gặp sát tinh, Hóa Kỵ, Riêu thì dễ sa vào chuyện tình cảm, hoa mỹ bề ngoài.',
    { dau: 'Bắc Đẩu', amDuong: 'Dương', hanhPhu: 'Hỏa', danhHieu: ['Văn tinh'] }),
  phu('Thiên Khôi', 'Hỏa', 'cat', 'khoa giáp, quyền tước', ['quý nhân', 'đỗ đạt'],
    'Thiên Ất quý nhân: hay gặp người giúp đỡ, có lợi cho thi cử, thăng tiến.', 'Gặp Hỏa, Linh, Hình thì quý nhân khó đến, có khi thành áp lực.',
    { dau: 'Nam Đẩu', amDuong: 'Dương', hanhPhu: 'Kim', danhHieu: ['Văn tinh', 'Quý tinh'] }),
  phu('Thiên Việt', 'Hỏa', 'cat', 'khoa giáp, quyền tước', ['quý nhân', 'cơ hội'],
    'Thiên Ất quý nhân: được người giúp, nhất là người khác giới hoặc người ở xa.', 'Gặp Hỏa, Linh, Hình thì giảm tốt.',
    { dau: 'Nam Đẩu', amDuong: 'Âm', hanhPhu: 'Mộc', danhHieu: ['Văn tinh', 'Quý tinh'] }),
  phu('Tả Phù', 'Thổ', 'cat', 'quyền, lệnh: chuyên phò tá, giúp đỡ', ['trợ lực', 'bạn bè'],
    'Có người phò tá, làm việc nhóm tốt; đi với sao tốt thì tốt thêm.', 'Đi với sao xấu thì cũng làm cái xấu nặng thêm.',
    { dau: 'Bắc Đẩu', amDuong: 'Dương', hanhPhu: 'Kim', danhHieu: ['Trợ tinh', 'Phù tinh'] }),
  phu('Hữu Bật', 'Thủy', 'cat', 'quyền, lệnh: chuyên phò tá, giúp đỡ', ['trợ lực', 'hoà nhã'],
    'Có người giúp sức, khéo hoà giải; đi với sao tốt thì tốt thêm.', 'Đi với sao xấu thì cũng làm cái xấu nặng thêm.',
    { dau: 'Bắc Đẩu', amDuong: 'Dương', hanhPhu: 'Thổ', danhHieu: ['Trợ tinh', 'Phù tinh'] }),
  // Lộc Mã
  phu('Lộc Tồn', 'Thổ', 'cat', 'quyền tước, tài lộc, phúc thọ', ['tích luỹ', 'cẩn trọng'],
    'Có lộc, biết giữ của, cẩn trọng; giải bớt tai ương.', 'Bị Kình Đà kẹp hai bên nên hay cô độc; gặp Không Kiếp thì lộc khó giữ.',
    { dau: 'Bắc Đẩu', amDuong: 'Dương', hanhPhu: 'Thủy', danhHieu: ['Quý tinh'] }),
  phu('Thiên Mã', 'Hỏa', 'cat', 'di chuyển, thay đổi', ['xê dịch', 'năng động'],
    'Năng động, hay đi xa, đổi chỗ làm thường gặp cơ hội; gặp Lộc là "Lộc Mã giao trì".', 'Gặp Tuần, Triệt, Hình hoặc hãm thì đi lại vất vả, thay đổi mà không được việc.'),
  // Tứ hoá
  phu('Hóa Lộc', 'Thổ', 'cat', 'tài lộc, may mắn', ['thuận lợi', 'tiền bạc'],
    'Cung nào có Hóa Lộc thì việc của cung đó thuận, dễ sinh lợi.', 'Gặp Không, Kiếp, Hóa Kỵ thì lộc đến rồi đi.', { hanhPhu: 'Mộc' }),
  phu('Hóa Quyền', 'Mộc', 'cat', 'quyền hành, năng lực', ['nắm quyền', 'chủ động'],
    'Tăng uy tín, khả năng quyết định và quản lý.', 'Quá mạnh thì thành cứng nhắc, độc đoán.', { hanhPhu: 'Thủy' }),
  phu('Hóa Khoa', 'Mộc', 'cat', 'danh tiếng, học vấn, giải hạn', ['tiếng tốt', 'thi cử'],
    'Có tiếng tốt, học hành thuận, gặp nạn có người giải.', 'Gặp Hóa Kỵ thì danh dự dễ bị ảnh hưởng.', { hanhPhu: 'Thủy' }),
  phu('Hóa Kỵ', 'Thủy', 'hung', 'trở ngại, ám muội, thị phi', ['vướng mắc', 'đố kỵ'],
    'Đắc địa (Thìn, Tuất, Sửu, Mùi) hoặc gặp Thái Dương, Thái Âm sáng thì bớt xấu, đôi khi thành động lực.', 'Cung có Hóa Kỵ thường là nơi hay vướng mắc, hiểu lầm, phải bỏ nhiều công sức.'),
  // Bộ sao thường dùng
  phu('Thiên Hình', 'Hỏa', 'hung', 'hình pháp, kỷ luật', ['kỷ luật', 'phẫu thuật'],
    'Đắc địa (Dần, Thân, Mão, Dậu) thì nghiêm khắc, hợp quân đội, luật, y khoa.', 'Ngoài các cung đắc địa thì dễ dính kiện tụng, va chạm, phải cẩn thận dao kéo.'),
  phu('Thiên Riêu', 'Thủy', 'hung', 'tình cảm, ám muội', ['đa tình', 'mê hoặc'],
    'Đắc địa (Dần, Mão, Dậu, Tuất) thì duyên dáng, có khiếu thẩm mỹ.', 'Hãm thì dễ vướng chuyện tình cảm rắc rối, hiểu lầm.'),
  phu('Đào Hoa', 'Mộc', 'trung', 'tình duyên, sắc đẹp', ['duyên dáng', 'hấp dẫn'],
    'Có duyên, được người khác giới để ý, hợp nghề giao tiếp, làm đẹp.', 'Gặp Riêu, Tham Lang hãm thì dễ đa tình, rắc rối tình cảm.'),
  phu('Hồng Loan', 'Thủy', 'trung', 'hôn nhân, hỷ sự', ['nhân duyên', 'lương thiện'],
    'Chủ hỷ sự, cưới hỏi; tính tình dịu dàng.', 'Gặp Không, Kiếp, Thiên Không thì duyên đến muộn hoặc lỡ.', { hanhPhu: 'Kim' }),
  phu('Thiên Hỷ', 'Thủy', 'cat', 'vui mừng, hỷ sự', ['tin vui'], 'Chủ tin vui, sinh nở, cưới hỏi.', 'Gặp Tuần, Triệt thì niềm vui bớt trọn.'),
  phu('Thiên Khốc', 'Thủy', 'hung', 'buồn phiền', ['ưu tư', 'tiếng tăm'],
    'Đắc địa (Tý, Ngọ, Mão, Dậu, Sửu, Mùi; đẹp nhất ở Tý, Ngọ) thì có chí, ăn nói có sức nặng.', 'Ngoài các cung đắc địa thì hay buồn lo, nước mắt.', { danhHieu: ['Bại tinh'] }),
  phu('Thiên Hư', 'Thủy', 'hung', 'hư hao, trống trải', ['lo âu'],
    'Đắc địa (Tý, Ngọ, Mão, Dậu, Sửu, Mùi; đẹp nhất ở Tý, Ngọ) thì bớt xấu, đi cùng Khốc thành người có chí.', 'Ngoài các cung đắc địa thì dễ trống trải, lo âu vô cớ.', { danhHieu: ['Bại tinh'] }),
  phu('Tang Môn', 'Mộc', 'hung', 'tang chế, buồn', ['buồn phiền'],
    'Đắc địa (Dần, Thân, Mão, Dậu) thì sâu sắc, có chí.', 'Hãm thì hay buồn phiền, nên lo sức khoẻ người thân lớn tuổi.', { danhHieu: ['Bại tinh'] }),
  phu('Bạch Hổ', 'Kim', 'hung', 'tai nạn, kiện tụng', ['mạnh bạo'],
    'Đắc địa (Dần, Thân, Mão, Dậu) thì can đảm, có tài ăn nói.', 'Hãm thì dễ va chạm, thị phi; cần thận trọng khi đi lại.', { danhHieu: ['Bại tinh'] }),
  phu('Đại Hao', 'Hỏa', 'hung', 'hao tán', ['tiêu tán'],
    'Đắc địa (Dần, Thân, Mão, Dậu) thì hào phóng, dám chi để được việc.', 'Ngoài các cung đắc địa thì dễ hao tiền, mất đồ.', { danhHieu: ['Bại tinh'] }),
  phu('Tiểu Hao', 'Hỏa', 'hung', 'hao tán', ['chi tiêu vặt'],
    'Đắc địa (Dần, Thân, Mão, Dậu) thì bớt xấu.', 'Ngoài các cung đắc địa thì hay hao hụt nhỏ, lặt vặt.', { danhHieu: ['Bại tinh'] }),
  phu('Cô Thần', 'Thổ', 'hung', 'cô độc', ['độc lập'], 'Tự lập, quen làm một mình.', 'Dễ cô đơn, ít được người thân hỗ trợ.'),
  phu('Quả Tú', 'Thổ', 'hung', 'cô độc', ['khép kín'], 'Kín đáo, tự chủ.', 'Dễ lẻ loi trong chuyện tình cảm.'),
  phu('Thiên Không', 'Hỏa', 'hung', 'hư ảo, phá tán', ['viển vông'], 'Gặp Đào Hoa thì khôn khéo, nhiều mưu.', 'Dễ mất mát vì ảo tưởng, kế hoạch không thành.'),
  phu('Long Trì', 'Thủy', 'cat', 'khoa giáp, tài nghệ', ['tài hoa'], 'Đi với Phượng Các thì tài hoa, có tiếng.', 'Gặp Tuần, Triệt thì giảm.'),
  phu('Phượng Các', 'Mộc', 'cat', 'khoa giáp, vinh hiển', ['thanh nhã'], 'Đi với Long Trì thì thanh nhã, có danh.', 'Gặp Tuần, Triệt thì giảm.', { hanhPhu: 'Thổ' }),
  phu('Tam Thai', 'Thủy', 'cat', 'danh vị', ['địa vị'], 'Đi với Bát Tọa thì có địa vị, được tôn trọng.', 'Đứng một mình thì ít tác dụng.'),
  phu('Bát Tọa', 'Mộc', 'cat', 'danh vị', ['địa vị'], 'Đi với Tam Thai thì có địa vị, được tôn trọng.', 'Đứng một mình thì ít tác dụng.'),
  phu('Ân Quang', 'Mộc', 'cat', 'ân huệ', ['được giúp'], 'Được ơn người khác, biết đền đáp; đi với Thiên Quý càng tốt.', 'Gặp Không, Kiếp, Kình, Đà thì giảm (có sách nói gặp Tuần, Triệt cũng giảm).'),
  phu('Thiên Quý', 'Thổ', 'cat', 'ân huệ, quý hiển', ['được giúp'], 'Được người trên nâng đỡ.', 'Gặp Không, Kiếp, Kình, Đà thì giảm (có sách nói gặp Tuần, Triệt cũng giảm).'),
  phu('Thiên Quan', 'Hỏa', 'cat', 'quý nhân, quan lộc', ['quý nhân'], 'Có quý nhân trong công việc.', 'Gặp sát tinh thì giảm.'),
  phu('Thiên Phúc', 'Thổ', 'cat', 'quý nhân, phúc đức', ['quý nhân'], 'Có phúc, gặp quý nhân giúp đỡ.', 'Gặp sát tinh thì giảm.'),
  phu('Thiên Đức', 'Hỏa', 'cat', 'đức độ, giải hạn', ['phúc thiện'], 'Có đức, giải bớt điều xấu.', 'Ít bị ảnh hưởng.'),
  phu('Nguyệt Đức', 'Hỏa', 'cat', 'đức độ, giải hạn', ['phúc thiện'], 'Có đức, giải bớt điều xấu.', 'Ít bị ảnh hưởng.'),
  phu('Giải Thần', 'Mộc', 'cat', 'giải trừ tai ương', ['hoá giải'], 'Giải bớt tai ương, kiện tụng.', 'Ít bị ảnh hưởng.'),
  phu('Thiên Giải', 'Hỏa', 'cat', 'giải trừ tai ương', ['hoá giải'], 'Giải bớt tai ương.', 'Ít bị ảnh hưởng.'),
  phu('Địa Giải', 'Thổ', 'cat', 'giải trừ tai ương', ['hoá giải'], 'Giải bớt tai ương.', 'Ít bị ảnh hưởng.'),
  phu('Thiên Y', 'Thủy', 'cat', 'y dược, chữa bệnh', ['sức khoẻ'], 'Có duyên với y dược, bệnh tật dễ gặp thầy thuốc giỏi.', 'Ít bị ảnh hưởng.'),
  phu('Hoa Cái', 'Kim', 'cat', 'vẻ đẹp, sự kiêu hãnh', ['phong cách'], 'Có phong thái, thích làm đẹp, hợp tôn giáo, nghệ thuật.', 'Dễ kiêu hãnh, xa cách.'),
  phu('Quốc Ấn', 'Thổ', 'cat', 'ấn tín, chức vị', ['chức vụ'], 'Có duyên với chức vụ, quyền ký kết.', 'Gặp Tuần, Triệt thì giảm.'),
  phu('Đường Phù', 'Mộc', 'cat', 'chức vị, nhà cửa', ['chức vụ'], 'Có danh vị, thuận về nhà cửa.', 'Gặp Tuần, Triệt thì giảm.'),
  phu('Thai Phụ', 'Kim', 'cat', 'danh vị, giấy tờ', ['bằng cấp'], 'Thuận về bằng cấp, giấy tờ khen thưởng.', 'Gặp Tuần, Triệt thì giảm.', { hanhPhu: 'Thổ' }),
  phu('Phong Cáo', 'Thổ', 'cat', 'danh vị, giấy tờ', ['bằng cấp'], 'Thuận về bằng cấp, giấy tờ khen thưởng.', 'Gặp Tuần, Triệt thì giảm.', { hanhPhu: 'Thủy' }),
  phu('Thiên Tài', 'Thổ', 'trung', 'tài năng', ['tài năng'], 'Có tài riêng; tác dụng như một Tuần/Triệt nhẹ: làm sao hãm, sao xấu đồng cung bớt hại, làm Thái Dương/Thái Âm hãm sáng lại.', 'Cũng làm sao sáng, sao tốt đồng cung giảm tốt; che bớt Thái Dương/Thái Âm đang sáng.'),
  phu('Thiên Thọ', 'Thổ', 'cat', 'tuổi thọ, hiền hoà', ['hiền hậu'], 'Hiền hoà, sống lâu.', 'Ít bị ảnh hưởng.'),
  phu('Thiên Trù', 'Thổ', 'cat', 'ăn uống', ['ẩm thực'], 'Thuận về ăn uống, hợp nghề ẩm thực.', 'Ít bị ảnh hưởng.'),
  phu('Lưu Niên Văn Tinh', 'Hỏa', 'cat', 'văn chương, thi cử', ['học hành'], 'Thuận thi cử, viết lách.', 'Ít bị ảnh hưởng.'),
  phu('Lưu Hà', 'Thủy', 'hung', 'sông nước, máu huyết', ['sông nước'], 'Ít tác dụng tốt.', 'Nên cẩn thận khi ở gần sông nước.'),
  // ĐX-71: sao theo tháng còn thiếu (Trung Châu, Toàn Thư)
  phu('Thiên Nguyệt', 'Hỏa', 'hung', 'bệnh tật', ['ốm vặt'], 'Ít tác dụng tốt.', 'Dễ ốm vặt, bệnh dây dưa; nên chú ý giữ sức khoẻ (không phải chẩn đoán y khoa).'),
  phu('Thiên Vu', 'Thổ', 'trung', 'kế thừa, tôn giáo', ['thừa kế'], 'Có duyên với việc thừa kế, tôn giáo, huyền học.', 'Ít bị ảnh hưởng.'),
  phu('Âm Sát', 'Thủy', 'hung', 'tiểu nhân ngầm', ['ám hại'], 'Ít tác dụng tốt.', 'Dễ gặp tiểu nhân, việc bị cản ngầm; nên giữ kín kế hoạch.'),
  phu('Nguyệt Giải', 'Hỏa', 'cat', 'giải trừ tai ương', ['hoá giải'], 'Giải bớt tai ương, bệnh tật (Giải Thần tính theo tháng).', 'Ít bị ảnh hưởng.'),
  phu('Kiếp Sát', 'Hỏa', 'hung', 'tai hoạ bất ngờ', ['bất trắc'], 'Ít tác dụng tốt.', 'Dễ gặp việc bất trắc; nên thận trọng.'),
  phu('Phá Toái', 'Hỏa', 'hung', 'đổ vỡ', ['đổ vỡ'], 'Ít tác dụng tốt.', 'Việc dễ dở dang, đồ đạc hư hỏng.', { hanhPhu: 'Kim' }),
  phu('Thiên La', 'Thổ', 'hung', 'vướng mắc', ['bế tắc'], 'Ít tác dụng tốt.', 'Thìn là Thiên La: việc hay bị bó buộc.'),
  phu('Địa Võng', 'Thổ', 'hung', 'vướng mắc', ['bế tắc'], 'Ít tác dụng tốt.', 'Tuất là Địa Võng: việc hay bị bó buộc.'),
  phu('Thiên Thương', 'Thổ', 'hung', 'hao tổn', ['hao tổn'], 'Ít tác dụng tốt.', 'Luôn ở cung Nô Bộc: chủ hao tổn khi hạn đi qua.'),
  phu('Thiên Sứ', 'Thủy', 'hung', 'tai ách', ['trở ngại'], 'Ít tác dụng tốt.', 'Luôn ở cung Tật Ách: chủ trở ngại khi hạn đi qua.'),
  phu('Đẩu Quân', 'Hỏa', 'trung', 'nghiêm khắc', ['nguyên tắc'], 'Nghiêm túc, giữ nguyên tắc.', 'Khắt khe, khó gần.'),
  phu('Thái Tuế', 'Hỏa', 'trung', 'ngôn ngữ, lý lẽ', ['lý lẽ'], 'Ăn nói có lý, có uy.', 'Dễ thị phi, kiện tụng vì lời nói.'),
  phu('Quan Phù', 'Hỏa', 'hung', 'kiện tụng, giấy tờ', ['pháp lý'], 'Hợp nghề pháp lý.', 'Dễ dính kiện tụng, giấy tờ rắc rối.'),
  phu('Bác Sĩ', 'Thủy', 'cat', 'thông minh, học vấn', ['hiểu biết'], 'Thông minh, hiểu biết.', 'Ít bị ảnh hưởng.'),
  phu('Thanh Long', 'Thủy', 'cat', 'hỷ sự, may mắn', ['tin vui'], 'Có tin vui, thuận việc.', 'Ít bị ảnh hưởng.'),
  phu('Hỷ Thần', 'Hỏa', 'cat', 'vui vẻ', ['tin vui'], 'Có niềm vui, tin mừng.', 'Ít bị ảnh hưởng.'),
  phu('Long Đức', 'Thủy', 'cat', 'phúc đức', ['phúc thiện'], 'Được giúp, giải bớt điều xấu.', 'Ít bị ảnh hưởng.'),
  phu('Phúc Đức', 'Thổ', 'cat', 'phúc đức', ['phúc thiện'], 'Được giúp, giải bớt điều xấu.', 'Ít bị ảnh hưởng.'),
  phu('Phục Binh', 'Hỏa', 'hung', 'mưu hại ngầm', ['đề phòng'], 'Ít tác dụng tốt.', 'Nên đề phòng bị lừa, bị nói xấu sau lưng.'),
  phu('Điếu Khách', 'Hỏa', 'hung', 'buồn phiền, ăn nói', ['khoe khoang'], 'Ăn nói hoạt bát.', 'Dễ buồn phiền, nói nhiều thành lỗi.'),
  phu('Tuế Phá', 'Hỏa', 'hung', 'phá hoại', ['ngang ngạnh'], 'Ít tác dụng tốt.', 'Dễ va chạm, cãi cọ.'),
].map((s) => [s.ten, s]));

/** Tra một sao (chính hoặc phụ). Bỏ tiền tố lưu niên "L." và hậu tố "(Đ)". */
export function traSao(ten: string): SaoTriThuc | undefined {
  const goc = ten.replace(/^L\./, '').replace(/ \((?:M|V|Đ|B|H)\)$/, '');
  return CHINH_TINH[goc] ?? PHU_TINH[goc];
}

// ───────────────────────────── 12 cung ─────────────────────────────

export type CungTriThuc = { ten: string; chu: string; xem: string[]; luuY?: string };

export const CUNG_TRI_THUC: Record<string, CungTriThuc> = {
  'Mệnh': { ten: 'Mệnh', chu: 'bản thân: tính cách, tư chất, khuynh hướng cả đời', xem: ['tính cách', 'năng lực', 'hướng đi'], luuY: 'Luôn xét cùng tam phương tứ chính (Tài Bạch, Quan Lộc, Thiên Di) và cung an Thân.' },
  'Phụ Mẫu': { ten: 'Phụ Mẫu', chu: 'cha mẹ, người trên, giấy tờ', xem: ['quan hệ với cha mẹ', 'cấp trên', 'học vấn, giấy tờ'] },
  'Phúc Đức': { ten: 'Phúc Đức', chu: 'phúc phần dòng họ, đời sống tinh thần, tuổi già', xem: ['phúc đức', 'tinh thần', 'họ hàng'], luuY: 'Nhiều sách coi là cung quan trọng thứ hai sau Mệnh.' },
  'Điền Trạch': { ten: 'Điền Trạch', chu: 'nhà cửa, đất đai, môi trường sống', xem: ['nhà đất', 'gia sản', 'nơi ở'] },
  'Quan Lộc': { ten: 'Quan Lộc', chu: 'công việc, sự nghiệp, cách làm việc', xem: ['nghề nghiệp', 'thăng tiến', 'cách làm việc'] },
  'Nô Bộc': { ten: 'Nô Bộc', chu: 'bạn bè, đồng nghiệp, cấp dưới', xem: ['bạn bè', 'cộng sự', 'cấp dưới'] },
  'Thiên Di': { ten: 'Thiên Di', chu: 'ra ngoài xã hội, đi xa, cách người ngoài nhìn mình', xem: ['quan hệ xã hội', 'đi xa', 'cơ hội bên ngoài'] },
  'Tật Ách': { ten: 'Tật Ách', chu: 'sức khoẻ, tai ách', xem: ['thể trạng', 'điểm cần giữ gìn'], luuY: 'Chỉ để tham khảo, không dùng thay chẩn đoán y khoa.' },
  'Tài Bạch': { ten: 'Tài Bạch', chu: 'tiền bạc, cách kiếm và tiêu tiền', xem: ['nguồn thu', 'cách giữ tiền'] },
  'Tử Tức': { ten: 'Tử Tức', chu: 'con cái, học trò, sức sáng tạo', xem: ['con cái', 'người nhỏ tuổi dưới mình'] },
  'Phu Thê': { ten: 'Phu Thê', chu: 'vợ chồng, người yêu', xem: ['tình cảm', 'hôn nhân', 'người phối ngẫu'] },
  'Huynh Đệ': { ten: 'Huynh Đệ', chu: 'anh chị em, bạn thân', xem: ['anh chị em', 'người ngang hàng'] },
};

export const THAN_TRI_THUC = 'Cung an Thân cho biết hậu vận và phần đời mình tự tạo dựng (thường rõ từ khoảng 30–35 tuổi trở đi); Mệnh là phần bẩm sinh.';

// ───────────────────────────── Bộ sao (chòm chính tinh) ─────────────────────────────

export type BoSao = { id: string; ten: string; sao: string[]; y: string };
export const BO_SAO: BoSao[] = [
  { id: 'tu-phu-vu-tuong', ten: 'Tử Phủ Vũ Tướng', sao: ['Tử Vi', 'Thiên Phủ', 'Vũ Khúc', 'Thiên Tướng', 'Liêm Trinh'], y: 'Thiên về ổn định, quản lý, tổ chức; hợp môi trường có hệ thống.' },
  { id: 'sat-pha-tham', ten: 'Sát Phá Tham', sao: ['Thất Sát', 'Phá Quân', 'Tham Lang'], y: 'Thiên về biến động, dám thay đổi và mạo hiểm; đời thường có những bước ngoặt lớn.' },
  { id: 'co-nguyet-dong-luong', ten: 'Cơ Nguyệt Đồng Lương', sao: ['Thiên Cơ', 'Thái Âm', 'Thiên Đồng', 'Thiên Lương'], y: 'Thiên về ổn định, mưu trí, làm công việc chuyên môn hoặc hành chính; không thích tranh đấu.' },
  { id: 'cu-nhat', ten: 'Cự Nhật', sao: ['Cự Môn', 'Thái Dương'], y: 'Thiên về ngôn luận, giao tiếp, giảng giải; nổi tiếng nhờ lời nói hoặc tri thức.' },
];

// ───────────────────────────── Tứ Hoá ─────────────────────────────

export const TU_HOA_Y: Record<string, string> = {
  'Hóa Lộc': 'thuận lợi, sinh lợi, có duyên',
  'Hóa Quyền': 'nắm quyền, chủ động, có uy',
  'Hóa Khoa': 'tiếng tốt, học vấn, được giải nguy',
  'Hóa Kỵ': 'vướng mắc, phải bỏ nhiều công, dễ hiểu lầm',
};

// ───────────────────────────── Cách cục ─────────────────────────────
// Điều kiện ghi bằng lời ở đây; bộ máy nhận diện nằm ở tv-luan-giai (khoá theo `id`).

export type CachCuc = { id: string; ten: string; tinhChat: TinhChat; dieuKien: string; y: string; nguon: string[] };

const cc = (id: string, ten: string, tinhChat: TinhChat, dieuKien: string, y: string, nguon: string[] = [CC]): CachCuc =>
  ({ id, ten, tinhChat, dieuKien, y, nguon });

export const CACH_CUC: CachCuc[] = [
  cc('tu-phu-dong-cung', 'Tử Phủ đồng cung', 'cat', 'Tử Vi và Thiên Phủ cùng ở Mệnh (Dần hoặc Thân).', 'Vững vàng, có tầm; nhưng hai sao "vua" cùng chỗ cần thêm sao phụ tá, thiếu thì dễ thấy đơn độc.'),
  cc('phu-tuong-trieu-vien', 'Phủ Tướng triều viên', 'cat', 'Thiên Phủ và Thiên Tướng cùng hội về Mệnh: một sao thủ Mệnh và sao kia ở tam hợp, hoặc cả hai chiếu về Mệnh vô chính diệu; Thiên Tướng không bị Tuần, Triệt.', 'Được người trên quý mến, nâng đỡ; có thêm cát tinh thì cấp bậc càng cao.', [CC, 'KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('tu-phu-trieu-vien', 'Tử Phủ triều viên', 'cat', 'Tử Vi và Thiên Phủ chiếu về Mệnh từ tam phương (không ở Mệnh).', 'Gần gũi người có địa vị và được họ giúp; gặp nhiều sát tinh thì giảm.'),
  cc('minh-chau-xuat-hai', 'Minh châu xuất hải', 'cat', 'Mệnh ở Mùi không chính tinh, Thái Dương ở Mão, Thái Âm ở Hợi chiếu về.', 'Tâm sáng, rộng lượng, nhiều hứng thú, dễ có danh.'),
  cc('nhat-nguyet-tinh-minh', 'Nhật Nguyệt tịnh minh', 'cat', 'Thái Dương và Thái Âm đều sáng (miếu/vượng) và cùng hội về tam phương tứ chính của Mệnh.', 'Sáng sủa, thuận lợi tương tự Minh châu xuất hải.'),
  cc('nhat-chieu-loi-mon', 'Nhật chiếu lôi môn', 'cat', 'Thái Dương (cùng Thiên Lương) thủ Mệnh ở Mão, người sinh ban ngày (giờ Mão đến giờ Thân).', 'Hào sảng, khảng khái, thích giúp người.'),
  cc('nguyet-lang-thien-mon', 'Nguyệt lãng thiên môn', 'cat', 'Thái Âm thủ Mệnh ở Hợi, người sinh ban đêm (giờ Dậu đến giờ Dần).', 'Ôn hoà, suy nghĩ sâu, có khiếu thẩm mỹ.'),
  cc('cu-co-dong-lam', 'Cự Cơ đồng lâm', 'cat', 'Cự Môn và Thiên Cơ cùng thủ Mệnh ở Mão hoặc Dậu (Mão tốt hơn).', 'Ăn nói, mưu lược giỏi; hợp kinh doanh, nghiên cứu.'),
  cc('co-nguyet-dong-luong', 'Cơ Nguyệt Đồng Lương', 'cat', 'Chính tinh ở Mệnh, Tài, Quan, Di đều thuộc Thiên Cơ, Thái Âm, Thiên Đồng, Thiên Lương (có ít nhất 3 sao).', 'Đầu óc tốt, làm việc có trước có sau; hợp công chức, chuyên môn, phò tá hơn là tự đứng đầu.'),
  cc('thach-trung-an-ngoc', 'Thạch trung ẩn ngọc', 'cat', 'Cự Môn thủ Mệnh ở Tý hoặc Ngọ, tam phương tứ chính có Hóa Lộc, Hóa Quyền, Hóa Khoa hoặc Lộc Tồn.', 'Có hoài bão, kiến giải riêng; phải qua rèn giũa, thường thành đạt muộn.'),
  cc('nhat-le-trung-thien', 'Nhật lệ trung thiên', 'cat', 'Thái Dương thủ Mệnh ở Ngọ.', 'Hào phóng, giao du rộng, có khả năng lãnh đạo.'),
  cc('cu-nhat-dong-cung', 'Cự Nhật đồng cung', 'cat', 'Cự Môn và Thái Dương cùng thủ Mệnh ở Dần hoặc Thân (Dần tốt hơn).', 'Cá tính mạnh, ăn nói giỏi; sự nghiệp càng cao càng nhiều cạnh tranh.'),
  cc('nguyet-sinh-thuong-hai', 'Nguyệt sinh thương hải', 'cat', 'Thiên Đồng và Thái Âm cùng thủ Mệnh ở Tý.', 'Quang minh, công chính; hợp việc thanh cao, giám sát.'),
  cc('nhat-nguyet-chieu-bich', 'Nhật Nguyệt chiếu bích', 'cat', 'Thái Dương và Thái Âm cùng ở cung Điền Trạch tại Sửu hoặc Mùi.', 'Thuận về nhà đất, dễ có bất động sản.'),
  cc('tham-vu-dong-hanh', 'Tham Vũ đồng hành', 'cat', 'Vũ Khúc và Tham Lang cùng thủ Mệnh ở Sửu hoặc Mùi.', 'Kiên nghị, chịu khó; thường phát sau 30 tuổi, thành công ở xa quê.'),
  cc('nhat-nguyet-giap-menh', 'Nhật Nguyệt giáp Mệnh', 'cat', 'Thái Dương và Thái Âm ở hai cung kẹp hai bên Mệnh, cả hai không hãm.', 'Được người trên nâng đỡ, tài và danh cùng thuận.'),
  cc('anh-tinh-nhap-mieu', 'Anh tinh nhập miếu', 'cat', 'Phá Quân thủ Mệnh ở Tý hoặc Ngọ.', 'Thích đổi mới, gan lớn, dám đầu tư; thành bại đến nhanh.'),
  cc('that-sat-trieu-dau', 'Thất Sát triều đẩu', 'cat', 'Thất Sát thủ Mệnh ở Dần hoặc Thân, không có sát tinh đồng cung, tam phương tứ chính có cát tinh. (Trung Châu gọi Thân là triều đẩu, Dần là ngưỡng đẩu.)', 'Ý chí mạnh, chịu khổ giỏi, qua nhiều lần thất bại mà nên việc.', [CC, 'KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('that-sat-nguong-dau', 'Thất Sát ngưỡng đẩu', 'cat', 'Thất Sát thủ Mệnh ở Tý hoặc Ngọ, không có sát tinh đồng cung, tam phương tứ chính có cát tinh.', 'Có chí lớn, tự lập; thành công nhờ bền bỉ, nhưng phải trải qua thử thách.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('ma-dau-doi-kiem', 'Mã đầu đới kiếm', 'cat', 'Mệnh ở Ngọ có Kình Dương (người tuổi Bính, Mậu), cùng Thiên Đồng–Thái Âm, Tham Lang hoặc Thất Sát; Mệnh không có Hỏa, Linh, Thiên Hình, Hóa Kỵ; tam phương có Hóa Lộc, Quyền hoặc Khoa.', 'Lập nghiệp xa, khởi đầu khó khăn nhưng có uy, về sau dễ thành công.',
    ['sonchu.vn/nghien-cuu/sao-kinh-duong-trong-tu-vi.md', 'sonchu.vn/nghien-cuu/kinh-duong-va-da-la.md', 'KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('ma-dau-doi-kiem-pha', 'Mã đầu đới kiếm (phá cách)', 'trung', 'Mệnh ở Ngọ có Kình Dương nhưng không đủ điều kiện đắc cách (thiếu chính tinh hợp, thiếu cát hoá, hoặc gặp Hỏa, Linh, Hình, Kỵ).', 'Hay phải bôn ba, khởi đầu vất vả; nên giữ an toàn khi đi lại, vận động. Phượng Các, Giải Thần giúp giảm.',
    ['sonchu.vn/nghien-cuu/sao-kinh-duong-trong-tu-vi.md', 'KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('tam-ky-gia-hoi', 'Tam kỳ gia hội', 'cat', 'Hóa Lộc, Hóa Quyền, Hóa Khoa của năm sinh đều ở tam phương tứ chính của Mệnh.', 'Tài, quyền, danh cùng hội; thuận lợi lớn.', [CC, 'sonchu.vn/nghien-cuu/cach-cuc-tam-ky-gia-hoi.md']),
  cc('hung-tu-trieu-vien', 'Hùng tú triều viên', 'cat', 'Liêm Trinh độc thủ Mệnh ở Thân; tam phương tứ chính không có sát tinh, Hóa Kỵ.', 'Mạnh mẽ, thông minh, tự đòi hỏi cao.', [CC, 'KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('hung-tu-can-nguyen', 'Hùng tú càn nguyên', 'cat', 'Liêm Trinh và Thất Sát thủ Mệnh ở Mùi (ở Sửu không thành), hoặc Thất Sát thủ Mệnh ở Ngọ; tam phương tứ chính không có sát tinh, Hóa Kỵ.', 'Có uy, quyết đoán, dám nhận việc lớn; Liêm Trinh hoá Lộc thì càng đẹp.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('loc-hop-uyen-uong', 'Lộc hợp uyên ương', 'cat', 'Lộc Tồn và Hóa Lộc cùng ở cung Mệnh.', 'Tài vận thịnh, hợp kinh doanh.'),
  cc('song-loc-trieu-vien', 'Song Lộc triều viên', 'cat', 'Lộc Tồn và Hóa Lộc ở hai cung khác nhau trong Tài Bạch, Quan Lộc, Thiên Di, cùng chiếu về Mệnh.', 'Tiền tài sung túc, nhất là từ trung niên nếu biết tiết kiệm.'),
  cc('loc-ma-giao-tri', 'Lộc Mã giao trì', 'cat', 'Lộc Tồn hoặc Hóa Lộc ở Mệnh hay Tài Bạch, Thiên Mã ở cung xung chiếu hoặc tam hợp của cung đó.', 'Có duyên làm ăn xa, buôn bán, gặp quý nhân nơi khác.'),
  cc('ta-huu-dong-cung', 'Tả Hữu đồng cung', 'cat', 'Tả Phù và Hữu Bật cùng ở Mệnh (Sửu hoặc Mùi).', 'Có người giúp, học hành sớm có tiếng.'),
  cc('toa-quy-huong-quy', 'Toạ quý hướng quý', 'cat', 'Thiên Khôi, Thiên Việt: một ở Mệnh, một ở Thiên Di.', 'Đời được nhiều người trên chiếu cố, gặp nạn có người giúp.'),
  cc('van-que-van-hoa', 'Văn quế văn hoa', 'cat', 'Văn Xương và Văn Khúc cùng ở Mệnh tại Sửu hoặc Mùi.', 'Thông minh, hiếu học, có tài văn chương, nghệ thuật.'),
  cc('menh-vo-chinh-dieu', 'Mệnh vô chính diệu', 'trung', 'Cung Mệnh không có chính tinh (mượn chính tinh cung xung chiếu để luận).', 'Hay chịu ảnh hưởng hoàn cảnh; tuổi nhỏ có thể xa gia đình, lớn lên tự lập.',
    [CC, 'sonchu.vn/nghien-cuu/chuong-15-vo-chinh-dieu.md']),
  // Giáp cung (sonchu: nhiều bài, vd. chương 11 phần Tả Hữu; tuvilyso)
  cc('ta-huu-giap-menh', 'Tả Hữu giáp Mệnh', 'cat', 'Tả Phù và Hữu Bật ở hai cung kẹp hai bên Mệnh.', 'Có trợ lực từ hai phía, dễ được giúp.', ['sonchu.vn/nghien-cuu/luc-cat-tinh-luan-ve-sao-ta-phu-huu-bat.md', 'sonchu.vn/nghien-cuu/phan-tich-51-cach-cuc-thuong-gap.md']),
  cc('xuong-khuc-giap-menh', 'Xương Khúc giáp Mệnh', 'cat', 'Văn Xương và Văn Khúc ở hai cung kẹp hai bên Mệnh.', 'Thuận học hành, có danh về văn.', ['sonchu.vn/nghien-cuu/chuong-15-luan-ve-sao-van-xuong-van-khuc-sao-cap-hai.md']),
  cc('kinh-da-giap-menh', 'Kình Đà giáp Mệnh', 'hung', 'Kình Dương và Đà La ở hai cung kẹp hai bên Mệnh (khi Lộc Tồn ở Mệnh).', 'Có lộc nhưng bị kìm kẹp, dễ vất vả giữ của, cô độc.', ['sonchu.vn/nghien-cuu/chuong-23-kinh-duong-da-la.md', 'sonchu.vn/nghien-cuu/luc-sat-tinh-tong-quan.md']),
  cc('khong-kiep-giap-menh', 'Không Kiếp giáp Mệnh', 'hung', 'Địa Không và Địa Kiếp ở hai cung kẹp hai bên Mệnh.', 'Dễ gặp trắc trở, hao tán từ bên ngoài.', ['sonchu.vn/nghien-cuu/phan-tich-51-cach-cuc-thuong-gap.md']),
  // Giáp Ấn (Thiên Tướng thủ Mệnh bị kẹp)
  cc('tai-am-giap-an', 'Tài Ấm giáp Ấn', 'cat', 'Thiên Tướng thủ Mệnh, hai cung kẹp Mệnh có Thiên Lương (Ấm) một bên và Hóa Lộc hoặc Lộc Tồn (Tài) bên kia.', 'Được che chở, thừa hưởng nền tảng sẵn có, dễ được giao việc quan trọng.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('hinh-ky-giap-an', 'Hình Kỵ giáp Ấn', 'hung', 'Thiên Tướng thủ Mệnh, hai cung kẹp Mệnh có Hóa Kỵ một bên và Thiên Lương (hoặc Kình Dương) bên kia. Sách còn có cách "Hình tù giáp Ấn" với ba cách hiểu khác nhau, chưa nhận diện tự động.', 'Dễ bị liên luỵ, vướng thị phi giấy tờ vì việc của người khác; nên rõ ràng hồ sơ, hợp đồng.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('kinh-da-giap-ky', 'Kình Đà giáp Kỵ', 'hung', 'Hóa Kỵ ở Mệnh, Kình Dương và Đà La ở hai cung kẹp Mệnh.', 'Việc hay bị kìm kẹp, dễ vướng mắc kéo dài; nên kiên nhẫn, tránh nóng vội.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('hoa-linh-giap-menh', 'Hỏa Linh giáp Mệnh', 'hung', 'Hỏa Tinh và Linh Tinh ở hai cung kẹp hai bên Mệnh.', 'Dễ bị áp lực, việc hay gấp gáp.', ['sonchu.vn/nghien-cuu/chuong-24-hoa-linh-linh-tinh.md']),
  // Cách cục bổ sung từ rà soát sách (nhận diện theo điều kiện chặt)
  cc('cuc-huong-ly-minh', 'Cực hướng ly minh', 'cat', 'Tử Vi thủ Mệnh ở Ngọ, cung Mệnh không có sát tinh.', 'Có tầm, có uy, dễ được trọng dụng.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('hoa-tham', 'Hỏa Tham / Linh Tham', 'cat', 'Tham Lang thủ Mệnh cùng Hỏa Tinh hoặc Linh Tinh đồng cung (đẹp nhất ở Thìn, Tuất, Sửu, Mùi).', 'Dễ phát nhanh, có dịp bứt phá; cần giữ chừng mực để giữ được thành quả.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('tam-hoa-lien-chau', 'Tam hoá liên châu', 'cat', 'Hóa Lộc, Hóa Quyền, Hóa Khoa ở ba cung liền nhau, cung giữa là Mệnh.', 'Tài, quyền, danh nối nhau; dễ được nâng đỡ.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('khoa-quyen-loc-giap', 'Khoa Quyền Lộc giáp', 'cat', 'Hai trong ba sao Hóa Lộc, Hóa Quyền, Hóa Khoa ở hai cung kẹp Mệnh.', 'Có trợ lực từ hai phía, dễ gặp cơ hội.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('song-loc-giap', 'Song Lộc giáp Mệnh', 'cat', 'Lộc Tồn và Hóa Lộc ở hai cung kẹp Mệnh.', 'Tiền tài có nguồn từ hai phía, dễ được giúp về vật chất.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('quyen-loc-tuan-phung', 'Quyền Lộc tuần phùng', 'cat', 'Hóa Quyền và Hóa Lộc cùng ở Mệnh, hoặc một ở Mệnh một ở tam phương tứ chính.', 'Vừa có quyền vừa có lộc, làm việc dễ có kết quả.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('minh-loc-am-loc', 'Minh Lộc ám Lộc', 'cat', 'Mệnh có Lộc Tồn hoặc Hóa Lộc, cung nhị hợp của Mệnh có Lộc còn lại.', 'Có lộc ngầm, hay được giúp đỡ âm thầm.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('duong-luong-xuong-loc', 'Dương Lương Xương Lộc', 'cat', 'Thái Dương, Thiên Lương, Văn Xương và Lộc Tồn (hoặc Hóa Lộc) cùng ở tam phương tứ chính của Mệnh.', 'Thuận thi cử, học hành, có danh về học vấn.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('dong-luong-dan-than', 'Đồng Lương Dần Thân', 'cat', 'Thiên Đồng và Thiên Lương cùng thủ Mệnh ở Dần hoặc Thân.', 'Hiền hoà, có lòng giúp người, hợp nghề phục vụ, chuyên môn.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('loc-phung-luong-sat', 'Lộc phùng lưỡng sát', 'hung', 'Lộc Tồn hoặc Hóa Lộc ở Mệnh, Địa Không và Địa Kiếp cùng ở tam phương tứ chính.', 'Có lộc mà khó giữ; nên thận trọng với đầu tư, vay mượn.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('loc-ma-khong-vong', 'Lộc Mã gặp Tuần Triệt', 'hung', 'Lộc Tồn hoặc Thiên Mã ở Mệnh, cung Mệnh có Tuần hoặc Triệt.', 'Cơ hội về tiền bạc, đi xa hay bị chậm, dở dang; nên làm chắc từng bước.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('cu-phung-tu-sat', 'Cự phùng tứ sát', 'hung', 'Cự Môn thủ Mệnh, tam phương tứ chính có ít nhất ba trong Kình Dương, Đà La, Hỏa Tinh, Linh Tinh.', 'Dễ vướng thị phi, lời qua tiếng lại; nên cẩn trọng lời nói.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
  cc('nhat-nguyet-phan-boi', 'Nhật Nguyệt phản bối', 'hung', 'Thái Dương và Thái Âm đều hãm và cùng ở tam phương tứ chính của Mệnh.', 'Phải tự lực nhiều, ít được nhờ; thành công đến muộn hơn.', ['KHO DU LIEU/HUYEN HOC (rà soát 2026: Khảo Luận, Tinh Điển, VĐC, Phú Giải…)']),
];

export const NGUON_CHUNG = { C15, DT, CC };
