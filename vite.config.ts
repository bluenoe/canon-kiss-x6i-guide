import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base tương đối để có thể đặt bản build ở bất kỳ thư mục con nào (GitHub Pages, hosting tĩnh...)
export default defineConfig({
  base: './',
  plugins: [react()],
})
