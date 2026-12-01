export interface StoreXRayColors {
  bg?: string;
  card?: string;
  cardLine?: string;
  muted?: string;
  text?: string;
  sub?: string;
  accent?: string;
  good?: string;
  warn?: string;
  bad?: string;
  grid?: string;
}

export interface StoreXRayOptions {
  colors?: StoreXRayColors;
  font?: string;
  onDiscover?: (count: number, kinds: string[]) => void;
}

export function createStoreXRay(
  canvas: HTMLCanvasElement,
  opts?: StoreXRayOptions
): () => void;
