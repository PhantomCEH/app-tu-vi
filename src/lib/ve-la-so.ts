// tv-la-so-ui — vẽ lá số Tử Vi thành SVG (desktop, in ấn, xuất ảnh) và HTML danh sách cung (điện thoại).
// Hàm thuần: nhận LaSo (tv-an-sao) → trả chuỗi. Chạy được ở Node (SSR, test) lẫn trình duyệt.
import { CHI, dinhDangAm, dinhDangDuong, mod } from './lich.ts';
import { luuNien, tamPhuongTuChinh, type LaSo, type LuuNien, type Sao, type Cung } from './an-sao.ts';

// ───────────────────────────── Giao diện ─────────────────────────────

export type GiaoDien = {
  nen: string; o: string; vien: string; chu: string; phu: string;
  chon: string; tamHop: string; trungTam: string;
  cat: string; hung: string; luu: string; vong: string;
  daiVan: string; tieuVan: string; tuan: string; triet: string;
  hanh: Record<string, string>;
  hoa: Record<string, string>;
};

export const GIAO_DIEN_SANG: GiaoDien = {
  nen: '#fbf8f1', o: '#ffffff', vien: '#c9b99a', chu: '#1f2937', phu: '#6b7280',
  chon: '#fff1d6', tamHop: '#fdf7ea', trungTam: '#fbf8f1',
  cat: '#1e4e8c', hung: '#9b2c2c', luu: '#7c3aed', vong: '#57534e',
  daiVan: '#2563eb', tieuVan: '#ea580c', tuan: '#374151', triet: '#111827',
  // màu ngũ hành truyền thống trên lá số: Kim xám, Mộc xanh lá, Thuỷ đen, Hoả đỏ, Thổ vàng nâu
  hanh: { Kim: '#64748b', Mộc: '#15803d', Thủy: '#111827', Hỏa: '#dc2626', Thổ: '#b45309' },
  hoa: { 'Hóa Lộc': '#15803d', 'Hóa Quyền': '#b91c1c', 'Hóa Khoa': '#1d4ed8', 'Hóa Kỵ': '#111827' },
};

export const GIAO_DIEN_TOI: GiaoDien = {
  ...GIAO_DIEN_SANG,
  nen: '#14161b', o: '#1c1f26', vien: '#3f4654', chu: '#e5e7eb', phu: '#9ca3af',
  chon: '#2d2a1f', tamHop: '#23231f', trungTam: '#14161b',
  cat: '#7fb0ff', hung: '#f28b8b', luu: '#c4a5ff', vong: '#a8a29e',
  tuan: '#d1d5db', triet: '#f3f4f6',
  hanh: { Kim: '#cbd5e1', Mộc: '#4ade80', Thủy: '#93c5fd', Hỏa: '#f87171', Thổ: '#fbbf24' },
  hoa: { 'Hóa Lộc': '#16a34a', 'Hóa Quyền': '#dc2626', 'Hóa Khoa': '#2563eb', 'Hóa Kỵ': '#525252' },
};

const FONT = "'Be Vietnam Pro','Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif";

// ───────────────────────────── Phân loại sao để xếp cột ─────────────────────────────
// Chỉ dùng để XẾP CỘT hiển thị (trái: cát/trung tính, phải: hung). Không phải kết luận luận giải.

export const SAO_HUNG = new Set([
  'Kình Dương', 'Đà La', 'Địa Không', 'Địa Kiếp', 'Hỏa Tinh', 'Linh Tinh',
  'Thiên Hình', 'Thiên Riêu', 'Thiên Khốc', 'Thiên Hư', 'Cô Thần', 'Quả Tú', 'Kiếp Sát', 'Phá Toái',
  'Thiên Không', 'Lưu Hà', 'Thiên La', 'Địa Võng', 'Thiên Thương', 'Thiên Sứ', 'Thiên Nguyệt', 'Âm Sát',
  'L.Kình Dương', 'L.Đà La', 'L.Tang Môn', 'L.Bạch Hổ', 'L.Thiên Khốc', 'L.Thiên Hư', 'L.Hóa Kỵ',
]);
const UU_TIEN = ['Lộc Tồn', 'Thiên Mã', 'Tả Phù', 'Hữu Bật', 'Văn Xương', 'Văn Khúc', 'Thiên Khôi', 'Thiên Việt',
  'Kình Dương', 'Đà La', 'Địa Không', 'Địa Kiếp', 'Hỏa Tinh', 'Linh Tinh'];
