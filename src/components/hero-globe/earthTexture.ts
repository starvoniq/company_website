import * as THREE from 'three';

export const EARTH_TEXTURE_URL = '/images/earth-daymap.jpg';

export function loadEarthTexture(
  onLoad: (texture: THREE.Texture) => void,
  onError: (error: unknown) => void,
): THREE.Texture {
  const texture = new THREE.TextureLoader().load(
    EARTH_TEXTURE_URL,
    onLoad,
    undefined,
    onError,
  );
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
