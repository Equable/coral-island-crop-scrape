import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: 'src/index.ts',
  format: 'esm',
  // Runs in Node and browsers, and names the output .js/.d.ts rather than .mjs/.d.mts
  platform: 'neutral',
  target: 'es6',
  dts: true,
  sourcemap: true,
});
