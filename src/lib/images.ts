import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/images/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

/** Looks up a photo by its path inside src/images/. Undefined until the file has been added. */
export const findImage = (path: string): ImageMetadata | undefined => files[`/src/images/${path}`]?.default;