const LUC = new Set(UU_TIEN);
const thuTu = (t: string) => { const i = UU_TIEN.indexOf(t); return i < 0 ? 99 : i; };
/** Tên hiển thị của phụ tinh, kèm đắc/hãm nếu có: "Kình Dương (H)". */
const nhanSao = (s: Sao) => (s.dacTinh ? `${s.ten} (${s.dacTinh})` : s.ten);
/** Bỏ hậu tố đắc/hãm để lấy lại tên sao. */
export const tenGoc = (nhan: string) => nhan.replace(/ \((?:M|V|Đ|B|H)\)$/, '');

const VIET_TAT_HOA: Record<string, string> = { 'Hóa Lộc': 'Lộc', 'Hóa Quyền': 'Quyền', 'Hóa Khoa': 'Khoa', 'Hóa Kỵ': 'Kỵ' };

/** Tách sao của một cung thành các nhóm hiển thị. */
export function nhomSaoCung(c: Cung, ln?: LuuNien) {
  const chinh = c.sao.filter((s) => s.nhom === 'chinh-tinh');
  const hoa = c.sao.filter((s) => s.nhom === 'tu-hoa');
  const bacSi = c.sao.find((s) => s.nhom === 'vong-bac-si')?.ten ?? '';
  const thaiTue = c.sao.find((s) => s.nhom === 'vong-thai-tue')?.ten ?? '';
  const khac = c.sao.filter((s) => !['chinh-tinh', 'tu-hoa', 'vong-bac-si', 'vong-thai-tue'].includes(s.nhom));
  const luu = ln ? ln.sao.filter((s) => s.chi === c.chi).map((s) => s.ten) : [];
  const sx = (a: Sao[]) => a.sort((x, y) => thuTu(x.ten) - thuTu(y.ten)).map(nhanSao);
  const cat = sx(khac.filter((s) => !SAO_HUNG.has(s.ten)));
  const hung = sx(khac.filter((s) => SAO_HUNG.has(s.ten)));
  return { chinh, hoa, bacSi, thaiTue, cat, hung, luuCat: luu.filter((t) => !SAO_HUNG.has(t)), luuHung: luu.filter((t) => SAO_HUNG.has(t)) };
}

// ───────────────────────────── Hình học ─────────────────────────────

export const KICH_THUOC = 1000;
const O = 250; // cạnh một ô
/** [cột, hàng] của 12 địa chi trên lưới 4×4 (Tỵ góc trên trái, Hợi góc dưới phải). */
export const VI_TRI_O: ReadonlyArray<[number, number]> = [
  [2, 3], [1, 3], [0, 3], [0, 2], [0, 1], [0, 0], [1, 0], [2, 0], [3, 0], [3, 1], [3, 2], [3, 3],
];
const tamO = (chi: number) => { const [c, r] = VI_TRI_O[chi]; return [c * O + O / 2, r * O + O / 2]; };
/** Điểm neo của cung trên viền khung trung tâm — nơi vẽ đường tam phương tứ chính. */
export const diemNeo = (chi: number) => {
  const [x, y] = tamO(chi);
  const kep = (v: number) => Math.min(Math.max(v, O), 3 * O);
  return [kep(x), kep(y)];
};

const esc = (s: string) => s.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]!));

/** Cắt câu dài thành nhiều dòng theo số ký tự. */
export function ngatDong(s: string, toiDa: number): string[] {
  const out: string[] = [];
  let dong = '';
  for (const tu of s.split(/\s+/)) {
    if ((dong + ' ' + tu).trim().length > toiDa && dong) { out.push(dong); dong = tu; } else dong = (dong + ' ' + tu).trim();
  }
  if (dong) out.push(dong);
  return out;
}

// ───────────────────────────── SVG ─────────────────────────────

