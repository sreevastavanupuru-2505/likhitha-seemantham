import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project-site path. Keep this base path in sync with the GitHub repository name.
export default defineConfig({
  plugins: [react()],
  base: '/likhitha-seemantham/',
});
