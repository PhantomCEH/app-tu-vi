// Form nhập ngày giờ sinh. Xem trước ngay (âm lịch, giờ chi, ghi chú múi giờ) rồi mở /la-so#<hồ sơ>.
import { useMemo, useState, type FormEvent } from 'react';
import { amSangDuong, thangNhuanCuaNam, soNgayThangAm, lapThongTinSinh, dinhDangAm, CHI, type CheDoGio } from '../lib/lich.ts';
import { NOI_SINH, NUOC_NGOAI, timNoiSinh } from '../lib/noi-sinh.ts';
import { giaiMaHoSo, maHoaHoSo, TUY_CHON_LA_SO_MAC_DINH, type HoSo, type TuyChonLaSo } from '../lib/ho-so.ts';
import { diToi } from '../lib/dinh-tuyen.ts';

const HO_SO_MAU: HoSo = { gioiTinh: 'nam', lich: 'duong', nam: 1990, thang: 1, ngay: 1, gio: 12, phut: 0, noiSinh: 'HN' };
const soNgayDuong = (nam: number, thang: number) => new Date(nam, thang, 0).getDate();
const day = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const p2 = (n: number) => String(n).padStart(2, '0');

type LuaChon<T extends string> = { gt: T; nhan: string; moTa?: string }[];
const CHE_DO_GIO: LuaChon<CheDoGio> = [
  { gt: 'mui-gio-chuan', nhan: 'Giờ chuẩn Việt Nam (khuyên dùng)', moTa: 'Tự trừ giờ mùa hè / múi giờ cũ (vd. miền Nam 1960–1975 dùng UTC+8) về UTC+7.' },
  { gt: 'mat-troi', nhan: 'Giờ mặt trời thực', moTa: 'Như trên, thêm hiệu chỉnh theo kinh độ nơi sinh và phương trình thời gian.' },
  { gt: 'dong-ho', nhan: 'Giữ nguyên giờ đồng hồ', moTa: 'Không điều chỉnh gì.' },
];
const THANG_NHUAN: LuaChon<TuyChonLaSo['thangNhuan']> = [
  { gt: 'chia-doi', nhan: 'Ngày 1–15 tháng đó, 16 trở đi tháng sau (đa số sách)' }, { gt: 'thang-hien-tai', nhan: 'Tính như tháng đó' }, { gt: 'thang-sau', nhan: 'Tính như tháng sau' },
];
const HOA_CANH: LuaChon<TuyChonLaSo['tuHoaCanh']> = [
  { gt: 'duong-vu-am-dong', nhan: 'Dương – Vũ – Âm – Đồng' }, { gt: 'duong-vu-dong-am', nhan: 'Dương – Vũ – Đồng – Âm' },
  { gt: 'duong-vu-phu-dong', nhan: 'Dương – Vũ – Phủ – Đồng' }, { gt: 'duong-vu-dong-tuong', nhan: 'Dương – Vũ – Đồng – Tướng' },
];
const HOA_NHAM: LuaChon<TuyChonLaSo['tuHoaNham']> = [{ gt: 'luong-tu-ta-vu', nhan: 'Khoa ở Tả Phù (bảng truyền thống VN)' }, { gt: 'luong-tu-phu-vu', nhan: 'Khoa ở Thiên Phủ (Toàn Thư, Trung Châu)' }];
const LUU_HA: LuaChon<TuyChonLaSo['luuHa']> = [
  { gt: 'dinh-than-canh-thin', nhan: 'Đinh Thân · Canh Thìn · Tân Mão' }, { gt: 'dinh-than-canh-mao', nhan: 'Đinh Thân · Canh Mão · Tân Thìn' },
  { gt: 'dinh-thin-canh-than', nhan: 'Đinh Thìn · Canh Thân · Tân Mão (bảng cũ)' },
];
const TIEU_HAN: LuaChon<TuyChonLaSo['tieuHan']> = [
  { gt: 'nam-thuan-nu-nghich', nhan: 'Nam đi thuận, nữ đi nghịch (phổ biến)' }, { gt: 'theo-am-duong', nhan: 'Theo âm dương như đại vận' },
];
const LUU_NGUYET: LuaChon<TuyChonLaSo['luuNguyet']> = [
  { gt: 'dau-quan', nhan: 'Tháng Giêng tại lưu Đẩu Quân (phổ biến)' }, { gt: 'tieu-han', nhan: 'Tháng Giêng tại cung tiểu hạn' },
];
const HOA_MAU: LuaChon<TuyChonLaSo['tuHoaMau']> = [{ gt: 'tham-am-bat-co', nhan: 'Khoa ở Hữu Bật' }, { gt: 'tham-am-duong-co', nhan: 'Khoa ở Thái Dương' }];

