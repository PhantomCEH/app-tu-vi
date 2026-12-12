import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// App thuần client: lá số tính trên trình duyệt, dữ liệu sinh nằm trong #hash (không gửi lên máy chủ).
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  build: { chunkSizeWarningLimit: 600 },
});
