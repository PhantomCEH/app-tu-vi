// Chạy: node --test lich.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  duongSangAm, amSangDuong, thangNhuanCuaNam, soNgayThangAm, canChiNam, canChiThang, canChiNgay, canChiGio,
  chiGio, napAm, tietKhi, ngayVaoTiet, gioHoangDao, doLechPhapLy, lapThongTinSinh, sinhKhac, CHI, jdTuNgay, ngayTuJd,
} from './lich.ts';

const d = (s: string) => { const [n, t, ng] = s.split('-').map(Number); return { nam: n, thang: t, ngay: ng }; };

test('mùng 1 Tết các năm (lịch Việt Nam UTC+7)', () => {
  const tet: Record<number, string> = {
    2000: '2000-02-05', 2007: '2007-02-17', 2020: '2020-01-25', 2023: '2023-01-22',
    2024: '2024-02-10', 2025: '2025-01-29', 2026: '2026-02-17', 2027: '2027-02-06', 1985: '1985-01-21',
  };
  for (const [nam, ngay] of Object.entries(tet)) {
    assert.deepEqual(amSangDuong({ nam: +nam, thang: 1, ngay: 1, nhuan: false }, 7), d(ngay), `Tết ${nam}`);
    assert.deepEqual(duongSangAm(d(ngay), 7), { nam: +nam, thang: 1, ngay: 1, nhuan: false });
  }
});

test('các năm VN và Trung Quốc lệch Tết (do múi giờ +7/+8)', () => {
  assert.deepEqual(amSangDuong({ nam: 1968, thang: 1, ngay: 1, nhuan: false }, 7), d('1968-01-29')); // miền Bắc
  assert.deepEqual(amSangDuong({ nam: 1968, thang: 1, ngay: 1, nhuan: false }, 8), d('1968-01-30')); // miền Nam/TQ
  assert.deepEqual(amSangDuong({ nam: 1985, thang: 1, ngay: 1, nhuan: false }, 8), d('1985-02-20'));
  assert.deepEqual(amSangDuong({ nam: 2007, thang: 1, ngay: 1, nhuan: false }, 8), d('2007-02-18'));
});

test('tháng nhuận', () => {
  assert.equal(thangNhuanCuaNam(2020), 4);
  assert.equal(thangNhuanCuaNam(2023), 2);
  assert.equal(thangNhuanCuaNam(2025), 6);
  assert.equal(thangNhuanCuaNam(2024), 0);
  assert.deepEqual(duongSangAm(d('2023-03-22')), { nam: 2023, thang: 2, ngay: 1, nhuan: true });
  assert.equal(amSangDuong({ nam: 2024, thang: 3, ngay: 1, nhuan: true }), null);
});

test('khứ hồi âm ↔ dương 1900–2100', () => {
  for (let jd = jdTuNgay(1, 1, 1900); jd <= jdTuNgay(31, 12, 2100); jd += 7) {
    const duong = ngayTuJd(jd);
    const am = duongSangAm(duong);
    assert.deepEqual(amSangDuong(am), duong);
  }
});

test('ngày 30 ở tháng thiếu là không hợp lệ', () => {
  const thieu = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].find((m) => soNgayThangAm({ nam: 2024, thang: m, nhuan: false }) === 29)!;
  assert.equal(amSangDuong({ nam: 2024, thang: thieu, ngay: 30, nhuan: false }), null);
});

test('can chi năm / tháng / ngày / giờ', () => {
  assert.equal(canChiNam(1984).ten, 'Giáp Tý');
  assert.equal(canChiNam(1990).ten, 'Canh Ngọ');
  assert.equal(canChiNam(2026).ten, 'Bính Ngọ');
  assert.equal(canChiThang(2024, 1).ten, 'Bính Dần');
  assert.equal(canChiThang(2026, 1).ten, 'Canh Dần');
  assert.equal(canChiNgay(d('2024-02-10')).ten, 'Giáp Thìn');
  assert.equal(canChiNgay(d('2000-01-01')).ten, 'Mậu Ngọ');
  assert.equal(canChiGio(0, 0).ten, 'Giáp Tý'); // ngày Giáp giờ Tý
  assert.equal(canChiGio(1, 0).ten, 'Bính Tý'); // ngày Ất giờ Tý
  assert.deepEqual([23, 0, 1, 2, 3, 11, 12, 22].map((h) => CHI[chiGio(h)]), ['Tý', 'Tý', 'Sửu', 'Sửu', 'Dần', 'Ngọ', 'Ngọ', 'Hợi']);
});

