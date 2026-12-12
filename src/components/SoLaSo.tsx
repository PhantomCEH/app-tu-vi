// Sổ lá số: danh sách hồ sơ đã lưu trên máy (localStorage). Mở, xoá, xuất/nhập tệp JSON để chuyển máy.
import { useRef, useState } from 'react';
import { docSo, xoaKhoiSo, luuVaoSo, maHoaHoSo, giaiMaHoSo, lapLaSoTuHoSo, type HoSoDaLuu } from '../lib/ho-so.ts';
import { dinhDangAm } from '../lib/lich.ts';

function moTa(hs: HoSoDaLuu): string {
  try {
    const ls = lapLaSoTuHoSo(hs);
    return `${hs.gioiTinh === 'nam' ? 'Nam' : 'Nữ'} · ${dinhDangAm(ls.thongTinSinh!.am)} · ${ls.tenNam} · ${ls.cuc.ten}`;
  } catch {
    return 'Không lập được lá số';
  }
}
const ngayDl = (hs: HoSoDaLuu) => `${hs.ngay}/${hs.thang}/${hs.nam}${hs.lich === 'am' ? ' (âm)' : ''} lúc ${String(hs.gio).padStart(2, '0')}:${String(hs.phut).padStart(2, '0')}`;

export default function SoLaSo() {
  const [ds, setDs] = useState(() => docSo(localStorage));
  const [bao, setBao] = useState('');
  const tep = useRef<HTMLInputElement>(null);

  const xoa = (hs: HoSoDaLuu) => {
    if (confirm(`Xoá lá số "${hs.hoTen || ngayDl(hs)}" khỏi sổ trên máy này?`)) setDs(xoaKhoiSo(localStorage, hs.id));
  };

  const xuat = () => {
    const blob = new Blob([JSON.stringify({ loai: 'so-la-so-tu-vi', phienBan: 1, hoSo: ds.map(({ id: _id, taoLuc: _t, ...hs }) => hs) }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'so-la-so-tu-vi.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  const nhap = async (f: File) => {
    try {
      const j = JSON.parse(await f.text());
      const mang: unknown[] = Array.isArray(j?.hoSo) ? j.hoSo : [];
      let them = 0;
      for (const x of mang) {
        // đi qua mã hoá/giải mã để chỉ nhận trường hợp lệ
        const hs = x && typeof x === 'object' ? giaiMaHoSo(maHoaHoSo(x as never)) : null;
        if (!hs) continue;
        const truoc = docSo(localStorage).length;
        if (luuVaoSo(localStorage, hs).length > truoc) them++;
      }
      setDs(docSo(localStorage));
      setBao(mang.length ? `Đã thêm ${them} lá số (bỏ qua ${mang.length - them} trùng hoặc lỗi).` : 'Tệp không có lá số nào.');
    } catch {
      setBao('Tệp không đúng định dạng sổ lá số.');
    }
  };

  return (
    <section className="the">
      <h1>Sổ lá số</h1>
      <p className="phu">Lưu trên trình duyệt của máy này, không gửi lên máy chủ. Xoá dữ liệu trình duyệt sẽ mất sổ: hãy xuất tệp để giữ.</p>
      <div className="nhom-nut">
        <button type="button" className="nut-phu" onClick={xuat} disabled={!ds.length}>Xuất tệp</button>
        <button type="button" className="nut-phu" onClick={() => tep.current?.click()}>Nhập tệp</button>
        <input ref={tep} type="file" accept="application/json,.json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) nhap(f); e.target.value = ''; }} />
      </div>
      {bao && <p className="thong-bao" role="status">{bao}</p>}
      {ds.length === 0 ? (
        <div className="trong">
          <p>Sổ còn trống.</p>
          <p>Lập một lá số rồi bấm <b>Lưu vào sổ</b> để xem lại nhanh lần sau.</p>
          <a className="nut-chinh" href="/">Lập lá số</a>
        </div>
      ) : (
        <ul className="ds-so">
          {ds.map((hs) => (
            <li key={hs.id}>
              <a href={`/la-so#${maHoaHoSo(hs)}`} className="mo-so">
                <b>{hs.hoTen || 'Không tên'}</b>
                <span>{ngayDl(hs)}</span>
                <small>{moTa(hs)}</small>
              </a>
              <button type="button" className="nut-xoa" onClick={() => xoa(hs)} aria-label={`Xoá ${hs.hoTen || 'lá số'}`}>Xoá</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
