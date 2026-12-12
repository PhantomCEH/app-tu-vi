// Liên kết dùng chung: tệp nguồn trong kho → bài gốc; tên sao trong đoạn văn → trang wiki.
import { Fragment, type ReactNode } from 'react';
import { mucTheoTen, duongWiki, TEN_SAO_DAI_TRUOC } from '../lib/wiki.ts';

/** 'sonchu.vn/nghien-cuu/x.md' → link bài gốc (nhãn là tên bài); chuỗi khác giữ nguyên. */
export function linkNguon(c: string): ReactNode {
  const m = c.match(/^([a-z0-9.-]+\.(?:vn|org|com|net))\/(.+)\.md$/);
  if (!m) return c;
  const tenBai = m[2].split('/').pop()!.replace(/-/g, ' ');
  return <a href={`https://${m[1]}/${m[2]}`} target="_blank" rel="noopener noreferrer" title={`${m[1]}: ${tenBai}`}>{tenBai.length > 42 ? tenBai.slice(0, 40) + '…' : tenBai}</a>;
}

export function CanCu({ ds, nhan = 'Căn cứ' }: { ds: string[]; nhan?: string }) {
  return <p className="can-cu">{nhan}: {ds.map((c, i) => <span key={i}>{i > 0 && ' · '}{linkNguon(c)}</span>)}</p>;
}

const RE_SAO = new RegExp(`(${TEN_SAO_DAI_TRUOC.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');

/** Gắn link wiki cho tên sao xuất hiện trong chuỗi (không gắn lại tên đang xem: `tru`). */
export function GanLinkSao({ text, tru }: { text: string; tru?: string }) {
  const phan = text.split(RE_SAO);
  return <>{phan.map((p, i) => {
    // Tên vừa là sao vừa là cung (Phúc Đức): trỏ về cung, trừ khi viết "sao Phúc Đức"
    const m = i % 2 ? (/sao\s$/i.test(phan[i - 1]) ? undefined : mucTheoTen(`Cung ${p}`)) ?? mucTheoTen(p) : undefined;
    return m && p !== tru ? <a key={i} href={duongWiki(m)} className="lk-sao">{p}</a> : <Fragment key={i}>{p}</Fragment>;
  })}</>;
}