export type TuyChonVe = {
  namXem?: number; // năm âm để phủ lưu niên
  chon?: number; // chi cung đang chọn (mặc định Mệnh)
  giaoDien?: GiaoDien;
  hoTen?: string;
  ghiChuCuoi?: string; // dòng chân trang (miễn trừ)
};

/** Các đường tam phương tứ chính của cung `chi` (dùng lại khi đổi cung chọn). */
export function veTamPhuong(chi: number, gd: GiaoDien = GIAO_DIEN_SANG): string {
  const [ban, xung, h1, h2] = tamPhuongTuChinh(chi).map(diemNeo);
  const p = (a: number[]) => `${a[0]},${a[1]}`;
  return `<polygon points="${p(ban)} ${p(h1)} ${p(h2)}" fill="none" stroke="${gd.vien}" stroke-width="1.5" stroke-dasharray="6 4"/>`
    + `<line x1="${ban[0]}" y1="${ban[1]}" x2="${xung[0]}" y2="${xung[1]}" stroke="${gd.vien}" stroke-width="1.5"/>`;
}

function veO(ls: LaSo, c: Cung, ln: LuuNien | undefined, gd: GiaoDien, lopThem: string): string {
  const [cot, hang] = VI_TRI_O[c.chi];
  const g = nhomSaoCung(c, ln);
  const t: string[] = [];
  const text = (x: number, y: number, s: string, a: Record<string, string | number> = {}) =>
    `<text x="${x}" y="${y}"${Object.entries(a).map(([k, v]) => ` ${k}="${v}"`).join('')}>${s}</text>`;

  // nền + viền
  const vienDV = ln && ln.daiVan === c.chi, vienTV = ln && ln.tieuVan === c.chi;
  t.push(`<rect class="o" x="0.5" y="0.5" width="${O - 1}" height="${O - 1}" fill="${gd.o}" stroke="${gd.vien}"/>`);
  if (vienDV) t.push(`<rect x="3" y="3" width="${O - 6}" height="${O - 6}" fill="none" stroke="${gd.daiVan}" stroke-width="2"/>`);
  if (vienTV) t.push(`<rect x="6" y="6" width="${O - 12}" height="${O - 12}" fill="none" stroke="${gd.tieuVan}" stroke-width="2" stroke-dasharray="5 3"/>`);

  // hàng đầu: can chi · TÊN CUNG · số đại vận
  t.push(text(9, 19, esc(`${c.tenCan} ${c.tenChi}`), { 'font-size': 11.5, fill: gd.phu }));
  t.push(text(O / 2, 19, esc(c.ten.toUpperCase()) + (c.laThan ? ` <tspan fill="${gd.hung}">‹THÂN›</tspan>` : ''), { 'font-size': 13.5, 'font-weight': 700, 'text-anchor': 'middle', fill: gd.chu, 'letter-spacing': 0.3 }));
  t.push(text(O - 9, 19, String(c.daiVan.tu), { 'font-size': 13, 'font-weight': 700, 'text-anchor': 'end', fill: gd.daiVan }));
  const nhanVan = [vienDV ? 'Đại vận' : '', vienTV ? 'Tiểu vận' : ''].filter(Boolean).join(' · ');
  const nhanTT = [c.tuan ? ['Tuần', gd.tuan] : null, c.triet ? ['Triệt', gd.triet] : null].filter(Boolean) as string[][];
  nhanTT.forEach(([nhan, mau], i) => {
    const x = 9 + i * 38;
    t.push(`<g class="${nhan === 'Tuần' ? 'tuan' : 'triet'}"><rect x="${x}" y="24" width="34" height="13" rx="6.5" fill="${mau}"/>`
      + `<text x="${x + 17}" y="34" font-size="9.5" font-weight="700" text-anchor="middle" fill="${gd.o}">${nhan}</text></g>`);
  });
  if (nhanVan) t.push(text(O / 2, 32, nhanVan, { 'font-size': 9.5, 'text-anchor': 'middle', fill: vienDV ? gd.daiVan : gd.tieuVan }));

  // chính tinh (+ Tứ Hoá dạng nhãn)
  let y = 50;
  if (g.chinh.length === 0) {
    t.push(text(O / 2, y, 'Vô chính diệu', { 'font-size': 12.5, 'font-style': 'italic', 'text-anchor': 'middle', fill: gd.phu }));
    y += 19;
  }
  for (const s of g.chinh) {
    const hoa = g.hoa.filter((h) => h.goc === s.ten);
    const nhan = hoa.map((h) => ` <tspan font-size="10.5" font-weight="700" fill="${gd.hoa[h.ten]}">[${VIET_TAT_HOA[h.ten]}${h.dacTinh ? ' ' + h.dacTinh : ''}]</tspan>`).join('');
    t.push(text(O / 2, y, `${esc(s.ten)}<tspan font-size="10.5" font-weight="400" fill="${gd.phu}"> (${s.dacTinh})</tspan>${nhan}`,
      { 'font-size': 15, 'font-weight': 700, 'text-anchor': 'middle', fill: gd.hanh[s.hanh ?? 'Thủy'] }));
    y += 19;
  }

  // hai cột phụ tinh
  const nhanHoaPhu = (ten: string) => g.hoa.filter((h) => h.goc === tenGoc(ten)).map((h) => ` [${VIET_TAT_HOA[h.ten]}]`).join('');
  const trai = [...g.cat.map((s) => ({ s, mau: gd.cat })), ...g.luuCat.map((s) => ({ s, mau: gd.luu }))];
  const phai = [...g.hung.map((s) => ({ s, mau: gd.hung })), ...g.luuHung.map((s) => ({ s, mau: gd.luu }))];
  const dau = y + 2, cuoi = O - 36;
  const soDong = Math.max(trai.length, phai.length, 1);
  const lh = Math.min(14, (cuoi - dau) / soDong);
  const fs = Math.min(11.5, lh * 0.86).toFixed(1);
  const cot2 = (ds: typeof trai, x: number, anchor: string) => ds.forEach(({ s, mau }, i) =>
    t.push(text(x, +(dau + lh * (i + 0.8)).toFixed(1), esc(s + nhanHoaPhu(s)),
      { 'font-size': fs, 'text-anchor': anchor, fill: mau, ...(LUC.has(tenGoc(s)) ? { 'font-weight': 700 } : {}) })));
  cot2(trai, 9, 'start');
  cot2(phai, O - 9, 'end');

  // chân ô: vòng Bác Sĩ · vòng Thái Tuế / tiểu vận · Tràng Sinh
  t.push(text(9, O - 22, esc(g.bacSi), { 'font-size': 10.5, fill: gd.vong }));
  t.push(text(O - 9, O - 22, esc(g.thaiTue), { 'font-size': 10.5, 'text-anchor': 'end', fill: gd.vong }));
  t.push(text(9, O - 8, `TV ${CHI[c.tieuVan]}`, { 'font-size': 10, fill: gd.tieuVan }));
  t.push(text(O / 2, O - 8, esc(c.trangSinh), { 'font-size': 11, 'font-style': 'italic', 'text-anchor': 'middle', fill: gd.vong }));
  t.push(text(O - 9, O - 8, `${c.daiVan.tu}–${c.daiVan.den}`, { 'font-size': 10, 'text-anchor': 'end', fill: gd.phu }));

  const lop = ['cung', ls.menh === c.chi ? 'menh' : '', lopThem].filter(Boolean).join(' ');
  return `<g class="${lop}" data-chi="${c.chi}" transform="translate(${cot * O},${hang * O})" style="cursor:pointer">`
    + `<title>${esc(`${c.ten} (${c.tenCan} ${c.tenChi})`)}</title>${t.join('')}</g>`;
}