/** Kiểm tra ngày nhập; trả câu báo lỗi hoặc null. */
function loiNgay(hs: HoSo): string | null {
  if (!Number.isInteger(hs.nam) || hs.nam < 1900 || hs.nam > 2100) return 'Năm sinh trong khoảng 1900–2100.';
  if (hs.lich === 'duong') return hs.ngay > soNgayDuong(hs.nam, hs.thang) ? `Tháng ${hs.thang}/${hs.nam} chỉ có ${soNgayDuong(hs.nam, hs.thang)} ngày.` : null;
  if (hs.nhuan && thangNhuanCuaNam(hs.nam) !== hs.thang) return `Năm âm ${hs.nam} không nhuận tháng ${hs.thang}.`;
  if (!amSangDuong({ nam: hs.nam, thang: hs.thang, ngay: hs.ngay, nhuan: !!hs.nhuan })) return `Tháng ${hs.thang}${hs.nhuan ? ' nhuận' : ''} âm năm ${hs.nam} không có ngày ${hs.ngay} (tháng thiếu chỉ có 29 ngày).`;
  return null;
}

function Chon<T extends string>({ ten, ds, gt, doi }: { ten: string; ds: LuaChon<T>; gt: T; doi: (v: T) => void }) {
  return (
    <fieldset className="nhom-chon">
      <legend>{ten}</legend>
      {ds.map((x) => (
        <label key={x.gt} className="chon-mot">
          <input type="radio" checked={gt === x.gt} onChange={() => doi(x.gt)} />
          <span>{x.nhan}{x.moTa && <small>{x.moTa}</small>}</span>
        </label>
      ))}
    </fieldset>
  );
}

