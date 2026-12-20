import { defineConfig } from 'astro/config';

export default defineConfig({
  base: '/atelier/pali-grove',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
});
