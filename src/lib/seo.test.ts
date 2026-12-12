import { test } from 'node:test';
import assert from 'node:assert/strict';
import { taoSitemap, taoRobots, htmlTinhWiki, jsonLdWiki, duongCongKhai } from './seo.ts';
import { docDuongDan } from './dinh-tuyen.ts';
import { MUC_WIKI } from './wiki.ts';

test('sitemap: mọi trang công khai + mọi mục wiki, không có trang riêng tư, URL tuyệt đối', () => {
  const xml = taoSitemap('https://tuvi.vd.vn/');
  const loc = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  assert.equal(loc.length, 4 + MUC_WIKI.length);
  assert.equal(new Set(loc).size, loc.length);
  assert.ok(loc.includes('https://tuvi.vd.vn/wiki/tu-vi') && loc.includes('https://tuvi.vd.vn/'));
  assert.ok(!loc.some((u) => /\/la-so|\/so$/.test(u)));
  for (const d of duongCongKhai()) assert.ok(docDuongDan(d), d); // không có link chết
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>\n<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/);
});

test('robots: chặn trang riêng tư, chỉ sitemap', () => {
  const r = taoRobots('https://tuvi.vd.vn');
  assert.match(r, /Disallow: \/la-so\n/); assert.match(r, /Disallow: \/so\n/);
  assert.match(r, /Sitemap: https:\/\/tuvi.vd.vn\/sitemap.xml/);
});

test('HTML tĩnh wiki: có h1, link nội bộ hợp lệ, không có thẻ lạ', () => {
  assert.equal(htmlTinhWiki('khong-co'), undefined);
  for (const m of MUC_WIKI) {
    const h = htmlTinhWiki(m.slug)!;
    assert.match(h, /^<main>.*<h1>.+<\/h1>.*<\/main>$/s, m.slug);
    assert.ok(!/<(script|style|iframe)/i.test(h));
    for (const [, href] of h.matchAll(/href="([^"]+)"/g)) assert.ok(docDuongDan(href), `${m.slug} → ${href}`);
  }
  assert.match(htmlTinhWiki('tu-vi')!, /<h1>Sao Tử Vi<\/h1>.*Miếu hãm.*Tử Vi ở cung Quan Lộc/s);
  assert.equal((htmlTinhWiki()!.match(/<li>/g) ?? []).length, MUC_WIKI.length);
});

test('JSON-LD hợp lệ, không đóng thẻ script sớm', () => {
  const ld = jsonLdWiki('cach-tu-phu-dong-cung', 'https://tuvi.vd.vn')!;
  assert.ok(!ld.includes('<'));
  const [a, b] = JSON.parse(ld);
  assert.equal(a['@type'], 'Article'); assert.equal(a.url, 'https://tuvi.vd.vn/wiki/cach-tu-phu-dong-cung');
  assert.equal(b.itemListElement.length, 2);
  assert.equal(JSON.parse(jsonLdWiki('tu-vi', '')!)[0].url, undefined);
  assert.equal(jsonLdWiki('khong-co', 'x'), undefined);
});
