// Chạy: node --test an-sao.test.ts
// Phần lớn bảng kỳ vọng chép từ bài "Cách an sao – lập thành lá số tử vi trên giấy" (sonchu.vn, có trong
// KHO DU LIEU), độc lập với công thức trong an-sao.ts. Chỗ cố ý lệch bài gốc có ghi chú.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { anLaSo, lapLaSo, viTriTuVi, timSao, luuNien, cungTheoTen, MIEU_HAM, dacTinhPhu, type DauVaoLaSo, type TuyChonAnSao } from './an-sao.ts';
import { CHI, viTriLucThap } from './lich.ts';

const C = (t: string) => { const i = CHI.indexOf(t as any); if (i < 0) throw new Error('chi? ' + t); return i; };
const row = (s: string) => s.trim().split(/\s+/).map(C);
/** năm âm có can, chi cho trước (1984 = Giáp Tý) */
const namCo = (can: number, chi: number) => 1984 + viTriLucThap(can, chi);
const ls = (p: Partial<DauVaoLaSo>, o?: TuyChonAnSao) =>
  anLaSo({ namAm: 1984, thangAm: 1, ngayAm: 1, chiGio: 0, gioiTinh: 'nam', ...p }, o);

test('Tử Vi theo cục và ngày (bảng 5 cục)', () => {
  // [cục, {chi: 'các ngày'}]
  const bangTV: Array<[number, Record<string, string>]> = [
    [2, { Tỵ: '8 9', Ngọ: '10 11', Mùi: '12 13', Thân: '14 15', Thìn: '6 7 30', Dậu: '16 17', Mão: '4 5 28 29', Tuất: '18 19', Dần: '2 3 26 27', Sửu: '1 24 25', Tý: '22 23', Hợi: '20 21' }],
    [3, { Tỵ: '4 12 14', Ngọ: '7 15 17', Mùi: '10 18 20', Thân: '13 21 23', Thìn: '1 9 11', Dậu: '16 24 26', Mão: '6 8', Tuất: '19 27 29', Dần: '3 5', Sửu: '2 28', Tý: '25', Hợi: '22 30' }],
    [4, { Tỵ: '6 16 19 25', Ngọ: '10 20 23 29', Mùi: '14 24 27', Thân: '18 28', Thìn: '2 12 15 21', Dậu: '22', Mão: '8 11 17', Tuất: '26', Dần: '4 7 13', Sửu: '3 9', Tý: '5', Hợi: '1 30' }],
    [5, { Tỵ: '8 20 24', Ngọ: '1 13 25 29', Mùi: '6 18 30', Thân: '11 23', Thìn: '3 15 19 27', Dậu: '16 28', Mão: '10 14 22', Tuất: '21', Dần: '5 9 17', Sửu: '4 12', Tý: '7', Hợi: '2 26' }],
    [6, { Tỵ: '10 24 29', Ngọ: '2 16 30', Mùi: '8 22', Thân: '14 28', Thìn: '4 18 23', Dậu: '1 20', Mão: '12 17 27', Tuất: '7 26', Dần: '6 11 21', Sửu: '5 15 25', Tý: '9 19', Hợi: '3 13' }],
  ];
  for (const [cuc, m] of bangTV) {
    let dem = 0;
    for (const [chi, ngays] of Object.entries(m)) for (const n of ngays.split(' ').map(Number)) {
      assert.equal(CHI[viTriTuVi(cuc, n)], chi, `cục ${cuc} ngày ${n}`);
      dem++;
    }
    assert.equal(dem, 30);
  }
});

