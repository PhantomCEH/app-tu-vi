import { useCallback, useEffect, useState } from 'react';

/** Giá trị lưu localStorage (JSON). Lỗi đọc/ghi (chế độ ẩn danh, đầy bộ nhớ) thì dùng giá trị mặc định. */
export function useLuuTru<T>(khoa: string, macDinh: T): [T, (v: T) => void] {
  const [v, setV] = useState<T>(() => {
    try {
      const s = localStorage.getItem(khoa);
      return s === null ? macDinh : (JSON.parse(s) as T);
    } catch {
      return macDinh;
    }
  });
  const dat = useCallback((moi: T) => {
    setV(moi);
    try { localStorage.setItem(khoa, JSON.stringify(moi)); } catch { /* bỏ qua */ }
  }, [khoa]);
  return [v, dat];
}

export type GiaoDien = 'sang' | 'toi';

/** Giao diện sáng/tối: theo hệ điều hành cho tới khi người dùng tự chọn; đặt data-giao-dien trên <html>. */
export function useGiaoDien(): [GiaoDien, () => void] {
  const heThong = (): GiaoDien => (matchMedia('(prefers-color-scheme: dark)').matches ? 'toi' : 'sang');
  const [chon, setChon] = useLuuTru<GiaoDien | null>('tuvi.giaoDien', null);
  const [ht, setHt] = useState<GiaoDien>(heThong);
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const nghe = () => setHt(heThong());
    mq.addEventListener('change', nghe);
    return () => mq.removeEventListener('change', nghe);
  }, []);
  const gd = chon ?? ht;
  useEffect(() => { document.documentElement.dataset.giaoDien = gd; }, [gd]);
  return [gd, () => setChon(gd === 'toi' ? 'sang' : 'toi')];
}

/** Theo dõi location.hash. */
export function useHash(): string {
  const [h, setH] = useState(location.hash);
  useEffect(() => {
    const nghe = () => setH(location.hash);
    addEventListener('hashchange', nghe);
    addEventListener('popstate', nghe);
    return () => { removeEventListener('hashchange', nghe); removeEventListener('popstate', nghe); };
  }, []);
  return h;
}
