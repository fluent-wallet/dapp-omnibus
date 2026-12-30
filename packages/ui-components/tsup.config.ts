import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/*.ts', 'src/*/index.tsx'],
  clean: true,
  format: 'esm',
  external: ['react', 'react-dom'],
  esbuildOptions(options) {
    // Preserve "use client" boundaries in JS only. The declaration bundler needs to resolve each component's own types.
    options.external = [...(options.external ?? []), '*/index.js'];
  },
});