test('14 chính tinh theo vị trí Tử Vi', () => {
  const ten = ['Tử Vi', 'Liêm Trinh', 'Thiên Đồng', 'Vũ Khúc', 'Thái Dương', 'Thiên Cơ', 'Thiên Phủ', 'Thái Âm', 'Tham Lang', 'Cự Môn', 'Thiên Tướng', 'Thiên Lương', 'Thất Sát', 'Phá Quân'];
  const bangCT = [
    'Tý Thìn Mùi Thân Dậu Hợi Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Dần',
    'Sửu Tỵ Thân Dậu Tuất Tý Mão Thìn Tỵ Ngọ Mùi Thân Dậu Sửu',
    'Dần Ngọ Dậu Tuất Hợi Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Tý',
    'Mão Mùi Tuất Hợi Tý Dần Sửu Dần Mão Thìn Tỵ Ngọ Mùi Hợi',
    'Thìn Thân Hợi Tý Sửu Mão Tý Sửu Dần Mão Thìn Tỵ Ngọ Tuất',
    'Tỵ Dậu Tý Sửu Dần Thìn Hợi Tý Sửu Dần Mão Thìn Tỵ Dậu',
    'Ngọ Tuất Sửu Dần Mão Tỵ Tuất Hợi Tý Sửu Dần Mão Thìn Thân',
    'Mùi Hợi Dần Mão Thìn Ngọ Dậu Tuất Hợi Tý Sửu Dần Mão Mùi',
    'Thân Tý Mão Thìn Tỵ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Ngọ',
    'Dậu Sửu Thìn Tỵ Ngọ Thân Mùi Thân Dậu Tuất Hợi Tý Sửu Tỵ',
    'Tuất Dần Tỵ Ngọ Mùi Dậu Ngọ Mùi Thân Dậu Tuất Hợi Tý Thìn',
    'Hợi Mão Ngọ Mùi Thân Tuất Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Mão',
  ].map(row);
  // Tìm (cục, ngày) cho mỗi vị trí Tử Vi rồi an thật
  for (const r of bangCT) {
    let found = false;
    for (let namAm = 1984; namAm < 1994 && !found; namAm++) for (let thang = 1; thang <= 12 && !found; thang++) for (let ngay = 1; ngay <= 30 && !found; ngay++) {
      const l = ls({ namAm, thangAm: thang, ngayAm: ngay });
      if (timSao(l, 'Tử Vi') !== r[0]) continue;
      ten.forEach((t, i) => assert.equal(timSao(l, t), r[i], `Tử Vi ${CHI[r[0]]}: ${t}`));
      found = true;
    }
    assert.ok(found);
  }
});

test('Mệnh, Thân, 12 cung chức', () => {
  let l = ls({ thangAm: 1, chiGio: 0 });
  assert.equal(l.menh, C('Dần')); assert.equal(l.than, C('Dần'));
  l = ls({ thangAm: 3, chiGio: C('Mão') }); // Dần→tháng 3 ở Thìn; nghịch 3 → Sửu; thuận 3 → Mùi
  assert.equal(CHI[l.menh], 'Sửu'); assert.equal(CHI[l.than], 'Mùi');
  assert.deepEqual(['Mệnh', 'Phụ Mẫu', 'Huynh Đệ', 'Thiên Di'].map((t) => CHI[cungTheoTen(l, t as any).chi]), ['Sửu', 'Dần', 'Tý', 'Mùi']);
});

test('Cục theo can năm và cung Mệnh', () => {
  const nhom: Record<string, string> = {
    'Tý Sửu': '2 6 5 3 4', 'Dần Mão Tuất Hợi': '6 5 3 4 2', 'Thìn Tỵ': '3 4 2 6 5', 'Ngọ Mùi': '5 3 4 2 6', 'Thân Dậu': '4 2 6 5 3',
  };
  for (const [chis, cucs] of Object.entries(nhom)) for (const chiMenh of chis.split(' ').map(C)) cucs.split(' ').map(Number).forEach((cuc, j) => {
    for (const can of [j, j + 5]) {
      // tháng 1 giờ g → Mệnh = Dần − g
      const g = (2 - chiMenh + 12) % 12;
      const l = ls({ namAm: namCo(can, can % 2 === 0 ? 0 : 1), chiGio: g });
      assert.equal(l.menh, chiMenh);
      assert.equal(l.cuc.so, cuc, `can ${can} Mệnh ${CHI[chiMenh]}`);
    }
  });
});

