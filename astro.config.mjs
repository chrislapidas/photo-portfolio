import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'url';
import { join } from 'path';

function photoSyncIntegration() {
  return {
    name: 'photo-sync',
    hooks: {
      'astro:server:setup': ({ server, logger }) => {
        const root = fileURLToPath(new URL('.', import.meta.url));
        const photosDir = join(root, 'public', 'photos');

        server.watcher.add(join(photosDir, '**', '*.jpg'));

        let timer = null;
        const sync = () => {
          clearTimeout(timer);
          timer = setTimeout(async () => {
            try {
              const { syncPhotos } = await import('./scripts/sync-photos.mjs');
              const count = await syncPhotos();
              logger.info(`photo-sync: ${count} photos synced`);
            } catch (e) {
              logger.error(`photo-sync: ${e.message}`);
            }
          }, 300);
        };

        server.watcher.on('add',    path => { if (path.endsWith('.jpg')) sync(); });
        server.watcher.on('unlink', path => { if (path.endsWith('.jpg')) sync(); });
      },
    },
  };
}

export default defineConfig({
  integrations: [photoSyncIntegration()],
  image: {
    service: { entrypoint: 'astro/assets/services/sharp' }
  }
});