export default function LapLaSo() {
  // Mở từ "Sửa thông tin" (/#<hồ sơ>) thì điền sẵn
  const [hs, setHs] = useState<HoSo>(() => giaiMaHoSo(location.hash) ?? HO_SO_MAU);
  const [daGui, setDaGui] = useState(false);
  const tc: TuyChonLaSo = { ...TUY_CHON_LA_SO_MAC_DINH, ...hs.tuyChon };
  const doi = (p: Partial<HoSo>) => setHs((c) => ({ ...c, ...p }));
  const doiTc = (p: Partial<TuyChonLaSo>) => setHs((c) => ({ ...c, tuyChon: { ...c.tuyChon, ...p } }));

  const loi = loiNgay(hs);
  const thangNhuan = hs.lich === 'am' && hs.nam >= 1900 && hs.nam <= 2100 ? thangNhuanCuaNam(hs.nam) : 0;
  const soNgay = hs.lich === 'duong'
    ? soNgayDuong(hs.nam || 2000, hs.thang)
    : hs.nam >= 1900 && hs.nam <= 2100 ? soNgayThangAm({ nam: hs.nam, thang: hs.thang, nhuan: !!hs.nhuan }) : 30;
  const ns = timNoiSinh(hs.noiSinh);

  const xemTruoc = useMemo(() => {
    if (loi) return null;
    try {
      return lapThongTinSinh(
        { lich: hs.lich, nam: hs.nam, thang: hs.thang, ngay: hs.ngay, nhuan: hs.nhuan, gio: hs.gio, phut: hs.phut },
        hs.noiSinh === NUOC_NGOAI ? { cheDoGio: 'dong-ho', gioTyMuon: tc.gioTyMuon } : { cheDoGio: tc.cheDoGio, gioTyMuon: tc.gioTyMuon, mien: ns?.mien, kinhDo: ns?.kinhDo },
      );
    } catch {
      return null;
    }
  }, [hs, loi, tc.cheDoGio, tc.gioTyMuon, ns]);

  const gui = (e: FormEvent) => {
    e.preventDefault();
    setDaGui(true);
    if (loi) return;
    const sach: HoSo = { ...hs, hoTen: hs.hoTen?.trim() || undefined, nhuan: hs.lich === 'am' && hs.nhuan ? true : undefined };
    diToi(`/la-so#${maHoaHoSo(sach)}`);
  };

  return (
    <section className="the">
      <h1>Lập lá số tử vi</h1>
      <form className="form-lap" onSubmit={gui} noValidate>
        <label className="o-nhap rong">
          <span>Họ tên <small>(không bắt buộc, chỉ để ghi trên lá số)</small></span>
          <input value={hs.hoTen ?? ''} maxLength={80} autoComplete="off" onChange={(e) => doi({ hoTen: e.target.value })} placeholder="Nguyễn Văn A" />
        </label>

        <fieldset className="o-nhap">
          <legend>Giới tính</legend>
          <div className="nut-doi">
            {(['nam', 'nu'] as const).map((g) => (
              <label key={g}><input type="radio" name="gt" checked={hs.gioiTinh === g} onChange={() => doi({ gioiTinh: g })} />{g === 'nam' ? 'Nam' : 'Nữ'}</label>
            ))}
          </div>
        </fieldset>

        <fieldset className="o-nhap">
          <legend>Ngày sinh theo</legend>
          <div className="nut-doi">
            {(['duong', 'am'] as const).map((l) => (
              <label key={l}><input type="radio" name="lich" checked={hs.lich === l} onChange={() => doi({ lich: l, nhuan: undefined })} />{l === 'duong' ? 'Dương lịch' : 'Âm lịch'}</label>
            ))}
          </div>
        </fieldset>

        <fieldset className="o-nhap rong">
          <legend>Ngày sinh ({hs.lich === 'duong' ? 'dương lịch' : 'âm lịch'})</legend>
          <div className="hang-ngay">
            <label><span className="an">Ngày</span>
              <select value={hs.ngay} onChange={(e) => doi({ ngay: +e.target.value })}>
                {day(1, Math.max(soNgay, hs.ngay)).map((n) => <option key={n} value={n}>Ngày {n}</option>)}
              </select>
            </label>
            <label><span className="an">Tháng</span>
              <select value={hs.thang} onChange={(e) => doi({ thang: +e.target.value, nhuan: undefined })}>
                {day(1, 12).map((n) => <option key={n} value={n}>Tháng {n}{n === thangNhuan ? ' (có nhuận)' : ''}</option>)}
              </select>
            </label>
            <label><span className="an">Năm</span>
              <input type="number" inputMode="numeric" min={1900} max={2100} value={hs.nam || ''} onChange={(e) => doi({ nam: +e.target.value })} aria-label="Năm sinh" />
            </label>
          </div>
          {hs.lich === 'am' && thangNhuan === hs.thang && (
            <label className="chon-mot"><input type="checkbox" checked={!!hs.nhuan} onChange={(e) => doi({ nhuan: e.target.checked || undefined })} />Sinh vào tháng {hs.thang} <b>nhuận</b></label>
          )}
        </fieldset>

        <label className="o-nhap">
          <span>Giờ sinh (giờ đồng hồ)</span>
          <input type="time" required value={`${p2(hs.gio)}:${p2(hs.phut)}`}
            onChange={(e) => { const [g, p] = e.target.value.split(':').map(Number); if (!Number.isNaN(g)) doi({ gio: g, phut: p || 0 }); }} />
        </label>

        <label className="o-nhap">
          <span>Nơi sinh</span>
          <select value={hs.noiSinh} onChange={(e) => doi({ noiSinh: e.target.value })}>
            <optgroup label="Miền Bắc">{NOI_SINH.filter((n) => n.mien === 'bac').map((n) => <option key={n.ma} value={n.ma}>{n.ten}</option>)}</optgroup>
            <optgroup label="Miền Trung – Nam (nam vĩ tuyến 17)">{NOI_SINH.filter((n) => n.mien === 'nam').map((n) => <option key={n.ma} value={n.ma}>{n.ten}</option>)}</optgroup>
            <optgroup label="Khác"><option value={NUOC_NGOAI}>Nước ngoài (dùng giờ địa phương)</option></optgroup>
          </select>
          {ns?.ghiChu && <small className="goi-y">{ns.ghiChu}</small>}
        </label>

        <details className="rong nang-cao">
          <summary>Tuỳ chọn nâng cao (giờ sinh, trường phái)</summary>
          {hs.noiSinh !== NUOC_NGOAI && <Chon ten="Cách tính giờ sinh" ds={CHE_DO_GIO} gt={tc.cheDoGio} doi={(v) => doiTc({ cheDoGio: v })} />}
          <Chon ten="Sinh 23h–24h (giờ Tý muộn)" ds={[{ gt: 'ngay-sau', nhan: 'Tính sang ngày hôm sau (phổ biến)' }, { gt: 'ngay-hien-tai', nhan: 'Vẫn tính ngày hôm đó' }]} gt={tc.gioTyMuon} doi={(v) => doiTc({ gioTyMuon: v })} />
          <Chon ten="Sinh tháng nhuận" ds={THANG_NHUAN} gt={tc.thangNhuan} doi={(v) => doiTc({ thangNhuan: v })} />
          <Chon ten="Tứ Hoá năm Canh (Lộc – Quyền – Khoa – Kỵ)" ds={HOA_CANH} gt={tc.tuHoaCanh} doi={(v) => doiTc({ tuHoaCanh: v })} />
          <Chon ten="Tứ Hoá năm Nhâm" ds={HOA_NHAM} gt={tc.tuHoaNham} doi={(v) => doiTc({ tuHoaNham: v })} />
          <Chon ten="Tứ Hoá năm Mậu" ds={HOA_MAU} gt={tc.tuHoaMau} doi={(v) => doiTc({ tuHoaMau: v })} />
          <Chon ten="Sao Lưu Hà (năm Đinh, Canh, Tân)" ds={LUU_HA} gt={tc.luuHa} doi={(v) => doiTc({ luuHa: v })} />
          <Chon ten="Chiều đi của tiểu hạn" ds={TIEU_HAN} gt={tc.tieuHan} doi={(v) => doiTc({ tieuHan: v })} />
          <Chon ten="Khởi hạn tháng (lưu nguyệt)" ds={LUU_NGUYET} gt={tc.luuNguyet} doi={(v) => doiTc({ luuNguyet: v })} />
          {hs.tuyChon && <button type="button" className="nut-phu" onClick={() => doi({ tuyChon: undefined })}>Về mặc định</button>}
        </details>

        <div className="rong xem-truoc" aria-live="polite">
          {daGui && loi && <p className="loi">{loi}</p>}
          {!loi && xemTruoc && (
            <>
              <p><b>Âm lịch:</b> {dinhDangAm(xemTruoc.am)} · giờ <b>{CHI[xemTruoc.chiGio]}</b> ({xemTruoc.canChi.gio.ten})</p>
              {xemTruoc.ghiChu.length > 0 && <ul className="ghi-chu">{xemTruoc.ghiChu.map((g, i) => <li key={i}>{g}</li>)}</ul>}
            </>
          )}
          {!daGui && loi && <p className="goi-y">{loi}</p>}
        </div>

        <button type="submit" className="nut-chinh rong">Lập lá số</button>
      </form>
    </section>
  );
}
