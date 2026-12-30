import { defineConfig } from 'astro/config';
export default defineConfig({
  srcDir: './preview/src',
  publicDir: './public',
  outDir: './dist-preview',
  output: 'static',
  site: 'https://nirajsharmadm.github.io',
  base: '/News-point/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
