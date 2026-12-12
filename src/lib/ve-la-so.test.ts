// Chạy: node --test ve-la-so.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { lapLaSo, anLaSo, luuNien } from './an-sao.ts';
import { veLaSoSvg, veDanhSachCung, veChiTietCung, diemNeo, VI_TRI_O, GIAO_DIEN_TOI } from './ve-la-so.ts';

const xmlHopLe = (s: string) =>
  execFileSync('python3', ['-I', '-c', 'import sys,xml.etree.ElementTree as E;E.fromstring(sys.stdin.read());print("ok")'], { input: s }).toString().trim();

const mau = lapLaSo({ nam: 1990, thang: 5, ngay: 15, gio: 14, phut: 30, gioiTinh: 'nam', hoTen: 'Nguyễn <Văn> "A" & B' });

test('SVG hợp lệ, đủ 12 cung, không NaN/undefined', () => {
  for (const o of [{}, { namXem: 2026 }, { namXem: 2026, chon: 3, giaoDien: GIAO_DIEN_TOI }]) {
    const svg = veLaSoSvg(mau, o);
    assert.equal(xmlHopLe(svg), 'ok');
    assert.equal((svg.match(/<g class="cung/g) ?? []).length, 12);
    assert.ok(!/NaN|undefined|null/.test(svg), 'có NaN/undefined');
  }
});

test('mọi sao của lá số đều được vẽ', () => {
  const svg = veLaSoSvg(mau, { namXem: 2026 });
  for (const c of mau.cung) for (const s of c.sao) {
    if (s.nhom === 'tu-hoa') continue; // hiện dạng [Lộc]/[Quyền]…
    assert.ok(svg.includes(`>${s.ten}`) || svg.includes(`>${s.ten} [`), `thiếu ${s.ten}`);
  }
  for (const s of luuNien(mau, 2026).sao) assert.ok(svg.includes(s.ten), `thiếu ${s.ten}`);
  assert.equal((svg.match(/\[(Lộc|Quyền|Khoa|Kỵ)( [ĐH])?\]/g) ?? []).length, 4);
  assert.ok(/>(Kình Dương|Đà La) \((Đ|H)\)</.test(svg), 'thiếu nhãn đắc/hãm phụ tinh');
});

test('thoát ký tự đặc biệt trong họ tên', () => {
  const svg = veLaSoSvg(mau);
  assert.ok(svg.includes('Nguyễn &lt;Văn&gt; &quot;A&quot; &amp; B'));
  assert.ok(!svg.includes('<Văn>'));
});

test('lưu niên: viền đại vận / tiểu vận và nhãn', () => {
  const ln = luuNien(mau, 2026);
  const svg = veLaSoSvg(mau, { namXem: 2026 });
  assert.ok(svg.includes('Đại vận') && svg.includes('Tiểu vận'));
  assert.ok(svg.includes('Bính Ngọ (2026) – 37 tuổi'));
  assert.notEqual(ln.daiVan, ln.tieuVan);
});

test('Tuần / Triệt có nhãn; cung chọn và tam hợp có lớp CSS', () => {
  const svg = veLaSoSvg(mau, { chon: mau.menh });
  assert.equal((svg.match(/>Tuần</g) ?? []).length, 2);
  assert.equal((svg.match(/>Triệt</g) ?? []).length, 2);
  assert.equal((svg.match(/class="cung[^"]*\bchon\b/g) ?? []).length, 1);
  assert.equal((svg.match(/class="cung[^"]*\btam-hop\b/g) ?? []).length, 3);
  // trùng Tuần và Triệt: năm Giáp Tý → Tuần Tuất Hợi, Triệt Thân Dậu; Mậu Tý? dùng năm có cùng cặp
  for (let nam = 1900; nam < 1960; nam++) {
    const l = anLaSo({ namAm: nam, thangAm: 1, ngayAm: 1, chiGio: 0, gioiTinh: 'nam' });
    const t = l.cung.filter((c) => c.tuan).map((c) => c.chi).join();
    const r = l.cung.filter((c) => c.triet).map((c) => c.chi).join();
    if (t === r) { const v = veLaSoSvg(l); assert.equal((v.match(/>Tuần</g) ?? []).length + (v.match(/>Triệt</g) ?? []).length, 4); return; }
  }
  assert.fail('không tìm được năm Tuần trùng Triệt');
});

test('hình học: ô không chồng nhau, điểm neo nằm trên khung trung tâm', () => {
  assert.equal(new Set(VI_TRI_O.map((p) => p.join())).size, 12);
  for (let chi = 0; chi < 12; chi++) {
    const [x, y] = diemNeo(chi);
    assert.ok((x === 250 || x === 750 || y === 250 || y === 750) && x >= 250 && x <= 750 && y >= 250 && y <= 750);
  }
});

test('chữ không tràn ô (ước lượng bề rộng)', () => {
  // ước lượng ~0,56 em/ký tự; ô rộng 250
  for (let nam = 1950; nam < 2010; nam += 3) for (const gt of ['nam', 'nu'] as const) {
    const l = anLaSo({ namAm: nam, thangAm: (nam % 12) + 1, ngayAm: (nam % 29) + 1, chiGio: nam % 12, gioiTinh: gt });
    const svg = veLaSoSvg(l, { namXem: nam + 30 });
    const oCung = svg.slice(svg.indexOf('<g class="cung'));
    const trungTam = svg.slice(svg.indexOf('<g class="trung-tam"'), svg.indexOf('<g class="cung'));
    const kiem = (doan: string, toiDa: number) => {
      for (const m of doan.matchAll(/<text[^>]*font-size="([\d.]+)"[^>]*>(.*?)<\/text>/g)) {
        const chu = m[2].replace(/<[^>]+>/g, '').replace(/&\w+;/g, 'x');
        if (chu.length * Number(m[1]) * 0.56 > toiDa && !/LÁ SỐ/.test(chu)) assert.fail(`tràn: "${chu}"`);
      }
    };
    kiem(oCung, 240); // ô 250
    kiem(trungTam, 480); // khung giữa 500 (giá trị bắt đầu ở x=467 nên xem riêng dòng dài dưới đây)
    for (const m of trungTam.matchAll(/<text x="467"[^>]*font-size="([\d.]+)"[^>]*>(.*?)<\/text>/g))
      if (m[2].replace(/&\w+;/g, 'x').length * Number(m[1]) * 0.56 > 278) assert.fail(`tràn giữa: "${m[2]}"`);
    // cỡ chữ cột phụ tinh không nhỏ hơn 8
    for (const m of svg.matchAll(/font-size="([\d.]+)"/g)) assert.ok(Number(m[1]) >= 8, 'chữ quá nhỏ');
  }
});

test('HTML danh sách và chi tiết', () => {
  const html = veDanhSachCung(mau, { namXem: 2026 });
  assert.equal((html.match(/<details/g) ?? []).length, 12);
  assert.ok(html.indexOf('Mệnh') < html.indexOf('Phụ Mẫu'));
  const ct = veChiTietCung(mau, mau.menh);
  assert.ok(ct.includes('Tam phương tứ chính'));
  assert.ok(!/NaN|undefined/.test(html + ct));
});
