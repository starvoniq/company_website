import * as THREE from 'three';
import type { ProjectItem, TechnologyDomain } from '../../types';

const TEXT_TEXTURE_SCALE = 3;
const SITE_FONT = '"DM Sans", system-ui, sans-serif';

export interface InteractiveNode {
  object: THREE.Mesh;
  group: THREE.Group;
  kind: 'domain' | 'project';
  id: string;
  material: THREE.MeshStandardMaterial;
  outline: THREE.LineLoop;
  label: THREE.Sprite;
  icon: THREE.Sprite | null;
}

function createHexGeometry(radius: number): THREE.ShapeGeometry {
  const shape = new THREE.Shape();
  for (let index = 0; index < 6; index += 1) {
    const angle = (index / 6) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (index === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  return new THREE.ShapeGeometry(shape);
}

function wrapLabel(label: string, maxLength: number): string[] {
  const words = label.split(/\s+/);
  const lines: string[] = [];
  let line = '';

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxLength && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }

  if (line) lines.push(line);
  return lines;
}

function wrapProjectLabel(label: string, maxLength: number): string[] {
  const words = label.replace(/([a-z])([A-Z])/g, '$1 $2').split(/\s+/);
  const lines: string[] = [];
  let line = '';

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxLength && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }

  if (line) lines.push(line);
  return lines;
}

function makeSprite(canvas: HTMLCanvasElement, width: number, height: number): THREE.Sprite {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
    }),
  );
  sprite.scale.set(width, height, 1);
  return sprite;
}

function createDomainIcon(id: TechnologyDomain['id']): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Unable to create the domain icon texture.');

  context.strokeStyle = '#2563EB';
  context.fillStyle = '#2563EB';
  context.lineWidth = 8;
  context.lineCap = 'round';
  context.lineJoin = 'round';

  switch (id) {
    case 'software-engineering':
      context.font = '700 46px Arial, sans-serif';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillText('</>', 64, 64);
      break;
    case 'artificial-intelligence':
      context.beginPath();
      context.moveTo(64, 34);
      context.lineTo(39, 73);
      context.lineTo(88, 73);
      context.lineTo(64, 34);
      context.stroke();
      for (const [x, y] of [[64, 28], [35, 78], [93, 78], [64, 99]] as const) {
        context.beginPath();
        context.arc(x, y, 10, 0, Math.PI * 2);
        context.fill();
      }
      break;
    case 'iot-connected-systems':
      context.beginPath();
      context.arc(64, 76, 17, Math.PI, 0);
      context.stroke();
      context.beginPath();
      context.arc(64, 76, 37, Math.PI, 0);
      context.stroke();
      context.beginPath();
      context.arc(64, 76, 56, Math.PI, 0);
      context.stroke();
      context.beginPath();
      context.arc(64, 92, 6, 0, Math.PI * 2);
      context.fill();
      break;
    case 'cybersecurity':
      context.beginPath();
      context.moveTo(64, 20);
      context.lineTo(99, 34);
      context.lineTo(93, 73);
      context.quadraticCurveTo(85, 94, 64, 107);
      context.quadraticCurveTo(43, 94, 35, 73);
      context.lineTo(29, 34);
      context.closePath();
      context.stroke();
      context.beginPath();
      context.moveTo(48, 63);
      context.lineTo(60, 75);
      context.lineTo(82, 50);
      context.stroke();
      break;
    case 'data-engineering-analytics':
      for (const [y, width] of [[34, 54], [60, 72], [86, 42]] as const) {
        context.beginPath();
        context.roundRect(64 - width / 2, y - 7, width, 14, 7);
        context.fill();
      }
      break;
  }

  const icon = makeSprite(canvas, 0.52, 0.52);
  icon.position.z = 0.06;
  return icon;
}

function createCaption(label: string): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 576 * TEXT_TEXTURE_SCALE;
  canvas.height = 192 * TEXT_TEXTURE_SCALE;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Unable to create the domain caption texture.');
  context.scale(TEXT_TEXTURE_SCALE, TEXT_TEXTURE_SCALE);

  const lines = wrapLabel(label, 14);
  context.fillStyle = '#0B1F4D';
  context.font = `700 ${lines.length > 2 ? 46 : lines.length === 2 ? 56 : 68}px ${SITE_FONT}`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  const lineHeight = 58;
  const firstLineY =
    canvas.height / TEXT_TEXTURE_SCALE / 2 - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, index) => {
    context.fillText(line, 288, firstLineY + index * lineHeight, 552);
  });

  return makeSprite(canvas, 2.3, 0.78);
}