test('Sao theo can năm', () => {
  const bangCan: Record<string, string> = {
    'Lộc Tồn': 'Dần Mão Tỵ Ngọ Tỵ Ngọ Thân Dậu Hợi Tý',
    'Kình Dương': 'Mão Thìn Ngọ Mùi Ngọ Mùi Dậu Tuất Tý Sửu',
    'Đà La': 'Sửu Dần Thìn Tỵ Thìn Tỵ Mùi Thân Tuất Hợi',
    'Quốc Ấn': 'Tuất Hợi Sửu Dần Sửu Dần Thìn Tỵ Mùi Thân',
    'Đường Phù': 'Mùi Thân Tuất Hợi Tuất Hợi Sửu Dần Thìn Tỵ',
    'Thiên Khôi': 'Sửu Tý Hợi Hợi Sửu Tý Ngọ Ngọ Mão Mão',
    // bài gốc ghi Đinh → Việt ở Dần (lỗi chép); Khôi Việt luôn đối xứng, Đinh = Dậu như Bính
    'Thiên Việt': 'Mùi Thân Dậu Dậu Mùi Thân Dần Dần Tỵ Tỵ',
    'Thiên Quan': 'Mùi Thìn Tỵ Dần Mão Dậu Hợi Dậu Tuất Ngọ',
    'Thiên Phúc': 'Dậu Thân Tý Hợi Mão Dần Ngọ Tỵ Ngọ Tỵ',
    'Lưu Hà': 'Dậu Tuất Mùi Thân Tỵ Ngọ Thìn Mão Hợi Dần', // mặc định: Đinh Thân, Canh Thìn, Tân Mão
    'Thiên Trù': 'Tỵ Ngọ Tý Tỵ Ngọ Thân Dần Ngọ Dậu Tuất',
  };
  for (const [sao, s] of Object.entries(bangCan)) row(s).forEach((chi, can) => {
    const l = ls({ namAm: namCo(can, can) });
    assert.equal(CHI[timSao(l, sao)], CHI[chi], `${sao} can ${can}`);
  });
});

test('Tứ Hoá (bài gốc dùng biến thể Canh Dương-Vũ-Đồng-Âm, Nhâm Khoa Tả Phù)', () => {
  const o: TuyChonAnSao = { tuHoaCanh: 'duong-vu-dong-am', tuHoaNham: 'luong-tu-ta-vu' };
  const ten: Record<string, string> = { Liêm: 'Liêm Trinh', Cơ: 'Thiên Cơ', Đồng: 'Thiên Đồng', Nguyệt: 'Thái Âm', Tham: 'Tham Lang', Vũ: 'Vũ Khúc', Nhật: 'Thái Dương', Cự: 'Cự Môn', Lương: 'Thiên Lương', Phá: 'Phá Quân', Tử: 'Tử Vi', Xương: 'Văn Xương', Khúc: 'Văn Khúc', Hữu: 'Hữu Bật', Tả: 'Tả Phù' };
  const bangHoa: Record<string, string> = {
    'Hóa Lộc': 'Liêm Cơ Đồng Nguyệt Tham Vũ Nhật Cự Lương Phá',
    'Hóa Quyền': 'Phá Lương Cơ Đồng Nguyệt Tham Vũ Nhật Tử Cự',
    'Hóa Khoa': 'Vũ Tử Xương Cơ Hữu Lương Đồng Khúc Tả Nguyệt',
    'Hóa Kỵ': 'Nhật Nguyệt Liêm Cự Cơ Khúc Nguyệt Xương Vũ Tham',
  };
  for (const [hoa, s] of Object.entries(bangHoa)) s.split(' ').forEach((t, can) => {
    const l = ls({ namAm: namCo(can, can) }, o);
    assert.equal(timSao(l, hoa), timSao(l, ten[t]), `${hoa} can ${can}`);
    assert.equal(l.cung[timSao(l, hoa)].sao.find((x) => x.ten === hoa)!.goc, ten[t]);
  });
  // mặc định (phổ biến ở VN): Canh Khoa Thái Âm, Kỵ Thiên Đồng; Nhâm Khoa Tả Phù (tuỳ chọn: Thiên Phủ)
  const canh = ls({ namAm: namCo(6, 6) });
  assert.equal(timSao(canh, 'Hóa Kỵ'), timSao(canh, 'Thiên Đồng'));
  const nham = ls({ namAm: namCo(8, 8) });
  assert.equal(timSao(nham, 'Hóa Khoa'), timSao(nham, 'Tả Phù'));
  const nhamPhu = ls({ namAm: namCo(8, 8) }, { tuHoaNham: 'luong-tu-phu-vu' });
  assert.equal(timSao(nhamPhu, 'Hóa Khoa'), timSao(nhamPhu, 'Thiên Phủ'));
});

