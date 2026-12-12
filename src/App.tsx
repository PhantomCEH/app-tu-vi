import { useEffect, useState, type MouseEvent } from 'react';
import { docDuongDan, diToi, thongTinTrang, TRANG, TRANG_DIEU_HUONG, type Trang } from './lib/dinh-tuyen.ts';
import { useGiaoDien } from './lib/hooks.ts';
import LapLaSo from './components/LapLaSo.tsx';
import XemLaSo from './components/XemLaSo.tsx';
import SoLaSo from './components/SoLaSo.tsx';
import LichAm from './components/LichAm.tsx';
import GioiThieu from './components/GioiThieu.tsx';
import Wiki from './components/Wiki.tsx';
import ChanTrang from './components/ChanTrang.tsx';

export const TEN_APP = document.querySelector<HTMLMetaElement>('meta[name=application-name]')?.content || 'Tử vi';
const BIEU_TUONG: Record<Trang, string> = { lap: '✦', 'la-so': '▦', so: '☰', lich: '☾', wiki: '✧', 'gioi-thieu': 'ⓘ' };

export default function App() {
  const [duong, setDuong] = useState(location.pathname);
  const [giaoDien, doiGiaoDien] = useGiaoDien();
  const trang = docDuongDan(duong);

  useEffect(() => {
    const nghe = () => setDuong(location.pathname);
    addEventListener('popstate', nghe);
    return () => removeEventListener('popstate', nghe);
  }, []);

  useEffect(() => {
    const tt = thongTinTrang(duong);
    document.title = tt && tt.trang !== 'lap' && tt.tieuDe !== TEN_APP ? `${tt.tieuDe} · ${TEN_APP}` : tt ? TEN_APP : `Không tìm thấy trang · ${TEN_APP}`;
    if (tt) document.querySelector('meta[name=description]')?.setAttribute('content', tt.moTa);
    scrollTo(0, 0);
  }, [duong]);

  // Bấm <a href="/…"> cùng tên miền → đổi trang tại chỗ
  const chanLink = (e: MouseEvent) => {
    const a = (e.target as Element).closest('a');
    if (!a || a.target || a.hasAttribute('download') || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin) return;
    e.preventDefault();
    diToi(u.pathname + u.hash);
  };

  const dangO = (t: Trang) => trang === t || (t === 'lap' && trang === 'la-so');

  return (
    <div className="khung" onClick={chanLink}>
      <header className="thanh-tren">
        <a href="/" className="ten-app">{TEN_APP}</a>
        <nav className="dieu-huong">
          {TRANG_DIEU_HUONG.map((t) => (
            <a key={t} href={TRANG[t].duong} aria-current={dangO(t) ? 'page' : undefined}>{TRANG[t].ten}</a>
          ))}
        </nav>
        <button type="button" className="nut-phu" onClick={doiGiaoDien} aria-label="Đổi giao diện sáng/tối" title="Đổi giao diện sáng/tối">
          {giaoDien === 'toi' ? '☀' : '☾'}
        </button>
      </header>

      <main className="noi-dung">
        {trang === 'lap' && <LapLaSo />}
        {trang === 'la-so' && <XemLaSo giaoDien={giaoDien} />}
        {trang === 'so' && <SoLaSo />}
        {trang === 'lich' && <LichAm />}
        {trang === 'wiki' && <Wiki duong={duong} />}
        {trang === 'gioi-thieu' && <GioiThieu />}
        {trang === null && (
          <section className="the">
            <h1>Không tìm thấy trang</h1>
            <p>Đường dẫn này không có trong app. <a href="/">Về trang lập lá số</a>.</p>
          </section>
        )}
      </main>

      <ChanTrang />

      <nav className="thanh-duoi" aria-label="Điều hướng">
        {TRANG_DIEU_HUONG.map((t) => (
          <a key={t} href={TRANG[t].duong} aria-current={dangO(t) ? 'page' : undefined}>
            <span aria-hidden="true">{BIEU_TUONG[t]}</span>{TRANG[t].tenNgan}
          </a>
        ))}
      </nav>
    </div>
  );
}
