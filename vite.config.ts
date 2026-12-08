import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // 这里进行配置别名
  resolve: {
    alias: {
      '@': path.resolve('./src'),
      '#': path.resolve('./types'),
    },
  },
  //增加scss相关配置
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: '@use "@/assets/styles/index.scss" as *;',
      },
    },
  },
});