test('Sao theo chi năm', () => {
  const bangChi: Record<string, string> = {
    'Long Trì': 'Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão',
    'Phượng Các': 'Tuất Dậu Thân Mùi Ngọ Tỵ Thìn Mão Dần Sửu Tý Hợi',
    'Giải Thần': 'Tuất Dậu Thân Mùi Ngọ Tỵ Thìn Mão Dần Sửu Tý Hợi',
    'Thiên Khốc': 'Ngọ Tỵ Thìn Mão Dần Sửu Tý Hợi Tuất Dậu Thân Mùi',
    'Thiên Hư': 'Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ',
    'Thiên Đức': 'Dậu Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân',
    'Nguyệt Đức': 'Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn',
    'Hồng Loan': 'Mão Dần Sửu Tý Hợi Tuất Dậu Thân Mùi Ngọ Tỵ Thìn',
    'Thiên Hỷ': 'Dậu Thân Mùi Ngọ Tỵ Thìn Mão Dần Sửu Tý Hợi Tuất',
    'Cô Thần': 'Dần Dần Tỵ Tỵ Tỵ Thân Thân Thân Hợi Hợi Hợi Dần',
    'Quả Tú': 'Tuất Tuất Sửu Sửu Sửu Thìn Thìn Thìn Mùi Mùi Mùi Tuất',
    'Đào Hoa': 'Dậu Ngọ Mão Tý Dậu Ngọ Mão Tý Dậu Ngọ Mão Tý',
    'Thiên Mã': 'Dần Hợi Thân Tỵ Dần Hợi Thân Tỵ Dần Hợi Thân Tỵ',
    'Kiếp Sát': 'Tỵ Dần Hợi Thân Tỵ Dần Hợi Thân Tỵ Dần Hợi Thân',
    'Hoa Cái': 'Thìn Sửu Tuất Mùi Thìn Sửu Tuất Mùi Thìn Sửu Tuất Mùi',
    'Phá Toái': 'Tỵ Sửu Dậu Tỵ Sửu Dậu Tỵ Sửu Dậu Tỵ Sửu Dậu',
    'Thiên Không': 'Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý',
    'Thái Tuế': 'Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi',
  };
  for (const [sao, s] of Object.entries(bangChi)) row(s).forEach((chi, chiNam) => {
    const l = ls({ namAm: namCo(chiNam % 10, chiNam) });
    assert.equal(CHI[timSao(l, sao)], CHI[chi], `${sao} tuổi ${CHI[chiNam]}`);
  });
});

