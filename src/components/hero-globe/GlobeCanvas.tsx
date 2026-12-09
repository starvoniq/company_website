import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { ProjectItem, TechnologyDomain, TechnologyDomainId } from '../../types';
import {
  createDomainHexNode,
  createProjectHexNode,
  disposeNode,
  setNodeAppearance,
  type InteractiveNode,
} from './DomainHexNode';
import { EARTH_TEXTURE_URL, loadEarthTexture } from './earthTexture';

interface GlobeCanvasProps {
  domains: TechnologyDomain[];
  projects: ProjectItem[];
  selectedDomainId: TechnologyDomainId | null;
  highlightedDomainId: TechnologyDomainId | null;
  reducedMotion: boolean;
  onSelectDomain: (domainId: TechnologyDomainId | null) => void;
  onSelectProject: (project: ProjectItem) => void;
  onStatusChange: (status: string) => void;
  onInteraction: () => void;
}

interface ProjectNode {
  node: InteractiveNode;
  project: ProjectItem;
  connection: THREE.Line;
}

interface GlobeNetwork {
  group: THREE.Group;
  paths: THREE.CatmullRomCurve3[];
  pulse: THREE.Mesh;
  dispose: () => void;
}

const EARTH_RADIUS = 1.34;
const DOMAIN_RING_RADIUS = 2.15;
const VIEW_HEIGHT = 7.5;

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    if (!context) return false;
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function getDomainPosition(domain: TechnologyDomain): THREE.Vector3 {
  const angle = THREE.MathUtils.degToRad(domain.angleDeg);
  return new THREE.Vector3(
    Math.cos(angle) * DOMAIN_RING_RADIUS,
    -Math.sin(angle) * DOMAIN_RING_RADIUS,
    Math.sin(angle * 2) * 0.18,
  );
}

