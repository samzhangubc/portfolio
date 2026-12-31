import type { ImageMetadata } from 'astro';

const images = import.meta.glob<ImageMetadata>('../assets/project-images/*.{jpg,png,webp}', {
  eager: true, import: 'default',
});

// Keep every srcset width descriptor within the original image's dimensions.
export function widthsFor(src: ImageMetadata, candidates: number[]) {
  return [...new Set(candidates.map(width => Math.min(width, src.width)))];
}

export function asset(file: string): ImageMetadata {
  const image = images['../assets/project-images/' + file];
  if (!image) throw new Error('Missing project image: ' + file);
  return image;
}
