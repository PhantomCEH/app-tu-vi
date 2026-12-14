// Chạy: node --test luan-giai.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lapLaSo, type LaSo } from './an-sao.ts';
import { CACH_CUC } from './tri-thuc.ts';
import { luanGiai, luanCung, luanVan, nhanDienCachCuc, inVanBan, NHAN_DIEN, boSaoMenh } from './luan-giai.ts';

// Mẫu lá số rộng: 1940–2019, đủ 12 giờ, hai giới
const MAU: LaSo[] = [];
for (let nam = 1940; nam < 2020; nam++) for (const [thang, ngay] of [[1, 5], [3, 17], [6, 9], [8, 26], [11, 13]]) {
  const gio = (nam * 7 + thang * 3) % 24;
  MAU.push(lapLaSo({ lich: 'duong', nam, thang, ngay, gio, phut: 0, gioiTinh: nam % 2 ? 'nam' : 'nu' }));
}
const kq = MAU.map((ls) => ({ ls, cc: nhanDienCachCuc(ls) }));
const co = (ls: LaSo, ten: string) => ls.cung.findIndex((c) => c.sao.some((s) => s.ten === ten));

test('mọi cách cục trong tri thức đều có bộ nhận diện', () => {
  for (const c of CACH_CUC) assert.ok(NHAN_DIEN[c.id], c.id);
});

test('cách cục: điều kiện cấu trúc luôn đúng khi nhận diện', () => {
  for (const { ls, cc } of kq) for (const { cach } of cc) {
    const m = ls.cung[ls.menh];
    switch (cach.id) {
      case 'tu-phu-dong-cung': assert.ok(['Dần', 'Thân'].includes(m.tenChi)); break; // Tử Phủ chỉ đồng cung ở Dần Thân
      case 'kinh-da-giap-menh': assert.equal(co(ls, 'Lộc Tồn'), ls.menh); break; // Kình Đà kẹp nhau quanh Lộc Tồn
      case 'ma-dau-doi-kiem': case 'ma-dau-doi-kiem-pha': assert.equal(m.tenChi, 'Ngọ'); assert.ok(m.sao.some((x) => x.ten === 'Kình Dương')); break;
      case 'nhat-chieu-loi-mon': assert.ok(ls.dauVao.chiGio >= 3 && ls.dauVao.chiGio <= 8); break;
      case 'nguyet-lang-thien-mon': assert.ok(ls.dauVao.chiGio < 3 || ls.dauVao.chiGio > 8); break;
      case 'loc-hop-uyen-uong': assert.equal(co(ls, 'Lộc Tồn'), ls.menh); assert.equal(co(ls, 'Hóa Lộc'), ls.menh); break;
      case 'that-sat-trieu-dau': assert.ok(['Dần', 'Thân'].includes(m.tenChi)); break;
      case 'that-sat-nguong-dau': assert.ok(['Tý', 'Ngọ'].includes(m.tenChi)); break;
      case 'tai-am-giap-an': case 'hinh-ky-giap-an': assert.equal(co(ls, 'Thiên Tướng'), ls.menh); break;
      case 'hung-tu-can-nguyen': assert.ok(['Mùi', 'Ngọ'].includes(m.tenChi)); break;
      case 'cu-co-dong-lam': assert.ok(['Mão', 'Dậu'].includes(m.tenChi)); break;
      case 'menh-vo-chinh-dieu': assert.ok(!m.sao.some((s) => s.nhom === 'chinh-tinh')); break;
      case 'nhat-nguyet-chieu-bich': assert.ok(['Sửu', 'Mùi'].includes(ls.cung.find((c) => c.ten === 'Điền Trạch')!.tenChi)); break;
    }
  }
});

test('cách cục: phần lớn cách xuất hiện trong mẫu 400 lá số', () => {
  const dem = new Map<string, number>();
  for (const { cc } of kq) for (const { cach } of cc) dem.set(cach.id, (dem.get(cach.id) ?? 0) + 1);
  const chuaGap = CACH_CUC.filter((c) => !dem.get(c.id)).map((c) => c.id);
  // vài cách rất hiếm (cần trùng nhiều điều kiện) có thể không có trong mẫu
  assert.ok(chuaGap.length <= 6, `chưa gặp: ${chuaGap.join(', ')}`);
  assert.ok((dem.get('menh-vo-chinh-dieu') ?? 0) > 50);
});