function createProjectLabel(label: string): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 384 * TEXT_TEXTURE_SCALE;
  canvas.height = 256 * TEXT_TEXTURE_SCALE;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Unable to create the project label texture.');
  context.scale(TEXT_TEXTURE_SCALE, TEXT_TEXTURE_SCALE);

  const lines = wrapProjectLabel(label, 11);
  context.fillStyle = '#0B1F4D';
  context.font = `700 ${lines.length > 2 ? 48 : 60}px ${SITE_FONT}`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  const lineHeight = 64;
  const firstLineY =
    canvas.height / TEXT_TEXTURE_SCALE / 2 - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, index) => {
    context.fillText(
      line,
      canvas.width / TEXT_TEXTURE_SCALE / 2,
      firstLineY + index * lineHeight,
      350,
    );
  });

  const labelSprite = makeSprite(canvas, 1.05, 0.78);
  labelSprite.position.z = 0.42;
  return labelSprite;
}

function createHexNode(
  kind: InteractiveNode['kind'],
  id: string,
  radius: number,
  label: THREE.Sprite,
  icon: THREE.Sprite | null,
): InteractiveNode {
  const group = new THREE.Group();
  const geometry = createHexGeometry(radius);
  const material = new THREE.MeshStandardMaterial({
    color: '#FFFFFF',
    roughness: 0.44,
    metalness: 0.08,
    emissive: '#FFFFFF',
    emissiveIntensity: 0.02,
    transparent: true,
  });
  const object = new THREE.Mesh(geometry, material);
  object.position.z = 0;
  object.userData = { kind, id };

  const outlineGeometry = new THREE.BufferGeometry();
  const outlinePositions: number[] = [];
  for (let index = 0; index < 6; index += 1) {
    const angle = (index / 6) * Math.PI * 2;
    outlinePositions.push(Math.cos(angle) * radius, Math.sin(angle) * radius, 0.025);
  }
  outlineGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(outlinePositions, 3),
  );
  const outline = new THREE.LineLoop(
    outlineGeometry,
    new THREE.LineBasicMaterial({ color: '#0B1F4D', transparent: true, opacity: 0.96 }),
  );
  group.add(object, outline, label);
  if (icon) group.add(icon);
  return { object, group, kind, id, material, outline, label, icon };
}

export function createDomainHexNode(domain: TechnologyDomain): InteractiveNode {
  const label = createCaption(domain.label);
  const isTopNode = domain.id === 'software-engineering';
  label.position.set(0, isTopNode ? 0.98 : -0.98, 0.06);
  return createHexNode(
    'domain',
    domain.id,
    0.68,
    label,
    createDomainIcon(domain.id),
  );
}

export function createProjectHexNode(project: ProjectItem): InteractiveNode {
  return createHexNode(
    'project',
    project.id,
    0.52,
    createProjectLabel(project.title),
    null,
  );
}

export function setNodeAppearance(
  node: InteractiveNode,
  state: 'default' | 'hover' | 'selected' | 'dimmed',
): void {
  const isSelected = state === 'selected';
  const isHover = state === 'hover';
  const isDimmed = state === 'dimmed';

  node.material.color.set(isSelected ? '#DBEAFE' : isHover ? '#EFF6FF' : '#FFFFFF');
  node.material.emissive.set(isSelected ? '#2563EB' : '#FFFFFF');
  node.material.emissiveIntensity = isSelected ? 0.06 : isHover ? 0.03 : 0.02;
  node.material.opacity = isDimmed ? 0.58 : 1;

  const outlineMaterial = node.outline.material as THREE.LineBasicMaterial;
  outlineMaterial.color.set(isSelected || isHover ? '#2563EB' : '#0B1F4D');
  outlineMaterial.opacity = isDimmed ? 0.46 : 0.96;
  node.label.material.color.set('#FFFFFF');
  node.label.material.opacity = isDimmed ? 0.58 : 1;
  if (node.icon) {
    node.icon.material.color.set('#FFFFFF');
    node.icon.material.opacity = isDimmed ? 0.58 : 1;
  }
}

export function disposeNode(node: InteractiveNode): void {
  node.object.geometry.dispose();
  node.material.dispose();
  node.outline.geometry.dispose();
  (node.outline.material as THREE.Material).dispose();
  (node.label.material as THREE.SpriteMaterial).map?.dispose();
  (node.label.material as THREE.Material).dispose();
  if (node.icon) {
    (node.icon.material as THREE.SpriteMaterial).map?.dispose();
    (node.icon.material as THREE.Material).dispose();
  }
}