test('Sao theo tháng và giờ', () => {
  const bangThang: Record<string, string> = {
    'Tả Phù': 'Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão',
    'Hữu Bật': 'Tuất Dậu Thân Mùi Ngọ Tỵ Thìn Mão Dần Sửu Tý Hợi',
    'Thiên Hình': 'Dậu Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân',
    'Thiên Riêu': 'Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý',
    'Thiên Y': 'Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý',
    'Thiên Giải': 'Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi',
    'Địa Giải': 'Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ',
  };
  for (const [sao, s] of Object.entries(bangThang)) row(s).forEach((chi, i) =>
    assert.equal(CHI[timSao(ls({ thangAm: i + 1 }), sao)], CHI[chi], `${sao} tháng ${i + 1}`));
  const bangGio: Record<string, string> = {
    'Văn Xương': 'Tuất Dậu Thân Mùi Ngọ Tỵ Thìn Mão Dần Sửu Tý Hợi',
    'Văn Khúc': 'Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão',
    'Thai Phụ': 'Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu Dần Mão Thìn Tỵ',
    'Phong Cáo': 'Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất Hợi Tý Sửu',
    'Địa Không': 'Hợi Tuất Dậu Thân Mùi Ngọ Tỵ Thìn Mão Dần Sửu Tý',
    'Địa Kiếp': 'Hợi Tý Sửu Dần Mão Thìn Tỵ Ngọ Mùi Thân Dậu Tuất',
  };
  for (const [sao, s] of Object.entries(bangGio)) row(s).forEach((chi, g) =>
    assert.equal(CHI[timSao(ls({ chiGio: g }), sao)], CHI[chi], `${sao} giờ ${CHI[g]}`));
});

test('Hoả Linh, Tam Thai Bát Toạ, Ân Quang Thiên Quý, sao cố định', () => {
  // Giáp Tý (dương) nam → Hoả thuận từ Dần, Linh nghịch từ Tuất; giờ Thìn (4)
  let l = ls({ chiGio: 4 });
  assert.equal(CHI[timSao(l, 'Hỏa Tinh')], 'Ngọ');
  assert.equal(CHI[timSao(l, 'Linh Tinh')], 'Ngọ');
  // nữ → Hoả nghịch, Linh thuận
  l = ls({ chiGio: 4, gioiTinh: 'nu' });
  assert.equal(CHI[timSao(l, 'Hỏa Tinh')], 'Tuất');
  assert.equal(CHI[timSao(l, 'Linh Tinh')], 'Dần');
  // tháng 1 (Tả Thìn, Hữu Tuất), ngày 5, giờ Tý (Xương Tuất, Khúc Thìn)
  l = ls({ ngayAm: 5 });
  assert.equal(CHI[timSao(l, 'Tam Thai')], 'Thân');
  assert.equal(CHI[timSao(l, 'Bát Tọa')], 'Ngọ');
  assert.equal(CHI[timSao(l, 'Ân Quang')], 'Sửu'); // Xương Tuất thuận tới ngày 5 = Dần, bù 1 cung = Sửu
  assert.equal(CHI[timSao(l, 'Thiên Quý')], 'Sửu'); // Khúc Thìn nghịch tới ngày 5 = Tý, bù 1 cung = Sửu
  // Thiên Thương ở Nô Bộc, Thiên Sứ ở Tật Ách, Thiên La Thìn, Địa Võng Tuất
  assert.equal(timSao(l, 'Thiên Thương'), cungTheoTen(l, 'Nô Bộc').chi);
  assert.equal(timSao(l, 'Thiên Sứ'), cungTheoTen(l, 'Tật Ách').chi);
  // Đẩu Quân: Thái Tuế (Tý) là tháng 1, nghịch tới tháng 3 → Tuất; là giờ Tý, thuận tới giờ Dần → Tý
  l = ls({ thangAm: 3, chiGio: 2 });
  assert.equal(CHI[timSao(l, 'Đẩu Quân')], 'Tý');
});

