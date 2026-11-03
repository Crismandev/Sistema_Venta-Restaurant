export interface ImageVariant {
  src: string;
  w: number;
}

export interface PictureSet {
  avif: ImageVariant[];
  webp: ImageVariant[];
  width: number;
  height: number;
}

export interface ImageManifest {
  dishes: Record<string, PictureSet>;
  hero: PictureSet;
  og: { src: string; width: number; height: number };
}

export function srcset(variants: ImageVariant[]): string {
  return variants.map((variant) => `${variant.src} ${variant.w}w`).join(', ');
}
