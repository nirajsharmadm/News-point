import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
export default defineConfig({ output:'server', adapter:cloudflare({imageService:'compile',inspectorPort:false}), devToolbar:{enabled:false} });
