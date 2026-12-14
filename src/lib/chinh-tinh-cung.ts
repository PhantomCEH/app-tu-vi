// Ý nghĩa chính tinh theo từng cung chức (11 cung ngoài Mệnh — Mệnh dùng tot/xau trong tri-thuc.ts).
// Dữ kiện theo loạt bài Nam phái trên sonchu.vn (dẫn từ huyenhocvadoisong.com: "đơn thủ tại…", "… đồng cung");
// Nô Bộc theo chương 39 (hệ Trung Châu, không chia vị trí). Lời văn tự soạn, rút gọn và làm nhẹ giọng:
// bỏ các câu phán sinh tử, tù tội, bệnh hiểm, số con/anh em cụ thể — chỉ giữ xu hướng.
//
// Cú pháp dữ liệu (một dòng một mục):
//   # <Tên cung> | <tệp nguồn trong KHO DU LIEU>
//   <Sao>[+<Sao>] | [<Chi,Chi>=]<lời> | <Chi>=<lời> …
// Mục có chi chỉ áp dụng khi sao (hoặc cặp sao) nằm ở chi đó; mục không chi là mặc định.

export const CHINH_TINH_THU_TU = ['Tử Vi', 'Liêm Trinh', 'Thiên Đồng', 'Vũ Khúc', 'Thái Dương', 'Thiên Cơ', 'Thiên Phủ', 'Thái Âm',
  'Tham Lang', 'Cự Môn', 'Thiên Tướng', 'Thiên Lương', 'Thất Sát', 'Phá Quân'] as const;

export const TAT: Record<string, string> = {
  'Tử': 'Tử Vi', 'Liêm': 'Liêm Trinh', 'Đồng': 'Thiên Đồng', 'Vũ': 'Vũ Khúc', 'Nhật': 'Thái Dương', 'Cơ': 'Thiên Cơ', 'Phủ': 'Thiên Phủ',
  'Nguyệt': 'Thái Âm', 'Tham': 'Tham Lang', 'Cự': 'Cự Môn', 'Tướng': 'Thiên Tướng', 'Lương': 'Thiên Lương', 'Sát': 'Thất Sát', 'Phá': 'Phá Quân',
};
export const DIA_CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'] as const;

