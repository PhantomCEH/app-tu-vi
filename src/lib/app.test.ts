// Chạy: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NOI_SINH, NUOC_NGOAI, boDau, timNoiSinh } from './noi-sinh.ts';
import { maHoaHoSo, giaiMaHoSo, lapLaSoTuHoSo, luuVaoSo, docSo, xoaKhoiSo, daCoTrongSo, tenTepAnh, namAmHienTai, type HoSo } from './ho-so.ts';
import { docDuongDan, thongTinTrang, TRANG } from './dinh-tuyen.ts';

const mau: HoSo = { hoTen: 'Nguyễn Văn A', gioiTinh: 'nam', lich: 'duong', nam: 1990, thang: 5, ngay: 15, gio: 14, phut: 30, noiSinh: 'HN' };
const khoGia = () => { const m = new Map<string, string>(); return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) }; };

test('nơi sinh: 63 tỉnh, mã duy nhất, kinh độ trong lãnh thổ, miền theo vĩ tuyến 17', () => {
  assert.equal(NOI_SINH.length, 63);
  assert.equal(new Set(NOI_SINH.map((n) => n.ma)).size, 63);
  assert.ok(!timNoiSinh(NUOC_NGOAI));
  for (const n of NOI_SINH) assert.ok(n.kinhDo > 102 && n.kinhDo < 110, n.ten);
  assert.equal(timNoiSinh('TTH')!.mien, 'nam');
  assert.equal(timNoiSinh('QB')!.mien, 'bac');
  assert.equal(timNoiSinh('HCM')!.mien, 'nam');
  assert.equal(boDau('Thừa Thiên Huế'), 'thua thien hue');
  assert.equal(boDau('Đà Nẵng'), 'da nang');
});

test('mã hoá ↔ giải mã hồ sơ', () => {
  for (const hs of [mau, { ...mau, hoTen: undefined, lich: 'am' as const, nhuan: true, noiSinh: NUOC_NGOAI, gioiTinh: 'nu' as const, tuyChon: { cheDoGio: 'mat-troi' as const, tuHoaCanh: 'duong-vu-dong-am' as const } }]) {
    const back = giaiMaHoSo('#' + maHoaHoSo(hs));
    assert.deepEqual(back, JSON.parse(JSON.stringify(hs)));
  }
  // tuỳ chọn bằng mặc định thì không ghi vào link
  assert.ok(!maHoaHoSo({ ...mau, tuyChon: { cheDoGio: 'mui-gio-chuan' } }).includes('o='));
  assert.equal(giaiMaHoSo('#d=1990-13-01&h=10:00&g=nam'), null);
  assert.equal(giaiMaHoSo('#d=1990-05-15&h=10:00&g=x'), null);
  assert.equal(giaiMaHoSo('')?.nam, undefined);
  assert.equal(giaiMaHoSo('#d=1990-05-15&h=10:00&g=nu&ns=XYZ')!.noiSinh, 'HN');
});

test('lập lá số từ hồ sơ: miền theo nơi sinh, nước ngoài dùng giờ đồng hồ', () => {
  const sg = lapLaSoTuHoSo({ ...mau, nam: 1965, noiSinh: 'HCM' });
  assert.ok(sg.thongTinSinh!.ghiChu.some((g) => g.includes('UTC+8')));
  const hn = lapLaSoTuHoSo({ ...mau, nam: 1965, noiSinh: 'HN' });
  assert.ok(!hn.thongTinSinh!.ghiChu.some((g) => g.includes('UTC+8;')));
  const nn = lapLaSoTuHoSo({ ...mau, noiSinh: NUOC_NGOAI });
  assert.equal(nn.thongTinSinh!.duongChuan.gio, 14);
  assert.match(nn.thongTinSinh!.ghiChu[0], /nước ngoài/);
  assert.equal(lapLaSoTuHoSo({ ...mau, tuyChon: { tuHoaCanh: 'duong-vu-dong-am' } }).tuyChon.tuHoaCanh, 'duong-vu-dong-am');
});

test('sổ lá số: lưu, không trùng, xoá, bỏ dữ liệu hỏng', () => {
  const kho = khoGia();
  assert.deepEqual(docSo(kho), []);
  let ds = luuVaoSo(kho, mau, 1);
  ds = luuVaoSo(kho, mau, 2);
  assert.equal(ds.length, 1);
  assert.ok(daCoTrongSo(kho, mau));
  ds = luuVaoSo(kho, { ...mau, gioiTinh: 'nu' }, 3);
  assert.equal(ds.length, 2);
  assert.equal(xoaKhoiSo(kho, ds[0].id).length, 1);
  kho.setItem('tuvi.soLaSo.v1', '{hỏng');
  assert.deepEqual(docSo(kho), []);
  kho.setItem('tuvi.soLaSo.v1', JSON.stringify([{ id: 'x' }, { ...mau, id: 'y', taoLuc: 1 }]));
  assert.equal(docSo(kho).length, 1);
});

test('định tuyến, tên tệp, năm âm hiện tại', () => {
  assert.equal(docDuongDan('/'), 'lap');
  assert.equal(docDuongDan('/lich/'), 'lich');
  assert.equal(docDuongDan('/khong-co'), null);
  assert.equal(docDuongDan('/wiki'), 'wiki');
  assert.equal(docDuongDan('/wiki/tu-vi/'), 'wiki');
  assert.equal(docDuongDan('/wiki/khong-co'), null);
  assert.equal(thongTinTrang('/wiki/cung-quan-loc')?.tieuDe, 'Cung Quan Lộc trong tử vi');
  for (const t of Object.values(TRANG)) assert.ok(t.tieuDe && t.moTa);
  assert.equal(tenTepAnh('Nguyễn Văn Đức'), 'la-so-nguyen-van-duc.png');
  assert.equal(tenTepAnh(), 'la-so.png');
  assert.equal(namAmHienTai(new Date(2026, 0, 20)), 2025); // trước Tết Bính Ngọ (17/2/2026)
  assert.equal(namAmHienTai(new Date(2026, 2, 1)), 2026);
});