test('Tuần, Triệt, Tràng Sinh, đại vận, tiểu vận', () => {
  const tuan: Array<[number, string]> = [[0, 'Tuất Hợi'], [10, 'Thân Dậu'], [20, 'Ngọ Mùi'], [30, 'Thìn Tỵ'], [40, 'Dần Mão'], [50, 'Tý Sửu']];
  for (const [i, s] of tuan) for (const k of [0, 9]) {
    const l = ls({ namAm: 1984 + i + k });
    assert.deepEqual(l.cung.filter((c) => c.tuan).map((c) => c.tenChi).sort(), s.split(' ').sort());
  }
  const triet = ['Thân Dậu', 'Ngọ Mùi', 'Thìn Tỵ', 'Dần Mão', 'Tý Sửu'];
  for (let can = 0; can < 10; can++) {
    const l = ls({ namAm: namCo(can, can) });
    assert.deepEqual(l.cung.filter((c) => c.triet).map((c) => c.tenChi).sort(), triet[can % 5].split(' ').sort());
  }
  // Giáp Tý nam (dương nam) tháng 1 giờ Tý: Mệnh Dần, Bính Dần → Hoả lục cục → Tràng Sinh Dần thuận
  let l = ls({});
  assert.equal(l.cuc.so, 6);
  assert.equal(l.cung[C('Dần')].trangSinh, 'Tràng Sinh');
  assert.equal(l.cung[C('Mão')].trangSinh, 'Mộc Dục');
  assert.deepEqual(l.cung[C('Dần')].daiVan, { tu: 6, den: 15 });
  assert.deepEqual(l.cung[C('Mão')].daiVan, { tu: 16, den: 25 }); // thuận
  // tiểu vận tuổi Tý (Thân Tý Thìn) khởi Tuất, nam thuận
  assert.equal(l.cung[C('Tuất')].tieuVan, C('Tý'));
  assert.equal(l.cung[C('Hợi')].tieuVan, C('Sửu'));
  // nữ: nghịch
  l = ls({ gioiTinh: 'nu' });
  assert.deepEqual(l.cung[C('Sửu')].daiVan, { tu: 16, den: 25 });
  assert.equal(l.cung[C('Dậu')].tieuVan, C('Sửu'));
  assert.equal(l.cung[C('Dần')].trangSinh, 'Tràng Sinh');
  assert.equal(l.cung[C('Sửu')].trangSinh, 'Mộc Dục');
});

test('toàn vẹn: mỗi sao đúng một lần, 14 chính tinh đủ', () => {
  for (let namAm = 1980; namAm < 1992; namAm++) for (const gioiTinh of ['nam', 'nu'] as const) {
    const l = ls({ namAm, thangAm: (namAm % 12) + 1, ngayAm: (namAm % 30) + 1, chiGio: namAm % 12, gioiTinh });
    const all = l.cung.flatMap((c) => c.sao.map((s) => s.ten));
    assert.equal(new Set(all).size, all.length, 'trùng sao');
    assert.equal(l.cung.flatMap((c) => c.sao).filter((s) => s.nhom === 'chinh-tinh').length, 14);
    assert.equal(new Set(l.cung.map((c) => c.trangSinh)).size, 12);
    assert.equal(new Set(l.cung.map((c) => c.tieuVan)).size, 12);
    assert.equal(new Set(l.cung.map((c) => c.ten)).size, 12);
  }
});

test('lapLaSo từ ngày dương + luuNien', () => {
  const l = lapLaSo({ nam: 1990, thang: 5, ngay: 15, gio: 14, phut: 30, gioiTinh: 'nam' });
  assert.equal(l.tenNam, 'Canh Ngọ');
  assert.equal(l.amDuong, 'Dương Nam');
  assert.equal(l.banMenh.ten, 'Lộ Bàng Thổ');
  assert.equal(CHI[l.thongTinSinh!.chiGio], 'Mùi');
  const ln = luuNien(l, 2026);
  assert.equal(ln.tenNam, 'Bính Ngọ');
  assert.equal(ln.tuoi, 37);
  assert.equal(l.cung[ln.daiVan].daiVan.tu <= 37 && 37 <= l.cung[ln.daiVan].daiVan.den, true);
  assert.equal(l.cung[ln.tieuVan].tieuVan, ln.luuThaiTue);
});