function veTrungTam(ls: LaSo, ln: LuuNien | undefined, o: TuyChonVe, gd: GiaoDien): string {
  const tt = ls.thongTinSinh;
  const dong: Array<[string, string]> = [];
  const hoTen = o.hoTen ?? ls.dauVao.hoTen;
  if (hoTen) dong.push(['Họ tên', hoTen]);
  if (tt) {
    dong.push(['Dương lịch', `${dinhDangDuong(tt.duongNhap)} – ${String(tt.duongNhap.gio).padStart(2, '0')}:${String(tt.duongNhap.phut).padStart(2, '0')}`]);
    dong.push(['Âm lịch', `${dinhDangAm(tt.am)} – giờ ${CHI[tt.chiGio]}`]);
    dong.push(['Tứ trụ', `${tt.canChi.nam.ten} · ${tt.canChi.thang.ten} · ${tt.canChi.ngay.ten} · ${tt.canChi.gio.ten}`]);
  } else {
    const d = ls.dauVao;
    dong.push(['Âm lịch', `${d.ngayAm}/${d.thangAm}${d.nhuan ? ' (nhuận)' : ''} năm ${ls.tenNam} – giờ ${CHI[d.chiGio]}`]);
  }
  dong.push(['Âm dương', `${ls.amDuong} – ${ls.amDuongLy}`]);
  dong.push(['Bản mệnh', `${ls.banMenh.ten}`]);
  dong.push(['Cục', `${ls.cuc.ten} – ${ls.quanHeMenhCuc}`]);
  dong.push(['Mệnh chủ', `${ls.menhChu} · Thân chủ: ${ls.thanChu}`]);
  dong.push(['Thân cư', ls.thanCu]);
  if (ln) dong.push(['Năm xem', `${ln.tenNam} (${ln.nam}) – ${ln.tuoi} tuổi`]);

  const t: string[] = [];
  let y = O + 52;
  t.push(`<text x="500" y="${y}" font-size="20" font-weight="700" text-anchor="middle" letter-spacing="4" fill="${gd.chu}">LÁ SỐ TỬ VI</text>`);
  y += 34;
  for (const [k, v] of dong) {
    t.push(`<text x="455" y="${y}" font-size="13" text-anchor="end" fill="${gd.phu}">${esc(k)}</text>`);
    t.push(`<text x="467" y="${y}" font-size="13.5" font-weight="600" fill="${gd.chu}">${esc(v)}</text>`);
    y += 22;
  }
  const ghiChu = tt?.ghiChu ?? [];
  if (ghiChu.length) {
    y += 6;
    for (const g of ghiChu) for (const d of ngatDong('• ' + g, 64)) {
      if (y > 3 * O - 56) break;
      t.push(`<text x="500" y="${y}" font-size="10.5" text-anchor="middle" fill="${gd.phu}">${esc(d)}</text>`);
      y += 14;
    }
  }
  const dongTC = moTaTuyChon(ls).split(' · Tháng nhuận ').map((d, i) => (i ? 'Tháng nhuận ' + d : d));
  dongTC.forEach((d, i) => t.push(`<text x="500" y="${3 * O - 26 - 13 * (dongTC.length - 1 - i)}" font-size="9.5" text-anchor="middle" fill="${gd.phu}">${esc(d)}</text>`));
  t.push(`<text x="500" y="${3 * O - 12}" font-size="9.5" text-anchor="middle" fill="${gd.phu}">${esc(o.ghiChuCuoi ?? 'Lá số mang tính tham khảo, không thay thế quyết định của bạn.')}</text>`);
  return t.join('');
}

