// Wiki sao: /wiki (danh sách + tìm không dấu) và /wiki/<slug> (sao, cung, cách cục). Dữ liệu: tv-tri-thuc (wiki.ts).
import { useMemo, useState } from 'react';
import {
  MUC_WIKI, TEN_LOAI, timWiki, traMuc, duongWiki, mucTheoTen, mieuHam, saoOCung, cungCoSao, cachCucCuaSao, boSaoCua,
  type LoaiMuc, type MucWiki,
} from '../lib/wiki.ts';
import { CHINH_TINH, PHU_TINH, CUNG_TRI_THUC, CACH_CUC, THAN_TRI_THUC, TU_HOA_Y } from '../lib/tri-thuc.ts';
import { CanCu, GanLinkSao } from './LienKet.tsx';

const TEN_MUC: Record<string, string> = { M: 'Miếu', V: 'Vượng', Đ: 'Đắc', B: 'Bình', H: 'Hãm', '': '' };
const TEN_TINH_CHAT = { cat: 'Cát', hung: 'Hung', trung: 'Trung tính' } as const;

const LinkMuc = ({ ten }: { ten: string }) => {
  const m = mucTheoTen(ten);
  return m ? <a href={duongWiki(m)}>{ten}</a> : <>{ten}</>;
};
const DsLink = ({ ds }: { ds: string[] }) => <>{ds.map((t, i) => <span key={t}>{i > 0 && ', '}<LinkMuc ten={t} /></span>)}</>;

function DanhSach() {
  const [q, setQ] = useState('');
  const [loai, setLoai] = useState<LoaiMuc | undefined>();
  const kq = useMemo(() => timWiki(q, loai), [q, loai]);
  const nhom = (Object.keys(TEN_LOAI) as LoaiMuc[]).map((l) => [l, kq.filter((m) => m.loai === l)] as const).filter(([, ds]) => ds.length);
  return (
    <section className="the wiki">
      <h1>Wiki sao tử vi</h1>
      <p className="phu">Ý nghĩa {MUC_WIKI.filter((m) => m.loai === 'chinh-tinh').length} chính tinh, {MUC_WIKI.filter((m) => m.loai === 'phu-tinh').length} phụ tinh, 12 cung và {CACH_CUC.length} cách cục. Gõ không dấu cũng được.</p>
      <input type="search" className="wiki-tim" placeholder="Tìm sao, cung, cách cục… (vd: tu vi, dao hoa, tai bach)" value={q}
        onChange={(e) => setQ(e.target.value)} aria-label="Tìm trong wiki" autoFocus />
      <div className="lg-chon-cung" role="group" aria-label="Lọc theo loại">
        <button type="button" aria-pressed={!loai} onClick={() => setLoai(undefined)}>Tất cả</button>
        {(Object.keys(TEN_LOAI) as LoaiMuc[]).map((l) => (
          <button key={l} type="button" aria-pressed={loai === l} onClick={() => setLoai(loai === l ? undefined : l)}>{TEN_LOAI[l]}</button>
        ))}
      </div>
      {nhom.length === 0 && <p className="phu">Không thấy mục nào khớp "{q}".</p>}
      {nhom.map(([l, ds]) => (
        <div key={l}>
          <h2 className="wiki-nhom">{TEN_LOAI[l]} <span className="phu">({ds.length})</span></h2>
          <ul className="wiki-ds">
            {ds.map((m) => <li key={m.slug}><a href={duongWiki(m)}><b>{m.ten}</b><span>{m.tom}</span></a></li>)}
          </ul>
        </div>
      ))}
    </section>
  );
}

