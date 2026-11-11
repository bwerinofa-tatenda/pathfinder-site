import { defineConfig } from 'vite';

// The studio is its own small Vite app. It imports the terrain engine from ../src/visuals, so the
// art it photographs is drawn by the same code the site ships.
export default defineConfig({
  server: { port: 8750, host: '127.0.0.1', strictPort: true, fs: { allow: ['..'] } },
});
