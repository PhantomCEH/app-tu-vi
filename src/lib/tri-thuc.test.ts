// Chạy: node --test tri-thuc.test.ts   (không cần KHO DU LIEU; đối chiếu kho dùng doi-chieu.ts)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHINH_TINH, PHU_TINH, CUNG_TRI_THUC, CACH_CUC, BO_SAO, TU_HOA_Y, traSao } from './tri-thuc.ts';
import { lapLaSo, HANH_SAO, TEN_CUNG, luuNien } from './an-sao.ts';

const moiSao = [...Object.values(CHINH_TINH), ...Object.values(PHU_TINH)];

test('đủ 14 chính tinh và mọi sao an-sao sinh ra đều có tri thức', () => {
  assert.equal(Object.keys(CHINH_TINH).length, 14);
  const thieu = new Set<string>();
  for (const [nam, thang, ngay, gio] of [[1990, 5, 15, 14], [1965, 8, 15, 7], [2001, 1, 30, 23], [1978, 11, 2, 3], [1984, 2, 2, 9]]) {
    for (const gt of ['nam', 'nu'] as const) {
      const ls = lapLaSo({ lich: 'duong', nam, thang, ngay, gio, phut: 0, gioiTinh: gt });
      for (const c of ls.cung) for (const s of c.sao) if (!traSao(s.ten)) thieu.add(s.ten);
      for (const s of luuNien(ls, 2026).sao) if (!traSao(s.ten)) thieu.add(s.ten);
    }
  }
  // vòng Bác Sĩ/Thái Tuế/Tràng Sinh ít ý nghĩa riêng: chỉ chấp nhận thiếu các sao này
  const choPhepThieu = new Set(['Tướng Quân', 'Tấu Thư', 'Phi Liêm', 'Bệnh Phù', 'Lực Sĩ', 'Quan Phủ', 'Thiếu Dương', 'Thiếu Âm', 'Tử Phù', 'Trực Phù']);
  assert.deepEqual([...thieu].filter((t) => !choPhepThieu.has(t)), []);
});

test('ngũ hành khớp HANH_SAO của tv-an-sao', () => {
  for (const [ten, h] of Object.entries(HANH_SAO)) {
    const s = traSao(ten);
    if (s) assert.equal(s.hanh, h, ten);
  }
});

test('12 cung, bộ sao, tứ hoá', () => {
  assert.deepEqual(Object.keys(CUNG_TRI_THUC).sort(), [...TEN_CUNG].sort());
  for (const b of BO_SAO) for (const t of b.sao) assert.ok(CHINH_TINH[t], t);
  assert.deepEqual(new Set(BO_SAO.flatMap((b) => b.sao)).size, 14);
  assert.deepEqual(Object.keys(TU_HOA_Y), ['Hóa Lộc', 'Hóa Quyền', 'Hóa Khoa', 'Hóa Kỵ']);
});

test('cách cục: id duy nhất, có nguồn và mô tả', () => {
  assert.equal(new Set(CACH_CUC.map((c) => c.id)).size, CACH_CUC.length);
  for (const c of CACH_CUC) assert.ok(c.nguon.length && c.dieuKien && c.y, c.id);
});

test('lời văn: đủ trường, không phán chắc chắn về sinh tử', () => {
  const cam = /\b(chết|yểu|chắc chắn|nhất định|tuyệt đối)\b/i;
  for (const s of moiSao) {
    assert.ok(s.tot && s.xau && s.chu && s.tuKhoa.length && s.nguon.length, s.ten);
    assert.ok(!cam.test(s.tot + s.xau), `${s.ten}: lời văn quá khẳng định`);
    assert.ok(s.tot.length <= 220 && s.xau.length <= 220, `${s.ten}: lời quá dài`);
  }
  for (const c of CACH_CUC) assert.ok(!cam.test(c.y), c.id);
});

test('traSao bỏ tiền tố lưu và hậu tố đắc/hãm', () => {
  assert.equal(traSao('L.Kình Dương')?.ten, 'Kình Dương');
  assert.equal(traSao('Đà La (H)')?.ten, 'Đà La');
  assert.equal(traSao('Không có'), undefined);
});
