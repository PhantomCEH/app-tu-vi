import { test } from 'node:test';
import assert from 'node:assert/strict';
import { MUC_WIKI, traMuc, mucTheoTen, timWiki, mieuHam, saoOCung, cungCoSao, cachCucCuaSao, tieuDeWiki, duongWiki, TEN_SAO_DAI_TRUOC } from './wiki.ts';
import { CHINH_TINH, PHU_TINH, CACH_CUC } from './tri-thuc.ts';

test('mỗi sao, cung, cách cục có đúng một mục, slug duy nhất và an toàn cho URL', () => {
  assert.equal(MUC_WIKI.length, Object.keys(CHINH_TINH).length + Object.keys(PHU_TINH).length + 12 + CACH_CUC.length);
  assert.equal(new Set(MUC_WIKI.map((m) => m.slug)).size, MUC_WIKI.length);
  for (const m of MUC_WIKI) { assert.match(m.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/); assert.equal(traMuc(m.slug), m); assert.ok(m.tom.length > 5); }
  assert.equal(duongWiki(traMuc('tu-vi')), '/wiki/tu-vi');
  assert.equal(traMuc('cung-quan-loc')?.ten, 'Cung Quan Lộc');
  assert.equal(traMuc('khong-co'), undefined);
});

test('tra theo tên hiển thị trên lá số', () => {
  assert.equal(mucTheoTen('L.Hóa Kỵ')?.slug, 'hoa-ky');
  assert.equal(mucTheoTen('Kình Dương (Đ)')?.slug, 'kinh-duong');
  assert.equal(mucTheoTen('Quan Lộc')?.slug, 'cung-quan-loc');
});

test('tìm không dấu, tên khớp xếp trước', () => {
  assert.equal(timWiki('tu vi')[0].ten, 'Tử Vi');
  assert.equal(timWiki('kinh duong')[0].ten, 'Kình Dương');
  assert.ok(timWiki('dao hoa').some((m) => m.ten === 'Đào Hoa'));
  assert.ok(timWiki('hoa', 'cach-cuc').every((m) => m.loai === 'cach-cuc'));
  assert.equal(timWiki('').length, MUC_WIKI.length);
  assert.equal(timWiki('zzzz').length, 0);
});

test('liên kết chéo', () => {
  const mh = mieuHam('Tử Vi')!;
  assert.equal(mh.length, 12); assert.deepEqual(mh[6], { chi: 'Ngọ', muc: 'M' });
  assert.equal(mieuHam('Kình Dương')!.find((x) => x.chi === 'Thìn')!.muc, 'Đ');
  assert.equal(mieuHam('Thiên Hỷ'), undefined);
  const oc = saoOCung('Tử Vi');
  assert.equal(oc.length, 11);
  assert.ok(oc.find((x) => x.cung === 'Quan Lộc')!.muc.some((m) => m.voi === 'Thiên Phủ'));
  assert.ok(cungCoSao('Tài Bạch').some((x) => x.sao === 'Vũ Khúc' && x.voi === 'Thiên Phủ'));
  assert.ok(cachCucCuaSao('Thiên Phủ').some((c) => c.id === 'tu-phu-dong-cung'));
  assert.match(tieuDeWiki('tu-vi')!.tieuDe, /Sao Tử Vi/);
  for (const m of MUC_WIKI) { const d = tieuDeWiki(m.slug)!.moTa; assert.ok(d.length <= 160 && d.length > 40, m.slug); }
  TEN_SAO_DAI_TRUOC.forEach((t, i) => i && assert.ok(t.length <= TEN_SAO_DAI_TRUOC[i - 1].length));
});