const TEN_TUY_CHON: Record<string, string> = {
  'duong-vu-am-dong': 'Dương·Vũ·Âm·Đồng', 'duong-vu-dong-am': 'Dương·Vũ·Đồng·Âm', 'duong-vu-phu-dong': 'Dương·Vũ·Phủ·Đồng', 'duong-vu-dong-tuong': 'Dương·Vũ·Đồng·Tướng',
  'luong-tu-phu-vu': 'Khoa Thiên Phủ', 'luong-tu-ta-vu': 'Khoa Tả Phù', 'tham-am-bat-co': 'Khoa Hữu Bật', 'tham-am-duong-co': 'Khoa Thái Dương',
  'dinh-than-canh-thin': 'Đinh Thân·Canh Thìn', 'dinh-than-canh-mao': 'Đinh Thân·Canh Mão', 'dinh-thin-canh-than': 'Đinh Thìn·Canh Thân',
  'nam-thuan-nu-nghich': 'nam thuận nữ nghịch', 'theo-am-duong': 'theo âm dương', 'dau-quan': 'từ Đẩu Quân', 'tieu-han': 'từ tiểu hạn',
  'thang-hien-tai': 'tính như tháng đó', 'thang-sau': 'tính như tháng sau', 'chia-doi': '1–15 tháng đó, 16+ tháng sau',
};
/** Dòng mô tả trường phái đang dùng (Tứ Hoá Canh/Nhâm/Mậu, tháng nhuận). */
export const moTaTuyChon = (ls: LaSo) => {
  const p = ls.tuyChon;
  return `Tứ Hoá Canh ${TEN_TUY_CHON[p.tuHoaCanh]} · Nhâm ${TEN_TUY_CHON[p.tuHoaNham]} · Mậu ${TEN_TUY_CHON[p.tuHoaMau]} · Tháng nhuận ${TEN_TUY_CHON[p.thangNhuan]} · Lưu Hà ${TEN_TUY_CHON[p.luuHa]}`;
};

