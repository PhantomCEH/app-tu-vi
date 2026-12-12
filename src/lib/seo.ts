// SEO phía server: sitemap.xml, robots.txt, JSON-LD và nội dung HTML tĩnh cho trang wiki
// (để máy tìm kiếm đọc được khi chưa chạy JS; React thay toàn bộ #root khi tải xong).
import { TRANG, type Trang } from './dinh-tuyen.ts';
import { MUC_WIKI, TEN_LOAI, traMuc, duongWiki, mucTheoTen, mieuHam, saoOCung, cungCoSao, tieuDeWiki } from './wiki.ts';
import { CHINH_TINH, PHU_TINH, CUNG_TRI_THUC, CACH_CUC } from './tri-thuc.ts';

const x = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Trang tĩnh cho máy tìm kiếm (bỏ /la-so: dữ liệu riêng từng người sau #; bỏ /so: sổ trên máy người dùng). */
export const TRANG_CONG_KHAI: Trang[] = ['lap', 'lich', 'wiki', 'gioi-thieu'];

/** Mọi đường dẫn công khai: trang chính + mọi mục wiki. */
export const duongCongKhai = () => [...TRANG_CONG_KHAI.map((t) => TRANG[t].duong), ...MUC_WIKI.map((m) => duongWiki(m))];

export function taoSitemap(tenMien: string): string {
  const goc = tenMien.replace(/\/$/, '');
  const dong = duongCongKhai().map((d) => `  <url><loc>${x(goc + d)}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${dong}\n</urlset>\n`;
}

export function taoRobots(tenMien: string): string {
  return `User-agent: *\nAllow: /\nDisallow: /la-so\nDisallow: /so\n\nSitemap: ${tenMien.replace(/\/$/, '')}/sitemap.xml\n`;
}

const link = (ten: string) => { const m = mucTheoTen(ten); return m ? `<a href="${duongWiki(m)}">${x(ten)}</a>` : x(ten); };
const TEN_MH: Record<string, string> = { M: 'miếu', V: 'vượng', Đ: 'đắc', B: 'bình', H: 'hãm' };

/** HTML tĩnh của một mục wiki (hoặc danh sách nếu slug rỗng); undefined nếu slug không có. Đã thoát ký tự. */
export function htmlTinhWiki(slug?: string): string | undefined {
  if (!slug) {
    const nhom = (Object.keys(TEN_LOAI) as (keyof typeof TEN_LOAI)[]).map((l) =>
      `<h2>${TEN_LOAI[l]}</h2><ul>${MUC_WIKI.filter((m) => m.loai === l).map((m) => `<li><a href="${duongWiki(m)}">${x(m.ten)}</a>: ${x(m.tom)}</li>`).join('')}</ul>`).join('');
    return `<main><h1>Wiki sao tử vi</h1>${nhom}</main>`;
  }
  const m = traMuc(slug);
  if (!m) return undefined;
  const ve = `<p><a href="/wiki">Wiki sao</a> › ${TEN_LOAI[m.loai]}</p>`;
  if (m.loai === 'chinh-tinh' || m.loai === 'phu-tinh') {
    const s = CHINH_TINH[m.ten] ?? PHU_TINH[m.ten];
    const mh = mieuHam(m.ten)?.filter((c) => c.muc).map((c) => `${c.chi}: ${TEN_MH[c.muc]}`).join(', ');
    const oc = saoOCung(m.ten).map((c) => `<h3>${x(s.ten)} ở cung ${x(c.cung)}</h3><ul>${c.muc.map((y) =>
      `<li>${y.voi ? `Cùng ${link(y.voi)}${y.tai ? ` tại ${x(y.tai.join(', '))}` : ''}: ` : y.tai ? `Tại ${x(y.tai.join(', '))}: ` : ''}${x(y.y)}</li>`).join('')}</ul>`).join('');
    return `<main>${ve}<h1>Sao ${x(s.ten)}</h1><p>Hành ${x(s.hanh)}. Chủ ${x(s.chu)}.</p>`
      + `<h2>Khi sáng sủa</h2><p>${x(s.tot)}</p><h2>Khi hãm</h2><p>${x(s.xau)}</p>`
      + (mh ? `<h2>Miếu hãm</h2><p>${x(mh)}.</p>` : '')
      + (s.hop?.length ? `<p>Hợp: ${s.hop.map(link).join(', ')}.</p>` : '')
      + (oc ? `<h2>${x(s.ten)} ở từng cung</h2>${oc}` : '') + '</main>';
  }
  if (m.loai === 'cung') {
    const ten = m.ten.replace(/^Cung /, '');
    const c = CUNG_TRI_THUC[ten];
    const ds = cungCoSao(ten).map((y) => `<li>${link(y.sao)}${y.voi ? ` cùng ${link(y.voi)}` : ''}${y.tai ? ` tại ${x(y.tai.join(', '))}` : ''}: ${x(y.y)}</li>`).join('');
    return `<main>${ve}<h1>${x(m.ten)}</h1><p>Nói về ${x(c.chu)}.</p>${ds ? `<h2>Chính tinh ở cung ${x(ten)}</h2><ul>${ds}</ul>` : ''}</main>`;
  }
  const c = CACH_CUC.find((y) => y.ten === m.ten)!;
  return `<main>${ve}<h1>${x(c.ten)}</h1><p>Điều kiện: ${x(c.dieuKien)}</p><p>${x(c.y)}</p></main>`;
}

/** JSON-LD (Article + BreadcrumbList) cho trang wiki chi tiết. `<` được thoát để không đóng thẻ script sớm. */
export function jsonLdWiki(slug: string, tenMien: string): string | undefined {
  const m = traMuc(slug), t = tieuDeWiki(slug);
  if (!m || !t) return undefined;
  const goc = tenMien.replace(/\/$/, '');
  const du = [
    { '@context': 'https://schema.org', '@type': 'Article', headline: t.tieuDe, description: t.moTa, inLanguage: 'vi', ...(goc && { url: goc + duongWiki(m) }) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Wiki sao', ...(goc && { item: goc + '/wiki' }) },
      { '@type': 'ListItem', position: 2, name: m.ten, ...(goc && { item: goc + duongWiki(m) }) },
    ] },
  ];
  return JSON.stringify(du).replace(/</g, '\\u003c');
}
