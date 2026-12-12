// Khung luận giải dưới lá số (tv-luan-giai): Tổng quan · Từng cung (đồng bộ cung đang chọn trên lá số) · Vận hạn năm xem.
// Mỗi đoạn kèm "căn cứ"; tệp nguồn trong kho được đổi thành link tới bài gốc.
import { useMemo, useState } from 'react';
import type { LaSo } from '../lib/an-sao.ts';
import { luanGiai, inVanBan, TEN_XU_HUONG, type Doan } from '../lib/luan-giai.ts';
import { CACH_CUC } from '../lib/tri-thuc.ts';
import { duongSangAm } from '../lib/lich.ts';
import { CanCu, GanLinkSao } from './LienKet.tsx';

/** Tháng âm hiện tại nếu năm xem là năm âm hiện tại, ngược lại tháng Giêng. */
function thangMacDinh(namXem?: number) {
  const d = new Date();
  const am = duongSangAm({ nam: d.getFullYear(), thang: d.getMonth() + 1, ngay: d.getDate() });
  return am.nam === namXem ? am.thang : 1;
}

type The = 'tong-quan' | 'cung' | 'van';

function DsDoan({ ds }: { ds: Doan[] }) {
  return (
    <ul className="ds-doan">
      {ds.map((d, i) => (
        <li key={i} className={`doan ${d.tinhChat}`}>
          <b><GanLinkSao text={d.tieuDe} /></b>
          <p>{d.noiDung}</p>
          <CanCu ds={d.canCu} />
        </li>
      ))}
    </ul>
  );
}

export default function LuanGiai({ ls, chon, namXem, chonCung }: { ls: LaSo; chon: number; namXem?: number; chonCung: (chi: number) => void }) {
  const [the, setThe] = useState<The>('tong-quan');
  const [bao, setBao] = useState('');
  const [thang, setThang] = useState(() => thangMacDinh(namXem));
  const lg = useMemo(() => luanGiai(ls, namXem), [ls, namXem]);
  const cung = lg.cung.find((c) => c.chi === chon) ?? lg.cung[0];

  const chep = async () => {
    try { await navigator.clipboard.writeText(inVanBan(ls, lg)); setBao('Đã chép bản luận (dạng văn bản).'); }
    catch { setBao('Không chép được trên trình duyệt này.'); }
    setTimeout(() => setBao(''), 2500);
  };

  const THE: [The, string][] = [['tong-quan', 'Tổng quan'], ['cung', `Cung ${cung.ten}`], ['van', namXem ? `Năm ${lg.van?.tenNam ?? namXem}` : 'Vận hạn']];

  return (
    <section className="the luan-giai" aria-label="Luận giải">
      <div className="lg-dau">
        <h2>Luận giải</h2>
        <button type="button" className="nut-phu" onClick={chep}>Chép bản luận</button>
      </div>
      {bao && <p className="thong-bao" role="status">{bao}</p>}
      <div className="lg-the" role="tablist">
        {THE.map(([id, ten]) => (
          <button key={id} type="button" role="tab" aria-selected={the === id} onClick={() => setThe(id)}>{ten}</button>
        ))}
      </div>

      {the === 'tong-quan' && (
        <div role="tabpanel">
          <DsDoan ds={lg.tongQuan} />
          {lg.boSao && <p className="lg-bo-sao"><b>Bộ sao {lg.boSao.ten}:</b> {lg.boSao.y}</p>}
          <h3>Cách cục ({lg.cachCuc.length})</h3>
          {lg.cachCuc.length ? (
            <ul className="ds-doan">
              {lg.cachCuc.map(({ cach, canCu }) => (
                <li key={cach.id} className={`doan ${cach.tinhChat}`}>
                  <b>{cach.ten}</b>
                  <p>{cach.y}</p>
                  <CanCu ds={[canCu, ...cach.nguon]} />
                </li>
              ))}
            </ul>
          ) : <p className="phu">Không có cách cục nào trong danh sách ({CACH_CUC.length} cách) được nhận diện.</p>}
        </div>
      )}

      {the === 'cung' && (
        <div role="tabpanel">
          <div className="lg-chon-cung">
            {lg.cung.map((c) => (
              <button key={c.chi} type="button" aria-pressed={c.chi === cung.chi} className={`xh-${c.xuHuong}`} onClick={() => chonCung(c.chi)}>
                {c.ten}{c.laThan ? ' ‹T›' : ''}
              </button>
            ))}
          </div>
          <p className="lg-tom">
            <b>Cung {cung.ten}</b> ({cung.tenChi}) nói về {cung.chu}. Xu hướng: <span className={`nhan-xh xh-${cung.xuHuong}`}>{TEN_XU_HUONG[cung.xuHuong]}</span>
          </p>
          <DsDoan ds={cung.doan} />
          {cung.saoKhac.length > 0 && <p className="phu">Sao khác: {cung.saoKhac.join(', ')}</p>}
        </div>
      )}

      {the === 'van' && (
        <div role="tabpanel">
          {lg.van ? (
            <>
              <p className="lg-tom">Năm <b>{lg.van.tenNam}</b> ({lg.van.nam}), {lg.van.tuoi} tuổi âm.</p>
              <DsDoan ds={lg.van.doan} />
              <h3>Hạn từng tháng (âm lịch)</h3>
              <div className="lg-thang" role="group" aria-label="Chọn tháng">
                {lg.van.thang.map((t) => (
                  <button key={t.thang} type="button" aria-pressed={t.thang === thang} className={`xh-${t.xuHuong}`}
                    onClick={() => { setThang(t.thang); chonCung(t.chi); }}>
                    <b>Th. {t.thang}</b><span>{t.cung}</span>
                  </button>
                ))}
              </div>
              {(() => {
                const t = lg.van.thang.find((x) => x.thang === thang) ?? lg.van.thang[0];
                return (
                  <div className={`doan ${t.xuHuong === 'thuan' ? 'cat' : t.xuHuong === 'tro-ngai' ? 'hung' : 'trung'} lg-thang-chi-tiet`}>
                    <b>Tháng {t.thang} ({t.canChi}) — cung {t.cung} ({t.tenChi}): <span className={`nhan-xh xh-${t.xuHuong}`}>{TEN_XU_HUONG[t.xuHuong]}</span></b>
                    <p>{t.noiDung}</p>
                    <CanCu ds={t.canCu} />
                  </div>
                );
              })()}
            </>
          ) : <p className="phu">Nhập năm xem ở thanh trên lá số để xem vận hạn.</p>}
        </div>
      )}

      <p className="phu lg-mien-tru">Luận tự động theo quy tắc Tử Vi phổ thông, ghép từ ý nghĩa từng sao; chỉ để tham khảo. "Xu hướng" là nhãn đếm sao tốt/xấu, không phải điểm số của đời người.</p>
    </section>
  );
}
