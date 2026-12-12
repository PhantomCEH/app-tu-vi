import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CHINH_TINH_CUNG, traChinhTinhCung, khoaSao } from './chinh-tinh-cung.ts';
import { lapLaSo, TEN_CUNG } from './an-sao.ts';

const KHO = process.env.KHO_DU_LIEU;
const mau = () => {
  const ds = [];
  for (let n = 1940; n < 2020; n += 1) for (const t of [1, 4, 7, 10]) ds.push(lapLaSo({ lich: 'duong', nam: n, thang: t, ngay: 3 + (n % 25), gio: (n * 7 + t) % 24, phut: 0, gioiTinh: n % 2 ? 'nam' : 'nu' }));
  return ds;
};
const chinh = (c: { sao: { nhom: string; ten: string }[] }) => c.sao.filter((s) => s.nhom === 'chinh-tinh').map((s) => s.ten);

test('đủ 11 cung ngoài Mệnh, có nguồn', () => {
  assert.deepEqual(Object.keys(CHINH_TINH_CUNG).sort(), TEN_CUNG.filter((c) => c !== 'Mệnh').sort());
  for (const b of Object.values(CHINH_TINH_CUNG)) {
    assert.match(b.nguon, /^sonchu\.vn\/.+\.md$/);
    if (KHO) assert.ok(existsSync(`${KHO}/${b.nguon}`), b.nguon);
  }
});

test('mọi mục (sao + chi) đều là tổ hợp có thật trên lá số', () => {
  const thay = new Set<string>(), cap = new Set<string>();
  for (const ls of mau()) for (const c of ls.cung) {
    const s = chinh(c);
    if (!s.length) continue;
    thay.add(`${khoaSao(s)}@${c.tenChi}`); cap.add(khoaSao(s));
  }
  for (const b of Object.values(CHINH_TINH_CUNG)) for (const [k, ds] of Object.entries(b.muc)) {
    if (k.includes('+')) assert.ok(cap.has(k), `${b.ten}: cặp ${k} không bao giờ đồng cung`);
    for (const m of ds) for (const chi of m.tai ?? []) assert.ok(thay.has(`${k}@${chi}`), `${b.ten}: ${k} không thể ở ${chi}`);
  }
});

test('độ phủ: tra được ý cho ≥ 95% cung có chính tinh', () => {
  let tong = 0, duoc = 0; const thieu = new Map<string, number>();
  for (const ls of mau()) for (const c of ls.cung) {
    const s = chinh(c);
    if (!s.length || c.ten === 'Mệnh') continue;
    tong++;
    const kq = traChinhTinhCung(c.ten, s, c.tenChi);
    if (kq.length) duoc++; else { const k = `${c.ten}: ${khoaSao(s)} @${c.tenChi}`; thieu.set(k, (thieu.get(k) ?? 0) + 1); }
  }
  const tl = duoc / tong;
  if (tl < 1) console.log(`  phủ ${(tl * 100).toFixed(1)}%; còn thiếu:`, [...thieu.keys()].sort().join(' · '));
  assert.ok(tl >= 0.95, `chỉ phủ ${(tl * 100).toFixed(1)}%`);
});

test('ưu tiên mục cặp, rồi mục theo chi, rồi mặc định', () => {
  assert.equal(traChinhTinhCung('Quan Lộc', ['Thiên Phủ', 'Tử Vi'], 'Dần')[0].y, 'Công danh rạng rỡ, giàu sang.');
  assert.match(traChinhTinhCung('Phụ Mẫu', ['Tử Vi'], 'Tý')[0].y, /khá giả/);
  assert.match(traChinhTinhCung('Tật Ách', ['Thiên Lương'], 'Ngọ')[0].y, /Ít bệnh nặng/);
  assert.equal(traChinhTinhCung('Tật Ách', ['Tử Vi', 'Thiên Tướng'], 'Thìn').length, 2); // không có mục cặp → mục riêng từng sao
  assert.deepEqual(traChinhTinhCung('Mệnh', ['Tử Vi'], 'Ngọ'), []);
});

test('lời văn: ngắn, giọng tham khảo, không phán nặng', () => {
  const CAM = /chết|yểu|tự tử|tù|ung thư|mù|chắc chắn|nhất định|tuyệt đối|bất đắc kỳ tử|con nuôi/i;
  for (const b of Object.values(CHINH_TINH_CUNG)) for (const [k, ds] of Object.entries(b.muc)) for (const m of ds) {
    assert.ok(m.y.length <= 140, `${b.ten}/${k}: dài ${m.y.length}`);
    assert.doesNotMatch(m.y, CAM, `${b.ten}/${k}: ${m.y}`);
    assert.match(m.y, /^[A-ZÀ-Ỹ]/u, `${b.ten}/${k}: viết hoa đầu câu`);
    assert.match(m.y, /\.$/, `${b.ten}/${k}: kết thúc bằng dấu chấm`);
  }
});
