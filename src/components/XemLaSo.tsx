// Trang lá số: đọc hồ sơ từ #hash, vẽ bằng tv-la-so-ui (ganLaSo), lưu sổ, chép link, sửa thông tin.
import { useEffect, useMemo, useRef, useState } from 'react';
import LuanGiai from './LuanGiai.tsx';
import { ganLaSo } from '../lib/tuong-tac.ts';
import { GIAO_DIEN_SANG, GIAO_DIEN_TOI } from '../lib/ve-la-so.ts';
import { giaiMaHoSo, lapLaSoTuHoSo, luuVaoSo, daCoTrongSo, namAmHienTai, tenTepAnh } from '../lib/ho-so.ts';
import { timNoiSinh, NUOC_NGOAI } from '../lib/noi-sinh.ts';
import { dinhDangDuong } from '../lib/lich.ts';
import { useHash, type GiaoDien } from '../lib/hooks.ts';

const MIEN_TRU = 'Lá số mang tính tham khảo, không thay thế quyết định của bạn.';

export default function XemLaSo({ giaoDien }: { giaoDien: GiaoDien }) {
  const hash = useHash();
  const hs = useMemo(() => giaiMaHoSo(hash), [hash]);
  const kq = useMemo(() => {
    if (!hs) return null;
    try { return { ls: lapLaSoTuHoSo(hs) }; } catch (e) { return { loi: (e as Error).message }; }
  }, [hs]);
  const oLaSo = useRef<HTMLDivElement>(null);
  const [daLuu, setDaLuu] = useState(false);
  const [thongBao, setThongBao] = useState('');
  const [chon, setChon] = useState(() => kq?.ls?.menh ?? 0);
  const [namXem, setNamXem] = useState<number | undefined>(() => namAmHienTai());
  const dkRef = useRef<ReturnType<typeof ganLaSo> | null>(null);
  // giữ cung chọn + năm xem khi vẽ lại (đổi giao diện) mà không đưa vào deps
  const trangThai = useRef({ chon, namXem });
  trangThai.current = { chon, namXem };

  const kqTruoc = useRef(kq);
  useEffect(() => { if (kq?.ls) setChon(kq.ls.menh); }, [kq]);

  useEffect(() => { setDaLuu(!!hs && daCoTrongSo(localStorage, hs)); }, [hs]);

  useEffect(() => {
    if (!kq?.ls || !oLaSo.current) return;
    // lá số mới → chọn Mệnh; chỉ đổi giao diện → giữ cung đang chọn
    const giuChon = kqTruoc.current === kq ? trangThai.current.chon : kq.ls.menh;
    kqTruoc.current = kq;
    const dk = ganLaSo(oLaSo.current, kq.ls, {
      namXem: trangThai.current.namXem,
      chon: giuChon,
      khiChonCung: setChon,
      khiDoiNamXem: setNamXem,
      hoTen: hs?.hoTen,
      giaoDien: giaoDien === 'toi' ? GIAO_DIEN_TOI : GIAO_DIEN_SANG,
      ghiChuCuoi: MIEN_TRU,
      tenTep: tenTepAnh(hs?.hoTen),
    });
    dkRef.current = dk;
    return () => { dk.huy(); dkRef.current = null; };
  }, [kq, giaoDien, hs?.hoTen]);

  const bao = (s: string) => { setThongBao(s); setTimeout(() => setThongBao(''), 2500); };

  if (!hs) {
    return (
      <section className="the">
        <h1>Chưa có lá số</h1>
        <p>Đường dẫn thiếu thông tin ngày giờ sinh. <a href="/">Lập lá số mới</a> hoặc mở từ <a href="/so">Sổ lá số</a>.</p>
      </section>
    );
  }
  if (!kq?.ls) {
    return (
      <section className="the">
        <h1>Không lập được lá số</h1>
        <p className="loi">{kq?.loi ?? 'Ngày sinh không hợp lệ.'}</p>
        <p><a href={`/${hash}`}>Sửa thông tin</a></p>
      </section>
    );
  }

  const tt = kq.ls.thongTinSinh!;
  const ns = hs.noiSinh === NUOC_NGOAI ? 'nước ngoài' : timNoiSinh(hs.noiSinh)?.ten;
  const chepLink = async () => {
    try { await navigator.clipboard.writeText(location.href); bao('Đã chép link. Ai có link sẽ xem được ngày giờ sinh này.'); }
    catch { bao('Không chép được, hãy chép địa chỉ trên thanh trình duyệt.'); }
  };

  return (
    <section>
      <div className="the dau-la-so">
        <div>
          <h1>{hs.hoTen || 'Lá số tử vi'}</h1>
          <p className="phu">
            {hs.gioiTinh === 'nam' ? 'Nam' : 'Nữ'} · sinh {String(tt.duongNhap.gio).padStart(2, '0')}:{String(tt.duongNhap.phut).padStart(2, '0')} ngày {dinhDangDuong(tt.duongNhap)} · {ns}
          </p>
        </div>
        <div className="nhom-nut">
          <button type="button" className="nut-chinh" disabled={daLuu} onClick={() => { luuVaoSo(localStorage, hs); setDaLuu(true); bao('Đã lưu vào Sổ lá số trên máy này.'); }}>
            {daLuu ? '✓ Đã lưu' : 'Lưu vào sổ'}
          </button>
          <button type="button" className="nut-phu" onClick={chepLink}>Chép link</button>
          <a className="nut-phu" href={`/${hash}`}>Sửa thông tin</a>
        </div>
        {thongBao && <p className="thong-bao" role="status">{thongBao}</p>}
        {tt.ghiChu.length > 0 && (
          <details className="ghi-chu-sinh">
            <summary>Cách quy đổi giờ sinh ({tt.ghiChu.length} ghi chú)</summary>
            <ul className="ghi-chu">{tt.ghiChu.map((g, i) => <li key={i}>{g}</li>)}</ul>
          </details>
        )}
      </div>
      <div ref={oLaSo} className="vung-la-so" />
      <LuanGiai key={hash} ls={kq.ls} chon={chon} namXem={namXem} chonCung={(chi) => { setChon(chi); dkRef.current?.chonCung(chi); }} />
    </section>
  );
}