test('luận cung: 12 cung từ Mệnh, mỗi đoạn có căn cứ, vô chính diệu mượn xung chiếu', () => {
  for (const ls of MAU.slice(0, 60)) {
    const lg = luanGiai(ls);
    assert.equal(lg.cung.length, 12);
    assert.equal(lg.cung[0].ten, 'Mệnh');
    assert.deepEqual(lg.cung.map((c) => c.ten).slice(0, 3), ['Mệnh', 'Phụ Mẫu', 'Phúc Đức']);
    for (const c of lg.cung) {
      for (const d of c.doan) assert.ok(d.canCu.length && d.noiDung && !/undefined|NaN/.test(d.noiDung + d.tieuDe), `${c.ten}: ${d.tieuDe}`);
      const coChinh = ls.cung[c.chi].sao.some((s) => s.nhom === 'chinh-tinh');
      assert.equal(c.muonTu === undefined, coChinh);
      if (!coChinh) assert.equal(c.muonTu, (c.chi + 6) % 12);
    }
    assert.ok(lg.tongQuan.length >= 4);
    assert.ok(boSaoMenh(ls));
  }
});

test('xu hướng cung phản ánh sao: chính tinh hãm + Hóa Kỵ thì không "thuận"', () => {
  for (const ls of MAU) for (let chi = 0; chi < 12; chi++) {
    const c = ls.cung[chi];
    const chinh = c.sao.filter((s) => s.nhom === 'chinh-tinh');
    if (chinh.length && chinh.every((s) => s.dacTinh === 'H') && c.sao.some((s) => s.ten === 'Hóa Kỵ' && s.dacTinh !== 'Đ')) {
      assert.notEqual(luanCung(ls, chi).xuHuong, 'thuan');
    }
  }
});

test('vận hạn: đại vận đúng tuổi, đủ 4 hoá lưu, năm tuổi', () => {
  const ls = lapLaSo({ lich: 'duong', nam: 1990, thang: 5, ngay: 15, gio: 14, phut: 30, gioiTinh: 'nam' });
  const v = luanVan(ls, 2026);
  assert.equal(v.tuoi, 37);
  assert.ok(v.daiVan && v.daiVan.tu <= 37 && v.daiVan.den >= 37);
  assert.equal(v.doan.filter((d) => /^Hóa (Lộc|Quyền|Khoa|Kỵ) lưu/.test(d.tieuDe)).length, 4);
  assert.ok(v.doan.some((d) => d.tieuDe === 'Năm tuổi')); // 1990 Canh Ngọ, 2026 Bính Ngọ
  assert.ok(!luanVan(ls, 2025).doan.some((d) => d.tieuDe === 'Năm tuổi'));
});

test('văn bản: có các phần chính, lời không phán sinh tử', () => {
  const ls = MAU[123];
  const vb = inVanBan(ls, luanGiai(ls, 2026));
  for (const h of ['## Tổng quan', '## Cung Mệnh', '## Cung Huynh Đệ', '## Vận hạn năm Bính Ngọ', 'tham khảo']) assert.ok(vb.includes(h), h);
  for (const { ls: l } of kq.slice(0, 80)) assert.ok(!/\b(chết|yểu|chắc chắn)\b/.test(inVanBan(l, luanGiai(l, 2026))));
});

test('chính tinh luận theo cung chức (ngoài Mệnh) và trích nguồn bài cung', async () => {
  const { lapLaSo } = await import('./an-sao.ts');
  const ls = lapLaSo({ lich: 'duong', nam: 1990, thang: 5, ngay: 15, gio: 14, phut: 30, gioiTinh: 'nam' });
  const lg = luanGiai(ls);
  let theoCung = 0;
  for (const c of lg.cung) {
    const d = c.doan.filter((x) => / ở cung /.test(x.tieuDe));
    if (c.ten === 'Mệnh') assert.equal(d.length, 0);
    for (const x of d) { theoCung++; assert.ok(x.canCu.some((k) => /^sonchu\.vn\/.+cung.+\.md$/.test(k)), x.canCu.join(' | ')); }
  }
  assert.ok(theoCung >= 9, `chỉ ${theoCung} đoạn theo cung`);
});