function createConnection(
  from: THREE.Vector3,
  to: THREE.Vector3,
  color: string,
): THREE.Line {
  const direction = to.clone().sub(from);
  const midpoint = from.clone().add(to).multiplyScalar(0.5);
  midpoint.z += 0.09;
  const curve = new THREE.QuadraticBezierCurve3(from, midpoint, to);
  const geometry = new THREE.BufferGeometry().setFromPoints(curve.getPoints(24));
  const material = new THREE.LineBasicMaterial({
    color,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const line = new THREE.Line(geometry, material);
  line.userData.direction = direction;
  return line;
}

function createGlobeNetwork(earthRadius: number): GlobeNetwork {
  const group = new THREE.Group();
  const anchors = [
    [48, -125],
    [52, -30],
    [20, 15],
    [-10, 70],
    [-35, 135],
    [-20, -65],
    [35, 115],
    [5, -5],
    [65, 70],
  ] as const;
  const baseRadius = earthRadius * 1.07;
  const anchorPoints = anchors.map(([latitude, longitude]) => {
    const lat = THREE.MathUtils.degToRad(latitude);
    const lon = THREE.MathUtils.degToRad(longitude);
    return new THREE.Vector3(
      Math.cos(lat) * Math.cos(lon),
      Math.sin(lat),
      Math.cos(lat) * Math.sin(lon),
    ).multiplyScalar(baseRadius);
  });
  const routes = [
    [0, 1], [0, 2], [0, 5], [1, 2], [1, 6], [2, 3], [2, 7],
    [3, 4], [3, 6], [4, 6], [5, 7], [6, 8], [7, 8],
  ] as const;
  const paths: THREE.CatmullRomCurve3[] = [];
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const lineMaterials = [
    new THREE.MeshStandardMaterial({
      color: '#3B82F6',
      emissive: '#4AB5E8',
      emissiveIntensity: 0.35,
      roughness: 0.35,
      transparent: true,
      opacity: 0.54,
      depthWrite: false,
    }),
    new THREE.MeshStandardMaterial({
      color: '#3B82F6',
      emissive: '#3B82F6',
      emissiveIntensity: 0.24,
      roughness: 0.35,
      transparent: true,
      opacity: 0.4,
      depthWrite: false,
    }),
  ];
  materials.push(...lineMaterials);

  routes.forEach(([startIndex, endIndex], routeIndex) => {
    const start = anchorPoints[startIndex].clone().normalize();
    const end = anchorPoints[endIndex].clone().normalize();
    const angle = Math.acos(THREE.MathUtils.clamp(start.dot(end), -1, 1));
    const sinAngle = Math.sin(angle);
    const lift = 0.025 + (routeIndex % 3) * 0.018;
    const controlPoints = Array.from({ length: 13 }, (_, index) => {
      const progress = index / 12;
      const direction =
        Math.abs(sinAngle) < 1e-4
          ? start.clone().lerp(end, progress).normalize()
          : start
              .clone()
              .multiplyScalar(Math.sin((1 - progress) * angle) / sinAngle)
              .addScaledVector(
                end,
                Math.sin(progress * angle) / sinAngle,
              )
              .normalize();
      return direction.multiplyScalar(
        baseRadius + Math.sin(Math.PI * progress) * lift,
      );
    });
    const path = new THREE.CatmullRomCurve3(controlPoints, false, 'centripetal');
    const geometry = new THREE.TubeGeometry(path, 48, 0.014, 5, false);
    const line = new THREE.Mesh(geometry, lineMaterials[routeIndex % lineMaterials.length]);
    line.renderOrder = 2;
    group.add(line);
    paths.push(path);
    geometries.push(geometry);
  });

  const pointGeometry = new THREE.SphereGeometry(0.048, 8, 8);
  const pointMaterial = new THREE.MeshStandardMaterial({
    color: '#4AB5E8',
    emissive: '#4AB5E8',
    emissiveIntensity: 0.9,
    roughness: 0.3,
    metalness: 0.05,
    transparent: true,
    opacity: 0.84,
    depthWrite: false,
  });
  materials.push(pointMaterial);
  anchorPoints.forEach((point) => {
    const node = new THREE.Mesh(pointGeometry, pointMaterial);
    node.position.copy(point.clone().normalize().multiplyScalar(baseRadius + 0.012));
    node.renderOrder = 3;
    group.add(node);
  });
  geometries.push(pointGeometry);

  const pulseGeometry = new THREE.SphereGeometry(0.038, 10, 10);
  const pulseMaterial = new THREE.MeshBasicMaterial({
    color: '#D5F7FF',
    transparent: true,
    opacity: 0.92,
    depthWrite: false,
  });
  materials.push(pulseMaterial);
  const pulse = new THREE.Mesh(pulseGeometry, pulseMaterial);
  pulse.visible = false;
  pulse.renderOrder = 4;
  group.add(pulse);
  geometries.push(pulseGeometry);

  return {
    group,
    paths,
    pulse,
    dispose: () => {
      group.removeFromParent();
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
    },
  };
}

export const GlobeCanvas: React.FC<GlobeCanvasProps> = ({
  domains,
  projects,
  selectedDomainId,
  highlightedDomainId,
  reducedMotion,
  onSelectDomain,
  onSelectProject,
  onStatusChange,
  onInteraction,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(() => !isWebGLAvailable());
  const selectedDomainRef = useRef(selectedDomainId);
  const highlightedDomainRef = useRef(highlightedDomainId);
  const reducedMotionRef = useRef(reducedMotion);
  const callbacksRef = useRef({
    onSelectDomain,
    onSelectProject,
    onStatusChange,
    onInteraction,
  });
  const domainsRef = useRef(domains);
  const projectsRef = useRef(projects);

  useEffect(() => {
    selectedDomainRef.current = selectedDomainId;
    highlightedDomainRef.current = highlightedDomainId;
    reducedMotionRef.current = reducedMotion;
    callbacksRef.current = {
      onSelectDomain,
      onSelectProject,
      onStatusChange,
      onInteraction,
    };
    domainsRef.current = domains;
    projectsRef.current = projects;
  }, [
    domains,
    onSelectDomain,
    onInteraction,
    onSelectProject,
    onStatusChange,
    projects,
    reducedMotion,
    highlightedDomainId,
    selectedDomainId,
  ]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || webglFailed) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch (error) {
      console.error('Unable to initialize the interactive Earth renderer.', error);
      window.setTimeout(() => setWebglFailed(true), 0);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 50);
    camera.position.set(0, 0, 12);

    const updateSize = () => {
      const width = Math.max(container.clientWidth, 1);
      const height = Math.max(container.clientHeight, 1);
      const halfHeight = (width < 440 ? 6.8 : VIEW_HEIGHT) / 2;
      const halfWidth = halfHeight * (width / height);
      camera.left = -halfWidth;
      camera.right = halfWidth;
      camera.top = halfHeight;
      camera.bottom = -halfHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    scene.add(
      new THREE.HemisphereLight('#DDF4FF', '#071323', 1.4),
      new THREE.AmbientLight('#FFFFFF', 0.38),
    );
    const keyLight = new THREE.DirectionalLight('#FFF4D8', 2.25);
    keyLight.position.set(-3.5, 4.5, 7);
    scene.add(keyLight);
    const coolFill = new THREE.DirectionalLight('#4EBCF4', 0.9);
    coolFill.position.set(4, -2, 3);
    scene.add(coolFill);

    const earthGroup = new THREE.Group();
    earthGroup.rotation.set(0.15, -0.5, 0);
    scene.add(earthGroup);

    const earthGeometry = new THREE.SphereGeometry(EARTH_RADIUS, 72, 56);
    const earthMaterial = new THREE.MeshStandardMaterial({
      color: '#B9D2DF',
      roughness: 0.78,
      metalness: 0.04,
    });
    const earth = new THREE.Mesh(earthGeometry, earthMaterial);
    earth.userData.kind = 'earth';
    earthGroup.add(earth);

    const ringPoints = Array.from({ length: 241 }, (_, index) => {
      const angle = (index / 240) * Math.PI * 2;
      return new THREE.Vector3(
        Math.cos(angle) * DOMAIN_RING_RADIUS,
        Math.sin(angle) * DOMAIN_RING_RADIUS,
        -0.25,
      );
    });
    const domainRing = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(ringPoints),
      new THREE.LineDashedMaterial({
        color: '#2563EB',
        dashSize: 0.075,
        gapSize: 0.065,
        transparent: true,
        opacity: 0.62,
        depthWrite: false,
      }),
    );
    domainRing.computeLineDistances();
    scene.add(domainRing);

    const showFallback = () => window.setTimeout(() => setWebglFailed(true), 0);
    let texture: THREE.Texture | null = null;
    try {
      texture = loadEarthTexture(
        (loadedTexture) => {
          earthMaterial.map = loadedTexture;
          earthMaterial.color.set('#FFFFFF');
          earthMaterial.needsUpdate = true;
        },
        (error) => {
          console.error('Unable to load the local Earth texture.', error);
          showFallback();
        },
      );
    } catch (error) {
      console.error('Unable to load the local Earth texture.', error);
      showFallback();
    }

    const atmosphereGeometry = new THREE.SphereGeometry(EARTH_RADIUS * 1.035, 48, 40);
    const atmosphereMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color('#55BFF2') },
      },
      vertexShader: `
        varying vec3 vWorldNormal;
        varying vec3 vViewDirection;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          vViewDirection = normalize(cameraPosition - worldPosition.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        varying vec3 vWorldNormal;
        varying vec3 vViewDirection;
        void main() {
          float facing = max(dot(normalize(vWorldNormal), normalize(vViewDirection)), 0.0);
          float rim = pow(1.0 - facing, 3.2);
          gl_FragColor = vec4(uColor, rim * 0.28);
        }
      `,
      transparent: true,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    earthGroup.add(new THREE.Mesh(atmosphereGeometry, atmosphereMaterial));

    const globeNetwork = createGlobeNetwork(EARTH_RADIUS);
    earthGroup.add(globeNetwork.group);

    const domainNodes = new Map<TechnologyDomainId, InteractiveNode>();
    const domainConnections = new Map<TechnologyDomainId, THREE.Line>();
    const interactiveNodes: InteractiveNode[] = [];

    for (const domain of domainsRef.current) {
      const node = createDomainHexNode(domain);
      const position = getDomainPosition(domain);
      node.group.position.copy(position);
      scene.add(node.group);
      domainNodes.set(domain.id, node);
      interactiveNodes.push(node);

      const surfacePosition = position.clone().normalize().multiplyScalar(EARTH_RADIUS * 1.04);
      const connection = createConnection(surfacePosition, position, '#2563EB');
      scene.add(connection);
      domainConnections.set(domain.id, connection);
    }

    const projectNodes: ProjectNode[] = [];
    for (const domain of domainsRef.current) {
      const domainProjects = projectsRef.current.filter(
        (project) => project.domainId === domain.id,
      );
      const domainPosition = getDomainPosition(domain);
      const radial = new THREE.Vector3(domainPosition.x, domainPosition.y, 0).normalize();
      const tangent = new THREE.Vector3(-radial.y, radial.x, 0);
      const offsets =
        domainProjects.length === 4
          ? [-2.4, -1.2, 1.2, 2.4]
          : domainProjects.map((_, index) =>
              (index - (domainProjects.length - 1) / 2) * 1.2,
            );

      domainProjects.forEach((project, index) => {
        const position = radial
          .clone()
          .multiplyScalar(1.85)
          .addScaledVector(tangent, offsets[index]);
        position.z = 0.35 + index * 0.025;

        const node = createProjectHexNode(project);
        node.group.position.copy(position);
        node.group.scale.setScalar(0);
        scene.add(node.group);
        interactiveNodes.push(node);

        const connection = createConnection(domainPosition, position, '#3B82F6');
        (connection.material as THREE.LineBasicMaterial).opacity = 0;
        scene.add(connection);
        projectNodes.push({ node, project, connection });
      });
    }

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const hitTargets = [earth, ...interactiveNodes.map((node) => node.object)];
    let hoveredNode: InteractiveNode | null = null;
    let pressedNode: InteractiveNode | null = null;
    let isDragging = false;
    let didDrag = false;
    let lastPointer: THREE.Vector2 | null = null;
    let velocityX = 0;
    let velocityY = 0;
    let projectFocusIndex = -1;
    let pulsePathIndex = 5;
    let pulseProgress = 0;
    let pulseActive = false;
    let nextPulseAt = performance.now() / 1000 + 2.5;

    const raycast = (event: PointerEvent): THREE.Object3D | null => {
      const bounds = renderer.domElement.getBoundingClientRect();
      pointer.set(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        -((event.clientY - bounds.top) / bounds.height) * 2 + 1,
      );
      raycaster.setFromCamera(pointer, camera);
      return raycaster.intersectObjects(hitTargets, false)[0]?.object ?? null;
    };

    const findNode = (object: THREE.Object3D | null) =>
      interactiveNodes.find((node) => node.object === object) ?? null;

    const setHover = (node: InteractiveNode | null) => {
      if (hoveredNode === node) return;
      hoveredNode = node;
      renderer.domElement.style.cursor = node ? 'pointer' : isDragging ? 'grabbing' : 'grab';
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType !== 'touch') return;
      callbacksRef.current.onInteraction();
      container.focus({ preventScroll: true });
      const hit = raycast(event);
      pressedNode = findNode(hit);
      isDragging = !pressedNode;
      didDrag = false;
      lastPointer = new THREE.Vector2(event.clientX, event.clientY);
      velocityX = 0;
      velocityY = 0;
      renderer.domElement.setPointerCapture(event.pointerId);
      if (isDragging) renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerMove = (event: PointerEvent) => {
      callbacksRef.current.onInteraction();
      if (isDragging && lastPointer) {
        const dx = event.clientX - lastPointer.x;
        const dy = event.clientY - lastPointer.y;
        if (Math.abs(dx) + Math.abs(dy) > 2) didDrag = true;
        const sensitivity = 2 * Math.PI / Math.max(container.clientWidth, 1);
        velocityX = dx * sensitivity;
        velocityY = dy * sensitivity;
        earthGroup.rotation.y += velocityX;
        earthGroup.rotation.x = THREE.MathUtils.clamp(
          earthGroup.rotation.x + velocityY,
          -0.7,
          0.7,
        );
        lastPointer.set(event.clientX, event.clientY);
        return;
      }

      setHover(findNode(raycast(event)));
    };

    const onPointerUp = (event: PointerEvent) => {
      const hit = raycast(event);
      if (!didDrag) {
        const target = findNode(hit);
        if (target && target === pressedNode) {
          if (target.kind === 'domain') {
            const domain = domainsRef.current.find((item) => item.id === target.id);
            if (domain) {
              callbacksRef.current.onSelectDomain(
                selectedDomainRef.current === domain.id ? null : domain.id,
              );
              projectFocusIndex = -1;
            }
          } else {
            const project = projectsRef.current.find((item) => item.id === target.id);
            if (project) callbacksRef.current.onSelectProject(project);
          }
        } else if (hit === earth) {
          callbacksRef.current.onSelectDomain(null);
          projectFocusIndex = -1;
        }
      }

      if (renderer.domElement.hasPointerCapture(event.pointerId)) {
        renderer.domElement.releasePointerCapture(event.pointerId);
      }
      isDragging = false;
      lastPointer = null;
      pressedNode = null;
      setHover(findNode(hit));
      renderer.domElement.style.cursor = hoveredNode ? 'pointer' : 'grab';
    };

    const cycleDomain = (direction: number) => {
      const availableDomains = domainsRef.current;
      if (availableDomains.length === 0) return;
      const currentIndex = availableDomains.findIndex(
        (domain) => domain.id === selectedDomainRef.current,
      );
      const nextIndex =
        currentIndex < 0
          ? direction > 0
            ? 0
            : availableDomains.length - 1
          : (currentIndex + direction + availableDomains.length) % availableDomains.length;
      const next = availableDomains[nextIndex];
      projectFocusIndex = -1;
      callbacksRef.current.onSelectDomain(next.id);
      callbacksRef.current.onStatusChange(
        `${next.label} selected. Use left and right arrow keys to browse assigned projects, Enter to open one, or Escape to return to the globe.`,
      );
    };

    const onKeyDown = (event: KeyboardEvent) => {
      callbacksRef.current.onInteraction();
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        projectFocusIndex = -1;
        callbacksRef.current.onSelectDomain(null);
        callbacksRef.current.onStatusChange(
          'Globe view. Five technology domains are available. Use the up and down arrow keys to select a domain.',
        );
        return;
      }

      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault();
        cycleDomain(event.key === 'ArrowDown' ? 1 : -1);
        return;
      }

      const selectedProjects = projectsRef.current.filter(
        (project) => project.domainId === selectedDomainRef.current,
      );
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        if (selectedProjects.length === 0) return;
        event.preventDefault();
        const step = event.key === 'ArrowRight' ? 1 : -1;
        projectFocusIndex =
          projectFocusIndex < 0
            ? step > 0
              ? 0
              : selectedProjects.length - 1
            : (projectFocusIndex + step + selectedProjects.length) % selectedProjects.length;
        const focusedProject = selectedProjects[projectFocusIndex];
        callbacksRef.current.onStatusChange(
          `${focusedProject.title}. Press Enter to open the project details.`,
        );
        return;
      }

      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (projectFocusIndex >= 0 && selectedProjects[projectFocusIndex]) {
          callbacksRef.current.onSelectProject(selectedProjects[projectFocusIndex]);
        } else if (selectedDomainRef.current && selectedProjects.length > 0) {
          projectFocusIndex = 0;
          callbacksRef.current.onStatusChange(
            `${selectedProjects[0].title}. Press Enter again to open the project details.`,
          );
        } else if (selectedDomainRef.current) {
          callbacksRef.current.onSelectDomain(null);
          callbacksRef.current.onStatusChange('Globe view. Domain selection cleared.');
        } else {
          cycleDomain(1);
        }
      }
    };

    const onPointerCancel = () => {
      isDragging = false;
      lastPointer = null;
      pressedNode = null;
    };

    const canvas = renderer.domElement;
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerCancel);
    container.addEventListener('keydown', onKeyDown);

    let frameId = 0;
    let previousTime = performance.now();
    const animate = (now: number) => {
      const delta = Math.min((now - previousTime) / 1000, 0.05);
      previousTime = now;

      if (!isDragging) {
        if (!reducedMotionRef.current && Math.abs(velocityX) + Math.abs(velocityY) > 0.00015) {
          earthGroup.rotation.y += velocityX;
          earthGroup.rotation.x = THREE.MathUtils.clamp(
            earthGroup.rotation.x + velocityY,
            -0.7,
            0.7,
          );
          const damping = Math.pow(0.06, delta);
          velocityX *= damping;
          velocityY *= damping;
        } else if (!reducedMotionRef.current && !selectedDomainRef.current) {
          earthGroup.rotation.y += delta * 0.045;
        }
      }

      const currentSeconds = now / 1000;
      if (reducedMotionRef.current) {
        globeNetwork.pulse.visible = false;
        pulseActive = false;
        nextPulseAt = currentSeconds + 4;
      } else {
        if (!pulseActive && currentSeconds >= nextPulseAt) {
          pulseActive = true;
          pulseProgress = 0;
          globeNetwork.pulse.visible = true;
        }
        if (pulseActive) {
          pulseProgress += delta / 1.8;
          if (pulseProgress >= 1) {
            pulseActive = false;
            globeNetwork.pulse.visible = false;
            pulsePathIndex = (pulsePathIndex + 1) % globeNetwork.paths.length;
            nextPulseAt = currentSeconds + 4.2;
          } else {
            globeNetwork.pulse.position.copy(
              globeNetwork.paths[pulsePathIndex].getPoint(pulseProgress),
            );
          }
        }
      }

      const selectedDomain = selectedDomainRef.current;
      const activeProjectDomain = selectedDomain ?? highlightedDomainRef.current;
      const selectedProjects = projectsRef.current.filter(
        (project) => project.domainId === selectedDomain,
      );
      const selectedProjectId =
        projectFocusIndex >= 0 ? selectedProjects[projectFocusIndex]?.id : undefined;

      for (const domain of domainsRef.current) {
        const node = domainNodes.get(domain.id);
        if (!node) continue;
        const isSelected = domain.id === selectedDomain;
        const isHighlighted =
          selectedDomain === null && domain.id === highlightedDomainRef.current;
        const isDimmed = selectedDomain !== null && !isSelected;
        setNodeAppearance(
          node,
          isSelected
            ? 'selected'
            : isHighlighted
              ? 'selected'
              : hoveredNode === node
                ? 'hover'
                : isDimmed
                  ? 'dimmed'
                  : 'default',
        );
        const connection = domainConnections.get(domain.id);
        if (connection) {
          (connection.material as THREE.LineBasicMaterial).opacity = isSelected
            ? 0.88
            : isDimmed
              ? 0.18
              : 0.32;
        }
      }

      for (const projectNode of projectNodes) {
        const visible =
          activeProjectDomain !== null &&
          projectNode.project.domainId === activeProjectDomain;
        const targetScale = visible ? 1 : 0;
        const currentScale = projectNode.node.group.scale.x;
        const nextScale = reducedMotionRef.current
          ? targetScale
          : THREE.MathUtils.damp(currentScale, targetScale, 11, delta);
        projectNode.node.group.scale.setScalar(nextScale);
        const material = projectNode.connection.material as THREE.LineBasicMaterial;
        material.opacity = reducedMotionRef.current
          ? visible ? 0.48 : 0
          : THREE.MathUtils.damp(material.opacity, visible ? 0.48 : 0, 11, delta);
        setNodeAppearance(
          projectNode.node,
          selectedProjectId === projectNode.project.id
            ? 'selected'
            : hoveredNode === projectNode.node
              ? 'hover'
              : 'default',
        );
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerCancel);
      container.removeEventListener('keydown', onKeyDown);

      for (const node of interactiveNodes) disposeNode(node);
      for (const connection of [...domainConnections.values(), ...projectNodes.map(({ connection }) => connection)]) {
        connection.geometry.dispose();
        (connection.material as THREE.Material).dispose();
      }
      globeNetwork.dispose();
      domainRing.geometry.dispose();
      (domainRing.material as THREE.Material).dispose();
      earthGeometry.dispose();
      earthMaterial.dispose();
      atmosphereGeometry.dispose();
      atmosphereMaterial.dispose();
      texture?.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
  }, [webglFailed]);

  if (webglFailed) {
    return (
      <div className="flex h-full w-full items-center justify-center" role="img" aria-label="Earth globe illustration">
        <img
          src={EARTH_TEXTURE_URL}
          alt="Earth, shown with natural-color geographic detail"
          className="aspect-square w-[58%] rounded-full border border-sky-300/50 object-cover shadow-[0_0_40px_rgba(74,181,232,0.2)]"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="application"
      tabIndex={0}
      aria-label="Interactive 3D Earth. Use arrow keys to select technology domains, Enter to activate, and Escape to clear selection."
      className="h-full w-full outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    />
  );
};