test('miếu hãm 14 chính tinh theo sonchu.vn "Chương 15: Đặc tính sao"', () => {
  // chép dạng liệt kê của nguồn (không phải dạng bảng của code)
  const nguon: Record<string, string> = {
    'Tử Vi': 'M: Tỵ Ngọ Dần Thân | V: Thìn Tuất | Đ: Sửu Mùi | B: Tý Hợi Mão Dậu',
    'Thiên Cơ': 'M: Thìn Tuất Mão Dậu | V: Tỵ Thân | Đ: Tý Ngọ Sửu Mùi | H: Dần Hợi',
    'Thái Dương': 'M: Tỵ Ngọ | V: Dần Mão Thìn | Đ: Sửu Mùi | H: Thân Dậu Tuất Hợi Tý',
    'Vũ Khúc': 'M: Thìn Tuất Sửu Mùi | V: Dần Thân Tý Ngọ | Đ: Mão Dậu | H: Tỵ Hợi',
    'Thiên Đồng': 'M: Dần Thân | V: Tý | Đ: Mão Tỵ Hợi | H: Ngọ Dậu Thìn Tuất Sửu Mùi',
    'Liêm Trinh': 'M: Thìn Tuất | V: Tý Ngọ Dần Thân | Đ: Sửu Mùi | H: Tỵ Hợi Mão Dậu',
    'Thiên Phủ': 'M: Dần Thân Tý Ngọ | V: Thìn Tuất | Đ: Tỵ Hợi Mùi | B: Mão Dậu Sửu',
    'Thái Âm': 'M: Dậu Tuất Hợi | V: Thân Tý | Đ: Sửu Mùi | H: Dần Mão Thìn Tỵ Ngọ',
    'Tham Lang': 'M: Sửu Mùi | V: Thìn Tuất | Đ: Dần Thân | H: Tỵ Hợi Tý Ngọ Mão Dậu',
    'Cự Môn': 'M: Mão Dậu | V: Tý Ngọ Dần | Đ: Thân Hợi | H: Thìn Tuất Sửu Mùi Tỵ',
    'Thiên Tướng': 'M: Dần Thân | V: Thìn Tuất Tý Ngọ | Đ: Sửu Mùi Tỵ Hợi | H: Mão Dậu',
    'Thiên Lương': 'M: Ngọ Thìn Tuất | V: Tý Mão Dần Thân | Đ: Sửu Mùi | H: Dậu Tỵ Hợi',
    'Thất Sát': 'M: Dần Thân Tý Ngọ | V: Tỵ Hợi | Đ: Sửu Mùi | H: Mão Dậu Thìn Tuất',
    'Phá Quân': 'M: Tý Ngọ | V: Sửu Mùi | Đ: Thìn Tuất | H: Mão Dậu Dần Thân Tỵ Hợi',
  };
  for (const [sao, s] of Object.entries(nguon)) {
    const bang: string[] = Array(12).fill('?');
    for (const phan of s.split('|')) {
      const [muc, ds] = phan.split(':').map((x) => x.trim());
      for (const chi of row(ds)) { assert.equal(bang[chi], '?', `${sao} ${CHI[chi]} bị ghi hai lần`); bang[chi] = muc; }
    }
    assert.ok(!bang.includes('?'), `${sao} thiếu ô`);
    assert.deepEqual(MIEU_HAM[sao].split(' '), bang, sao);
  }
  // và đi vào lá số thật
  const l = ls({});
  for (const c of l.cung) for (const s of c.sao.filter((x) => x.nhom === 'chinh-tinh'))
    assert.equal(s.dacTinh, MIEU_HAM[s.ten].split(' ')[c.chi]);
});