test('nạp âm', () => {
  assert.equal(napAm(0, 0).ten, 'Hải Trung Kim');
  assert.equal(napAm(6, 6).ten, 'Lộ Bàng Thổ'); // Canh Ngọ
  assert.equal(napAm(8, 10).ten, 'Đại Hải Thủy'); // Nhâm Tuất
  assert.equal(napAm(2, 6).ten, 'Thiên Hà Thủy'); // Bính Ngọ
  assert.throws(() => napAm(0, 1));
  assert.equal(sinhKhac('Kim', 'Thủy'), 'sinh');
  assert.equal(sinhKhac('Kim', 'Mộc'), 'khac');
});

test('tiết khí', () => {
  assert.deepEqual(ngayVaoTiet(2024, 21), d('2024-02-04')); // Lập Xuân
  assert.deepEqual(ngayVaoTiet(2024, 0), d('2024-03-20')); // Xuân Phân
  assert.deepEqual(ngayVaoTiet(2024, 18), d('2024-12-21')); // Đông Chí
  assert.deepEqual(ngayVaoTiet(2025, 19), d('2025-01-05')); // Tiểu Hàn
  assert.equal(tietKhi(d('2024-02-04')).ten, 'Lập Xuân');
  assert.equal(tietKhi(d('2024-02-03')).ten, 'Đại Hàn');
});

test('giờ hoàng đạo ngày Tý', () => {
  assert.deepEqual(gioHoangDao(0).map((c) => CHI[c]), ['Tý', 'Sửu', 'Mão', 'Ngọ', 'Thân', 'Dậu']);
});

test('lịch sử múi giờ', () => {
  assert.equal(doLechPhapLy(d('1960-06-15'), 10, 0, 'nam'), 480);
  assert.equal(doLechPhapLy(d('1960-06-15'), 10, 0, 'bac'), 420);
  assert.equal(doLechPhapLy(d('1945-05-01'), 10, 0, 'bac'), 540);
  assert.equal(doLechPhapLy(d('1975-06-12'), 10, 0, 'nam'), 480);
  assert.equal(doLechPhapLy(d('1975-06-13'), 10, 0, 'nam'), 420);
});

test('lập thông tin sinh', () => {
  const a = lapThongTinSinh({ nam: 1960, thang: 6, ngay: 15, gio: 0, phut: 30 }, { mien: 'nam' });
  // 00:30 giờ Sài Gòn (+8) = 23:30 ngày 14 theo +7 → giờ Tý muộn → tính ngày 15
  assert.deepEqual([a.duongChuan.ngay, a.duongChuan.gio, a.duongChuan.phut], [14, 23, 30]);
  assert.equal(a.duongTinhLich.ngay, 15);
  assert.equal(a.chiGio, 0);
  assert.equal(a.muiGioLich, 8);

  const b = lapThongTinSinh({ nam: 1990, thang: 5, ngay: 15, gio: 23, phut: 30 });
  assert.equal(b.duongTinhLich.ngay, 16);
  assert.deepEqual(b.am, duongSangAm(d('1990-05-16')));
  assert.equal(b.canChi.nam.ten, 'Canh Ngọ');

  const c = lapThongTinSinh({ lich: 'am', nam: 2024, thang: 1, ngay: 1, gio: 8 });
  assert.deepEqual(c.duongNhap.ngay, 10);
  assert.equal(c.canChi.ngay.ten, 'Giáp Thìn');
  assert.equal(c.canChi.gio.ten, 'Mậu Thìn');

  const s = lapThongTinSinh({ nam: 2024, thang: 6, ngay: 21, gio: 12 }, { cheDoGio: 'mat-troi', kinhDo: 106.7 });
  assert.deepEqual([s.duongChuan.gio, s.duongChuan.phut], [12, 5]); // Sài Gòn ở phía đông kinh tuyến 105° → sớm ~5 phút
  assert.throws(() => lapThongTinSinh({ nam: 2023, thang: 2, ngay: 29, gio: 1 }));
});

test('cảnh báo múi giờ ở giai đoạn nguồn ghi khác nhau', async () => {
  const { muiGioChuaChac } = await import('./lich.ts');
  assert.equal(muiGioChuaChac({ nam: 1946, thang: 6, ngay: 1 }, 10, 0, 'nam'), true);
  assert.equal(muiGioChuaChac({ nam: 1946, thang: 6, ngay: 1 }, 10, 0, 'bac'), false);
  assert.equal(muiGioChuaChac({ nam: 1945, thang: 3, ngay: 20 }, 10, 0, 'bac'), true);
  assert.equal(muiGioChuaChac({ nam: 1975, thang: 5, ngay: 20 }, 10, 0, 'nam'), true);
  assert.equal(muiGioChuaChac({ nam: 1975, thang: 6, ngay: 20 }, 10, 0, 'nam'), false);
  const tt = lapThongTinSinh({ lich: 'duong', nam: 1946, thang: 6, ngay: 1, gio: 10, phut: 0 }, { cheDoGio: 'mui-gio-chuan', mien: 'nam' });
  assert.ok(tt.ghiChu.some((g) => /nguồn ghi giờ pháp lý khác nhau/.test(g)));
});
