import { defineConfig } from 'astro/config';

export default defineConfig({
  image: {
    // Enable built-in image optimization
    service: { entrypoint: 'astro/assets/services/sharp' }
  }
});