/** Vẽ toàn bộ lá số thành chuỗi SVG (viewBox 1000×1000). */
export function veLaSoSvg(ls: LaSo, o: TuyChonVe = {}): string {
  const gd = o.giaoDien ?? GIAO_DIEN_SANG;
  const ln = o.namXem ? luuNien(ls, o.namXem) : undefined;
  const chon = o.chon ?? ls.menh;
  const tp = tamPhuongTuChinh(chon);
  const o12 = ls.cung.map((c) => veO(ls, c, ln, gd, c.chi === chon ? 'chon' : tp.includes(c.chi) ? 'tam-hop' : '')).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${KICH_THUOC} ${KICH_THUOC}" font-family="${FONT}" role="img" aria-label="Lá số tử vi">`
    + `<style>.cung.chon .o{fill:${gd.chon}}.cung.tam-hop .o{fill:${gd.tamHop}}.cung:hover .o{stroke:${gd.daiVan}}text{dominant-baseline:auto}</style>`
    + `<rect width="${KICH_THUOC}" height="${KICH_THUOC}" fill="${gd.nen}"/>`
    + `<rect x="${O}" y="${O}" width="${2 * O}" height="${2 * O}" fill="${gd.trungTam}" stroke="${gd.vien}"/>`
    + `<g class="tam-phuong" opacity="0.7">${veTamPhuong(chon, gd)}</g>`
    + `<g class="trung-tam">${veTrungTam(ls, ln, o, gd)}</g>`
    + o12
    + `</svg>`;
}

// ───────────────────────────── HTML (điện thoại / chi tiết) ─────────────────────────────

const chip = (s: Sao, gd: GiaoDien) =>
  `<span class="ls-chip" style="color:${gd.hanh[s.hanh ?? 'Thủy']}">${esc(s.ten)} <small>${s.dacTinh ?? ''}</small></span>`;

/** Khối chi tiết một cung (HTML) — dùng cho bảng bên cạnh SVG và cho danh sách mobile. */
export function veChiTietCung(ls: LaSo, chi: number, ln?: LuuNien, gd: GiaoDien = GIAO_DIEN_SANG): string {
  const c = ls.cung[chi];
  const g = nhomSaoCung(c, ln);
  const tp = tamPhuongTuChinh(chi);
  const hoa = g.hoa.map((h) => `<span class="ls-hoa" style="background:${gd.hoa[h.ten]}">${esc(h.ten)} · ${esc(h.goc ?? '')}</span>`).join(' ');
  const ds = (a: string[], mau: string) => (a.length ? a.map((s) => `<span style="color:${mau}">${esc(s)}</span>`).join(', ') : '—');
  const nhan = [c.laThan ? 'Thân cư' : '', c.tuan ? 'Tuần' : '', c.triet ? 'Triệt' : '',
    ln?.daiVan === chi ? 'Đại vận năm xem' : '', ln?.tieuVan === chi ? 'Tiểu vận năm xem' : ''].filter(Boolean);
  return `<div class="ls-chi-tiet">`
    + `<div class="ls-dong"><b>${esc(c.ten)}</b> · ${esc(c.tenCan)} ${esc(c.tenChi)} (${esc(c.hanhCung)}) · Đại vận ${c.daiVan.tu}–${c.daiVan.den} · Tiểu vận năm ${esc(CHI[c.tieuVan])}</div>`
    + (nhan.length ? `<div class="ls-dong">${nhan.map((n) => `<span class="ls-nhan">${esc(n)}</span>`).join(' ')}</div>` : '')
    + `<div class="ls-dong">${g.chinh.length ? g.chinh.map((s) => chip(s, gd)).join(' ') : '<i>Vô chính diệu</i>'} ${hoa}</div>`
    + `<div class="ls-dong"><span class="ls-k">Cát / trung tính:</span> ${ds(g.cat, gd.cat)}</div>`
    + `<div class="ls-dong"><span class="ls-k">Hung:</span> ${ds(g.hung, gd.hung)}</div>`
    + (ln ? `<div class="ls-dong"><span class="ls-k">Lưu niên:</span> ${ds([...g.luuCat, ...g.luuHung], gd.luu)}</div>` : '')
    + `<div class="ls-dong"><span class="ls-k">Vòng:</span> ${esc(g.bacSi)} · ${esc(g.thaiTue)} · ${esc(c.trangSinh)}</div>`
    + `<div class="ls-dong"><span class="ls-k">Tam phương tứ chính:</span> ${tp.map((x) => esc(ls.cung[x].ten)).join(' · ')}</div>`
    + `</div>`;
}