test('đắc/hãm phụ tinh theo nguồn', () => {
  assert.equal(dacTinhPhu('Kình Dương', C('Thìn')), 'Đ');
  assert.equal(dacTinhPhu('Kình Dương', C('Ngọ')), 'H');
  assert.equal(dacTinhPhu('Hỏa Tinh', C('Dần')), 'Đ');
  assert.equal(dacTinhPhu('Hỏa Tinh', C('Thân')), 'H');
  assert.equal(dacTinhPhu('Linh Tinh', C('Tý')), 'H');
  assert.equal(dacTinhPhu('Văn Xương', C('Ngọ')), 'H');
  assert.equal(dacTinhPhu('Văn Khúc', C('Tỵ')), 'Đ');
  assert.equal(dacTinhPhu('Địa Kiếp', C('Hợi')), 'Đ');
  assert.equal(dacTinhPhu('Thiên Riêu', C('Tý')), 'H');
  assert.equal(dacTinhPhu('Lộc Tồn', C('Dần')), undefined);
  // gắn vào lá số: mọi sao trong bảng đều có đặc tính đúng, Hoá Kỵ cũng vậy
  for (let nam = 1980; nam < 1992; nam++) {
    const l = ls({ namAm: nam, chiGio: nam % 12, thangAm: (nam % 12) + 1 });
    for (const c of l.cung) for (const s of c.sao)
      if (s.nhom !== 'chinh-tinh') assert.equal(s.dacTinh, dacTinhPhu(s.ten, c.chi), `${s.ten} ở ${c.tenChi}`);
  }
});

test('Lưu Hà: tuỳ chọn hai luồng Đinh Thân và bảng cũ', () => {
  const o = (luuHa: TuyChonAnSao['luuHa']) => (can: number) => CHI[timSao(ls({ namAm: namCo(can, can) }, { luuHa }), 'Lưu Hà')];
  assert.deepEqual([3, 6, 7].map(o('dinh-than-canh-thin')), ['Thân', 'Thìn', 'Mão']);
  assert.deepEqual([3, 6, 7].map(o('dinh-than-canh-mao')), ['Thân', 'Mão', 'Thìn']);
  assert.deepEqual([3, 6, 7].map(o('dinh-thin-canh-than')), ['Thìn', 'Thân', 'Mão']);
});

test('tháng nhuận mặc định chia đôi: 1–15 tháng đó, 16+ tháng sau', () => {
  assert.equal(ls({ thangAm: 4, ngayAm: 15, nhuan: true }).thangTinh, 4);
  assert.equal(ls({ thangAm: 4, ngayAm: 16, nhuan: true }).thangTinh, 5);
  assert.equal(ls({ thangAm: 4, ngayAm: 16, nhuan: true }, { thangNhuan: 'thang-hien-tai' }).thangTinh, 4);
});

test('sao theo tháng bổ sung: Thiên Nguyệt, Thiên Vu, Âm Sát, Nguyệt Giải', () => {
  const bang: Record<string, string> = {
    'Thiên Nguyệt': 'Tuất Tỵ Thìn Dần Mùi Mão Hợi Mùi Dần Ngọ Tuất Dần',
    'Thiên Vu': 'Tỵ Thân Dần Hợi Tỵ Thân Dần Hợi Tỵ Thân Dần Hợi',
    'Âm Sát': 'Dần Tý Tuất Thân Ngọ Thìn Dần Tý Tuất Thân Ngọ Thìn',
    'Nguyệt Giải': 'Thân Thân Tuất Tuất Tý Tý Dần Dần Thìn Thìn Ngọ Ngọ',
  };
  for (const [sao, s] of Object.entries(bang)) row(s).forEach((chi, i) => {
    assert.equal(CHI[timSao(ls({ thangAm: i + 1 }), sao)], CHI[chi], `${sao} tháng ${i + 1}`);
  });
});