function TrangSao({ m }: { m: MucWiki }) {
  const s = CHINH_TINH[m.ten] ?? PHU_TINH[m.ten];
  const mh = mieuHam(m.ten);
  const oCung = m.loai === 'chinh-tinh' ? saoOCung(m.ten) : [];
  const cach = cachCucCuaSao(m.ten);
  const bo = boSaoCua(m.ten);
  return (
    <>
      <h1>{s.ten}</h1>
      <p className="wiki-the">
        <span className={`nhan-tc ${s.tinhChat}`}>{TEN_TINH_CHAT[s.tinhChat]}</span>
        {s.danhHieu.map((d) => <span key={d}>{d}</span>)}
        {s.dau && <span>{s.dau}</span>}
        {s.amDuong && <span>{s.amDuong}</span>}
        <span>Hành {s.hanh}{s.hanhPhu ? ` (đới ${s.hanhPhu})` : ''}</span>
      </p>
      <p><b>Chủ:</b> {s.chu}.{s.tuKhoa.length > 0 && <> <b>Từ khoá:</b> {s.tuKhoa.join(', ')}.</>}</p>
      {TU_HOA_Y[s.ten] && <p><b>Nghĩa gọn:</b> {TU_HOA_Y[s.ten]}.</p>}
      <div className="wiki-hai-cot">
        <div className="doan cat"><b>Khi sáng sủa / đắc địa</b><p><GanLinkSao text={s.tot} tru={s.ten} /></p></div>
        <div className="doan hung"><b>Khi hãm / gặp sao xấu</b><p><GanLinkSao text={s.xau} tru={s.ten} /></p></div>
      </div>
      {mh && (
        <>
          <h2>{m.loai === 'chinh-tinh' ? 'Miếu, vượng, đắc, hãm theo cung' : 'Đắc địa theo cung'}</h2>
          <div className="wiki-mieu">
            {mh.map((x) => <div key={x.chi} className={`mh-${x.muc || 'trong'}`}><span>{x.chi}</span><b>{TEN_MUC[x.muc] || '—'}</b></div>)}
          </div>
        </>
      )}
      {(s.hop?.length || s.ky?.length || bo) && (
        <>
          <h2>Đi cùng sao khác</h2>
          {bo && <p><b>Bộ {bo.ten}:</b> <DsLink ds={bo.sao.filter((t) => t !== s.ten)} />. {bo.y}</p>}
          {s.hop?.length ? <p><b>Hợp:</b> <DsLink ds={s.hop} />.</p> : null}
          {s.ky?.length ? <p><b>Kỵ:</b> <DsLink ds={s.ky} />.</p> : null}
        </>
      )}
      {oCung.length > 0 && (
        <>
          <h2>{s.ten} ở từng cung</h2>
          <p className="phu">Ở cung Mệnh xem phần "Khi sáng sủa / khi hãm" phía trên. Mục có ghi chi chỉ áp dụng khi sao ở chi đó.</p>
          {oCung.map((c) => (
            <details key={c.cung} className="wiki-cung">
              <summary>Cung {c.cung} <span className="phu">({c.muc.length} mục)</span></summary>
              <ul>
                {c.muc.map((x, i) => (
                  <li key={i}>
                    {(x.voi || x.tai) && <b>{x.voi ? <>Cùng <LinkMuc ten={x.voi} /></> : 'Đơn thủ'}{x.tai ? ` tại ${x.tai.join(', ')}` : ''}: </b>}
                    {x.y}
                  </li>
                ))}
              </ul>
              <p className="can-cu"><LinkMuc ten={`Cung ${c.cung}`} /> (trang cung)</p>
              <CanCu ds={[c.nguon]} nhan="Nguồn" />
            </details>
          ))}
        </>
      )}
      {cach.length > 0 && (
        <>
          <h2>Cách cục có {s.ten}</h2>
          <ul className="wiki-ds">{cach.map((c) => { const mc = mucTheoTen(c.ten)!; return <li key={c.id}><a href={duongWiki(mc)}><b>{c.ten}</b><span>{c.dieuKien}</span></a></li>; })}</ul>
        </>
      )}
      <CanCu ds={s.nguon} nhan="Nguồn" />
    </>
  );
}

function TrangCung({ m }: { m: MucWiki }) {
  const ten = m.ten.replace(/^Cung /, '');
  const c = CUNG_TRI_THUC[ten];
  const ds = cungCoSao(ten);
  const theoSao = [...new Set(ds.map((x) => x.sao))];
  return (
    <>
      <h1>{m.ten}</h1>
      <p><b>Nói về:</b> {c.chu}. <b>Xem:</b> {c.xem.join(', ')}.</p>
      {c.luuY && <p className="lg-bo-sao">{c.luuY}</p>}
      {ten === 'Mệnh' && <p>{THAN_TRI_THUC}</p>}
      {theoSao.length > 0 ? (
        <>
          <h2>Chính tinh ở cung {ten}</h2>
          {theoSao.map((sao) => (
            <details key={sao} className="wiki-cung">
              <summary>{sao}</summary>
              <p className="can-cu"><LinkMuc ten={sao} /> (trang sao)</p>
              <ul>{ds.filter((x) => x.sao === sao).map((x, i) => (
                <li key={i}>{(x.voi || x.tai) && <b>{x.voi ? <>Cùng <LinkMuc ten={x.voi} /></> : 'Đơn thủ'}{x.tai ? ` tại ${x.tai.join(', ')}` : ''}: </b>}{x.y}</li>
              ))}</ul>
            </details>
          ))}
        </>
      ) : <p className="phu">Ý nghĩa chính tinh ở cung Mệnh: xem trang từng sao (phần khi sáng sủa / khi hãm).</p>}
    </>
  );
}

function TrangCach({ m }: { m: MucWiki }) {
  const c = CACH_CUC.find((x) => x.ten === m.ten)!;
  return (
    <>
      <h1>{c.ten}</h1>
      <p className="wiki-the"><span className={`nhan-tc ${c.tinhChat}`}>{TEN_TINH_CHAT[c.tinhChat]}</span><span>Cách cục</span></p>
      <p><b>Điều kiện:</b> <GanLinkSao text={c.dieuKien} /></p>
      <p><b>Ý nghĩa:</b> {c.y}</p>
      <p className="phu">Trên trang lá số, phần Luận giải → Tổng quan tự nhận diện cách này nếu lá số đủ điều kiện.</p>
      <CanCu ds={c.nguon} nhan="Nguồn" />
    </>
  );
}

export default function Wiki({ duong }: { duong: string }) {
  const slug = duong.replace(/\/+$/, '').match(/^\/wiki\/(.+)$/)?.[1];
  const m = slug ? traMuc(slug) : undefined;
  if (!m) return <DanhSach />;
  return (
    <section className="the wiki">
      <p className="wiki-ve"><a href="/wiki">← Wiki sao</a> · {TEN_LOAI[m.loai]}</p>
      {m.loai === 'cung' ? <TrangCung m={m} /> : m.loai === 'cach-cuc' ? <TrangCach m={m} /> : <TrangSao m={m} />}
      <p className="phu lg-mien-tru">Nội dung tóm lược theo tài liệu Tử Vi phổ thông (có dẫn nguồn), viết lại ngắn gọn; chỉ để tham khảo.</p>
    </section>
  );
}