const DU_LIEU = `
# Phụ Mẫu | sonchu.vn/nghien-cuu/chuong-18-cung-phu-mau.md
Tử | Ngọ=Cha mẹ có địa vị, khá giả và thọ. | Tý=Cha mẹ khá giả.
Tử+Phủ | Cha mẹ giàu có; con được hưởng nhiều từ gia đình.
Tử+Tướng | Cha mẹ vẻ vang, gia đình êm ấm, phúc lộc đầy đủ.
Tử+Sát | Cha mẹ khá giả nhưng hay bất hoà; con khó hợp tính cha mẹ.
Tử+Phá | Gia đình khá giả nhưng hay lục đục; dễ phải xa cha hoặc mẹ từ nhỏ.
Tử+Tham | Cha mẹ ở mức bình thường; dễ sớm xa cách cha hoặc mẹ.
Liêm | Dần,Thân=Cha mẹ không dư dả nhưng có đức; con dễ sớm xa gia đình.
Liêm+Phủ | Cha mẹ giàu có nhưng bất hoà; con không hợp tính cha mẹ.
Liêm+Tướng | Cha mẹ vất vả, hay gặp chuyện bất ngờ; con nên sớm tự lập.
Liêm+Sát | Gia đình nhiều va chạm; cha mẹ và con khó sống gần nhau, dễ sớm xa cách.
Liêm+Tham | Cha mẹ nhiều vất vả, hay xa nhau; con dễ sớm rời gia đình.
Đồng | Mão=Cha mẹ khá giả, mẹ được nhiều thuận lợi hơn cha. | Dậu=Cha mẹ bình thường; nên lưu ý sức khoẻ của mẹ. | Tỵ,Hợi=Cha mẹ hay xa nhau, con thường ở xa cha mẹ nhưng gia đình đủ đầy. | Thìn,Tuất=Gia đình hay bất hoà; cha mẹ và con khó sống chung lâu.
Đồng+Lương | Cha mẹ khá giả và thọ.
Đồng+Nguyệt | Tý=Cha mẹ vẻ vang, có của. | Ngọ=Gia đình hay bất hoà; dễ sớm xa cha hoặc mẹ.
Đồng+Cự | Gia đình thiếu hoà khí; con dễ sớm xa cha mẹ, đi xa thì đỡ xung khắc.
Vũ | Thìn,Tuất=Cha mẹ giàu có, dù sách vẫn lưu ý con dễ sớm xa cha hoặc mẹ.
Vũ+Phủ | Cha mẹ giàu có, vẻ vang.
Vũ+Tướng | Cha mẹ có uy tín và của cải.
Vũ+Tham | Cha mẹ giàu nhưng con không hợp tính; trong nhà thiếu hoà khí.
Vũ+Phá | Cha mẹ bất hoà, con không hợp tính cha mẹ; gia đình dễ phân tán.
Vũ+Sát | Cha mẹ vất vả, hay đau yếu hoặc gặp trắc trở; con nên sớm tự lập.
Nhật | Thìn,Tỵ,Ngọ=Cha mẹ giàu có, có địa vị và thọ; cha được nhiều thuận lợi hơn mẹ. | Tuất,Hợi,Tý=Cha mẹ vất vả; dễ sớm xa cách cha hoặc mẹ.
Nhật+Nguyệt | Cha mẹ khá giả nhưng bất hoà; con khó ở gần cha mẹ.
Nhật+Cự | Dần=Cha mẹ giàu có, có địa vị và thọ. | Thân=Cha mẹ vất vả; dễ sớm xa cách cha hoặc mẹ.
Nhật+Lương | Mão=Cha mẹ giàu có, có địa vị và thọ. | Dậu=Cha mẹ vất vả; dễ sớm xa cách cha hoặc mẹ.
Cơ | Tỵ,Ngọ,Mùi=Cha mẹ khá giả. | Hợi,Tý,Sửu=Cha mẹ bình thường; cha mẹ và con không hợp tính.
Cơ+Nguyệt | Thân=Cha mẹ khá giả. | Dần=Cha mẹ giàu có nhưng dễ sớm xa cha hoặc mẹ; ít thuận cho mẹ.
Cơ+Lương | Cha mẹ giàu sang và thọ.
Cơ+Cự | Gia đình thiếu hoà khí; dễ sớm xa cách cha mẹ.
Phủ | Tỵ,Hợi=Cha mẹ khá giả, có danh phận. | Sửu,Mùi,Mão,Dậu=Cha mẹ giàu có nhưng dễ sớm xa cách cha hoặc mẹ.
Nguyệt | Dậu,Tuất,Hợi=Cha mẹ giàu sang; mẹ được nhiều thuận lợi hơn cha. | Mão,Thìn,Tỵ=Cha mẹ vất vả; dễ sớm xa cách cha hoặc mẹ.
Tham | Thìn,Tuất=Cha mẹ giàu có nhưng con ít được hưởng; trong nhà thiếu hoà khí. | Dần,Thân=Cha mẹ túng thiếu, hay bất hoà và xa nhau. | Tý,Ngọ=Cha mẹ bình thường, trong nhà thiếu hoà khí.
Cự | Tý,Ngọ,Hợi=Cha mẹ giàu sang nhưng không hợp tính con; trong nhà hay tranh cãi. | Tỵ=Cha mẹ hay xa cách nhau. | Thìn,Tuất=Cha mẹ dễ chia lìa khi con còn nhỏ; trong nhà nhiều tranh chấp.
Tướng | Tỵ,Hợi,Sửu,Mùi=Cha mẹ thọ, khá giả nhưng hay bất hoà. | Mão,Dậu=Cha mẹ bình thường, thọ; con nên sớm sống riêng để bớt xung khắc.
Lương | Tý,Ngọ=Cha mẹ nhân hậu, giàu sang và thọ. | Sửu,Mùi=Cha mẹ bình thường, trong nhà thiếu hoà khí. | Tỵ,Hợi=Cha mẹ bất hoà, hay xa nhau; con dễ sớm xa gia đình.
Sát | Dần,Thân=Cha mẹ có địa vị và thọ, dù cha mẹ và con hay khác ý. | Tý,Ngọ=Cha mẹ khá giả nhưng dễ sớm xa cách cha hoặc mẹ. | Thìn,Tuất=Cha mẹ vất vả, sức khoẻ kém, nhiều trắc trở.
Phá | Tý,Ngọ=Cha mẹ khá giả nhưng trong nhà thiếu hoà khí. | Dần,Thân=Cha mẹ bất hoà; con nên ở xa cha mẹ. | Thìn,Tuất=Cha mẹ vất vả, không hợp tính con; dễ sớm xa cách.

# Phúc Đức | sonchu.vn/nghien-cuu/chuong-19-cung-phuc-duc.md
Tử | Ngọ=Phúc dày, tránh được nhiều tai hoạ; họ hàng có người hiển đạt. | Tý=Đời hay gặp may; họ hàng ít người nhưng khá giả.
Tử+Phủ | Đời được như ý, thọ, hưởng phúc; họ hàng đông người giàu sang.
Tử+Tướng | Đời được như ý, thọ, hưởng phúc; họ hàng đông người giàu sang.
Tử+Sát | Phải rời quê, bôn ba mới hưởng phúc và thọ; họ hàng nhiều người giàu sang.
Tử+Phá | Lao tâm, khó yên; rời quê thì khá giả hơn; họ hàng phân tán.
Tử+Tham | Đời ít được như ý, phúc mỏng; họ hàng phân tán.
Liêm | Dần,Thân=Được hưởng phúc; họ hàng ít người, ít của.
Liêm+Phủ | Đời sung túc, phúc thọ đầy đủ; họ hàng nhiều người giàu sang.
Liêm+Tướng | Được hưởng phúc; họ hàng khá giả nhưng ít người.
Liêm+Phá | Vất vả, nên lập nghiệp xa quê; họ hàng phân tán.
Liêm+Tham | Phúc mỏng, nhiều trắc trở; họ hàng nhiều người vất vả.
Liêm+Sát | Hay gặp nguy hiểm, nên lập nghiệp xa quê để được yên; phúc mỏng.
Đồng | Mão=Hưởng phúc, thọ nhưng hay đổi chí hướng, công việc; càng xa nhà càng tốt. | Dậu=Lao tâm, hay đổi việc mà khó như ý; phúc mỏng. | Tỵ,Hợi=Đời sung túc; nên đi xa, đổi chỗ để thêm phúc thọ. | Thìn,Tuất=Vui ít buồn nhiều, hay vướng khẩu thiệt, kiện tụng; nên sớm tự lập xa nhà.
Đồng+Lương | Đời thanh nhàn, hưởng phúc, thọ; họ hàng nhiều người hiển đạt.
Đồng+Nguyệt | Tý=Hưởng phúc, thọ; nên lập nghiệp xa quê; họ hàng hiển đạt. | Ngọ=Phải rời quê bôn ba mới yên thân; họ hàng ngày một sa sút.
Đồng+Cự | Vui ít buồn nhiều, hay vướng thị phi, kiện tụng; họ hàng hay tranh chấp.
Vũ | Thìn,Tuất=Hưởng phúc, thọ, về già càng như ý; họ hàng ít người.
Vũ+Tham | Hưởng phúc, thọ, về già càng như ý; họ hàng có người giàu sang.
Vũ+Phủ | Hưởng phúc, thọ; họ hàng khá giả.
Vũ+Tướng | Phúc thọ đầy đủ, hay gặp may; họ hàng hiển đạt.
Vũ+Phá | Nên lập nghiệp xa quê, sớm tự lập thì mới yên và hưởng phúc.
Vũ+Sát | Phúc mỏng, lao tâm, hay gặp trắc trở; xa quê cũng khó yên.
Nhật | Thìn,Tỵ,Ngọ=Hưởng phúc, thọ, sung túc; họ hàng hiển đạt. | Tuất,Hợi,Tý=Phúc mỏng, đời ít được như ý.
Nhật+Nguyệt | Phúc không dồi dào nên hay gặp trở ngại; nên lập nghiệp xa quê.
Nhật+Cự | Dần=Hưởng phúc, thọ, sung túc; họ hàng hiển đạt. | Thân=Phúc mỏng, đời ít được như ý.
Nhật+Lương | Mão=Hưởng phúc, thọ, sung túc; họ hàng hiển đạt. | Dậu=Phúc mỏng, đời ít được như ý.
Cơ | Tỵ,Ngọ,Mùi=Hưởng phúc, thọ; họ hàng khá giả. | Hợi,Tý,Sửu=Phúc mỏng; họ hàng phân tán.
Cơ+Cự | Có phúc nhưng tuổi trẻ ít như ý; về già hay gặp may.
Cơ+Lương | Thọ, thanh nhàn, sung sướng; họ hàng có người giàu sang.
Cơ+Nguyệt | Thân=Hưởng phúc, thọ; họ hàng có người giàu sang. | Dần=Phúc không dồi dào nên đời ít được như ý; họ hàng bình thường.
Phủ | Tỵ,Hợi=Hưởng phúc, thọ; họ hàng đông, khá giả. | Sửu,Mùi,Mão,Dậu=Phúc không dồi dào; nên lập nghiệp xa quê.
Nguyệt | Dậu,Tuất,Hợi=Hưởng phúc trọn đời, sung sướng, thọ; họ hàng hiển đạt. | Mão,Thìn,Tỵ=Phúc mỏng, vui ít buồn nhiều, lao tâm.
Tham | Thìn,Tuất=Hưởng phúc, về già sung sướng; họ hàng nhiều người giàu có. | Dần,Thân=Phúc không dồi dào nhưng thọ; họ hàng bình thường. | Tý,Ngọ=Phúc mỏng; nên lập nghiệp xa quê, sớm tự lập.
Cự | Tý,Ngọ,Hợi=Hưởng phúc, thọ, về già sung sướng; họ hàng giàu có. | Tỵ,Thìn,Tuất=Lao tâm, ít như ý, hay vướng khẩu thiệt; nên sớm tự lập; họ hàng hay tranh chấp.
Tướng | Tỵ,Hợi,Sửu,Mùi=Hưởng phúc, hay gặp may; họ hàng nhiều người hiển đạt. | Mão,Dậu=Phúc không dồi dào, tuổi trẻ ít như ý, về già khá hơn.
Lương | Tý,Ngọ=Hưởng phúc, thanh nhàn, tránh được nhiều tai hoạ, thọ. | Sửu,Mùi=Hưởng phúc, thọ; họ hàng bình thường. | Tỵ,Hợi=Phúc mỏng, hay đổi việc, đổi chí hướng, sớm xa nhà; họ hàng sa sút.
Sát | Dần,Thân=Hưởng phúc nhưng nên lập nghiệp xa quê; họ hàng khá giả. | Tý,Ngọ=Phúc không dồi dào, may rủi đi liền; nên sớm rời quê. | Thìn,Tuất=Phúc mỏng, dễ gặp tai nạn, kiện tụng; nên lập nghiệp xa quê.
Phá | Tý,Ngọ=Hưởng phúc, thọ nhưng nên lập nghiệp xa quê; họ hàng khá giả. | Thìn,Tuất=Phúc không dồi dào; nên sớm tự lập xa gia đình. | Dần,Thân=Phúc mỏng, khó tránh trắc trở; nên rời quê, tự lập sớm.

# Điền Trạch | sonchu.vn/nghien-cuu/chuong-20-cung-dien-trach.md
Tử | Ngọ=Nhiều nhà đất, cơ nghiệp ngày càng thịnh. | Tý=Nhà đất ở mức vừa, giữ được của cha ông.
Tử+Phủ | Nhiều nhà đất, cơ nghiệp ngày càng thịnh.
Tử+Tướng | Nhiều nhà đất, cơ nghiệp ngày càng thịnh.
Tử+Sát | Cơ nghiệp cha ông để lại lớn nhưng khó giữ.
Tử+Phá | Dễ hao tán hoặc rời bỏ tổ nghiệp; về sau tự tạo dựng ở nơi xa mà bền.
Tử+Tham | Khó giữ tổ nghiệp, về sau sa sút.
Liêm | Dần,Thân=Tổ nghiệp dễ hao tán hoặc không được hưởng; hay lo nghĩ chuyện nhà đất.
Liêm+Phủ | Được hưởng tổ nghiệp nhưng về sau khó giữ trọn.
Liêm+Tướng | Nhà đất trước ít sau nhiều.
Liêm+Sát | Tự lập nghiệp, thành bại thất thường; lúc đầu vất vả, có tuổi mới có nơi ổn định.
Liêm+Phá | Lúc đầu lập nghiệp hay thất bại; về sau mới bền.
Liêm+Tham | Tổ nghiệp có nhưng không được hưởng; về già cũng ít nhà đất.
Đồng | Mão=Tay trắng lập nghiệp mà giàu, ngày càng thịnh. | Dậu=Thành bại thất thường; về già cũng có chỗ an cư. | Tỵ,Hợi=Có nhà đất nhưng ít, hay mua vào bán ra. | Thìn,Tuất=Nhà đất ít, hay gặp tranh chấp về nhà cửa.
Đồng+Nguyệt | Tý=Tay trắng lập nghiệp mà giàu, ngày càng thịnh. | Ngọ=Thành bại thất thường; về già cũng có chỗ an cư.
Đồng+Lương | Lúc đầu ít nhà đất, về sau có nhiều.
Đồng+Cự | Nhà đất ít; về già mới có chỗ an cư.
Vũ | Thìn,Tuất=Tổ nghiệp lớn, càng về sau càng thịnh.
Vũ+Phủ | Giữ được tổ nghiệp, về sau còn phát thêm nhiều.
Vũ+Tướng | Lúc đầu mua bán nhà đất thất thường; về già có nhiều nhà đất.
Vũ+Tham | Tổ nghiệp ít, phải tự lập; về sau mới có của.
Vũ+Phá | Mua rồi lại bán, hao tán; về sau mới có chỗ ở vững.
Vũ+Sát | Nhà đất ít; về già mới có chỗ ở nhỏ.
Nhật | Thìn,Tỵ,Ngọ=Tổ nghiệp lớn nhưng về sau sa sút dần. | Tuất,Hợi,Tý=Nhà đất ít; về già mới có chút ít.
Nhật+Cự | Dần=Giữ được tổ nghiệp, về sau mua thêm nhiều. | Thân=Lúc đầu hao tán tổ nghiệp; về già mới có nhà đất.
Nhật+Lương | Mão=Giữ được tổ nghiệp, về sau mua thêm nhiều. | Dậu=Lúc đầu hao tán tổ nghiệp; về già mới có nhà đất.
Nhật+Nguyệt | Nhiều nhà đất, một phần thừa hưởng, một phần tự tạo.
Cơ | Tỵ,Ngọ,Mùi=Không nhờ tổ nghiệp nhưng tự gây dựng được nhiều nhà đất. | Hợi,Tý,Sửu=Nhà đất ở mức vừa.
Cơ+Lương | Tự lập nghiệp, về sau mua được nhiều nhà đất.
Cơ+Nguyệt | Thân=Khá nhiều nhà đất. | Dần=Nhà đất ở mức vừa.
Cơ+Cự | Mão=Nhiều nhà đất, một phần do thừa hưởng. | Dậu=Dễ hao tán tổ nghiệp; tự gây dựng nhưng không nhiều.
Phủ | Có tổ nghiệp để lại; nhà đất từ mức vừa đến khá.
Nguyệt | Dậu,Tuất,Hợi=Tổ nghiệp ít nhưng tự gây dựng mà giàu, mua được nhiều nhà đất. | Mão,Thìn,Tỵ=Nhà đất ít; về già mới có chỗ an cư.
Tham | Thìn,Tuất=Dễ hao tán tổ nghiệp nhưng về sau mua được khá nhiều. | Dần,Thân,Tý,Ngọ=Tổ nghiệp nếu có cũng khó giữ.
Cự | Tý,Ngọ,Hợi=Có tổ nghiệp nhưng ít được hưởng; tự gây dựng ở xa quê. | Tỵ,Thìn,Tuất=Nhà đất ít; hay vướng thị phi, tranh chấp về nhà đất.
Tướng | Sửu,Mùi,Tỵ,Hợi=Mua nhà đất dễ dàng. | Mão,Dậu=Nhà đất ở mức vừa.
Lương | Tý,Ngọ=Có tổ nghiệp, về sau mua thêm được nhiều. | Sửu,Mùi=Nhà đất vừa phải, không phải lo chỗ ở. | Tỵ,Hợi=Có nhà đất nhưng ít, hay mua bán, đổi chỗ.
Sát | Dần,Thân=Tổ nghiệp ít, tự gây dựng mà khá, mua được nhiều nhà đất. | Tý,Ngọ=Nhà đất lúc mua lúc bán; tổ nghiệp khó giữ. | Thìn,Tuất=Nhà đất ít; nên thận trọng khi đầu tư nhà đất.
Phá | Tý,Ngọ=Mua nhà đất nhanh nhưng về già dễ sa sút. | Dần,Thân=Nhà đất ít. | Thìn,Tuất=Có rồi lại hao, thành bại thất thường; về già mới ổn.

# Quan Lộc | sonchu.vn/nghien-cuu/chuong-21-cung-quan-loc.md
Tử | Ngọ=Công danh rạng rỡ, giàu sang. | Tý=Công danh ở mức vừa.
Tử+Phủ | Công danh rạng rỡ, giàu sang.
Tử+Tướng | Văn võ đều được, trước nhỏ sau lớn; có tài tổ chức, nhiều mưu lược.
Tử+Sát | Có uy quyền, hợp ngành kỷ luật, quân sự.
Tử+Phá | Hợp nghề võ hoặc kinh doanh nhưng thăng giáng thất thường.
Tử+Tham | Công danh ở mức vừa; lên quá cao dễ sinh rắc rối.
Liêm | Dần,Thân=Hợp ngành võ, quản lý; có uy quyền, được nhiều người nể.
Liêm+Phủ | Giàu sang, có uy quyền, lập được nhiều thành tích.
Liêm+Tướng | Văn võ kiêm toàn, giàu sang, được kính nể.
Liêm+Sát | Hợp ngành kỷ luật nhưng thăng giáng thất thường, lên nhanh xuống nhanh.
Liêm+Phá | Hợp kỹ nghệ, thương mại hơn là đường quan chức.
Liêm+Tham | Chức vị nhỏ, đường công danh nhiều trở ngại.
Đồng | Mão=Văn võ kiêm toàn nhưng hay đổi việc. | Dậu=Công danh muộn, chức nhỏ, hay thay đổi; hợp kinh doanh. | Tỵ,Hợi=Công danh như mây nổi, làm việc mau chán, thích di chuyển. | Thìn,Tuất=Công việc hay di chuyển, trước nhỏ sau lớn; có tài ăn nói.
Đồng+Nguyệt | Tý=Công danh rạng rỡ, dám góp ý với cấp trên. | Ngọ=Hợp kỹ nghệ hoặc kinh doanh.
Đồng+Lương | Giàu sang, nổi tiếng nếu theo y khoa hay sư phạm.
Đồng+Cự | Đường công danh chật vật, cần người trên dìu dắt; hay vướng thị phi.
Vũ | Thìn,Tuất=Hiển đạt trong ngành võ; kinh doanh cũng nhiều tài lộc.
Vũ+Phủ | Công danh thuận, hợp ngành tài chính, kinh tế.
Vũ+Tướng | Công danh như ý; kinh doanh cũng sớm khá.
Vũ+Sát | Hiển đạt trong ngành võ, hay công tác xa, nhưng thăng giáng thất thường.
Vũ+Phá | Đường quan chức chật vật; kinh doanh lại như ý.
Vũ+Tham | Thành công trong kinh doanh; danh chức đến muộn.
Nhật | Tỵ,Ngọ=Công danh sớm đạt, văn võ kiêm toàn. | Thìn=Công danh tốt nhưng hay bị ghen ghét, bị ràng buộc vào việc. | Tý=Công danh muộn; có tài ăn nói, văn chương. | Tuất,Hợi=Nhiều trở ngại, tuổi trẻ vất vả, lớn tuổi mới như ý; vẫn được kính trọng vì đức và tài.
Nhật+Cự | Dần=Công danh rạng rỡ; hợp ngành luật nhờ tài lý luận. | Thân=Công danh thăng giáng, hay vướng thị phi; về già mới như ý.
Nhật+Lương | Mão=Công danh sớm đạt; hợp y dược, sư phạm. | Dậu=Có tài nhưng chưa gặp thời, công danh muộn; hợp y dược.
Nhật+Nguyệt | Công danh trắc trở; tuổi trẻ khó như ý dù có tài.
Cơ | Tỵ,Ngọ,Mùi=Giàu sang nhưng không quá rực rỡ; hợp kỹ thuật, máy móc. | Hợi,Tý,Sửu=Công danh muộn, chật vật; hợp kinh doanh, kỹ nghệ.
Cơ+Nguyệt | Thân=Hợp khoa học hay sư phạm; kinh doanh cũng khá. | Dần=Hợp khoa học, sư phạm nhưng muộn và nhiều trở ngại.
Cơ+Cự | Văn võ đều được, phú quý bền; nhiều mưu trí, thích máy móc.
Cơ+Lương | Công danh hiển đạt; làm gì cũng cẩn thận, suy xét kỹ.
Phủ | Tỵ,Hợi=Công danh bền nhưng không rực rỡ. | Sửu,Mùi,Mão,Dậu=Thành công trong kinh doanh; danh chức không lâu.
Nguyệt | Dậu,Hợi=Công danh sớm đạt. | Tuất=Công danh tốt nhưng hay bị ghen ghét, ràng buộc. | Mão=Công danh muộn; có tài ăn nói, văn chương. | Thìn,Tỵ=Nhiều trở ngại, tuổi trẻ vất vả, lớn tuổi mới như ý.
Tham | Thìn,Tuất=Hiển đạt trong ngành võ; kinh doanh cũng như ý. | Dần,Thân=Chức vị nhỏ, ít toại nguyện. | Tý,Ngọ=Chức vị nhỏ, thăng giáng thất thường; cần giữ mình liêm chính.
Cự | Tý,Ngọ=Văn võ kiêm toàn, giỏi ăn nói, làm thầy cũng nổi tiếng. | Hợi=Công danh sớm đạt nhưng không nên trèo quá cao. | Tỵ=Công danh trắc trở, chức nhỏ. | Thìn,Tuất=Trước nhỏ sau lớn, hay đổi việc; có tài xét đoán, lý luận.
Tướng | Sửu,Mùi=Công danh nhẹ bước, văn võ kiêm toàn. | Tỵ,Hợi=Không rực rỡ bằng nhưng vẫn như ý. | Mão,Dậu=Chức nhỏ, thăng giáng thất thường.
Lương | Tý,Ngọ=Công danh thuận, văn chức rạng hơn võ chức. | Sửu,Mùi=Mức vừa; hợp y dược, sư phạm; kinh doanh cũng khá. | Tỵ,Hợi=Công danh như mây nổi, mau chán, thích di chuyển.
Sát | Dần,Thân=Văn võ kiêm toàn, giỏi việc khó; càng vượt khó càng lên. | Tý,Ngọ=Hiển đạt nhưng kém rực rỡ hơn; hay gặp trở ngại. | Thìn,Tuất=Theo ngành võ nhưng khó lâu bền; dễ gặp trắc trở.
Phá | Tý,Ngọ=Hiển đạt nhưng thăng giáng thất thường; hợp lập nghiệp lúc biến động. | Thìn,Tuất=Thành công về tổ chức, có uy quyền. | Dần,Thân=Công danh trắc trở, chức nhỏ; giàu sang khó bền.

# Thiên Di | sonchu.vn/nghien-cuu/chuong-23-cung-thien-di.md
Tử | Ngọ=Ra ngoài hay gặp quý nhân, việc hanh thông, càng xa càng tốt. | Tý=Được nhiều người giúp, nhưng kém hơn khi ở Ngọ.
Tử+Phủ | Ra ngoài hay gặp quý nhân, việc hanh thông, càng xa càng tốt.
Tử+Tướng | Được kính nể, hay lui tới chốn quyền quý; ra ngoài được nhiều lợi.
Tử+Sát | Được kính nể, hay lui tới chốn quyền quý; ra ngoài được nhiều lợi.
Tử+Phá | Ra ngoài nhiều hơn ở nhà, gặp quý nhân; về già hay sống xa quê.
Tử+Tham | Ra ngoài hay gặp chuyện phiền lòng, có kẻ tiểu nhân dòm ngó.
Liêm | Dần,Thân=Hay gặp quý nhân, được kính trọng, việc hanh thông.
Liêm+Phủ | Ra ngoài lợi hơn ở nhà, dễ kiếm tiền, nhiều quý nhân.
Liêm+Tướng | Được vì nể, hay lui tới chỗ sang trọng nhờ có uy.
Liêm+Phá | Xa nhà ít lợi, may ít rủi nhiều.
Liêm+Sát | Ra đường nên cẩn thận giao thông, tránh nơi nguy hiểm.
Liêm+Tham | Ra ngoài kém thuận, dễ vướng kiện tụng, rắc rối pháp lý.
Đồng | Mão=Càng xa nhà càng hanh thông, không nên ở lâu một chỗ; hay gặp quý nhân. | Dậu=Hay phải xa nhà nhưng gặp nhiều chuyện phiền lòng. | Tỵ,Hợi=Nay đây mai đó, hay sống xa quê. | Thìn,Tuất=Ra ngoài dễ vướng thị phi, kiện tụng.
Đồng+Nguyệt | Tý=Luôn gặp quý nhân, được kính trọng. | Ngọ=Hay gặp cạnh tranh, ghen ghét; ra ngoài kém thuận.
Đồng+Lương | Luôn gặp quý nhân, được kính trọng, kinh doanh khá.
Đồng+Cự | Hay vướng thị phi nhưng được gần chỗ quyền quý; ăn nói được người tin.
Vũ | Thìn,Tuất=Kinh doanh phát tài, đi xa lợi hơn ở nhà.
Vũ+Phủ | Gặp quý nhân, được kính nể, tài lộc thịnh.
Vũ+Tướng | Gặp quý nhân, được kính nể, tài lộc thịnh.
Vũ+Tham | Kinh doanh phát tài, trước khó sau dễ, cạnh tranh gắt.
Vũ+Phá | Kinh doanh có lợi nhưng ra ngoài hay phiền lòng; nên cẩn thận khi đi lại.
Vũ+Sát | Có uy, lời nói được tin nhưng hay gặp chuyện bất trắc; thận trọng khi đi xa.
Nhật | Thìn,Tỵ,Ngọ=Gặp quý nhân, được kính trọng, có tài lộc. | Tuất,Hợi=Ra ngoài nhiều trắc trở, nên cẩn thận sông nước. | Tý=Được nhiều người mến phục.
Nhật+Nguyệt | Ra ngoài lợi hơn ở nhà, hay gần chỗ quyền quý.
Nhật+Cự | Dần=Gặp quý nhân, được kính trọng, có tài lộc. | Thân=Ra ngoài nhiều trắc trở, hay bị ganh ghét.
Nhật+Lương | Mão=Gặp quý nhân, được kính trọng. | Dậu=Ra ngoài nhiều trắc trở.
Cơ | Tỵ,Ngọ,Mùi=Ra ngoài hanh thông hơn ở nhà, luôn gặp quý nhân. | Hợi,Tý,Sửu=Xa nhà không được yên.
Cơ+Lương | Càng xa càng may, hay lui tới chỗ quyền quý, được tôn trọng.
Cơ+Cự | Ra ngoài có tài lộc, gặp quý nhân nhưng hay vướng khẩu thiệt.
Cơ+Nguyệt | Thân=Kinh doanh phát tài, được nhiều người mến. | Dần=Không nên xa nhà lâu; buôn bán được nhưng bị đố kỵ.
Phủ | Tỵ,Hợi=Gặp quý nhân, có tài lộc. | Sửu,Mùi,Mão,Dậu=Xa nhà lợi và yên hơn ở nhà; kinh doanh phát tài.
Nguyệt | Dậu,Tuất,Hợi=Được kính trọng, dễ kiếm tiền. | Mão,Thìn,Tỵ=Ra ngoài hay gặp chuyện phiền lòng, dễ bị ghét.
Tham | Thìn,Tuất=Dễ kiếm tiền, hay gặp quý nhân. | Tý,Ngọ=Ra ngoài kém thuận, hay phiền lòng. | Dần,Thân=Xa nhà bất lợi, nên cẩn thận khi đi lại.
Cự | Tý,Ngọ,Hợi=Được vì nể, dễ kiếm tiền, lời nói được tin. | Thìn,Tuất,Tỵ=Hay vướng thị phi, kiện tụng; cần cẩn thận khi đi xa.
Tướng | Tỵ,Hợi,Sửu,Mùi=Được kính trọng, dễ kiếm tiền. | Mão,Dậu=Xa nhà ít lợi nhưng vẫn được mến.
Lương | Tý,Ngọ=Được kính trọng, yêu mến, hay lui tới chỗ quyền quý. | Sửu,Mùi=Gặp quý nhân. | Tỵ,Hợi=Nay đây mai đó, hay sống xa quê.
Sát | Dần,Thân=Hay gặp quý nhân; có uy nên được nể, lời nói được tin. | Tý,Ngọ=Được nể và tin, gần chỗ quyền quý; ra ngoài có uy, nhưng cần giữ an toàn khi đi lại. | Thìn,Tuất=Ra ngoài nhiều thử thách; có sách (Trung Châu) cho là ra ngoài vẫn có lợi, có uy.
Phá | Tý,Ngọ=Được nể, dễ kiếm tiền nhưng đôi khi gặp bất trắc. | Dần,Thân=Hay gặp rủi ro khi đi lại, có kẻ rình hại; cần cẩn thận. | Thìn,Tuất=May rủi đi liền; người quý mến nhiều mà kẻ ganh ghét cũng không ít.

# Tật Ách | sonchu.vn/nghien-cuu/chuong-24-cung-tat-ach.md
Tử | Có sức giải: đỡ được nhiều bệnh tật, tai ương.
Phủ | Có sức giải: đỡ được nhiều bệnh tật, tai ương.
Liêm | Dễ có vết sẹo ở tay chân hoặc lưng; gặp sát tinh thì nên cẩn thận tai nạn.
Liêm+Tham | Nên giữ mắt; tránh sinh hoạt buông thả và rắc rối pháp lý.
Liêm+Sát | Nên giữ mắt, cẩn thận xe cộ và vật sắc nhọn.
Liêm+Phá | Dễ có sẹo ở tay chân.
Đồng | Hay đau bụng, tiêu hoá kém.
Đồng+Cự | Dễ có bệnh liên quan tim mạch, khí lực.
Đồng+Nguyệt | Dễ có bệnh liên quan khí huyết.
Vũ | Dễ có bệnh ngoài da, sẹo ở tay chân.
Vũ+Tướng | Có bệnh ngầm ít lộ ra; nên khám định kỳ.
Vũ+Sát | Dễ có bệnh đường tiêu hoá.
Vũ+Phá | Nên giữ mắt.
Nhật | Dễ nhức đầu, huyết áp; gặp Tuần Triệt hay sao xấu thì nên giữ mắt.
Nhật+Nguyệt | Hay ốm vặt kéo dài.
Cơ | Dễ có bệnh ngoài da hay phong thấp.
Cơ+Cự | Dễ có bệnh liên quan khí huyết.
Cơ+Lương | Dễ có bệnh ở vùng bụng dưới.
Cơ+Nguyệt | Dễ có mụn nhọt.
Nguyệt | Hay đau bụng; hãm địa thì nên giữ phổi và mắt.
Tham | Dần,Thân=Dễ đau chân. | Thìn,Tuất=Cẩn thận xe cộ, súc vật. | Tý,Ngọ=Dễ sinh bệnh do sinh hoạt buông thả.
Cự | Dễ có bệnh ở vùng bụng dưới; tuổi nhỏ hay mụn nhọt.
Tướng | Mão,Dậu=Da mặt kém, dễ có bệnh khí huyết hoặc ngoài da. | Hay có bệnh nhẹ ở đầu, mặt.
Lương | Tý,Sửu,Hợi=Hay cảm hàn, sốt nhưng không đáng lo. | Ít bệnh nặng; có sức giải.
Sát | Mặt dễ có vết; tuổi nhỏ sức khoẻ yếu; gặp sát tinh nên cẩn thận vật sắc nhọn.
Phá | Nóng trong, tuổi nhỏ hay mụn nhọt; lớn lên nên cẩn thận xe cộ.

# Tài Bạch | sonchu.vn/nghien-cuu/luan-giai-cung-tai-bach.md
Tử | Ngọ=Giàu có, của cải tích luỹ nhiều. | Tý=Khá giả nhưng kém rực rỡ hơn.
Tử+Tướng | Giàu có, của cải tích luỹ nhiều.
Tử+Phủ | Rất nhiều của cải; hợp nghề tài chính, giữ ngân quỹ.
Tử+Sát | Kiếm tiền nhanh, làm giàu sớm.
Tử+Phá | Lúc đầu chật vật, về sau dễ kiếm tiền, sung túc.
Tử+Tham | Mức vừa; có của thừa hưởng nhưng về sau dễ suy.
Liêm | Dần,Thân=Phải cạnh tranh mới có tiền, giàu chậm nhưng bền.
Liêm+Phủ | Giàu có, giữ của bền.
Liêm+Tướng | Giàu có, giữ của bền.
Liêm+Sát | Kiếm tiền trong môi trường biến động; tiền đi kèm rủi ro.
Liêm+Phá | Tiền bạc thất thường, hay tiêu hoang nhưng hết lại có.
Liêm+Tham | Hay túng thiếu, dễ vướng rắc rối, kiện tụng vì tiền.
Đồng | Mão=Tay trắng làm giàu, càng về sau càng có của. | Dậu=Tiền bạc tụ tán thất thường. | Tỵ,Hợi=Đi nhiều nơi kiếm tiền nhưng hay tiêu hoang. | Thìn,Tuất=Hay túng thiếu.
Đồng+Nguyệt | Tý=Tay trắng làm giàu, càng về sau càng có của. | Ngọ=Vất vả mới có tiền, về già mới có của.
Đồng+Lương | Giàu có, kinh doanh ngày càng phát.
Đồng+Cự | Tiền bạc tụ tán, hay túng và dễ vướng thị phi.
Vũ | Thìn,Tuất=Giàu có lớn.
Vũ+Phủ | Rất giàu, giữ của bền; hợp nghề tài chính.
Vũ+Tham | Ngoài 30 tuổi mới giàu.
Vũ+Tướng | Của cải nhiều, hay được quý nhân nâng đỡ.
Vũ+Sát | Tay trắng lập nghiệp, đầu vất vả, sau dễ dàng.
Vũ+Phá | Tiền vào ra liên tục, trước không sau có; hợp kỹ nghệ, thương mại.
Nhật | Thìn,Tỵ,Ngọ=Giàu có, dễ kiếm tiền. | Tuất,Hợi,Tý=Vất vả mới có tiền, hay phải đi xa hoặc làm trái nghề.
Nhật+Nguyệt | Tiền bạc trước ít sau nhiều.
Nhật+Cự | Dần=Giàu có, dễ kiếm tiền. | Thân=Vất vả mới có tiền.
Nhật+Lương | Mão=Giàu có, dễ kiếm tiền. | Dậu=Vất vả mới có tiền.
Cơ | Tỵ,Ngọ,Mùi=Tiền bạc đầy đủ. | Hợi,Tý,Sửu=Kiếm tiền chậm và khó.
Cơ+Lương | Kiếm tiền bằng mưu tính, chuyên môn; hợp nghề tư vấn, kỹ thuật hơn là buôn bán.
Cơ+Cự | Kinh doanh, cạnh tranh gắt mà giàu.
Cơ+Nguyệt | Thân=Tay trắng lập nghiệp nhưng khá giả. | Dần=Thành bại thất thường, kiếm tiền chậm.
Phủ | Tỵ,Hợi=Rất giàu, giữ của bền. | Sửu,Mùi,Mão,Dậu=Giàu nhưng kém rực rỡ hơn.
Nguyệt | Dậu,Tuất,Hợi=Giàu có, dễ kiếm tiền. | Mão,Thìn,Tỵ=Vất vả mới có tiền.
Tham | Thìn,Tuất=Tiền đến nhanh và dễ, càng về già càng giàu. | Tý,Ngọ=Hay tiêu hoang vì ăn chơi, dễ túng. | Dần,Thân=Tiền vào tay này ra tay kia.
Cự | Tý,Ngọ,Hợi=Tay trắng lập nghiệp, có lúc phát mạnh, nhất là khi thời cuộc biến động. | Tỵ,Thìn,Tuất=Tiền bạc tụ tán, hay túng và dễ vướng thị phi.
Tướng | Tỵ,Hợi,Sửu,Mùi=Tiền bạc đầy đủ, hay có mối lợi tự đến. | Mão,Dậu=Mức vừa; hợp nghề kỹ thuật.
Lương | Tý,Ngọ=Sinh kế vững, tiền đến từ danh tiếng, chuyên môn (danh trước lợi sau). | Sửu,Mùi=Tiền bạc ở mức vừa. | Tỵ,Hợi=Đi nhiều nơi kiếm tiền nhưng hay tiêu hoang.
Sát | Dần,Thân=Trước ít sau nhiều, đứng tuổi kiếm tiền nhanh. | Tý,Ngọ=Tụ tán thất thường nhưng hay tìm được mối lợi. | Thìn,Tuất=Tiền bạc lên xuống, phải tự gây dựng; có sách (Trung Châu) cho là thành phú cục nếu gặp Lộc.
Phá | Tý,Ngọ=Kiếm tiền nhanh nhưng tiêu cũng mạnh. | Thìn,Tuất=Tụ tán thất thường nhưng hết lại có. | Dần,Thân=Kiếm tiền khó, thu ít chi nhiều; hợp nghề thủ công.

# Phu Thê | sonchu.vn/nghien-cuu/chuong-27-cung-phu-the.md
Tử | Ngọ=Vợ chồng hoà hợp lâu bền, cùng khá giả. | Tý=Hôn nhân ở mức bình thường.
Tử+Phủ | Vợ chồng hoà hợp lâu bền, cùng khá giả.
Tử+Tướng | Hai người đều cứng cỏi; lúc đầu hoà hợp, về sau hay va chạm.
Tử+Sát | Trước trở sau thành; lập gia đình muộn thì tốt hơn.
Tử+Phá | Hay giận hờn, dễ chia ly; nên kết hôn muộn và biết nhường nhịn.
Tử+Tham | Kết hôn muộn mới bền; trong nhà vẫn hay có chuyện không vui.
Liêm | Dần,Thân=Đường hôn nhân nhiều trắc trở; nam khó lấy vợ, nữ chồng không dư dả.
Liêm+Phủ | Nên kết hôn muộn; hai người tính cứng nhưng vẫn sống được với nhau.
Liêm+Tướng | Vợ chồng hay bất hoà, dễ xa cách.
Liêm+Sát | Dễ chia ly; nên kết hôn muộn.
Liêm+Phá | Vợ chồng bất hoà, hay xa nhau, sinh kế khó khăn.
Liêm+Tham | Dễ đến dễ đi; sống chung hay sinh chuyện.
Đồng | Mão=Kết hôn muộn thì thuận, sống với nhau lâu bền. | Dậu=Gia đình hay bất hoà, thường phải xa nhau. | Tỵ,Hợi=Dễ gặp nhau mà cũng dễ xa nhau. | Thìn,Tuất=Vợ chồng hay cãi nhau, dễ chia lìa.
Đồng+Lương | Kết hôn sớm, hai người thường quen biết từ trước.
Đồng+Nguyệt | Tý=Kết hôn sớm; chồng nể vợ và được nhờ vợ. | Ngọ=Kết hôn muộn mới tránh chia ly.
Đồng+Cự | Dễ chia tay hoặc phải xa nhau lâu rồi mới đoàn tụ.
Vũ | Thìn,Tuất=Nên kết hôn muộn, lấy người gần tuổi.
Vũ+Phủ | Đôi khi bất hoà nhưng cùng giàu sang đến già.
Vũ+Tướng | Nam lấy vợ đảm đang, giỏi giang; nữ lấy chồng hiền, có danh phận.
Vũ+Tham | Nên kết hôn muộn, hai người chênh tuổi nhiều; đều giỏi giang.
Vũ+Phá | Hai người đều giỏi nhưng gặp sớm dễ xung khắc; nên kết hôn muộn.
Vũ+Sát | Vợ chồng xung khắc nặng, sống chung hay sinh chuyện; nên kết hôn muộn.
Nhật | Thìn,Tỵ,Ngọ=Vợ chồng hợp nhau, cùng phú quý đến già. | Tuất,Hợi,Tý=Cưới hỏi hay trắc trở; kết hôn muộn thì tốt.
Nhật+Cự | Dần=Hay bất hoà nhưng vẫn sống với nhau đến già. | Thân=Kết hôn muộn mới tránh chia ly.
Nhật+Lương | Mão=Vợ chồng hợp nhau, cùng phú quý đến già. | Dậu=Cưới hỏi hay trắc trở; kết hôn muộn thì tốt.
Nhật+Nguyệt | Nên kết hôn muộn, nếu không dễ xa nhau; hai người đều có danh phận.
Cơ | Tỵ,Ngọ,Mùi=Kết hôn sớm, hai người tính cứng nhưng sống được với nhau. | Hợi,Tý,Sửu=Nên kết hôn muộn; hai người không hợp tính.
Cơ+Lương | Sớm gặp người hiền, cưới dễ, làm ăn khá.
Cơ+Cự | Người phối ngẫu đẹp, giỏi, có danh phận; nhưng nên kết hôn muộn.
Cơ+Nguyệt | Thân=Hai người đều giỏi, khá giả, cưới sớm. | Dần=Cưới hỏi hay trở ngại; nên kết hôn muộn.
Phủ | Tỵ,Hợi=Vợ chồng khá giả, hoà thuận đến già. | Sửu,Mùi,Mão,Dậu=Sống sung túc nhưng hay cãi nhau.
Nguyệt | Dậu,Tuất,Hợi=Hai người đều có danh phận, cưới sớm, hoà thuận đến già. | Mão,Thìn,Tỵ=Vợ chồng hay bất hoà, khó hợp nhau.
Tham | Thìn,Tuất=Người phối ngẫu giàu, giỏi nhưng hay ghen. | Dần,Thân=Người phối ngẫu hay ghen hoặc không dư dả; dễ trục trặc. | Tý,Ngọ=Hôn nhân nhiều thử thách, người phối ngẫu hay ghen.
Cự | Tý,Ngọ,Hợi=Đẹp đôi, đều có danh phận nhưng hay bất hoà. | Thìn,Tuất,Tỵ=Hôn nhân dễ đổ vỡ, có thể lập gia đình nhiều lần.
Tướng | Tỵ,Hợi,Sửu,Mùi=Người phối ngẫu đẹp, khéo, đảm đang; nên kết hôn muộn. | Mão,Dậu=Cưới hỏi nhiều trở ngại; muộn thì tốt.
Lương | Tý,Ngọ=Cưới sớm và dễ, cả hai đều có danh phận. | Sửu,Mùi=Người phối ngẫu có duyên, phong lưu. | Tỵ,Hợi=Dễ gặp mà cũng dễ xa.
Sát | Dần,Thân=Nên kết hôn muộn; người phối ngẫu giỏi nhưng hay ghen. | Tý,Ngọ=Hay bất hoà; cưới sớm dễ xung khắc. | Thìn,Tuất=Hôn nhân nhiều sóng gió, có thể lập gia đình nhiều lần.
Phá | Tý,Ngọ=Khá giả nhưng nên kết hôn muộn. | Dần,Thân=Vợ chồng dễ xung khắc. | Thìn,Tuất=Nên kết hôn muộn, kẻo phải nhiều lần chắp nối.

# Huynh Đệ | sonchu.vn/nghien-cuu/chuong-28-cung-huynh-de.md
Tử | Ngọ=Có anh chị, anh chị em đều khá giả. | Tý=Có anh chị nhưng thường xa nhau từ nhỏ.
Tử+Phủ | Anh chị em khá đông, đều có địa vị.
Tử+Tướng | Anh chị em đông nhưng hay bất hoà vì không nhường nhịn.
Tử+Sát | Anh chị em ít, đều khá giả.
Tử+Phá | Anh chị em ít, có thể có anh chị em khác cha hoặc mẹ.
Tử+Tham | Anh chị em ít, hay phân tán, vất vả.
Liêm | Dần,Thân=Anh chị em ít.
Liêm+Phủ | Anh chị em ít, khá giả nhưng không hợp tính.
Liêm+Tướng | Anh chị em ít nhưng có địa vị.
Liêm+Phá | Anh chị em rất ít, nhiều vất vả.
Liêm+Sát | Anh chị em rất ít, nhiều vất vả.
Liêm+Tham | Anh chị em ít, phân tán; trong nhà thiếu hoà khí.
Đồng | Mão=Anh chị em đông. | Dậu=Anh chị em ít, sớm xa nhau. | Tỵ,Hợi=Anh chị em ít, xa nhau từ nhỏ. | Thìn,Tuất=Anh chị em rất ít, mỗi người một nơi.
Đồng+Lương | Anh chị em vừa phải, khá giả.
Đồng+Nguyệt | Tý=Anh chị em đông, chị em gái nhiều hơn, thuận hoà. | Ngọ=Anh chị em ít, bất hoà, xa nhau.
Đồng+Cự | Anh chị em ít, thiếu hoà khí, sớm xa nhau.
Vũ | Thìn,Tuất=Anh chị em ít, khá giả nhưng không hợp tính.
Vũ+Phủ | Anh chị em vừa phải, giàu có, có địa vị.
Vũ+Tướng | Anh chị em ít.
Vũ+Tham | Anh chị em ít, về sau giàu nhưng sớm xa nhau.
Vũ+Phá | Anh chị em rất ít, hay va chạm, phải xa nhau.
Vũ+Sát | Anh chị em rất ít, nhiều vất vả; nên sống riêng.
Nhật | Thìn,Tỵ,Ngọ=Anh chị em đông, có địa vị, anh em trai nhiều hơn. | Tuất,Hợi,Tý=Anh chị em ít, bất hoà.
Nhật+Cự | Dần=Anh chị em vừa phải, khá giả. | Thân=Anh chị em ít, bất hoà, xa nhau.
Nhật+Lương | Mão=Anh chị em đông, có địa vị.
Nhật+Nguyệt | Anh chị em đông, khá giả nhưng kém hoà thuận.
Cơ | Tỵ,Ngọ,Mùi=Anh chị em vừa phải. | Hợi,Tý,Sửu=Anh chị em ít.
Cơ+Nguyệt | Thân=Anh chị em vừa phải. | Dần=Anh chị em rất ít.
Cơ+Lương | Anh chị em ít, khá giả, thuận hoà.
Cơ+Cự | Anh chị em ít, khá giả nhưng không hợp tính.
Phủ | Tỵ,Hợi=Anh chị em đông. | Sửu,Mùi,Mão,Dậu=Anh chị em vừa phải, trong nhà thiếu hoà khí.
Nguyệt | Dậu,Tuất,Hợi=Anh chị em đông, khá giả, chị em gái nhiều hơn. | Mão,Thìn,Tỵ=Anh chị em ít, có người vất vả.
Tham | Thìn,Tuất=Anh chị em ít. | Dần,Thân=Anh chị em rất ít. | Tý,Ngọ=Anh chị em rất ít, có người lông bông.
Cự | Tý,Ngọ,Hợi=Anh chị em ít, hay bất hoà. | Tỵ,Thìn,Tuất=Anh chị em rất ít; nên ở riêng.
Tướng | Tỵ,Hợi,Sửu,Mùi=Anh chị em vừa phải. | Mão,Dậu=Anh chị em ít.
Lương | Tý,Ngọ=Anh chị em vừa phải, khá giả, thuận hoà. | Sửu,Mùi=Anh chị em rất ít. | Tỵ,Hợi=Anh chị em ít, xa nhau từ nhỏ.
Sát | Dần,Thân=Anh chị em ít, khá giả nhưng kém hoà thuận. | Tý,Ngọ=Anh chị em rất ít, có người vất vả. | Thìn,Tuất=Rất ít hoặc không có anh chị em.
Phá | Tý,Ngọ=Anh chị em vừa phải, khá giả nhưng kém hoà, sớm xa nhau. | Thìn,Tuất=Anh chị em rất ít, khó ở gần nhau. | Dần,Thân=Anh chị em rất ít, có người vất vả.

# Tử Tức | sonchu.vn/nghien-cuu/chuong-26-cung-tu-tuc.md
Tử | Ngọ=Đông con, về sau con cái hiển đạt. | Tý=Khá đông con, về sau khá giả.
Tử+Phủ | Đông con.
Tử+Tướng | Con cái khá đông.
Tử+Sát | Ít con, lúc nhỏ khó nuôi; lớn lên hay ở xa cha mẹ.
Tử+Phá | Ít con, về sau hay xung khắc với cha mẹ.
Tử+Tham | Hiếm con.
Liêm | Dần,Thân=Ít con.
Liêm+Phủ | Con cái vừa phải, về sau khá giả.
Liêm+Tướng | Ít con, lúc nhỏ khó nuôi nhưng lớn lên hiển đạt.
Liêm+Phá | Hiếm con, khó nuôi.
Liêm+Sát | Hiếm con, cần chăm sóc sức khoẻ con kỹ.
Liêm+Tham | Hiếm con, khó nuôi.
Đồng | Mão=Đông con. | Dậu=Ít con; hay đổi chỗ ở thì thêm con. | Tỵ,Hợi=Ít con, về sau con cái hay phân tán. | Thìn,Tuất=Hiếm con, khó nuôi.
Đồng+Nguyệt | Tý=Đông con, có con quý. | Ngọ=Hiếm con.
Đồng+Lương | Dần=Đông con, có con quý. | Thân=Con cái vừa phải; sinh con gái đầu thì thêm con.
Đồng+Cự | Ít con, khó nuôi; lớn lên con cái hay bất hoà.
Vũ | Thìn,Tuất=Thường ít con nhưng con khá giả.
Vũ+Phủ | Ít con nhưng con có địa vị.
Vũ+Tướng | Hiếm con hoặc có con muộn.
Vũ+Tham | Sinh con muộn thì dễ nuôi.
Vũ+Sát | Hiếm con; nên chăm lo sức khoẻ con.
Vũ+Phá | Ít con, khó nuôi.
Nhật | Thìn,Tỵ,Ngọ=Đông con, về sau hiển đạt, con trai nhiều hơn. | Tuất,Hợi,Tý=Sinh con muộn thì dễ nuôi; con cái vừa phải.
Nhật+Cự | Dần=Khá đông con, về sau khá giả. | Thân=Ít con, sinh muộn thì dễ nuôi.
Nhật+Lương | Mão=Đông con, về sau khá giả. | Dậu=Sinh muộn mới dễ nuôi; con cái vừa phải.
Nhật+Nguyệt | Đông con, có con quý.
Cơ | Tỵ,Ngọ,Mùi=Ít con. | Hợi,Tý,Sửu=Hiếm con.
Cơ+Lương | Đông con, về sau khá giả, có con quý.
Cơ+Nguyệt | Thân=Đông con, con gái nhiều thì dễ nuôi. | Dần=Con cái vừa phải.
Cơ+Cự | Hiếm con; sinh muộn thì dễ nuôi.
Phủ | Tỵ,Hợi=Đông con, có con quý. | Sửu,Mùi,Mão,Dậu=Con cái vừa phải.
Nguyệt | Dậu,Tuất,Hợi=Đông con, có con quý, con gái nhiều hơn. | Mão,Thìn,Tỵ=Ít con; sinh muộn thì dễ nuôi.
Tham | Thìn,Tuất=Con cái khó dạy, cần kiên nhẫn. | Dần,Thân=Ít con; con hiển đạt nhưng không hợp tính cha mẹ. | Tý,Ngọ=Hiếm con, con hay ham chơi.
Cự | Tý,Ngọ,Hợi=Đông con, con sớm xa cha mẹ. | Tỵ,Thìn,Tuất=Ít con, con lớn lên hay khác ý cha mẹ.
Tướng | Tỵ,Hợi=Con cái khá đông. | Sửu,Mùi=Con cái vừa phải. | Mão,Dậu=Ít con; sinh muộn thì dễ nuôi.
Lương | Tý,Ngọ=Đông con, có con quý. | Sửu,Mùi=Con cái vừa phải. | Tỵ,Hợi=Ít con, về sau con cái hay phân tán.
Sát | Dần,Thân=Ít con nhưng khá giả, có con quý. | Tý,Ngọ=Hiếm con. | Thìn,Tuất=Hiếm con; nên chăm lo sức khoẻ con.
Phá | Tý,Ngọ=Con cái không hợp tính cha mẹ. | Dần,Thân=Ít con, hay xung khắc. | Thìn,Tuất=Ít con, con hay xa cha mẹ.

# Nô Bộc | sonchu.vn/nghien-cuu/chuong-39-cung-no-boc.md
Tử | Giao tiếp rộng, cấp dưới đắc lực, quen được người có vị thế; gặp sát tinh thì khó điều khiển người dưới.
Tử+Phủ | Được bạn bè, cấp dưới giúp nhiều.
Tử+Tham | Bạn bè đông; có cát tinh thì đắc lực.
Tử+Tướng | Được giúp đỡ, có bạn chính trực hoặc bạn quý.
Tử+Sát | Khó điều khiển cấp dưới.
Tử+Phá | Có bạn quý nhưng ít được giúp, dễ hao tiền vì bạn.
Cơ | Bạn bè rộng, nhiều người làm kỹ thuật, chuyên môn; quan hệ nhạt mà bền.
Cơ+Nguyệt | Bạn ở nhiều lĩnh vực; có cát tinh thì được giúp.
Cơ+Cự | Bạn ít giúp, hay tranh cãi, hiểu lầm.
Cơ+Lương | Bạn bè hay thay đổi nhưng đắc lực; được người lớn tuổi giúp.
Nhật | Hiếu khách, bạn đông mà ít tri kỷ; cho thì được, nhờ thì khó.
Nhật+Nguyệt | Bạn bè, cấp dưới đông; có cát tinh thì quen biết rộng.
Nhật+Cự | Bạn đông nhưng dễ bị oán trách, nhiều khẩu thiệt.
Nhật+Lương | Mão=Ít bạn nhưng có bạn có tiếng tăm. | Dậu=Ít bạn, bạn ít giúp được việc.
Vũ | Bạn bè nhiều, quan hệ tốt nhưng hợp nhanh tan nhanh; hãm thì ít bạn.
Vũ+Phủ | Bạn đông mà đắc lực, nhờ bạn mà phát.
Vũ+Tham | Bạn đông nhưng ít tác dụng; ít bạn mà lại được giúp.
Vũ+Tướng | Bạn đông, đắc lực, nhờ người giúp mà phát.
Vũ+Sát | Cấp dưới khó trị, dễ bị bạn phản; nên đề phòng.
Vũ+Phá | Bạn bè, cấp dưới thiếu lực, dễ bị lừa; cần thận trọng.
Đồng | Được bạn và cấp dưới thuận theo, giúp đỡ; quan hệ xã giao tốt.
Đồng+Nguyệt | Bạn đông và đắc lực, có tri kỷ hợp tính.
Đồng+Cự | Bạn bè, cấp dưới không đồng lòng, hay tranh chấp, hiểu lầm.
Đồng+Lương | Bạn đắc lực, có người hợp tác tốt.
Liêm | Bạn rộng, đắc lực nhưng hay thay đổi, ít tri kỷ; hay được người khác phái giúp.
Liêm+Phủ | Bạn đông, đắc lực; gặp sát tinh dễ thiệt vì bạn.
Liêm+Tham | Dễ có bạn ăn chơi; nên chọn bạn.
Liêm+Tướng | Tuổi trẻ ít lợi, trung niên trở đi bạn bè tốt.
Liêm+Sát | Dễ kết bạn với người nóng nảy, dễ bị thiệt.
Liêm+Phá | Bạn bè, cấp dưới thiếu lực; gặp sát tinh dễ bị hại.
Phủ | Kết bạn thận trọng, bạn đông mà tri kỷ ít; gặp cát tinh thì cấp dưới trung thành.
Nguyệt | Nhiều bạn khác phái; sáng thì bạn tốt, hãm thì ít tình nghĩa.
Tham | Bạn rộng nhưng ít tri kỷ, nhiều bạn ăn chơi; có cát tinh thì được quý mến.
Cự | Bạn bè hay tranh cãi, nhiều khẩu thiệt; có Lộc, Quyền thì được bạn giúp lập nghiệp.
Tướng | Có bạn trung hậu, chân thành; sáng sủa thì được bạn bè, cấp dưới giúp nhiều.
Lương | Bạn không nhiều nhưng đắc lực; hãm thì bạn ít giúp được.
Sát | Ít tri kỷ, cấp dưới khó điều khiển, hay gặp bạn tính cương; miếu thì đỡ hơn.
Phá | Hay gặp tiểu nhân, dễ hao tài vì bạn hay cấp dưới; miếu và gặp cát tinh thì có người đắc lực.
`;

