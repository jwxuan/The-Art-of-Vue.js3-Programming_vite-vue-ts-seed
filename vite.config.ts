import vue from '@vitejs/plugin-vue';
import { defineConfig, loadEnv } from 'vite';
import type { ConfigEnv } from 'vite';
import path from 'path';
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite';
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers';
import { compression, defineAlgorithm } from 'vite-plugin-compression2';

// https://vite.dev/config/
export default ({ mode }: ConfigEnv) => {
  console.log('mode', loadEnv(mode, process.cwd()).VITE_BASE_URL);
  return defineConfig({
    plugins: [
      vue(),
      AutoImport({
        resolvers: [ElementPlusResolver()],
      }),
      Components({
        resolvers: [ElementPlusResolver()],
      }),
      {
        ...compression({
          algorithms: [defineAlgorithm('gzip', { level: 6 })],
          threshold: 1024,
          deleteOriginalAssets: false,
        }),
        apply: 'build',
      },
    ],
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
    build: {
      rollupOptions: {
        output: {
          // 核心：手动自定义分包规则
          manualChunks(id) {
            // 处理node_modules依赖
            if (id.includes('node_modules')) {
              // 拆分Vue全家桶
              if (id.includes('vue') || id.includes('@vue/')) {
                return 'vue-vendor';
              }
              // UI库单独分包（如Element Plus / NaiveUI / Arco）
              if (id.includes('element-plus')) {
                return 'element-plus';
              }
              // 工具类单独分包：axios、lodash等
              if (id.includes('axios') || id.includes('lodash')) {
                return 'utils-vendor';
              }
              // 大体积库单独分包
              if (id.includes('echarts')) {
                return 'echarts';
              }
              if (id.includes('xlsx')) {
                return 'xlsx';
              }
              // 其余第三方统一打包为vendor
              return 'vendor';
            }
            // 业务层：可按模块拆分（可选）
            // if (id.includes('src/views/admin')) return 'admin'

            // 不单独分包，交给 rollup 默认处理
            return undefined;
          },
          // 分包输出文件名模板
          chunkFileNames: 'assets/js/[name]-[hash].js',
          entryFileNames: 'assets/js/[name]-[hash].js',
          assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
        },
      },
    },
  });
};
