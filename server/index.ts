/**
 * Server production: tệp build trong dist/ + trang theo đường dẫn sạch (tiêu đề, mô tả theo trang; 404 thật).
 * App không có API: lá số tính trên trình duyệt, dữ liệu sinh nằm sau dấu # nên không bao giờ tới máy chủ.
 * Chạy: npm run build && npm start      (Node ≥ 22.18, tự chạy file .ts)
 */
import { createServer, type ServerResponse } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { docDuongDan, thongTinTrang } from '../src/lib/dinh-tuyen.ts';
import { taoSitemap, taoRobots, htmlTinhWiki, jsonLdWiki } from '../src/lib/seo.ts';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const PORT = Number(process.env.PORT ?? 8787);
/** Tên miền chính (vd. https://tuvi.example.vn) để ghi canonical/og:url; bỏ trống khi chạy thử. */
const TEN_MIEN = process.env.TEN_MIEN_CHINH?.replace(/\/$/, '') ?? '';

const LOAI: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
};

/** CSP chặt: không script/kết nối ngoài. 'unsafe-inline' cho style vì lá số chèn <style> và SVG có style riêng. */
const CSP = [
  "default-src 'self'", "script-src 'self'", "connect-src 'self'", "img-src 'self' data: blob:",
  "style-src 'self' 'unsafe-inline'", "font-src 'self' data:", "manifest-src 'self'", "worker-src 'self'",
  "object-src 'none'", "base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'",
].join('; ');

function datHeader(res: ServerResponse) {
  res.setHeader('Content-Security-Policy', CSP);
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer'); // link lá số chỉ có # nhưng vẫn không gửi referrer
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
}

const thoat = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

let khuon: string | undefined;
async function trangHtml(duong: string, goc: string): Promise<{ ma: number; html: string }> {
  khuon ??= await readFile(join(DIST, 'index.html'), 'utf8');
  const tt = thongTinTrang(duong);
  const t = tt?.trang;
  const tenApp = khuon.match(/<title>(.*?)<\/title>/)?.[1] ?? 'Tử vi';
  const tieuDe = tt ? (t === 'lap' || tt.tieuDe === tenApp ? tenApp : `${tt.tieuDe} · ${tenApp}`) : `Không tìm thấy trang · ${tenApp}`;
  let html = khuon
    .replace(/<title>.*?<\/title>/, `<title>${thoat(tieuDe)}</title>`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${thoat(tieuDe)}`);
  if (tt) {
    html = html.replace(/(<meta name="description" content=")[^"]*/, `$1${thoat(tt.moTa)}`);
    if (TEN_MIEN) html = html.replace('</head>', `<link rel="canonical" href="${TEN_MIEN}${tt.duong}" /><meta property="og:url" content="${TEN_MIEN}${tt.duong}" /></head>`);
    html = html.replace(/(<meta property="og:description" content=")[^"]*/, `$1${thoat(tt.moTa)}`);
    // Trang lá số phụ thuộc #hash riêng từng người: không cho lập chỉ mục
    if (t === 'la-so') html = html.replace('</head>', '<meta name="robots" content="noindex" /></head>');
    // Wiki: nội dung tĩnh trong #root (máy tìm kiếm đọc được không cần JS; React thay khi tải) + JSON-LD
    if (t === 'wiki') {
      const slug = tt.duong === '/wiki' ? undefined : tt.duong.slice(6);
      const than = htmlTinhWiki(slug);
      if (than) html = html.replace(/<div id="root">[\s\S]*?<\/div>/, () => `<div id="root">${than}</div>`);
      const ld = slug && jsonLdWiki(slug, goc);
      if (ld) html = html.replace('</head>', () => `<script type="application/ld+json">${ld}</script><meta property="og:type" content="article" /></head>`).replace('<meta property="og:type" content="website" />', '');
    }
  } else {
    html = html.replace('</head>', '<meta name="robots" content="noindex" /></head>');
  }
  return { ma: t ? 200 : 404, html };
}

createServer(async (req, res) => {
  try {
    datHeader(res);
    if (req.method !== 'GET' && req.method !== 'HEAD') return void res.writeHead(405).end();
    const url = new URL(req.url ?? '/', 'http://x');
    const duong = normalize(decodeURIComponent(url.pathname));
    // Gốc tuyệt đối cho sitemap/JSON-LD: TEN_MIEN_CHINH, hoặc Host khi chạy thử (lọc ký tự lạ)
    const goc = TEN_MIEN || `http://${(req.headers.host ?? 'localhost').replace(/[^a-z0-9.:-]/gi, '')}`;
    if (duong === '/sitemap.xml' || duong === '/robots.txt') {
      const xml = duong === '/sitemap.xml';
      res.writeHead(200, { 'Content-Type': xml ? 'application/xml; charset=utf-8' : LOAI['.txt'], 'Cache-Control': 'public, max-age=3600' });
      return void res.end(req.method === 'HEAD' ? undefined : xml ? taoSitemap(goc) : taoRobots(goc));
    }
    // dấu "/" cuối → 301 về dạng chuẩn
    if (duong.length > 1 && duong.endsWith('/') && docDuongDan(duong)) {
      return void res.writeHead(301, { Location: duong.replace(/\/+$/, '') + url.search }).end();
    }
    const file = join(DIST, duong);
    const laTep = duong !== '/' && duong !== '/index.html' && file.startsWith(DIST)
      && (await stat(file).then((s) => s.isFile()).catch(() => false));
    if (!laTep) {
      // /assets/… hay tệp có đuôi mà không tồn tại → 404 trơn (không trả app thay cho JS cũ)
      if (duong.startsWith('/assets/') || /\.\w{2,5}$/.test(duong)) return void res.writeHead(404).end('Không có tệp');
      const { ma, html } = await trangHtml(duong === '/index.html' ? '/' : duong, TEN_MIEN);
      res.writeHead(ma, { 'Content-Type': LOAI['.html'], 'Cache-Control': 'no-cache' });
      return void res.end(req.method === 'HEAD' ? undefined : html);
    }
    const laAsset = duong.startsWith('/assets/');
    res.writeHead(200, {
      'Content-Type': LOAI[extname(file)] ?? 'application/octet-stream',
      'Cache-Control': laAsset ? 'public, max-age=31536000, immutable' : 'no-cache',
    });
    res.end(req.method === 'HEAD' ? undefined : await readFile(file));
  } catch (e) {
    console.error(e);
    if (!res.headersSent) res.writeHead(500);
    res.end('Lỗi máy chủ');
  }
}).listen(PORT, () => console.log(`Đang chạy: http://localhost:${PORT}`));