export type YCung = { y: string; tai?: string[] };
export type BangCung = { ten: string; nguon: string; muc: Record<string, YCung[]> };

/** Khoá mục: tên sao đầy đủ, cặp sao nối bằng '+' theo thứ tự CHINH_TINH_THU_TU. */
export const khoaSao = (sao: string[]) =>
  [...sao].sort((a, b) => CHINH_TINH_THU_TU.indexOf(a as never) - CHINH_TINH_THU_TU.indexOf(b as never)).join('+');

function phanTich(s: string): Record<string, BangCung> {
  const kq: Record<string, BangCung> = {};
  let hien: BangCung | undefined;
  for (const dong of s.split('\n').map((x) => x.trim()).filter(Boolean)) {
    if (dong.startsWith('#')) {
      const [ten, nguon] = dong.slice(1).split('|').map((x) => x.trim());
      hien = kq[ten] = { ten, nguon, muc: {} };
      continue;
    }
    if (!hien) throw new Error('Thiếu tiêu đề cung: ' + dong);
    const [k, ...phan] = dong.split(' | ');
    const sao = k.split('+').map((t) => {
      const ten = TAT[t.trim()];
      if (!ten) throw new Error(`Sao viết tắt lạ "${t}" (${hien!.ten})`);
      return ten;
    });
    const muc = phan.map((p): YCung => {
      const m = p.match(/^([^=]+)=(.+)$/);
      if (!m) return { y: p.trim() };
      const tai = m[1].split(',').map((c) => c.trim());
      for (const c of tai) if (!DIA_CHI.includes(c as never)) throw new Error(`Chi lạ "${c}" (${hien!.ten}, ${k})`);
      return { y: m[2].trim(), tai };
    });
    const khoa = khoaSao(sao);
    if (hien.muc[khoa]) throw new Error(`Trùng mục ${khoa} (${hien.ten})`);
    hien.muc[khoa] = muc;
  }
  return kq;
}

export const CHINH_TINH_CUNG: Record<string, BangCung> = phanTich(DU_LIEU);

const chon = (ds: YCung[] | undefined, chi: string) => ds?.find((m) => m.tai?.includes(chi)) ?? ds?.find((m) => !m.tai);

export type KetQuaTra = { sao: string[]; y: string; nguon: string };

/**
 * Tra ý nghĩa chính tinh tại một cung chức. `sao`: các chính tinh trong cung (1 hoặc 2), `chi`: địa chi của cung đó.
 * Có mục cho cả cặp → trả 1 kết quả; không có thì trả mục riêng của từng sao (nếu có). Mệnh hoặc không có dữ liệu → [].
 */
export function traChinhTinhCung(cung: string, sao: string[], chi: string): KetQuaTra[] {
  const b = CHINH_TINH_CUNG[cung];
  if (!b || !sao.length) return [];
  const cap = sao.length > 1 ? chon(b.muc[khoaSao(sao)], chi) : undefined;
  if (cap) return [{ sao: [...sao], y: cap.y, nguon: b.nguon }];
  return sao.flatMap((s) => {
    const m = chon(b.muc[s], chi);
    return m ? [{ sao: [s], y: m.y, nguon: b.nguon }] : [];
  });
}