/** Danh sách 12 cung (bắt đầu từ Mệnh) dạng thẻ gập — bố cục cho màn hình hẹp. */
export function veDanhSachCung(ls: LaSo, o: TuyChonVe = {}): string {
  const gd = o.giaoDien ?? GIAO_DIEN_SANG;
  const ln = o.namXem ? luuNien(ls, o.namXem) : undefined;
  const the = Array.from({ length: 12 }, (_, i) => {
    const c = ls.cung[mod(ls.menh + i, 12)];
    const chinh = c.sao.filter((s) => s.nhom === 'chinh-tinh');
    return `<details class="ls-the" data-chi="${c.chi}"${i === 0 ? ' open' : ''}>`
      + `<summary><span class="ls-ten">${esc(c.ten)}${c.laThan ? ' ‹Thân›' : ''}</span>`
      + `<span class="ls-tom">${chinh.length ? chinh.map((s) => chip(s, gd)).join(' ') : '<i>Vô chính diệu</i>'}</span>`
      + `<span class="ls-dv">${c.daiVan.tu}</span></summary>`
      + veChiTietCung(ls, c.chi, ln, gd) + `</details>`;
  }).join('');
  return `<div class="ls-danh-sach">${the}</div>`;
}

/** CSS cho phần HTML (danh sách, chi tiết, khung responsive). Chèn một lần vào trang. */
export const CSS_LA_SO = `
.ls-khung{max-width:1000px;margin:0 auto;font-family:${FONT};color:#1f2937}
.ls-svg svg{width:100%;height:auto;display:block;border-radius:6px}
.ls-thanh-cu{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:8px 0}
.ls-thanh-cu input,.ls-thanh-cu button,.ls-thanh-cu select{font:inherit;padding:6px 10px;border:1px solid #c9b99a;border-radius:6px;background:#fff}
.ls-chi-tiet{padding:10px 12px;line-height:1.55;font-size:14px}
.ls-dong{margin:2px 0}
.ls-k{color:#6b7280}
.ls-chip{font-weight:700;margin-right:6px}.ls-chip small{font-weight:400;color:#6b7280}
.ls-hoa{color:#fff;border-radius:10px;padding:1px 8px;font-size:12px;margin-right:4px}
.ls-nhan{background:#f3ead7;border-radius:10px;padding:1px 8px;font-size:12px}
.ls-the{border:1px solid #e5dccb;border-radius:8px;margin:6px 0;background:#fff}
.ls-the summary{display:flex;gap:8px;align-items:center;padding:10px 12px;cursor:pointer;list-style:none}
.ls-the summary::-webkit-details-marker{display:none}
.ls-ten{font-weight:700;min-width:84px}.ls-tom{flex:1}.ls-dv{color:#2563eb;font-weight:700}
.ls-danh-sach{display:none}
@media (max-width:720px){.ls-svg,.ls-ben{display:none}.ls-danh-sach{display:block}}
`;
