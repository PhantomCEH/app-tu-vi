// Giới thiệu: cách tính, trường phái, quyền riêng tư. Sửa nội dung cho đúng app của bạn.
import { DI_BAN_SAO, DI_BAN_AN_SAO, KHAI_NIEM_PHAI_KHAC, type DongDiBan } from '../lib/di-ban.ts';

const BangDiBan = ({ ds }: { ds: DongDiBan[] }) => (
  <div className="bang-cuon">
    <table className="bang-di-ban">
      <thead><tr><th>Mục</th><th>App (Nam phái)</th><th>Sách khác ghi</th><th>Nguồn</th></tr></thead>
      <tbody>{ds.map((d) => <tr key={d.muc}><td>{d.muc}</td><td>{d.app}</td><td>{d.khac}</td><td className="phu">{d.nguon}</td></tr>)}</tbody>
    </table>
  </div>
);

export default function GioiThieu() {
  return (
    <section className="the van-ban">
      <h1>Giới thiệu</h1>

      <h2>Cách tính</h2>
      <ul>
        <li><b>Âm lịch Việt Nam</b> theo thuật toán Hồ Ngọc Đức, múi giờ UTC+7 (trước 1968 dùng UTC+8 như lịch thời đó). Vì vậy một số năm Tết khác lịch Trung Quốc.</li>
        <li><b>Giờ sinh</b> mặc định quy về giờ chuẩn Việt Nam: tự trừ các giai đoạn đổi múi giờ (miền Nam 1960–1975 dùng UTC+8). Tuỳ chọn giờ mặt trời thực theo kinh độ nơi sinh.</li>
        <li><b>Sinh 23h–24h</b> (giờ Tý muộn) mặc định tính sang ngày hôm sau.</li>
        <li><b>An sao</b> theo Tử Vi Đẩu Số Nam phái phổ biến ở Việt Nam: 14 chính tinh, khoảng 95 phụ tinh, Tuần, Triệt, vòng Tràng Sinh, đại vận, tiểu vận và sao lưu niên.</li>
        <li><b>Miếu, vượng, đắc, hãm</b> của chính tinh theo bảng thông dụng (đã đối chiếu nhiều nguồn). Phụ tinh chỉ ghi đắc/hãm khi nguồn có nói.</li>
      </ul>

      <h2>Tử vi nói gì, không nói gì</h2>
      <p>Lá số cho thấy <b>xu hướng</b>: điểm mạnh, điểm cần để ý và những giai đoạn thuận hay khó. Nó không định sẵn kết cục. Cùng một lá số, cách sống và lựa chọn của mỗi người dẫn tới kết quả khác nhau. Sách Tử Vi Khảo Luận coi cung Thân là cách mình xử thế, tức là phần do mình tự làm nên.</p>

      <h2>Trường phái khác nhau ở đâu</h2>
      <p>Các sách không thống nhất ở Tứ Hoá năm Canh, Nhâm, Mậu, cách tính người sinh tháng nhuận, bảng sao Lưu Hà, chiều đi tiểu hạn và cách khởi hạn tháng. App ghi rõ lựa chọn đang dùng ở cuối lá số; bạn đổi được trong <b>Tuỳ chọn nâng cao</b> khi lập lá số. Mặc định theo số đông các sách Việt đã rà soát.</p>

      <h3>Hành, âm dương, miếu hãm có sách ghi khác</h3>
      <p className="phu">App giữ bảng Nam phái; bảng dưới chỉ để đối chiếu khi đọc sách khác.</p>
      <BangDiBan ds={DI_BAN_SAO} />

      <h3>Cách an sao có sách làm khác</h3>
      <BangDiBan ds={DI_BAN_AN_SAO} />

      <h3>Khái niệm của phái Trung Châu và phái Tứ Hoá</h3>
      <p className="phu">App không luận theo các phái này; phần dưới giải nghĩa thuật ngữ hay gặp khi đọc sách của họ.</p>
      <ul>{KHAI_NIEM_PHAI_KHAC.map((k) => <li key={k.ten}><b>{k.ten}</b> <span className="phu">({k.phai})</span>: {k.y}</li>)}</ul>

      <h2>Quyền riêng tư</h2>
      <ul>
        <li>Ngày giờ sinh nằm sau dấu <code>#</code> trên đường dẫn. Phần này trình duyệt không gửi lên máy chủ.</li>
        <li>Sổ lá số lưu trong trình duyệt của bạn (localStorage). Không có tài khoản, không đồng bộ.</li>
        <li>Ai có link lá số đều xem được ngày giờ sinh trong đó. Chỉ chia sẻ cho người bạn tin.</li>
      </ul>

      <h2>Lưu ý</h2>
      <p>Tử vi là tri thức truyền thống, không phải khoa học dự báo. Lá số và mọi diễn giải chỉ để tham khảo; đừng dựa vào đó cho quyết định về sức khoẻ, tài chính hay pháp lý.</p>
    </section>
  );
}
