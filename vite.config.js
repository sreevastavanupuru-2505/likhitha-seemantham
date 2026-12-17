import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project-site path. Keep the repository name as "seemantham".
export default defineConfig({
  plugins: [react()],
  base: '/likhitha-seemantham/',
});
