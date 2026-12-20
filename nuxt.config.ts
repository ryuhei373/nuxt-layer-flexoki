import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

// Layer の nuxt.config 内の相対パスは利用側プロジェクト基準で解決されるため、
// 自ディレクトリ基準の完全パスに解決してから渡す
const currentDir = dirname(fileURLToPath(import.meta.url));

export default defineNuxtConfig({
  $meta: {
    name: 'flexoki',
  },
  css: [
    // palette.css（@theme）はここに置いても Tailwind パイプラインを通らないため、
    // 利用側のルート CSS で @import してもらう。プレーン CSS のみ登録する
    join(currentDir, './app/assets/css/nuxt-ui.css'),
  ],
  vite: {
    build: {
      // nuxt-ui.css は :root で light-dark() を使う。既定のターゲットでは、Vite 8 の CSS の minify（lightningcss）が
      // light-dark() を補助変数（--lightningcss-light / --lightningcss-dark）を使う形に変換する。
      // 補助変数は Nuxt UI が color-scheme を宣言する body にしか定義されないため、:root の色の変数が無効な値になる。
      // light-dark() を解釈できるブラウザを対象にして、変換させない
      cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5'],
    },
  },
});
