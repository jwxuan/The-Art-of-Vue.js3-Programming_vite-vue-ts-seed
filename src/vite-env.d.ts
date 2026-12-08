// src/vite-env.d.ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BASE_URL: string;
  // 在这里继续添加你的 VITE_ 开头变量
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
