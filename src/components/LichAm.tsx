// Lịch âm dương theo tháng: ngày âm, can chi ngày, tiết khí, giờ hoàng đạo của ngày chọn.
import { useMemo, useState } from 'react';
import { duongSangAm, canChiNgay, canChiThang, canChiNam, tietKhi, ngayVaoTiet, gioHoangDao, thuTrongTuan, dinhDangAm, CHI, TIET_KHI, type NgayDuong } from '../lib/lich.ts';

const THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const THU_DAI = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
const KHUNG_GIO = (chi: number) => {
  const bd = (chi * 2 + 23) % 24;
  return `${String(bd).padStart(2, '0')}–${String((bd + 2) % 24).padStart(2, '0')}h`;
};
const homNay = (): NgayDuong => { const d = new Date(); return { nam: d.getFullYear(), thang: d.getMonth() + 1, ngay: d.getDate() }; };
const cung = (a: NgayDuong, b: NgayDuong) => a.nam === b.nam && a.thang === b.thang && a.ngay === b.ngay;

export default function LichAm() {
  const hn = homNay();
  const [thang, setThang] = useState({ nam: hn.nam, thang: hn.thang });
  const [chon, setChon] = useState<NgayDuong>(hn);

  const o = useMemo(() => {
    const soNgay = new Date(thang.nam, thang.thang, 0).getDate();
    const dau = thuTrongTuan({ ...thang, ngay: 1 });
    // tiết khí bắt đầu trong tháng này (để đánh dấu ô)
    const tiet = new Map<number, string>();
    for (let so = 0; so < 24; so++) {
      const d = ngayVaoTiet(thang.nam, so); // cả 24 tiết đều rơi trong năm dương này
      if (d.thang === thang.thang) tiet.set(d.ngay, TIET_KHI[so]);
    }
    const ngay = Array.from({ length: soNgay }, (_, i) => {
      const d = { ...thang, ngay: i + 1 };
      return { d, am: duongSangAm(d), tiet: tiet.get(i + 1) };
    });
    return { dau, ngay };
  }, [thang]);

  const doiThang = (buoc: number) => setThang((t) => {
    const m = t.thang + buoc;
    return { nam: t.nam + Math.floor((m - 1) / 12), thang: ((m - 1) % 12 + 12) % 12 + 1 };
  });

  const am = duongSangAm(chon);
  const ccNgay = canChiNgay(chon);
  const tk = tietKhi(chon);
  const hd = gioHoangDao(ccNgay.chi);

  return (
    <section className="the">
      <h1>Lịch âm dương</h1>
      <div className="lich-bo-cuc">
        <div>
          <div className="lich-dau">
            <button type="button" className="nut-phu" onClick={() => doiThang(-1)} aria-label="Tháng trước">‹</button>
            <b>Tháng {thang.thang}/{thang.nam}</b>
            <button type="button" className="nut-phu" onClick={() => doiThang(1)} aria-label="Tháng sau">›</button>
            <button type="button" className="nut-phu" onClick={() => { setThang({ nam: hn.nam, thang: hn.thang }); setChon(hn); }}>Hôm nay</button>
          </div>
          <div className="lich-luoi" role="grid">
            {THU.map((t) => <div key={t} className="lich-thu" role="columnheader">{t}</div>)}
            {Array.from({ length: o.dau }, (_, i) => <div key={`r${i}`} />)}
            {o.ngay.map(({ d, am: a, tiet }) => (
              <button type="button" key={d.ngay} role="gridcell"
                className={`lich-o${cung(d, chon) ? ' chon' : ''}${cung(d, hn) ? ' hom-nay' : ''}${a.ngay === 1 ? ' mung-mot' : ''}`}
                onClick={() => setChon(d)} aria-label={`${d.ngay}/${d.thang}, âm ${dinhDangAm(a)}`}>
                <span className="duong">{d.ngay}</span>
                <span className="am">{a.ngay === 1 ? `${a.ngay}/${a.thang}${a.nhuan ? 'N' : ''}` : a.ngay}</span>
                {tiet && <span className="tiet">{tiet}</span>}
              </button>
            ))}
          </div>
        </div>

        <aside className="lich-chi-tiet" aria-live="polite">
          <p className="lich-ngay-lon">{chon.ngay}</p>
          <p>{THU_DAI[thuTrongTuan(chon)]}, {chon.ngay}/{chon.thang}/{chon.nam}</p>
          <p className="am-lon">Âm lịch: <b>{dinhDangAm(am)}</b></p>
          <dl>
            <dt>Ngày</dt><dd>{ccNgay.ten}</dd>
            <dt>Tháng</dt><dd>{canChiThang(am.nam, am.thang).ten}{am.nhuan ? ' (nhuận)' : ''}</dd>
            <dt>Năm</dt><dd>{canChiNam(am.nam).ten}</dd>
            <dt>Tiết khí</dt><dd>{tk.ten}</dd>
          </dl>
          <p><b>Giờ hoàng đạo</b></p>
          <ul className="gio-hd">{hd.map((c) => <li key={c}>{CHI[c]} <small>{KHUNG_GIO(c)}</small></li>)}</ul>
        </aside>
      </div>
    </section>
  );
}