test('hạn tháng: tháng Giêng tại lưu Đẩu Quân, 12 tháng đi thuận, can chi tháng theo Ngũ Hổ độn', async () => {
  const { lapLaSo } = await import('./an-sao.ts');
  const { luanThang, cungThangGieng } = await import('./luan-giai.ts');
  for (let n = 1950; n < 2010; n += 7) {
    const ls = lapLaSo({ lich: 'duong', nam: n, thang: (n % 12) + 1, ngay: 10, gio: n % 24, phut: 0, gioiTinh: n % 2 ? 'nam' : 'nu' });
    // năm xem trùng chi năm sinh ⇒ tháng Giêng trùng sao Đẩu Quân gốc
    const namTrung = ls.dauVao.namAm + 36;
    const dq = ls.cung.findIndex((c) => c.sao.some((s) => s.ten === 'Đẩu Quân'));
    assert.equal(cungThangGieng(ls, namTrung), dq, `năm ${n}`);
    const ts = luanThang(ls, 2026);
    assert.equal(ts.length, 12);
    assert.equal(new Set(ts.map((t) => t.chi)).size, 12);
    ts.forEach((t, i) => i && assert.equal(t.chi, (ts[i - 1].chi + 1) % 12));
    assert.ok(ts.every((t) => t.noiDung && !/undefined|NaN/.test(t.noiDung + t.canCu.join())));
  }
  const ls = lapLaSo({ lich: 'duong', nam: 1990, thang: 5, ngay: 15, gio: 14, phut: 30, gioiTinh: 'nam' });
  const ts = luanThang(ls, 2026); // Bính Ngọ: tháng Giêng là Canh Dần
  assert.equal(ts[0].canChi, 'Canh Dần');
  assert.equal(ts[11].canChi, 'Tân Sửu');
  assert.equal(luanGiai(ls, 2026).van!.thang.length, 12);
  assert.match(inVanBan(ls, luanGiai(ls, 2026)), /Hạn từng tháng/);
});

test('vận: Tứ Hoá đại vận theo can cung đại vận, trùng động, đồng hạn', async () => {
  const { luuNien, cungTheoTen } = await import('./an-sao.ts');
  for (const ls of MAU.slice(0, 80)) {
    const ln = luuNien(ls, ls.dauVao.namAm + 40);
    assert.ok(ln.daiVan >= 0 && ln.daiVanCan === ls.cung[ln.daiVan].can);
    assert.equal(ln.daiVanSao.length, 12);
    const v = luanVan(ls, ls.dauVao.namAm + 40);
    assert.equal(v.doan.filter((d) => / đại vận vào cung /.test(d.tieuDe)).length, 4);
    for (const d of v.doan) assert.ok(!/undefined|NaN/.test(d.tieuDe + d.noiDung + d.canCu.join()), d.tieuDe);
  }
  // trẻ chưa vào đại vận: đồng hạn (2 tuổi → Tài Bạch)
  const nho = MAU.find((l) => l.cuc.so >= 4)!;
  const v = luanVan(nho, nho.dauVao.namAm + 1);
  assert.ok(!v.daiVan);
  assert.match(v.doan.find((d) => d.tieuDe.startsWith('Đồng hạn'))!.tieuDe, new RegExp(cungTheoTen(nho, 'Tài Bạch').ten));
});

test('tuỳ chọn vận: lưu nguyệt từ tiểu hạn, tiểu hạn theo âm dương', async () => {
  const { lapLaSo: lap, luuNien } = await import('./an-sao.ts');
  const { cungThangGieng } = await import('./luan-giai.ts');
  const sinh = { lich: 'duong' as const, nam: 1991, thang: 5, ngay: 15, gio: 14, phut: 30, gioiTinh: 'nam' as const }; // Tân Mùi: âm nam
  const a = lap(sinh, {}, { luuNguyet: 'tieu-han' });
  assert.equal(cungThangGieng(a, 2026), luuNien(a, 2026).tieuVan);
  const thuong = lap(sinh), amDuong = lap(sinh, {}, { tieuHan: 'theo-am-duong' });
  const tv = (l: LaSo, k: number) => l.cung.find((c) => c.tieuVan === (l.chiNam + k) % 12)!.chi;
  assert.equal(tv(thuong, 0), tv(amDuong, 0)); // cùng cung khởi
  assert.equal((tv(thuong, 1) - tv(thuong, 0) + 12) % 12, 1); // nam: thuận
  assert.equal((tv(amDuong, 1) - tv(amDuong, 0) + 12) % 12, 11); // âm nam theo âm dương: nghịch
});

