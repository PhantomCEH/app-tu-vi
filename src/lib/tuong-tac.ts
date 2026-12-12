// tv-la-so-ui — phần chạy trên trình duyệt: gắn lá số vào trang, chọn cung, đổi năm xem, xuất PNG.
// Không phụ thuộc framework. Với React: gọi ganLaSo trong useEffect và trả về hàm huy() khi unmount.
import { luuNien, type LaSo } from './an-sao.ts';
import { veLaSoSvg, veDanhSachCung, veChiTietCung, CSS_LA_SO, GIAO_DIEN_SANG, type TuyChonVe } from './ve-la-so.ts';

export type TuyChonGan = TuyChonVe & {
  coThanhCu?: boolean; // thanh năm xem + nút tải ảnh (mặc định có)
  tenTep?: string; // tên tệp khi tải PNG
  khiChonCung?: (chi: number) => void;
  khiDoiNamXem?: (nam?: number) => void;
};

let daChenCss = false;
function chenCss() {
  if (daChenCss || typeof document === 'undefined') return;
  const st = document.createElement('style');
  st.textContent = CSS_LA_SO;
  document.head.appendChild(st);
  daChenCss = true;
}

/** Gắn lá số vào phần tử `el`. Trả đối tượng điều khiển. */
export function ganLaSo(el: HTMLElement, ls: LaSo, o: TuyChonGan = {}) {
  chenCss();
  const st: TuyChonVe = { ...o, chon: o.chon ?? ls.menh };
  const gd = o.giaoDien ?? GIAO_DIEN_SANG;

  el.innerHTML = `<div class="ls-khung">`
    + (o.coThanhCu === false ? '' : `<div class="ls-thanh-cu">
        <label>Năm xem (âm lịch) <input class="ls-nam" type="number" min="1900" max="2200" step="1" value="${st.namXem ?? ''}" placeholder="vd. 2026" style="width:110px"></label>
        <button class="ls-tai" type="button">Tải ảnh PNG</button>
      </div>`)
    + `<div class="ls-svg"></div><div class="ls-ben"></div><div class="ls-mobile"></div></div>`;
  const oSvg = el.querySelector<HTMLElement>('.ls-svg')!;
  const oBen = el.querySelector<HTMLElement>('.ls-ben')!;
  const oMobile = el.querySelector<HTMLElement>('.ls-mobile')!;

  const ve = () => {
    oSvg.innerHTML = veLaSoSvg(ls, st);
    const ln = st.namXem ? luuNien(ls, st.namXem) : undefined;
    oBen.innerHTML = veChiTietCung(ls, st.chon!, ln, gd);
    oMobile.innerHTML = veDanhSachCung(ls, st);
  };
  ve();

  const khiClick = (e: Event) => {
    const g = (e.target as Element).closest('g.cung') as SVGGElement | null;
    if (!g) return;
    st.chon = Number(g.dataset.chi);
    ve();
    o.khiChonCung?.(st.chon);
  };
  oSvg.addEventListener('click', khiClick);

  const oNam = el.querySelector<HTMLInputElement>('.ls-nam');
  const khiDoiNam = () => {
    const v = Number(oNam!.value);
    st.namXem = v >= 1900 && v <= 2200 ? v : undefined;
    ve();
    o.khiDoiNamXem?.(st.namXem);
  };
  oNam?.addEventListener('change', khiDoiNam);
  const nutTai = el.querySelector<HTMLButtonElement>('.ls-tai');
  const khiTai = () => xuatPng(oSvg.querySelector('svg')!, o.tenTep ?? 'la-so-tu-vi.png');
  nutTai?.addEventListener('click', khiTai);

  return {
    datNamXem(nam?: number) { st.namXem = nam; if (oNam) oNam.value = nam ? String(nam) : ''; ve(); },
    chonCung(chi: number) { st.chon = chi; ve(); },
    capNhat(laSoMoi: LaSo) { ls = laSoMoi; st.chon = laSoMoi.menh; ve(); },
    huy() {
      oSvg.removeEventListener('click', khiClick);
      oNam?.removeEventListener('change', khiDoiNam);
      nutTai?.removeEventListener('click', khiTai);
      el.innerHTML = '';
    },
  };
}

/** Chuyển SVG thành PNG và tải về (không cần thư viện). `heSo` 2 = ảnh 2000×2000. */
export async function xuatPng(svg: SVGSVGElement, tenTep = 'la-so-tu-vi.png', heSo = 2): Promise<Blob> {
  const ma = new XMLSerializer().serializeToString(svg);
  const url = URL.createObjectURL(new Blob([ma], { type: 'image/svg+xml;charset=utf-8' }));
  try {
    const img = new Image();
    await new Promise<void>((ok, loi) => { img.onload = () => ok(); img.onerror = () => loi(new Error('Không dựng được ảnh từ SVG')); img.src = url; });
    const vb = svg.viewBox.baseVal;
    const cv = document.createElement('canvas');
    cv.width = vb.width * heSo;
    cv.height = vb.height * heSo;
    cv.getContext('2d')!.drawImage(img, 0, 0, cv.width, cv.height);
    const blob: Blob = await new Promise((ok, loi) => cv.toBlob((b) => (b ? ok(b) : loi(new Error('toBlob lỗi'))), 'image/png'));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = tenTep;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}
