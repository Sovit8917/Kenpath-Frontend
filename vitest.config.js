import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.js';

export default mergeConfig(
  viteConfig,
  defineConfig({ test: { env: { VITE_API_BASE_URL: 'http://localhost:5000/api' } } }),
);
