// Giới thiệu: cách tính, trường phái, quyền riêng tư. Sửa nội dung cho đúng app của bạn.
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

      <h2>Trường phái khác nhau ở đâu</h2>
      <p>Các sách không thống nhất ở Tứ Hoá năm Canh, Nhâm, Mậu và cách tính người sinh tháng nhuận. App ghi rõ lựa chọn đang dùng ở cuối lá số; bạn đổi được trong <b>Tuỳ chọn nâng cao</b> khi lập lá số.</p>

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
