import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ALL_SIX_FACES,
  Archetype3D,
  ArtworkOrientation,
  BoxFaceId,
  FaceArtworkConfig,
  FaceArtworkMap,
  MaterialFinish,
  NormalizedBoxDimensions,
  StudioBackdrop,
  getProductFaceAspects,
  isPrintedShrinkSleeveSize,
} from '../data/mockup3d';
import {
  CALENDAR_2026_MONTHS,
  CALENDAR_TOP_ART_RATIO,
  drawCanvasCalendar2026Month,
} from '../utils/calendar2026';

export type CameraPreset =
  | 'hero'
  | 'front'
  | 'back'
  | 'left'
  | 'right'
  | 'top'
  | 'bottom';

export interface Mockup3DViewportHandle {
  capturePngDataUrl: () => string | null;
  setCameraPreset: (preset: CameraPreset) => void;
  resetCamera: () => void;
  zoomBy: (factor: number) => void;
}

interface Mockup3DViewportProps {
  archetype: Archetype3D;
  dimensions: NormalizedBoxDimensions;
  productName: string;
  sizeLabel: string;
  faceArtworks: FaceArtworkMap;
  finish: MaterialFinish;
  backdrop: StudioBackdrop;
  openAmount: number; // 0 to 1
  autoRotate: boolean;
  cameraPresetSignal?: { preset: CameraPreset; seq: number } | null;
  calendarAccentColor?: string;
  isPrecomposedCalendarFront?: boolean;
  calendarMonthPhotos?: (string | null)[];
  artworkOrientation?: ArtworkOrientation;
  sizeId?: string;
  onWebGLError?: (message: string) => void;
}

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl =
      probe.getContext('webgl2') ||
      probe.getContext('webgl') ||
      probe.getContext('experimental-webgl');
    if (!gl || !('getParameter' in gl)) {
      return true;
    }
    const webgl = gl as WebGLRenderingContext;
    const debugExt = webgl.getExtension('WEBGL_debug_renderer_info');
    const rendererStr = String(
      debugExt
        ? webgl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL)
        : webgl.getParameter(webgl.RENDERER) || '',
    );
    const isSoft = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
      rendererStr,
    );
    webgl.getExtension('WEBGL_lose_context')?.loseContext();
    return isSoft;
  } catch {
    return true;
  }
}

function getBackdropHex(backdrop: StudioBackdrop): string {
  if (backdrop === 'pure-white') return '#FFFFFF';
  if (backdrop === 'charcoal') return '#151820';
  return '#EFECE4';
}

function createRadialShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.08,
      size / 2,
      size / 2,
      size * 0.5,
    );
    grad.addColorStop(0, 'rgba(17, 19, 24, 0.34)');
    grad.addColorStop(0.55, 'rgba(17, 19, 24, 0.14)');
    grad.addColorStop(1, 'rgba(17, 19, 24, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShrinkFilmSideTextures(tintHex: string): {
  colorTex: THREE.CanvasTexture;
  bumpTex: THREE.CanvasTexture;
} {
  const size = 1024;
  const cColor = document.createElement('canvas');
  cColor.width = size;
  cColor.height = size;
  const ctx = cColor.getContext('2d');

  const cBump = document.createElement('canvas');
  cBump.width = size;
  cBump.height = size;
  const bctx = cBump.getContext('2d');

  const baseTint = new THREE.Color('#F8FAFD');
  if (tintHex && /^#[0-9a-fA-F]{6}$/.test(tintHex)) {
    const userCol = new THREE.Color(tintHex);
    baseTint.lerp(userCol, 0.12);
  }
  const hiCol = baseTint.clone().lerp(new THREE.Color('#FFFFFF'), 0.80);
  const shCol = baseTint.clone().lerp(new THREE.Color('#DCE3EC'), 0.45);

  if (ctx) {
    // Soft vertical specular & ambient cylindrical film shading
    const hGrad = ctx.createLinearGradient(0, 0, size, 0);
    hGrad.addColorStop(0, `#${shCol.getHexString()}`);
    hGrad.addColorStop(0.18, `#${baseTint.getHexString()}`);
    hGrad.addColorStop(0.36, `#${hiCol.getHexString()}`);
    hGrad.addColorStop(0.55, `#${baseTint.getHexString()}`);
    hGrad.addColorStop(0.76, `#${hiCol.getHexString()}`);
    hGrad.addColorStop(1, `#${shCol.getHexString()}`);
    ctx.fillStyle = hGrad;
    ctx.fillRect(0, 0, size, size);

    // Subtle horizontal wound film ply sheen striations
    for (let y = 0; y < size; y += 3) {
      const wave = Math.sin(y * 0.045) * 0.5 + 0.5;
      ctx.fillStyle =
        y % 6 === 0
          ? `rgba(255, 255, 255, ${(0.10 + wave * 0.14).toFixed(3)})`
          : `rgba(182, 194, 208, ${(0.03 + (1 - wave) * 0.045).toFixed(3)})`;
      ctx.fillRect(0, y, size, 1.5);
    }

    // Crisp glossy vertical studio softbox sheen ribbons
    for (const [rx, rw, alpha] of [
      [0.29, 0.085, 0.30],
      [0.44, 0.035, 0.22],
      [0.74, 0.075, 0.28],
    ]) {
      const g = ctx.createLinearGradient(size * (rx - rw), 0, size * (rx + rw), 0);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, `rgba(255,255,255,${alpha})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(size * (rx - rw), 0, size * rw * 2, size);
    }
  }

  if (bctx) {
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, size, size);
    // Subtle tension ripple waves characteristic of wound LDPE film rolls
    for (let y = 0; y < size; y += 2) {
      const v = Math.round(
        128 + Math.sin(y * 0.032) * 16 + Math.sin(y * 0.115) * 10 + Math.cos(y * 0.27) * 6,
      );
      bctx.fillStyle = `rgb(${v},${v},${v})`;
      bctx.fillRect(0, y, size, 2);
    }
    bctx.strokeStyle = 'rgba(210, 210, 210, 0.22)';
    bctx.lineWidth = 5;
    for (let i = -2; i < 8; i++) {
      bctx.beginPath();
      bctx.moveTo(0, i * 140);
      bctx.bezierCurveTo(size * 0.35, i * 140 + 28, size * 0.65, i * 140 - 24, size, i * 140 + 18);
      bctx.stroke();
    }
  }

  const colorTex = new THREE.CanvasTexture(cColor);
  colorTex.colorSpace = THREE.SRGBColorSpace;
  colorTex.wrapS = THREE.RepeatWrapping;
  colorTex.wrapT = THREE.ClampToEdgeWrapping;

  const bumpTex = new THREE.CanvasTexture(cBump);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.ClampToEdgeWrapping;

  return { colorTex, bumpTex };
}

function createShrinkFilmEndCapTexture(coreOuterRatio: number, tintHex: string): THREE.CanvasTexture {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size * 0.495;
  const innerR = outerR * coreOuterRatio;

  const baseCol = new THREE.Color('#EBF0F5');
  if (tintHex && /^#[0-9a-fA-F]{6}$/.test(tintHex)) {
    baseCol.lerp(new THREE.Color(tintHex), 0.10);
  }

  if (ctx) {
    const rad = ctx.createRadialGradient(cx, cy, innerR, cx, cy, outerR);
    rad.addColorStop(0, '#D4DCE6');
    rad.addColorStop(0.18, `#${baseCol.getHexString()}`);
    rad.addColorStop(0.58, '#F6F8FB');
    rad.addColorStop(0.92, '#E2E8F0');
    rad.addColorStop(1, '#C5CFD9');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, size, size);

    // Anisotropic coil sheen wedges across wound film layers
    for (const [ang, spread, col] of [
      [Math.PI * 0.25, 0.55, 'rgba(255,255,255,0.28)'],
      [Math.PI * 1.25, 0.55, 'rgba(255,255,255,0.28)'],
      [Math.PI * 0.75, 0.48, 'rgba(155,168,184,0.16)'],
      [Math.PI * 1.75, 0.48, 'rgba(155,168,184,0.16)'],
    ] as [number, number, string][]) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, outerR, ang - spread, ang + spread);
      ctx.closePath();
      ctx.fillStyle = col;
      ctx.fill();
      ctx.restore();
    }

    // 145 fine concentric wound polymer film ply lines
    const ringCount = 145;
    for (let i = 0; i <= ringCount; i++) {
      const f = i / ringCount;
      const r = THREE.MathUtils.lerp(innerR + 2, outerR - 1, f);
      const isMajor = i % 19 === 0;
      const isLight = i % 3 === 0;
      ctx.strokeStyle = isMajor
        ? 'rgba(120, 134, 152, 0.34)'
        : isLight
          ? 'rgba(255, 255, 255, 0.38)'
          : 'rgba(148, 163, 184, 0.22)';
      ctx.lineWidth = isMajor ? 2.2 : 1.1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createKraftCoreTextures(): {
  outerTex: THREE.CanvasTexture;
  innerTex: THREE.CanvasTexture;
  rimTex: THREE.CanvasTexture;
} {
  const mkWall = (darkInner: boolean) => {
    const s = 512;
    const c = document.createElement('canvas');
    c.width = s;
    c.height = s;
    const ctx = c.getContext('2d');
    if (ctx) {
      if (darkInner) {
        const g = ctx.createLinearGradient(0, 0, 0, s);
        g.addColorStop(0, '#6B4828');
        g.addColorStop(0.5, '#34200E');
        g.addColorStop(1, '#6B4828');
        ctx.fillStyle = g;
      } else {
        ctx.fillStyle = '#8E6239';
      }
      ctx.fillRect(0, 0, s, s);

      // Fibrous kraft paper grain
      for (let i = 0; i < 650; i++) {
        const x = (i * 73) % s;
        const y = (i * 139) % s;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(54,32,14,0.22)' : 'rgba(182,136,88,0.16)';
        ctx.fillRect(x, y, 10 + (i % 14), 1.5);
      }

      // Helical spiral-wound core ply seams
      ctx.strokeStyle = darkInner ? 'rgba(24, 14, 6, 0.55)' : 'rgba(84, 52, 24, 0.48)';
      ctx.lineWidth = 3;
      for (let k = -2; k < 6; k++) {
        ctx.beginPath();
        ctx.moveTo(0, k * 115);
        ctx.lineTo(s, k * 115 + 180);
        ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    return tex;
  };

  const rc = document.createElement('canvas');
  rc.width = 512;
  rc.height = 512;
  const rctx = rc.getContext('2d');
  if (rctx) {
    rctx.fillStyle = '#976B41';
    rctx.fillRect(0, 0, 512, 512);
    for (let r = 130; r <= 252; r += 8) {
      rctx.strokeStyle = r % 24 === 0 ? 'rgba(72,44,19,0.45)' : 'rgba(185,140,92,0.32)';
      rctx.lineWidth = 2;
      rctx.beginPath();
      rctx.arc(256, 256, r, 0, Math.PI * 2);
      rctx.stroke();
    }
  }
  const rimTex = new THREE.CanvasTexture(rc);
  rimTex.colorSpace = THREE.SRGBColorSpace;

  return {
    outerTex: mkWall(false),
    innerTex: mkWall(true),
    rimTex,
  };
}

function drawFaceCanvas(
  canvas: HTMLCanvasElement,
  faceId: BoxFaceId,
  config: FaceArtworkConfig,
  finish: MaterialFinish,
  loadedImage: HTMLImageElement | null,
  productName: string,
  sizeLabel: string,
  faceAspect = 1,
  isTrianglePennant = false,
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  const clampedAspect = Math.max(0.08, Math.min(10.0, faceAspect || 1));

  // High-quality image resampling for crisp typography and photos
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Base fill
  ctx.fillStyle = config.backgroundColor || '#FAF6EE';
  ctx.fillRect(0, 0, w, h);

  // Subtle substrate finish texture
  if (finish === 'kraft') {
    ctx.fillStyle = 'rgba(138, 96, 52, 0.08)';
    for (let i = 0; i < w; i += 8) {
      ctx.fillRect(i, 0, 1, h);
    }
    ctx.fillStyle = 'rgba(92, 60, 28, 0.07)';
    for (let y = 0; y < h; y += 16) {
      for (let x = (y % 32) / 2; x < w; x += 28) {
        ctx.fillRect(x, y, 3, 1.5);
      }
    }
  } else if (finish === 'metpet') {
    const sheen = ctx.createLinearGradient(0, 0, w, h);
    sheen.addColorStop(0, 'rgba(255, 255, 255, 0.10)');
    sheen.addColorStop(0.45, 'rgba(180, 192, 210, 0.03)');
    sheen.addColorStop(0.75, 'rgba(255, 255, 255, 0.12)');
    sheen.addColorStop(1, 'rgba(120, 130, 150, 0.05)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 0, w, h);
  }

  if (loadedImage && loadedImage.naturalWidth > 0 && loadedImage.naturalHeight > 0) {
    ctx.save();
    ctx.translate(
      w / 2 + config.offsetX * (w * 0.45),
      h / 2 + config.offsetY * (h * 0.45),
    );
    ctx.rotate((config.rotationDeg * Math.PI) / 180);

    const rotMod = ((Math.round(config.rotationDeg) % 360) + 360) % 360;
    const isQuarterTurn = rotMod === 90 || rotMod === 270;
    const rawImgAspect = loadedImage.naturalWidth / loadedImage.naturalHeight;
    const visualAspect = isQuarterTurn ? 1 / rawImgAspect : rawImgAspect;
    // Compensate for the 3D panel's physical W/H ratio so photos never stretch
    const effectiveAspect = visualAspect / clampedAspect;
    let screenNormW = 1;
    let screenNormH = 1;

    if (config.fit === 'cover') {
      if (effectiveAspect > 1) {
        screenNormH = 1;
        screenNormW = effectiveAspect;
      } else {
        screenNormW = 1;
        screenNormH = 1 / effectiveAspect;
      }
    } else {
      if (effectiveAspect > 1) {
        screenNormW = 1;
        screenNormH = 1 / effectiveAspect;
      } else {
        screenNormH = 1;
        screenNormW = effectiveAspect;
      }
    }

    screenNormW *= config.scale;
    screenNormH *= config.scale;

    const drawW = isQuarterTurn ? screenNormH * h : screenNormW * w;
    const drawH = isQuarterTurn ? screenNormW * w : screenNormH * h;

    ctx.drawImage(loadedImage, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  } else {
    // Clean structural mockup guide on empty faces so packaging looks crisp
    const isDarkBg = isHexDark(config.backgroundColor || '#FAF6EE');
    const ink = isDarkBg ? 'rgba(250, 248, 244, 0.34)' : 'rgba(17, 19, 24, 0.24)';
    const strongInk = isDarkBg
      ? 'rgba(250, 248, 244, 0.84)'
      : 'rgba(17, 19, 24, 0.78)';

    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(2, w * 0.005);
    const pad = w * 0.04;
    if (isTrianglePennant && (faceId === 'front' || faceId === 'back')) {
      ctx.beginPath();
      ctx.moveTo(pad, pad);
      ctx.lineTo(w - pad, pad);
      ctx.lineTo(w / 2, h - pad);
      ctx.closePath();
      ctx.stroke();
    } else {
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    }

    ctx.save();
    ctx.translate(w / 2, isTrianglePennant ? h * 0.28 : h / 2);
    // Keep crisp un-stretched badge typography regardless of panel aspect
    const textScaleX = clampedAspect < 1 ? 1 : 1 / Math.sqrt(clampedAspect);
    const textScaleY = clampedAspect < 1 ? Math.sqrt(clampedAspect) : 1;
    ctx.scale(textScaleX, textScaleY);

    if (faceId === 'front') {
      ctx.fillStyle = strongInk;
      ctx.textAlign = 'center';
      ctx.font = `700 ${Math.round(w * (isTrianglePennant ? 0.042 : 0.058))}px Inter, Arial, sans-serif`;
      ctx.fillText(productName.toUpperCase(), 0, -h * 0.05, isTrianglePennant ? w * 0.48 : undefined);

      ctx.fillStyle = '#D8006C';
      ctx.font = `600 ${Math.round(w * (isTrianglePennant ? 0.024 : 0.032))}px monospace`;
      ctx.fillText(sizeLabel.toUpperCase(), 0, h * 0.04, isTrianglePennant ? w * 0.44 : undefined);

      ctx.fillStyle = ink;
      ctx.font = `600 ${Math.round(w * (isTrianglePennant ? 0.021 : 0.026))}px monospace`;
      ctx.fillText('ADD PHOTO TO PREVIEW', 0, h * 0.13, isTrianglePennant ? w * 0.38 : undefined);
    } else {
      ctx.fillStyle = ink;
      ctx.textAlign = 'center';
      ctx.font = `600 ${Math.round(w * (isTrianglePennant ? 0.024 : 0.03))}px monospace`;
      ctx.fillText(faceId.toUpperCase(), 0, h * 0.01);
    }
    ctx.restore();
  }
}

function isHexDark(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = Number.parseInt(clean.slice(0, 2), 16);
  const g = Number.parseInt(clean.slice(2, 4), 16);
  const b = Number.parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.45;
}

function createMaterialForFace(
  texture: THREE.Texture,
  finish: MaterialFinish,
  doubleSide = false,
): THREE.Material {
  const side = doubleSide ? THREE.DoubleSide : THREE.FrontSide;
  if (finish === 'gloss') {
    return new THREE.MeshPhysicalMaterial({
      map: texture,
      roughness: 0.30,
      metalness: 0.02,
      clearcoat: 0.42,
      clearcoatRoughness: 0.18,
      envMapIntensity: 0.34,
      side,
    });
  }
  if (finish === 'kraft') {
    return new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.9,
      metalness: 0.0,
      envMapIntensity: 0.16,
      side,
    });
  }
  if (finish === 'metpet') {
    return new THREE.MeshPhysicalMaterial({
      map: texture,
      roughness: 0.26,
      metalness: 0.62,
      clearcoat: 0.5,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.15,
      side,
    });
  }
  return new THREE.MeshPhysicalMaterial({
    map: texture,
    roughness: 0.78,
    metalness: 0.0,
    clearcoat: 0.0,
    envMapIntensity: 0.22,
    side,
  });
}

interface AnimatedModelRefs {
  root: THREE.Group;
  applyOpenAmount: (open: number) => void;
}

function enableShadowsRecursive(obj: THREE.Object3D, cast = true, receive = true) {
  obj.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = cast;
      child.receiveShadow = receive;
    }
  });
}

function createBoardCoreMaterial(baseColor: string, finish: MaterialFinish): THREE.MeshStandardMaterial {
  if (finish === 'kraft') {
    return new THREE.MeshStandardMaterial({
      color: '#AE8052',
      roughness: 0.9,
      metalness: 0,
    });
  }
  const color = new THREE.Color(baseColor || '#FAF6EE');
  color.multiplyScalar(0.92);
  return new THREE.MeshStandardMaterial({
    color,
    roughness: finish === 'gloss' ? 0.3 : 0.72,
    metalness: finish === 'metpet' ? 0.45 : 0.02,
  });
}

function createTexturedQuad(
  w: number,
  h: number,
  mat: THREE.Material,
): THREE.Mesh {
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
}

type Vec3Tuple = [number, number, number];

function setQuadCorners(
  geom: THREE.BufferGeometry,
  bl: Vec3Tuple,
  br: Vec3Tuple,
  tl: Vec3Tuple,
  tr: Vec3Tuple,
) {
  const posAttr = geom.getAttribute('position') as THREE.BufferAttribute;
  posAttr.setXYZ(0, bl[0], bl[1], bl[2]);
  posAttr.setXYZ(1, br[0], br[1], br[2]);
  posAttr.setXYZ(2, tl[0], tl[1], tl[2]);
  posAttr.setXYZ(3, tr[0], tr[1], tr[2]);
  posAttr.needsUpdate = true;
  geom.computeVertexNormals();
  geom.computeBoundingSphere();
}

function createQuadFromCorners(
  bl: Vec3Tuple,
  br: Vec3Tuple,
  tl: Vec3Tuple,
  tr: Vec3Tuple,
  mat: THREE.Material,
  u0 = 0,
  u1 = 1,
  flipDiag = false,
): THREE.Mesh {
  const geom = new THREE.BufferGeometry();
  const positions = new Float32Array([
    bl[0], bl[1], bl[2],
    br[0], br[1], br[2],
    tl[0], tl[1], tl[2],
    tr[0], tr[1], tr[2],
  ]);
  const uvs = new Float32Array([
    u0, 0,
    u1, 0,
    u0, 1,
    u1, 1,
  ]);
  geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geom.setIndex(flipDiag ? [0, 1, 2, 1, 3, 2] : [0, 1, 3, 0, 3, 2]);
  geom.computeVertexNormals();
  return new THREE.Mesh(geom, mat);
}

const DESK_WIRO_U = Array.from({ length: 11 }, (_, i) => -0.43 + (i / 10) * 0.86);
const WALL_WIRO_U = [
  -0.445, -0.39, -0.335, -0.28, -0.225, -0.17, -0.115,
  0.115, 0.17, 0.225, 0.28, 0.335, 0.39, 0.445,
];

function drawCalendarWiroPunchOverlay(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  isWallCalendar: boolean,
) {
  ctx.save();
  if (isWallCalendar) {
    // Authentic compact half-moon center thumb-cut recess beneath the fine wire hanger hook
    const notchR = Math.max(9, Math.round(w * 0.024));
    ctx.beginPath();
    ctx.arc(w / 2, 0, notchR, 0, Math.PI);
    ctx.closePath();
    ctx.fillStyle = '#181C24';
    ctx.fill();
    ctx.lineWidth = Math.max(1.2, Math.round(w * 0.0018));
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.34)';
    ctx.stroke();
  }

  const stations = isWallCalendar ? WALL_WIRO_U : DESK_WIRO_U;
  const widthFactor = isWallCalendar ? 0.992 : 0.96;
  const holeY = Math.max(8, Math.round(h * (isWallCalendar ? 0.017 : 0.023)));
  const holeR = Math.max(2.2, Math.round(w * (isWallCalendar ? 0.0045 : 0.0072)));
  const pairOffset = Math.max(3.8, Math.round(w * (isWallCalendar ? 0.0072 : 0.0115)));

  for (const u of stations) {
    const cx = w * (0.5 + u / widthFactor);
    for (const dx of [-pairOffset, pairOffset]) {
      // Subtle paper punch bevel
      ctx.beginPath();
      ctx.arc(cx + dx, holeY + 0.5, holeR + 0.9, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
      ctx.fill();

      // Deep punched perforation aperture
      ctx.beginPath();
      ctx.arc(cx + dx, holeY, holeR, 0, Math.PI * 2);
      ctx.fillStyle = '#13161D';
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawReverseCalendarNotesCanvas(
  canvas: HTMLCanvasElement,
  accentHex: string,
  finish: MaterialFinish,
  isWallCalendar = false,
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.fillStyle = finish === 'kraft' ? '#DEC19C' : '#FAF8F4';
  ctx.fillRect(0, 0, w, h);

  const headH = Math.round(h * 0.12);
  ctx.fillStyle = accentHex;
  ctx.fillRect(0, 0, w, headH);
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 ${Math.max(12, Math.round(headH * 0.44))}px monospace`;
  ctx.fillText('2026 MONTHLY NOTES & PLANNER', w / 2, headH * 0.60);

  const padX = Math.round(w * 0.08);
  const startY = headH + Math.round(h * 0.08);
  const endY = h - Math.round(h * 0.08);
  const lines = 11;
  const step = (endY - startY) / lines;
  ctx.strokeStyle = 'rgba(17, 19, 24, 0.16)';
  ctx.lineWidth = Math.max(1, Math.round(w * 0.002));
  for (let i = 0; i <= lines; i++) {
    const ly = startY + i * step;
    ctx.beginPath();
    ctx.moveTo(padX, ly);
    ctx.lineTo(w - padX, ly);
    ctx.stroke();
  }

  drawCalendarWiroPunchOverlay(ctx, w, h, isWallCalendar);
}

function renderCalendarMonthToCanvas(
  targetCanvas: HTMLCanvasElement,
  frontCanvas: HTMLCanvasElement,
  monthIndex: number,
  accentHex: string,
  finish: MaterialFinish,
  rawFrontImage: HTMLImageElement | null,
  isPrecomposedFront: boolean,
  productName: string,
  isWallCalendar = false,
  calAspect = 1,
  artworkOrientation?: ArtworkOrientation,
) {
  const ctx = targetCanvas.getContext('2d');
  if (!ctx) return;
  const w = targetCanvas.width;
  const h = targetCanvas.height;
  const topH = Math.round(h * CALENDAR_TOP_ART_RATIO);

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = finish === 'kraft' ? '#D6B892' : '#FFFFFF';
  ctx.fillRect(0, 0, w, h);

  if (!isPrecomposedFront && rawFrontImage && rawFrontImage.naturalWidth > 0) {
    const slotPhysicalAspect = Math.max(0.25, calAspect) / CALENDAR_TOP_ART_RATIO;
    const imgAspect = rawFrontImage.naturalWidth / rawFrontImage.naturalHeight;

    ctx.fillStyle = finish === 'kraft' ? '#E4CCAB' : '#FAF8F4';
    ctx.fillRect(0, 0, w, topH);
    const topStrip = Math.max(8, Math.round(topH * 0.095));
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 0, w, topStrip);

    const padY = Math.max(8, Math.round(topH * 0.055));
    const availTop = topStrip + padY;
    const availH = Math.max(24, topH - availTop - padY);
    const isVerticalLayout = artworkOrientation === 'vertical';
    const padXNorm = isVerticalLayout ? 0.1 : 0.03;
    const availWNorm = 1 - padXNorm * 2;
    const availHNorm = availH / topH;
    const availPhysAspect = (availWNorm / availHNorm) * slotPhysicalAspect;
    const rel = imgAspect / availPhysAspect;

    // Fit full uploaded photo inside available artwork box without cropping any side
    const fitWNorm = rel > 1 ? availWNorm : availWNorm * rel;
    const fitHNorm = rel > 1 ? availHNorm / rel : availHNorm;
    const drawW = Math.max(12, Math.round(fitWNorm * w));
    const drawH = Math.max(12, Math.round(fitHNorm * topH));
    const drawX = Math.round((w - drawW) / 2);
    const drawY = Math.round(availTop + (availH - drawH) / 2);

    if (isVerticalLayout) {
      const matPadY = Math.max(5, Math.round(topH * 0.022));
      const matPadX = Math.max(
        3,
        Math.round((matPadY / Math.max(0.25, slotPhysicalAspect)) * (w / topH)),
      );
      const frameX = Math.max(2, drawX - matPadX);
      const frameY = Math.max(topStrip + 2, drawY - matPadY);
      const frameW = Math.min(w - frameX - 2, drawW + matPadX * 2);
      const frameH = Math.min(topH - frameY - 2, drawH + matPadY * 2);

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(frameX, frameY, frameW, frameH);
      ctx.drawImage(rawFrontImage, drawX, drawY, drawW, drawH);
      ctx.strokeStyle = accentHex;
      ctx.lineWidth = Math.max(2, Math.round(w * 0.0028));
      ctx.strokeRect(frameX, frameY, frameW, frameH);
    } else {
      ctx.drawImage(rawFrontImage, drawX, drawY, drawW, drawH);
    }
  } else {
    // Sample/auto-wrapped front already reserves [0..48%] cleanly for hero artwork
    const srcTopH = Math.round(frontCanvas.height * CALENDAR_TOP_ART_RATIO);
    ctx.drawImage(
      frontCanvas,
      0,
      0,
      frontCanvas.width,
      srcTopH,
      0,
      0,
      w,
      topH,
    );
  }

  drawCanvasCalendar2026Month(ctx, 0, topH, w, h - topH, monthIndex, accentHex, {
    sheetBg: finish === 'kraft' ? '#EFE0C9' : '#FFFFFF',
    footerTag: productName.toUpperCase(),
  });

  drawCalendarWiroPunchOverlay(ctx, w, h, isWallCalendar);
}

interface CalendarDeckAssets {
  canvases: HTMLCanvasElement[];
  textures: THREE.CanvasTexture[];
  materials: THREE.Material[];
  reverseCanvas: HTMLCanvasElement;
  reverseTexture: THREE.CanvasTexture;
  reverseMaterial: THREE.Material;
}

function buildPackagingModel(
  archetype: Archetype3D,
  dim: NormalizedBoxDimensions,
  faceMaterials: Record<BoxFaceId, THREE.Material>,
  baseColor: string,
  finish: MaterialFinish,
  calendarDeck?: CalendarDeckAssets | null,
  sizeId?: string,
): AnimatedModelRefs {
  const root = new THREE.Group();
  const coreMat = createBoardCoreMaterial(baseColor, finish);
  const darkEdgeMat = new THREE.MeshStandardMaterial({
    color: '#252932',
    roughness: 0.75,
    metalness: 0.06,
  });
  const innerCreamMat = new THREE.MeshStandardMaterial({
    color: finish === 'kraft' ? '#BA8B5B' : '#EAE4D8',
    roughness: 0.85,
    side: THREE.DoubleSide,
  });
  const metallicMat = new THREE.MeshStandardMaterial({
    color: '#D5D8DE',
    roughness: 0.24,
    metalness: 0.88,
  });
  const wiroMat = new THREE.MeshPhysicalMaterial({
    color: '#B2BAC8',
    roughness: 0.16,
    metalness: 0.90,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.5,
  });
  const punchMat = new THREE.MeshStandardMaterial({
    color: '#14171E',
    roughness: 0.88,
    metalness: 0.05,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: '#D4AF37',
    roughness: 0.26,
    metalness: 0.86,
  });

  const buildWiroCoilSection = (
    stationUs: number[],
    spanW: number,
    centerY: number,
    centerZ: number,
    ringR: number,
    wireTube: number,
  ) => {
    const group = new THREE.Group();
    const pairGap = wireTube * 1.48;
    const loopGeo = new THREE.TorusGeometry(ringR, wireTube, 14, 32);
    const collarGeo = new THREE.CylinderGeometry(
      wireTube * 1.15,
      wireTube * 1.15,
      pairGap * 1.9,
      10,
    );

    for (let i = 0; i < stationUs.length; i++) {
      const rx = stationUs[i] * spanW;
      for (const dx of [-pairGap, pairGap]) {
        const ring = new THREE.Mesh(loopGeo, wiroMat);
        ring.rotation.y = Math.PI / 2;
        ring.position.set(rx + dx, centerY, centerZ);
        group.add(ring);
      }
      // Subtle rear-spine bridge joining each twin pair inside the binding channel
      const pairCap = new THREE.Mesh(collarGeo, wiroMat);
      pairCap.rotation.z = Math.PI / 2;
      pairCap.position.set(rx, centerY + ringR * 0.16, centerZ - ringR * 0.86);
      group.add(pairCap);

      if (i < stationUs.length - 1) {
        const nextRx = stationUs[i + 1] * spanW;
        const startX = rx + pairGap;
        const endX = nextRx - pairGap;
        const bridgeLen = Math.max(0.005, endX - startX);
        const bridge = new THREE.Mesh(
          new THREE.CylinderGeometry(
            wireTube * 0.86,
            wireTube * 0.86,
            bridgeLen,
            10,
          ),
          wiroMat,
        );
        bridge.rotation.z = Math.PI / 2;
        bridge.position.set(
          (startX + endX) / 2,
          centerY + ringR * 0.14,
          centerZ - ringR * 0.86,
        );
        group.add(bridge);
      }
    }
    return group;
  };

  const W = dim.width;
  const H = dim.height;
  const D = dim.depth;

  let applyOpenAmount: (open: number) => void = () => {};

  if (archetype === 'monocarton') {
    const wall = Math.min(W, D) * 0.035;
    // Inner structural carton walls (front, back, left, right, bottom)
    const bottomPlate = new THREE.Mesh(new THREE.BoxGeometry(W, wall, D), coreMat);
    bottomPlate.position.y = wall / 2;
    root.add(bottomPlate);

    const fWall = new THREE.Mesh(new THREE.BoxGeometry(W, H, wall), innerCreamMat);
    fWall.position.set(0, H / 2, D / 2 - wall / 2);
    const bWall = new THREE.Mesh(new THREE.BoxGeometry(W, H, wall), innerCreamMat);
    bWall.position.set(0, H / 2, -D / 2 + wall / 2);
    const lWall = new THREE.Mesh(
      new THREE.BoxGeometry(wall, H, Math.max(0.01, D - wall * 2)),
      innerCreamMat,
    );
    lWall.position.set(-W / 2 + wall / 2, H / 2, 0);
    const rWall = new THREE.Mesh(
      new THREE.BoxGeometry(wall, H, Math.max(0.01, D - wall * 2)),
      innerCreamMat,
    );
    rWall.position.set(W / 2 - wall / 2, H / 2, 0);
    root.add(fWall, bWall, lWall, rWall);

    // Outer printed faces meeting flush edge-to-edge across all 12 seams
    const eps = 0.0015;
    const frontQuad = createTexturedQuad(W + eps * 2, H + eps, faceMaterials.front);
    frontQuad.position.set(0, H / 2, D / 2 + eps);

    const backQuad = createTexturedQuad(W + eps * 2, H + eps, faceMaterials.back);
    backQuad.rotation.y = Math.PI;
    backQuad.position.set(0, H / 2, -D / 2 - eps);

    const leftQuad = createTexturedQuad(D + eps * 2, H + eps, faceMaterials.left);
    leftQuad.rotation.y = -Math.PI / 2;
    leftQuad.position.set(-W / 2 - eps, H / 2, 0);

    const rightQuad = createTexturedQuad(D + eps * 2, H + eps, faceMaterials.right);
    rightQuad.rotation.y = Math.PI / 2;
    rightQuad.position.set(W / 2 + eps, H / 2, 0);

    const bottomQuad = createTexturedQuad(W + eps * 2, D + eps * 2, faceMaterials.bottom);
    bottomQuad.rotation.x = Math.PI / 2;
    bottomQuad.position.set(0, -eps, 0);

    root.add(frontQuad, backQuad, leftQuad, rightQuad, bottomQuad);

    // Inner dust flaps (left + right at y = H)
    const dustSize = Math.min(D * 0.48, W * 0.42);
    const dustLeftPivot = new THREE.Group();
    dustLeftPivot.position.set(-W / 2 + wall * 0.5, H - wall * 0.35, 0);
    const dustLeftMesh = new THREE.Mesh(
      new THREE.BoxGeometry(dustSize, wall * 0.65, D * 0.88),
      innerCreamMat,
    );
    dustLeftMesh.position.set(dustSize / 2, 0, 0);
    dustLeftPivot.add(dustLeftMesh);

    const dustRightPivot = new THREE.Group();
    dustRightPivot.position.set(W / 2 - wall * 0.5, H - wall * 0.35, 0);
    const dustRightMesh = new THREE.Mesh(
      new THREE.BoxGeometry(dustSize, wall * 0.65, D * 0.88),
      innerCreamMat,
    );
    dustRightMesh.position.set(-dustSize / 2, 0, 0);
    dustRightPivot.add(dustRightMesh);
    root.add(dustLeftPivot, dustRightPivot);

    // Hinged top tuck lid recessed cleanly so top printed quad sits flush at y = H + eps
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, H, -D / 2);

    const lidPanel = new THREE.Mesh(new THREE.BoxGeometry(W * 0.99, wall * 0.6, D * 0.99), coreMat);
    lidPanel.position.set(0, -wall * 0.3, D / 2);
    lidPivot.add(lidPanel);

    const topPrintQuad = createTexturedQuad(W + eps * 2, D + eps * 2, faceMaterials.top);
    topPrintQuad.rotation.x = -Math.PI / 2;
    topPrintQuad.position.set(0, eps, D / 2);
    lidPivot.add(topPrintQuad);

    const tuckTabH = Math.min(D * 0.28, H * 0.14);
    const tuckTab = new THREE.Mesh(
      new THREE.BoxGeometry(W * 0.92, tuckTabH, wall * 0.6),
      innerCreamMat,
    );
    tuckTab.position.set(0, -tuckTabH / 2 - wall * 0.3, D - wall * 0.45);
    lidPivot.add(tuckTab);

    root.add(lidPivot);

    applyOpenAmount = (open) => {
      const clamped = THREE.MathUtils.clamp(open, 0, 1);
      lidPivot.rotation.x = -clamped * 1.82;
      dustLeftPivot.rotation.z = clamped * 1.12;
      dustRightPivot.rotation.z = -clamped * 1.12;
    };
  } else if (archetype === 'rigid-box') {
    const kappa = Math.min(W, D) * 0.045;
    const baseH = H * 0.88;
    const neckH = H * 0.96;

    // Thick rigid base floor + 4 walls + inner shoulder collar
    const baseFloor = new THREE.Mesh(new THREE.BoxGeometry(W, kappa, D), coreMat);
    baseFloor.position.y = kappa / 2;
    root.add(baseFloor);

    const innerCavityMat = new THREE.MeshStandardMaterial({
      color: '#20242D',
      roughness: 0.9,
      side: THREE.DoubleSide,
    });
    const innerTray = new THREE.Mesh(
      new THREE.BoxGeometry(W - kappa * 2.2, baseH * 0.32, D - kappa * 2.2),
      innerCavityMat,
    );
    innerTray.position.y = kappa + baseH * 0.16;
    root.add(innerTray);

    // Shoulder / neck collar visible when lid lifts
    const neckFrame = new THREE.Group();
    const nFront = new THREE.Mesh(
      new THREE.BoxGeometry(W - kappa * 1.4, neckH, kappa * 0.65),
      brassMat,
    );
    nFront.position.set(0, neckH / 2, D / 2 - kappa * 0.9);
    const nBack = nFront.clone();
    nBack.position.z = -D / 2 + kappa * 0.9;
    const nLeft = new THREE.Mesh(
      new THREE.BoxGeometry(kappa * 0.65, neckH, D - kappa * 1.4),
      brassMat,
    );
    nLeft.position.set(-W / 2 + kappa * 0.9, neckH / 2, 0);
    const nRight = nLeft.clone();
    nRight.position.x = W / 2 - kappa * 0.9;
    neckFrame.add(nFront, nBack, nLeft, nRight);
    root.add(neckFrame);

    // Outer base body walls
    const baseCore = new THREE.Mesh(new THREE.BoxGeometry(W, baseH, D), coreMat);
    baseCore.position.y = baseH / 2;
    root.add(baseCore);

    const eps = 0.002;
    const makeBaseWallGeo = (bw: number, bh: number) => {
      const geo = new THREE.PlaneGeometry(bw, bh);
      const uv = geo.attributes.uv;
      const vTop = THREE.MathUtils.clamp(baseH / Math.max(0.1, H), 0.5, 1);
      for (let i = 0; i < uv.count; i++) {
        if (uv.getY(i) > 0.5) uv.setY(i, vTop);
      }
      uv.needsUpdate = true;
      return geo;
    };
    const fQuad = new THREE.Mesh(makeBaseWallGeo(W + eps * 2, baseH + eps), faceMaterials.front);
    fQuad.position.set(0, baseH / 2, D / 2 + eps);
    const bQuad = new THREE.Mesh(makeBaseWallGeo(W + eps * 2, baseH + eps), faceMaterials.back);
    bQuad.rotation.y = Math.PI;
    bQuad.position.set(0, baseH / 2, -D / 2 - eps);
    const lQuad = new THREE.Mesh(makeBaseWallGeo(D + eps * 2, baseH + eps), faceMaterials.left);
    lQuad.rotation.y = -Math.PI / 2;
    lQuad.position.set(-W / 2 - eps, baseH / 2, 0);
    const rQuad = new THREE.Mesh(makeBaseWallGeo(D + eps * 2, baseH + eps), faceMaterials.right);
    rQuad.rotation.y = Math.PI / 2;
    rQuad.position.set(W / 2 + eps, baseH / 2, 0);
    const botQuad = createTexturedQuad(W + eps * 2, D + eps * 2, faceMaterials.bottom);
    botQuad.rotation.x = Math.PI / 2;
    botQuad.position.set(0, -eps * 0.5, 0);
    root.add(fQuad, bQuad, lQuad, rQuad, botQuad);

    // Telescoping Rigid Lid Group wrapped edge-to-edge with top & skirt artwork
    const lidW = W + kappa * 0.45;
    const lidD = D + kappa * 0.45;
    const lidH = Math.max(H * 0.32, 0.12);
    const lidGroup = new THREE.Group();
    const lidClosedY = H;

    const lidCap = new THREE.Mesh(
      new THREE.BoxGeometry(lidW, kappa, lidD),
      coreMat,
    );
    lidCap.position.y = -kappa / 2;
    lidGroup.add(lidCap);

    const lidTopQuad = createTexturedQuad(lidW + eps * 2, lidD + eps * 2, faceMaterials.top);
    lidTopQuad.rotation.x = -Math.PI / 2;
    lidTopQuad.position.y = eps;
    lidGroup.add(lidTopQuad);

    const skirtF = new THREE.Mesh(
      new THREE.BoxGeometry(lidW, lidH, kappa * 0.5),
      coreMat,
    );
    skirtF.position.set(0, -lidH / 2, lidD / 2 - kappa * 0.25);
    const skirtB = skirtF.clone();
    skirtB.position.z = -lidD / 2 + kappa * 0.25;
    const skirtL = new THREE.Mesh(
      new THREE.BoxGeometry(kappa * 0.5, lidH, lidD),
      coreMat,
    );
    skirtL.position.set(-lidW / 2 + kappa * 0.25, -lidH / 2, 0);
    const skirtR = skirtL.clone();
    skirtR.position.x = lidW / 2 - kappa * 0.25;

    // Continuous outer printed skirt panels cropping the upper slice cleanly
    const makeSkirtGeo = (sw: number, sh: number) => {
      const geo = new THREE.PlaneGeometry(sw, sh);
      const uv = geo.attributes.uv;
      const vStart = Math.max(0.55, 1 - lidH / Math.max(0.1, H));
      for (let i = 0; i < uv.count; i++) {
        if (uv.getY(i) < 0.5) uv.setY(i, vStart);
      }
      uv.needsUpdate = true;
      return geo;
    };

    const skirtQuadF = new THREE.Mesh(makeSkirtGeo(lidW + eps * 2, lidH + eps), faceMaterials.front);
    skirtQuadF.position.set(0, -lidH / 2, lidD / 2 + eps);
    const skirtQuadB = new THREE.Mesh(makeSkirtGeo(lidW + eps * 2, lidH + eps), faceMaterials.back);
    skirtQuadB.rotation.y = Math.PI;
    skirtQuadB.position.set(0, -lidH / 2, -lidD / 2 - eps);
    const skirtQuadL = new THREE.Mesh(makeSkirtGeo(lidD + eps * 2, lidH + eps), faceMaterials.left);
    skirtQuadL.rotation.y = -Math.PI / 2;
    skirtQuadL.position.set(-lidW / 2 - eps, -lidH / 2, 0);
    const skirtQuadR = new THREE.Mesh(makeSkirtGeo(lidD + eps * 2, lidH + eps), faceMaterials.right);
    skirtQuadR.rotation.y = Math.PI / 2;
    skirtQuadR.position.set(lidW / 2 + eps, -lidH / 2, 0);

    lidGroup.add(
      skirtF,
      skirtB,
      skirtL,
      skirtR,
      skirtQuadF,
      skirtQuadB,
      skirtQuadL,
      skirtQuadR,
    );

    lidGroup.position.y = lidClosedY;
    root.add(lidGroup);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      lidGroup.position.y = lidClosedY + t * (H * 0.72 + 0.18);
      lidGroup.rotation.x = -t * 0.16;
      lidGroup.rotation.z = t * 0.06;
    };
  } else if (archetype === 'corrugated-box') {
    const fluteThick = Math.min(W, D) * 0.04;
    const kraftInner = new THREE.MeshStandardMaterial({
      color: '#B58453',
      roughness: 0.92,
      side: THREE.DoubleSide,
    });
    const floor = new THREE.Mesh(new THREE.BoxGeometry(W, fluteThick, D), kraftInner);
    floor.position.y = fluteThick / 2;
    root.add(floor);

    // 4 double-wall corrugated sides
    const wF = new THREE.Mesh(new THREE.BoxGeometry(W, H, fluteThick), kraftInner);
    wF.position.set(0, H / 2, D / 2 - fluteThick / 2);
    const wB = wF.clone();
    wB.position.z = -D / 2 + fluteThick / 2;
    const wL = new THREE.Mesh(
      new THREE.BoxGeometry(fluteThick, H, D - fluteThick * 2),
      kraftInner,
    );
    wL.position.set(-W / 2 + fluteThick / 2, H / 2, 0);
    const wR = wL.clone();
    wR.position.x = W / 2 - fluteThick / 2;
    root.add(wF, wB, wL, wR);

    const eps = 0.002;
    const fQuad = createTexturedQuad(W + eps * 2, H + eps, faceMaterials.front);
    fQuad.position.set(0, H / 2, D / 2 + eps);
    const bQuad = createTexturedQuad(W + eps * 2, H + eps, faceMaterials.back);
    bQuad.rotation.y = Math.PI;
    bQuad.position.set(0, H / 2, -D / 2 - eps);
    const lQuad = createTexturedQuad(D + eps * 2, H + eps, faceMaterials.left);
    lQuad.rotation.y = -Math.PI / 2;
    lQuad.position.set(-W / 2 - eps, H / 2, 0);
    const rQuad = createTexturedQuad(D + eps * 2, H + eps, faceMaterials.right);
    rQuad.rotation.y = Math.PI / 2;
    rQuad.position.set(W / 2 + eps, H / 2, 0);
    const botQuad = createTexturedQuad(W + eps * 2, D + eps * 2, faceMaterials.bottom);
    botQuad.rotation.x = Math.PI / 2;
    botQuad.position.set(0, -eps * 0.5, 0);
    root.add(fQuad, bQuad, lQuad, rQuad, botQuad);

    // Animated RSC flaps (2 minor, 2 major) with flush closed height & split top UVs
    const minorFlapW = Math.min(D * 0.48, W * 0.45);
    const leftFlapPivot = new THREE.Group();
    leftFlapPivot.position.set(-W / 2, H - fluteThick * 0.72, 0);
    const leftFlapMesh = new THREE.Mesh(
      new THREE.BoxGeometry(minorFlapW, fluteThick * 0.65, D * 0.96),
      kraftInner,
    );
    leftFlapMesh.position.set(minorFlapW / 2, 0, 0);
    leftFlapPivot.add(leftFlapMesh);

    const rightFlapPivot = new THREE.Group();
    rightFlapPivot.position.set(W / 2, H - fluteThick * 0.72, 0);
    const rightFlapMesh = new THREE.Mesh(
      new THREE.BoxGeometry(minorFlapW, fluteThick * 0.65, D * 0.96),
      kraftInner,
    );
    rightFlapMesh.position.set(-minorFlapW / 2, 0, 0);
    rightFlapPivot.add(rightFlapMesh);

    const makeHalfTopGeo = (tw: number, td: number, isFrontHalf: boolean) => {
      const geo = new THREE.PlaneGeometry(tw, td);
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) {
        const v = uv.getY(i);
        // Bottom-left / top-right mapping after x-rotation(-PI/2): back is v=1, front is v=0
        uv.setY(i, isFrontHalf ? v * 0.5 : 0.5 + v * 0.5);
      }
      uv.needsUpdate = true;
      return geo;
    };

    const majorFlapD = D / 2;
    const flapPivotY = H - fluteThick * 0.35;
    const frontFlapPivot = new THREE.Group();
    frontFlapPivot.position.set(0, flapPivotY, D / 2);
    const frontFlapMesh = new THREE.Mesh(
      new THREE.BoxGeometry(W, fluteThick * 0.7, majorFlapD),
      coreMat,
    );
    frontFlapMesh.position.set(0, 0, -majorFlapD / 2);
    const topStripF = new THREE.Mesh(
      makeHalfTopGeo(W + eps * 2, majorFlapD + eps, true),
      faceMaterials.top,
    );
    topStripF.rotation.x = -Math.PI / 2;
    topStripF.position.set(0, fluteThick * 0.35 + eps, -majorFlapD / 2);
    frontFlapPivot.add(frontFlapMesh, topStripF);

    const backFlapPivot = new THREE.Group();
    backFlapPivot.position.set(0, flapPivotY, -D / 2);
    const backFlapMesh = new THREE.Mesh(
      new THREE.BoxGeometry(W, fluteThick * 0.7, majorFlapD),
      coreMat,
    );
    backFlapMesh.position.set(0, 0, majorFlapD / 2);
    const topStripB = new THREE.Mesh(
      makeHalfTopGeo(W + eps * 2, majorFlapD + eps, false),
      faceMaterials.top,
    );
    topStripB.rotation.x = -Math.PI / 2;
    topStripB.position.set(0, fluteThick * 0.35 + eps, majorFlapD / 2);
    backFlapPivot.add(backFlapMesh, topStripB);

    root.add(leftFlapPivot, rightFlapPivot, frontFlapPivot, backFlapPivot);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      frontFlapPivot.rotation.x = t * 2.05;
      backFlapPivot.rotation.x = -t * 2.05;
      leftFlapPivot.rotation.z = t * 1.9;
      rightFlapPivot.rotation.z = -t * 1.9;
    };
  } else if (archetype === 'carry-bag') {
    const bagWall = Math.min(W, D) * 0.014;
    const cuffH = H * 0.085;
    const botW = W;
    const botD = D;
    const baseThick = bagWall * 1.45;
    const closedTopWScale = 0.51;
    const openTopWScale = 0.55;
    const closedTopDScale = 0.50;
    const openTopDScale = 0.62;
    const closedCreaseInset = Math.min(W * 0.045, D * 0.16);
    const openCreaseInset = Math.min(W * 0.015, D * 0.05);

    // Exterior bottom board facing -Y (offset cleanly below botBoardCore at y=0.001 to eliminate Z-fighting) + interior insert
    const botOuter = createQuadFromCorners(
      [-botW / 2, -0.0015, -botD / 2],
      [botW / 2, -0.0015, -botD / 2],
      [-botW / 2, -0.0015, botD / 2],
      [botW / 2, -0.0015, botD / 2],
      faceMaterials.bottom,
    );
    const botBoardCore = new THREE.Mesh(
      new THREE.BoxGeometry(botW - bagWall, baseThick, botD - bagWall),
      coreMat,
    );
    botBoardCore.position.y = baseThick * 0.5 + 0.001;
    const botInnerCard = createQuadFromCorners(
      [-botW / 2 + bagWall, baseThick + 0.002, botD / 2 - bagWall],
      [botW / 2 - bagWall, baseThick + 0.002, botD / 2 - bagWall],
      [-botW / 2 + bagWall, baseThick + 0.002, -botD / 2 + bagWall],
      [botW / 2 - bagWall, baseThick + 0.002, -botD / 2 + bagWall],
      faceMaterials.bottom,
    );
    root.add(botOuter, botBoardCore, botInnerCard);

    const outerWallSlopeScale = 1 - cuffH / H;
    const initTopHalfW = W * closedTopWScale;
    const initTopHalfD = D * closedTopDScale;
    const initCreaseX = initTopHalfW - closedCreaseInset;
    const initCuffHalfW = THREE.MathUtils.lerp(botW / 2, initTopHalfW, outerWallSlopeScale);
    const initCuffHalfD = THREE.MathUtils.lerp(botD / 2, initTopHalfD, outerWallSlopeScale);
    const initCuffCreaseX = THREE.MathUtils.lerp(botW / 2, initCreaseX, outerWallSlopeScale);

    // Standing rectangular Front & Back faces (gently tapered inward at top so the bag stays neatly closed like a normal retail carrier)
    const fOuter = createQuadFromCorners(
      [-botW / 2, 0, botD / 2],
      [botW / 2, 0, botD / 2],
      [-initTopHalfW, H, initTopHalfD],
      [initTopHalfW, H, initTopHalfD],
      faceMaterials.front,
    );
    const bOuter = createQuadFromCorners(
      [botW / 2, 0, -botD / 2],
      [-botW / 2, 0, -botD / 2],
      [initTopHalfW, H, -initTopHalfD],
      [-initTopHalfW, H, -initTopHalfD],
      faceMaterials.back,
    );

    // Welded continuous-UV V-gusset Left/Right walls tapering neatly from bottom depth D to closed top seam
    const lBackOuter = createQuadFromCorners(
      [-botW / 2, 0, -botD / 2],
      [-botW / 2, 0, 0],
      [-initTopHalfW, H, -initTopHalfD],
      [-initCreaseX, H, 0],
      faceMaterials.left,
      0,
      0.5,
      false,
    );
    const lFrontOuter = createQuadFromCorners(
      [-botW / 2, 0, 0],
      [-botW / 2, 0, botD / 2],
      [-initCreaseX, H, 0],
      [-initTopHalfW, H, initTopHalfD],
      faceMaterials.left,
      0.5,
      1,
      true,
    );

    const rFrontOuter = createQuadFromCorners(
      [botW / 2, 0, botD / 2],
      [botW / 2, 0, 0],
      [initTopHalfW, H, initTopHalfD],
      [initCreaseX, H, 0],
      faceMaterials.right,
      0,
      0.5,
      false,
    );
    const rBackOuter = createQuadFromCorners(
      [botW / 2, 0, 0],
      [botW / 2, 0, -botD / 2],
      [initCreaseX, H, 0],
      [initTopHalfW, H, -initTopHalfD],
      faceMaterials.right,
      0.5,
      1,
      true,
    );

    const inX = Math.min(bagWall * 1.4, closedCreaseInset * 0.35);
    const inZ = Math.min(bagWall * 0.48, initTopHalfD * 0.24);

    // Interior walls (cream/kraft paper liner) strictly inset inside outer wall slope
    const fInner = createQuadFromCorners(
      [botW / 2 - inX, 0, botD / 2 - inZ],
      [-botW / 2 + inX, 0, botD / 2 - inZ],
      [initCuffHalfW - inX, H - cuffH, initCuffHalfD - inZ],
      [-initCuffHalfW + inX, H - cuffH, initCuffHalfD - inZ],
      innerCreamMat,
    );
    const bInner = createQuadFromCorners(
      [-botW / 2 + inX, 0, -botD / 2 + inZ],
      [botW / 2 - inX, 0, -botD / 2 + inZ],
      [-initCuffHalfW + inX, H - cuffH, -initCuffHalfD + inZ],
      [initCuffHalfW - inX, H - cuffH, -initCuffHalfD + inZ],
      innerCreamMat,
    );
    const lInnerBack = createQuadFromCorners(
      [-botW / 2 + inX, 0, 0],
      [-botW / 2 + inX, 0, -botD / 2 + inZ],
      [-initCuffCreaseX + inX, H - cuffH, 0],
      [-initCuffHalfW + inX, H - cuffH, -initCuffHalfD + inZ],
      innerCreamMat,
      0,
      1,
      true,
    );
    const lInnerFront = createQuadFromCorners(
      [-botW / 2 + inX, 0, botD / 2 - inZ],
      [-botW / 2 + inX, 0, 0],
      [-initCuffHalfW + inX, H - cuffH, initCuffHalfD - inZ],
      [-initCuffCreaseX + inX, H - cuffH, 0],
      innerCreamMat,
      0,
      1,
      false,
    );
    const rInnerFront = createQuadFromCorners(
      [botW / 2 - inX, 0, 0],
      [botW / 2 - inX, 0, botD / 2 - inZ],
      [initCuffCreaseX - inX, H - cuffH, 0],
      [initCuffHalfW - inX, H - cuffH, initCuffHalfD - inZ],
      innerCreamMat,
      0,
      1,
      true,
    );
    const rInnerBack = createQuadFromCorners(
      [botW / 2 - inX, 0, -botD / 2 + inZ],
      [botW / 2 - inX, 0, 0],
      [initCuffHalfW - inX, H - cuffH, -initCuffHalfD + inZ],
      [initCuffCreaseX - inX, H - cuffH, 0],
      innerCreamMat,
      0,
      1,
      false,
    );

    // 4-sided reinforced Turned-In Top Cuffs (faceMaterials.top) + clean folded paper top lip (coreMat)
    const cuffF = createQuadFromCorners(
      [initCuffHalfW - inX, H - cuffH, initCuffHalfD - inZ],
      [-initCuffHalfW + inX, H - cuffH, initCuffHalfD - inZ],
      [initTopHalfW - inX, H, initTopHalfD - inZ],
      [-initTopHalfW + inX, H, initTopHalfD - inZ],
      faceMaterials.top,
    );
    const cuffB = createQuadFromCorners(
      [-initCuffHalfW + inX, H - cuffH, -initCuffHalfD + inZ],
      [initCuffHalfW - inX, H - cuffH, -initCuffHalfD + inZ],
      [-initTopHalfW + inX, H, -initTopHalfD + inZ],
      [initTopHalfW - inX, H, -initTopHalfD + inZ],
      faceMaterials.top,
    );
    const cuffLB = createQuadFromCorners(
      [-initCuffCreaseX + inX, H - cuffH, 0],
      [-initCuffHalfW + inX, H - cuffH, -initCuffHalfD + inZ],
      [-initCreaseX + inX, H, 0],
      [-initTopHalfW + inX, H, -initTopHalfD + inZ],
      faceMaterials.top,
      0,
      0.5,
      true,
    );
    const cuffLF = createQuadFromCorners(
      [-initCuffHalfW + inX, H - cuffH, initCuffHalfD - inZ],
      [-initCuffCreaseX + inX, H - cuffH, 0],
      [-initTopHalfW + inX, H, initTopHalfD - inZ],
      [-initCreaseX + inX, H, 0],
      faceMaterials.top,
      0.5,
      1,
      false,
    );
    const cuffRF = createQuadFromCorners(
      [initCuffCreaseX - inX, H - cuffH, 0],
      [initCuffHalfW - inX, H - cuffH, initCuffHalfD - inZ],
      [initCreaseX - inX, H, 0],
      [initTopHalfW - inX, H, initTopHalfD - inZ],
      faceMaterials.top,
      0,
      0.5,
      true,
    );
    const cuffRB = createQuadFromCorners(
      [initCuffHalfW - inX, H - cuffH, -initCuffHalfD + inZ],
      [initCuffCreaseX - inX, H - cuffH, 0],
      [initTopHalfW - inX, H, -initTopHalfD + inZ],
      [initCreaseX - inX, H, 0],
      faceMaterials.top,
      0.5,
      1,
      false,
    );

    // Top folded cardstock rim lips (facing +Y at y = H)
    const lipF = createQuadFromCorners(
      [-initTopHalfW + inX, H, initTopHalfD - inZ],
      [initTopHalfW - inX, H, initTopHalfD - inZ],
      [-initTopHalfW, H, initTopHalfD],
      [initTopHalfW, H, initTopHalfD],
      coreMat,
    );
    const lipB = createQuadFromCorners(
      [initTopHalfW - inX, H, -initTopHalfD + inZ],
      [-initTopHalfW + inX, H, -initTopHalfD + inZ],
      [initTopHalfW, H, -initTopHalfD],
      [-initTopHalfW, H, -initTopHalfD],
      coreMat,
    );
    const lipLB = createQuadFromCorners(
      [-initTopHalfW + inX, H, -initTopHalfD + inZ],
      [-initCreaseX + inX, H, 0],
      [-initTopHalfW, H, -initTopHalfD],
      [-initCreaseX, H, 0],
      coreMat,
    );
    const lipLF = createQuadFromCorners(
      [-initCreaseX + inX, H, 0],
      [-initTopHalfW + inX, H, initTopHalfD - inZ],
      [-initCreaseX, H, 0],
      [-initTopHalfW, H, initTopHalfD],
      coreMat,
    );
    const lipRF = createQuadFromCorners(
      [initTopHalfW - inX, H, initTopHalfD - inZ],
      [initCreaseX - inX, H, 0],
      [initTopHalfW, H, initTopHalfD],
      [initCreaseX, H, 0],
      coreMat,
    );
    const lipRB = createQuadFromCorners(
      [initCreaseX - inX, H, 0],
      [initTopHalfW - inX, H, -initTopHalfD + inZ],
      [initCreaseX, H, 0],
      [initTopHalfW, H, -initTopHalfD],
      coreMat,
    );

    root.add(
      fOuter, bOuter, lBackOuter, lFrontOuter, rFrontOuter, rBackOuter,
      fInner, bInner, lInnerBack, lInnerFront, rInnerFront, rInnerBack,
      cuffF, cuffB, cuffLB, cuffLF, cuffRF, cuffRB,
      lipF, lipB, lipLB, lipLF, lipRF, lipRB,
    );

    // Prevent paper-thin inner liners from casting shadow rectangles through outer panels
    fOuter.userData.noSelfShadow = true;
    bOuter.userData.noSelfShadow = true;
    lBackOuter.userData.noSelfShadow = true;
    lFrontOuter.userData.noSelfShadow = true;
    rFrontOuter.userData.noSelfShadow = true;
    rBackOuter.userData.noSelfShadow = true;
    for (const innerM of [
      fInner, bInner, lInnerBack, lInnerFront, rInnerFront, rInnerBack,
      cuffF, cuffB, cuffLB, cuffLF, cuffRF, cuffRB,
    ]) {
      innerM.userData.noCastShadow = true;
    }

    // Brass eyelet grommets + upright arched braided cord handles + interior cuff knots
    const cordColor = isHexDark(baseColor) ? '#E8E2D5' : '#262930';
    const handleMat = new THREE.MeshStandardMaterial({
      color: cordColor,
      roughness: 0.78,
      metalness: 0.05,
    });
    const eyeletMat = new THREE.MeshStandardMaterial({
      color: '#C79C52',
      roughness: 0.34,
      metalness: 0.76,
    });

    const handleSpanX = W * 0.21;
    const holeY = H - cuffH * 0.52;
    const holeYFrac = holeY / H;
    const cordRadius = Math.max(0.011, Math.min(0.022, W * 0.016));
    const holeWallZ = (topHalfDVal: number) =>
      THREE.MathUtils.lerp(botD / 2, topHalfDVal, holeYFrac);

    const buildCordHandleGeom = (sideSign: number, topHalfDVal: number) => {
      const zHole = holeWallZ(topHalfDVal);
      const peakY = H + Math.min(W * 0.36, H * 0.29);
      const midY = H + Math.min(W * 0.24, H * 0.19);
      const leanZ = sideSign * Math.min(0.022, D * 0.06);
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-handleSpanX, holeY, sideSign * (zHole - cordRadius * 0.6)),
        new THREE.Vector3(-handleSpanX, H + 0.02, sideSign * (topHalfDVal + 0.004)),
        new THREE.Vector3(-handleSpanX * 0.76, midY, sideSign * (topHalfDVal + 0.010) + leanZ),
        new THREE.Vector3(0, peakY, sideSign * (topHalfDVal + 0.012) + leanZ * 1.2),
        new THREE.Vector3(handleSpanX * 0.76, midY, sideSign * (topHalfDVal + 0.010) + leanZ),
        new THREE.Vector3(handleSpanX, H + 0.02, sideSign * (topHalfDVal + 0.004)),
        new THREE.Vector3(handleSpanX, holeY, sideSign * (zHole - cordRadius * 0.6)),
      ]);
      return new THREE.TubeGeometry(curve, 44, cordRadius, 10, false);
    };

    const eyeletRingGeo = new THREE.TorusGeometry(cordRadius * 1.38, cordRadius * 0.42, 10, 22);
    const knotGeo = new THREE.SphereGeometry(cordRadius * 1.45, 10, 10);

    const cordMeshes: { sideSign: number; mesh: THREE.Mesh }[] = [];
    const eyeletPairs: { sideSign: number; xSign: number; ring: THREE.Mesh; knot: THREE.Mesh }[] = [];

    for (const sideSign of [-1, 1]) {
      const cord = new THREE.Mesh(
        buildCordHandleGeom(sideSign, initTopHalfD),
        handleMat,
      );
      root.add(cord);
      cordMeshes.push({ sideSign, mesh: cord });

      const zHole = holeWallZ(initTopHalfD);
      for (const xSign of [-1, 1]) {
        const ring = new THREE.Mesh(eyeletRingGeo, eyeletMat);
        ring.position.set(xSign * handleSpanX, holeY, sideSign * (zHole + 0.002));
        const knot = new THREE.Mesh(knotGeo, handleMat);
        knot.position.set(xSign * handleSpanX, holeY, sideSign * (zHole - cordRadius * 1.65));
        root.add(ring, knot);
        eyeletPairs.push({ sideSign, xSign, ring, knot });
      }
    }

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      const topHalfW = W * THREE.MathUtils.lerp(closedTopWScale, openTopWScale, t);
      const topHalfD = D * THREE.MathUtils.lerp(closedTopDScale, openTopDScale, t);
      const creaseX = topHalfW - THREE.MathUtils.lerp(closedCreaseInset, openCreaseInset, t);
      const cuffHalfW = THREE.MathUtils.lerp(botW / 2, topHalfW, outerWallSlopeScale);
      const cuffHalfD = THREE.MathUtils.lerp(botD / 2, topHalfD, outerWallSlopeScale);
      const cuffCreaseX = THREE.MathUtils.lerp(botW / 2, creaseX, outerWallSlopeScale);
      const curInZ = Math.min(bagWall * 0.48, topHalfD * 0.24);

      setQuadCorners(fOuter.geometry, [-botW / 2, 0, botD / 2], [botW / 2, 0, botD / 2], [-topHalfW, H, topHalfD], [topHalfW, H, topHalfD]);
      setQuadCorners(bOuter.geometry, [botW / 2, 0, -botD / 2], [-botW / 2, 0, -botD / 2], [topHalfW, H, -topHalfD], [-topHalfW, H, -topHalfD]);
      setQuadCorners(lBackOuter.geometry, [-botW / 2, 0, -botD / 2], [-botW / 2, 0, 0], [-topHalfW, H, -topHalfD], [-creaseX, H, 0]);
      setQuadCorners(lFrontOuter.geometry, [-botW / 2, 0, 0], [-botW / 2, 0, botD / 2], [-creaseX, H, 0], [-topHalfW, H, topHalfD]);
      setQuadCorners(rFrontOuter.geometry, [botW / 2, 0, botD / 2], [botW / 2, 0, 0], [topHalfW, H, topHalfD], [creaseX, H, 0]);
      setQuadCorners(rBackOuter.geometry, [botW / 2, 0, 0], [botW / 2, 0, -botD / 2], [creaseX, H, 0], [topHalfW, H, -topHalfD]);

      setQuadCorners(fInner.geometry, [botW / 2 - inX, 0, botD / 2 - curInZ], [-botW / 2 + inX, 0, botD / 2 - curInZ], [cuffHalfW - inX, H - cuffH, cuffHalfD - curInZ], [-cuffHalfW + inX, H - cuffH, cuffHalfD - curInZ]);
      setQuadCorners(bInner.geometry, [-botW / 2 + inX, 0, -botD / 2 + curInZ], [botW / 2 - inX, 0, -botD / 2 + curInZ], [-cuffHalfW + inX, H - cuffH, -cuffHalfD + curInZ], [cuffHalfW - inX, H - cuffH, -cuffHalfD + curInZ]);
      setQuadCorners(lInnerBack.geometry, [-botW / 2 + inX, 0, 0], [-botW / 2 + inX, 0, -botD / 2 + curInZ], [-cuffCreaseX + inX, H - cuffH, 0], [-cuffHalfW + inX, H - cuffH, -cuffHalfD + curInZ]);
      setQuadCorners(lInnerFront.geometry, [-botW / 2 + inX, 0, botD / 2 - curInZ], [-botW / 2 + inX, 0, 0], [-cuffHalfW + inX, H - cuffH, cuffHalfD - curInZ], [-cuffCreaseX + inX, H - cuffH, 0]);
      setQuadCorners(rInnerFront.geometry, [botW / 2 - inX, 0, 0], [botW / 2 - inX, 0, botD / 2 - curInZ], [cuffCreaseX - inX, H - cuffH, 0], [cuffHalfW - inX, H - cuffH, cuffHalfD - curInZ]);
      setQuadCorners(rInnerBack.geometry, [botW / 2 - inX, 0, -botD / 2 + curInZ], [botW / 2 - inX, 0, 0], [cuffHalfW - inX, H - cuffH, -cuffHalfD + curInZ], [cuffCreaseX - inX, H - cuffH, 0]);

      setQuadCorners(cuffF.geometry, [cuffHalfW - inX, H - cuffH, cuffHalfD - curInZ], [-cuffHalfW + inX, H - cuffH, cuffHalfD - curInZ], [topHalfW - inX, H, topHalfD - curInZ], [-topHalfW + inX, H, topHalfD - curInZ]);
      setQuadCorners(cuffB.geometry, [-cuffHalfW + inX, H - cuffH, -cuffHalfD + curInZ], [cuffHalfW - inX, H - cuffH, -cuffHalfD + curInZ], [-topHalfW + inX, H, -topHalfD + curInZ], [topHalfW - inX, H, -topHalfD + curInZ]);
      setQuadCorners(cuffLB.geometry, [-cuffCreaseX + inX, H - cuffH, 0], [-cuffHalfW + inX, H - cuffH, -cuffHalfD + curInZ], [-creaseX + inX, H, 0], [-topHalfW + inX, H, -topHalfD + curInZ]);
      setQuadCorners(cuffLF.geometry, [-cuffHalfW + inX, H - cuffH, cuffHalfD - curInZ], [-cuffCreaseX + inX, H - cuffH, 0], [-topHalfW + inX, H, topHalfD - curInZ], [-creaseX + inX, H, 0]);
      setQuadCorners(cuffRF.geometry, [cuffCreaseX - inX, H - cuffH, 0], [cuffHalfW - inX, H - cuffH, cuffHalfD - curInZ], [creaseX - inX, H, 0], [topHalfW - inX, H, topHalfD - curInZ]);
      setQuadCorners(cuffRB.geometry, [cuffHalfW - inX, H - cuffH, -cuffHalfD + curInZ], [cuffCreaseX - inX, H - cuffH, 0], [topHalfW - inX, H, -topHalfD + curInZ], [creaseX - inX, H, 0]);

      setQuadCorners(lipF.geometry, [-topHalfW + inX, H, topHalfD - curInZ], [topHalfW - inX, H, topHalfD - curInZ], [-topHalfW, H, topHalfD], [topHalfW, H, topHalfD]);
      setQuadCorners(lipB.geometry, [topHalfW - inX, H, -topHalfD + curInZ], [-topHalfW + inX, H, -topHalfD + curInZ], [topHalfW, H, -topHalfD], [-topHalfW, H, -topHalfD]);
      setQuadCorners(lipLB.geometry, [-topHalfW + inX, H, -topHalfD + curInZ], [-creaseX + inX, H, 0], [-topHalfW, H, -topHalfD], [-creaseX, H, 0]);
      setQuadCorners(lipLF.geometry, [-creaseX + inX, H, 0], [-topHalfW + inX, H, topHalfD - curInZ], [-creaseX, H, 0], [-topHalfW, H, topHalfD]);
      setQuadCorners(lipRF.geometry, [topHalfW - inX, H, topHalfD - curInZ], [creaseX - inX, H, 0], [topHalfW, H, topHalfD], [creaseX, H, 0]);
      setQuadCorners(lipRB.geometry, [creaseX - inX, H, 0], [topHalfW - inX, H, -topHalfD + curInZ], [creaseX, H, 0], [topHalfW, H, -topHalfD]);

      const curZHole = holeWallZ(topHalfD);
      for (const pair of eyeletPairs) {
        pair.ring.position.set(pair.xSign * handleSpanX, holeY, pair.sideSign * (curZHole + 0.002));
        pair.knot.position.set(pair.xSign * handleSpanX, holeY, pair.sideSign * (curZHole - cordRadius * 1.65));
      }
      for (const cItem of cordMeshes) {
        cItem.mesh.geometry.dispose();
        cItem.mesh.geometry = buildCordHandleGeom(cItem.sideSign, topHalfD);
      }
    };
  } else if (archetype === 'cannister') {
    const radius = W / 2;
    const bodyH = H * 0.88;
    const lidH = H * 0.18;

    // Inner spiral kraft tube wall
    const tubeWall = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.95, radius * 0.95, H * 0.94, 48, 1, false),
      innerCreamMat,
    );
    tubeWall.position.y = (H * 0.94) / 2;
    root.add(tubeWall);

    // Outer 360° printed cylinder wrap split into 4 seamless 90° radial face panels
    const sleeveY = bodyH / 2 + 0.012;
    const cylinderArcs: { face: BoxFaceId; start: number }[] = [
      { face: 'front', start: -Math.PI / 4 },
      { face: 'right', start: Math.PI / 4 },
      { face: 'back', start: Math.PI * 0.75 },
      { face: 'left', start: -Math.PI * 0.75 },
    ];
    for (const arc of cylinderArcs) {
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(
          radius,
          radius,
          bodyH,
          24,
          1,
          true,
          arc.start,
          Math.PI / 2,
        ),
        faceMaterials[arc.face],
      );
      seg.position.y = sleeveY;
      root.add(seg);
    }

    // Rolled metallic base rim
    const baseRim = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.99, 0.016, 14, 48),
      metallicMat,
    );
    baseRim.rotation.x = Math.PI / 2;
    baseRim.position.y = 0.016;
    const baseFace = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.99, 48),
      faceMaterials.bottom,
    );
    baseFace.rotation.x = Math.PI / 2;
    baseFace.position.y = -0.001;
    root.add(baseRim, baseFace);

    // Top Lid Group (removable)
    const lidGroup = new THREE.Group();
    const lidBody = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 1.025, radius * 1.025, lidH, 52),
      metallicMat,
    );
    lidBody.position.y = -lidH / 2;
    const lidCapFace = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 1.01, 48),
      faceMaterials.top,
    );
    lidCapFace.rotation.x = -Math.PI / 2;
    lidCapFace.position.y = 0.002;

    const lidBead = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 1.015, 0.014, 12, 48),
      metallicMat,
    );
    lidBead.rotation.x = Math.PI / 2;
    lidGroup.add(lidBody, lidCapFace, lidBead);
    lidGroup.position.y = H;
    root.add(lidGroup);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      lidGroup.position.y = H + t * (H * 0.45 + 0.14);
      lidGroup.rotation.z = t * 0.14;
    };
  } else if (archetype === 'tape-roll') {
    const outerR = W * 0.48;
    const innerR = outerR * 0.56;
    const tapeH = H;

    // Inner kraft cardboard core
    const coreRing = new THREE.Mesh(
      new THREE.CylinderGeometry(innerR, innerR, tapeH * 0.99, 44, 1, true),
      new THREE.MeshStandardMaterial({
        color: '#B88758',
        roughness: 0.9,
        side: THREE.DoubleSide,
      }),
    );
    coreRing.position.y = tapeH / 2;
    root.add(coreRing);

    // Textured concentric top & bottom roll edge rings (explicit planar UVs)
    const makePlanarRingGeo = (rIn: number, rOut: number) => {
      const geo = new THREE.RingGeometry(rIn, rOut, 56);
      const pos = geo.attributes.position;
      const uv = geo.attributes.uv;
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(
          i,
          0.5 + pos.getX(i) / (rOut * 2),
          0.5 + pos.getY(i) / (rOut * 2),
        );
      }
      uv.needsUpdate = true;
      return geo;
    };
    const topRing = new THREE.Mesh(
      makePlanarRingGeo(innerR, outerR),
      faceMaterials.top,
    );
    topRing.rotation.x = -Math.PI / 2;
    topRing.position.y = tapeH + 0.001;
    const botRing = new THREE.Mesh(
      makePlanarRingGeo(innerR, outerR),
      faceMaterials.bottom,
    );
    botRing.rotation.x = Math.PI / 2;
    botRing.position.y = -0.001;
    root.add(topRing, botRing);

    // Outer continuous printed wrap split across all 4 radial sides
    const tapeArcs: { face: BoxFaceId; start: number }[] = [
      { face: 'front', start: -Math.PI / 4 },
      { face: 'right', start: Math.PI / 4 },
      { face: 'back', start: Math.PI * 0.75 },
      { face: 'left', start: -Math.PI * 0.75 },
    ];
    for (const arc of tapeArcs) {
      const band = new THREE.Mesh(
        new THREE.CylinderGeometry(
          outerR,
          outerR,
          tapeH,
          24,
          1,
          true,
          arc.start,
          Math.PI / 2,
        ),
        faceMaterials[arc.face],
      );
      band.position.y = tapeH / 2;
      root.add(band);
    }

    // Peeled tape tail tab (front + back quads so orbiting behind tail stays solid)
    const peelGroup = new THREE.Group();
    peelGroup.position.set(outerR, tapeH / 2, 0);
    const peelTab = new THREE.Mesh(
      new THREE.PlaneGeometry(outerR * 0.95, tapeH * 0.98),
      faceMaterials.front,
    );
    peelTab.position.set(outerR * 0.45, 0, 0.001);
    const peelTabBack = new THREE.Mesh(
      new THREE.PlaneGeometry(outerR * 0.95, tapeH * 0.98),
      faceMaterials.front,
    );
    peelTabBack.rotation.y = Math.PI;
    peelTabBack.position.set(outerR * 0.45, 0, -0.001);
    peelGroup.add(peelTab, peelTabBack);
    root.add(peelGroup);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      peelGroup.visible = t > 0.04;
      peelGroup.rotation.y = -0.35 - t * 0.85;
      const sx = 0.25 + t * 0.9;
      peelTab.scale.x = sx;
      peelTabBack.scale.x = sx;
    };
  } else if (archetype === 'shrink-sleeve') {
    if (isPrintedShrinkSleeveSize(sizeId)) {
      const wScale = THREE.MathUtils.clamp(W / 1.65, 0.85, 1.06);
      const hScale = THREE.MathUtils.clamp(H / 1.38, 0.82, 1.08);
      const isMatteSleeve = finish === 'matte';

      const hdpeBodyMat = new THREE.MeshPhysicalMaterial({
        color: '#F2F4F7',
        roughness: 0.30,
        metalness: 0.02,
        clearcoat: 0.42,
        clearcoatRoughness: 0.18,
      });
      const sleeveGlazeMat = new THREE.MeshPhysicalMaterial({
        color: '#FFFFFF',
        transparent: true,
        opacity: isMatteSleeve ? 0.04 : 0.14,
        roughness: isMatteSleeve ? 0.28 : 0.025,
        clearcoat: isMatteSleeve ? 0.25 : 1.0,
        clearcoatRoughness: isMatteSleeve ? 0.24 : 0.03,
        envMapIntensity: 1.15,
        depthWrite: false,
      });
      const bottleShellMat = new THREE.MeshPhysicalMaterial({
        color: '#2A2F3A',
        roughness: 0.12,
        metalness: 0.06,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.1,
      });
      const bulbRubberMat = new THREE.MeshPhysicalMaterial({
        color: '#191C23',
        roughness: 0.46,
        metalness: 0.02,
        clearcoat: 0.16,
      });

      // ── 1. Hero Wide Cylindrical Tub (Left) with 360° Printed Sleeve & Tamper Neck Band ──
      const tubGroup = new THREE.Group();
      const tubR = 0.45 * wScale;
      const tubH = 1.06 * hScale;
      const lidBottomY = tubH * 0.765;

      const tubProfile: THREE.Vector2[] = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(tubR * 0.90, 0),
        new THREE.Vector2(tubR * 0.96, tubH * 0.03),
        new THREE.Vector2(tubR, tubH * 0.07),
        new THREE.Vector2(tubR, tubH * 0.73),
        new THREE.Vector2(tubR * 0.97, tubH * 0.76),
        new THREE.Vector2(tubR * 0.94, tubH * 0.775),
        new THREE.Vector2(tubR * 0.94, tubH * 0.985),
        new THREE.Vector2(0, tubH * 0.985),
      ];
      const tubShell = new THREE.Mesh(
        new THREE.LatheGeometry(tubProfile, 56),
        hdpeBodyMat,
      );
      tubGroup.add(tubShell);

      // Molded screw-top lid cap top rim & disc
      const tubLidTopRim = new THREE.Mesh(
        new THREE.TorusGeometry(tubR * 0.94, 0.012, 12, 56),
        hdpeBodyMat,
      );
      tubLidTopRim.rotation.x = Math.PI / 2;
      tubLidTopRim.position.y = tubH * 0.985;
      tubGroup.add(tubLidTopRim);

      // 4-panel 360° printed full-body shrink sleeve wrapping hero tub barrel
      const tubSleeveBot = tubH * 0.068;
      const tubSleeveH = tubH * 0.672;
      const tubSleeveY = tubSleeveBot + tubSleeveH / 2;
      const fourArcs: { face: BoxFaceId; start: number }[] = [
        { face: 'front', start: -Math.PI / 4 },
        { face: 'right', start: Math.PI / 4 },
        { face: 'back', start: Math.PI * 0.75 },
        { face: 'left', start: -Math.PI * 0.75 },
      ];
      for (const arc of fourArcs) {
        const panel = new THREE.Mesh(
          new THREE.CylinderGeometry(
            tubR + 0.005,
            tubR + 0.005,
            tubSleeveH,
            24,
            1,
            true,
            arc.start,
            Math.PI / 2,
          ),
          faceMaterials[arc.face],
        );
        panel.position.y = tubSleeveY;
        tubGroup.add(panel);
      }

      // Outer high-gloss shrunk film sheen around hero tub sleeve
      const tubGlaze = new THREE.Mesh(
        new THREE.CylinderGeometry(
          tubR + 0.0085,
          tubR + 0.0085,
          tubSleeveH * 0.99,
          56,
          1,
          true,
        ),
        sleeveGlazeMat,
      );
      tubGlaze.position.y = tubSleeveY;
      tubGlaze.userData.noCastShadow = true;
      tubGroup.add(tubGlaze);

      // Printed Perforated Neck / Cap Tamper-Evident Shrink Band (removable via slider)
      const neckBandGroup = new THREE.Group();
      const neckH = tubH * 0.21;
      const neckY = lidBottomY + neckH / 2 + 0.004;
      const neckBandMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(
          tubR * 0.962,
          tubR * 0.962,
          neckH,
          56,
          1,
          true,
        ),
        faceMaterials.top,
      );
      neckBandMesh.rotation.y = -Math.PI / 2;
      neckBandMesh.position.y = neckY;

      const neckGlaze = new THREE.Mesh(
        new THREE.CylinderGeometry(
          tubR * 0.966,
          tubR * 0.966,
          neckH * 0.98,
          56,
          1,
          true,
        ),
        sleeveGlazeMat,
      );
      neckGlaze.position.y = neckY;
      neckGlaze.userData.noCastShadow = true;

      // Subtle contoured top lip where shrink film wraps over cap rim
      const neckLip = new THREE.Mesh(
        new THREE.CylinderGeometry(
          tubR * 0.89,
          tubR * 0.962,
          tubH * 0.018,
          56,
          1,
          true,
        ),
        faceMaterials.top,
      );
      neckLip.rotation.y = -Math.PI / 2;
      neckLip.position.y = lidBottomY + neckH + tubH * 0.012;

      // Vertical tear perforation seam accent along front-right of tamper band
      const perfSeamMat = new THREE.MeshStandardMaterial({
        color: '#FFFFFF',
        roughness: 0.45,
      });
      for (let i = 0; i < 6; i++) {
        const bead = new THREE.Mesh(
          new THREE.BoxGeometry(0.005, neckH * 0.09, 0.006),
          perfSeamMat,
        );
        const angle = Math.PI * 0.14;
        bead.position.set(
          Math.sin(angle) * tubR * 0.966,
          lidBottomY + neckH * (0.14 + i * 0.14),
          Math.cos(angle) * tubR * 0.966,
        );
        bead.rotation.y = angle;
        neckBandGroup.add(bead);
      }

      neckBandGroup.add(neckBandMesh, neckGlaze, neckLip);
      tubGroup.add(neckBandGroup);

      // Tub base seal disc
      const tubBaseDisc = new THREE.Mesh(
        new THREE.CircleGeometry(tubR * 0.90, 48),
        faceMaterials.bottom,
      );
      tubBaseDisc.rotation.x = Math.PI / 2;
      tubBaseDisc.position.y = -0.001;
      tubGroup.add(tubBaseDisc);

      const tubX = -0.20 * wScale;
      const tubZ = -0.08 * wScale;
      tubGroup.position.set(tubX, 0, tubZ);
      root.add(tubGroup);

      // ── 2. Companion Slim Dropper Bottle (Front-Right) with Printed Full Sleeve ──
      const bottleGroup = new THREE.Group();
      const bR = 0.165 * wScale;
      const bH = 0.78 * hScale;

      const bottleProfile: THREE.Vector2[] = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(bR * 0.90, 0),
        new THREE.Vector2(bR, bH * 0.03),
        new THREE.Vector2(bR, bH * 0.54),
        new THREE.Vector2(bR * 0.88, bH * 0.62),
        new THREE.Vector2(bR * 0.58, bH * 0.69),
        new THREE.Vector2(bR * 0.58, bH * 0.72),
        new THREE.Vector2(0, bH * 0.72),
      ];
      const bottleBody = new THREE.Mesh(
        new THREE.LatheGeometry(bottleProfile, 40),
        bottleShellMat,
      );
      bottleGroup.add(bottleBody);

      // 4-panel full-body printed shrink sleeve on companion dropper bottle
      const bSleeveBot = bH * 0.025;
      const bSleeveH = bH * 0.525;
      const bSleeveY = bSleeveBot + bSleeveH / 2;
      for (const arc of fourArcs) {
        const panel = new THREE.Mesh(
          new THREE.CylinderGeometry(
            bR + 0.004,
            bR + 0.004,
            bSleeveH,
            20,
            1,
            true,
            arc.start,
            Math.PI / 2,
          ),
          faceMaterials[arc.face],
        );
        panel.position.y = bSleeveY;
        bottleGroup.add(panel);
      }

      // Contoured heat-shrunk shoulder skirt above bottle sleeve
      const bShoulderSleeve = new THREE.Mesh(
        new THREE.CylinderGeometry(
          bR * 0.86,
          bR + 0.004,
          bH * 0.075,
          40,
          1,
          true,
        ),
        faceMaterials.front,
      );
      bShoulderSleeve.rotation.y = -Math.PI / 2;
      bShoulderSleeve.position.y = bSleeveBot + bSleeveH + bH * 0.0375;

      const bottleGlaze = new THREE.Mesh(
        new THREE.CylinderGeometry(
          bR + 0.007,
          bR + 0.007,
          bSleeveH * 0.99,
          40,
          1,
          true,
        ),
        sleeveGlazeMat,
      );
      bottleGlaze.position.y = bSleeveY;
      bottleGlaze.userData.noCastShadow = true;
      bottleGroup.add(bShoulderSleeve, bottleGlaze);

      // Dropper collar (wrapped with neck-band material) + sleek dark rubber pipette bulb
      const collarH = bH * 0.16;
      const collarY = bH * 0.72 + collarH / 2;
      const dropperCollar = new THREE.Mesh(
        new THREE.CylinderGeometry(bR * 0.78, bR * 0.78, collarH, 36),
        faceMaterials.top,
      );
      dropperCollar.rotation.y = -Math.PI / 2;
      dropperCollar.position.y = collarY;

      const bulbStartY = bH * 0.88;
      const bulbH = bH * 0.21;
      const bulbPts: THREE.Vector2[] = [
        new THREE.Vector2(bR * 0.42, 0),
        new THREE.Vector2(bR * 0.40, bulbH * 0.42),
        new THREE.Vector2(bR * 0.35, bulbH * 0.74),
        new THREE.Vector2(bR * 0.22, bulbH * 0.92),
        new THREE.Vector2(0, bulbH),
      ];
      const dropperBulb = new THREE.Mesh(
        new THREE.LatheGeometry(bulbPts, 32),
        bulbRubberMat,
      );
      dropperBulb.position.y = bulbStartY;

      const bottleBaseDisc = new THREE.Mesh(
        new THREE.CircleGeometry(bR * 0.88, 36),
        faceMaterials.bottom,
      );
      bottleBaseDisc.rotation.x = Math.PI / 2;
      bottleBaseDisc.position.y = -0.001;

      bottleGroup.add(dropperCollar, dropperBulb, bottleBaseDisc);
      const botBaseX = 0.44 * wScale;
      const botBaseZ = 0.28 * wScale;
      bottleGroup.position.set(botBaseX, 0, botBaseZ);
      root.add(bottleGroup);

      applyOpenAmount = (open) => {
        const t = THREE.MathUtils.clamp(open, 0, 1);
        neckBandGroup.position.y = t * 0.22 * hScale;
        bottleGroup.position.set(
          botBaseX + t * 0.14 * wScale,
          0,
          botBaseZ + t * 0.08 * wScale,
        );
        bottleGroup.rotation.y = t * 0.45;
      };
    } else {
      // Cluster of 5 glossy translucent LDPE shrink film rolls on spiral-wound kraft cores
      const { colorTex: filmSideTex, bumpTex: filmBumpTex } =
        createShrinkFilmSideTextures(baseColor);
      const coreOuterRatio = 0.36;
      const coreInnerRatio = 0.27;
      const filmEndTex = createShrinkFilmEndCapTexture(coreOuterRatio, baseColor);
      const {
        outerTex: kraftOuterTex,
        innerTex: kraftInnerTex,
        rimTex: kraftRimTex,
      } = createKraftCoreTextures();

      const isMatteRoll = finish === 'matte';
      const filmBodyMat = new THREE.MeshPhysicalMaterial({
        color: '#FFFFFF',
        map: filmSideTex,
        bumpMap: filmBumpTex,
        bumpScale: 0.0042,
        roughness: isMatteRoll ? 0.38 : 0.11,
        metalness: 0.03,
        clearcoat: isMatteRoll ? 0.32 : 1.0,
        clearcoatRoughness: isMatteRoll ? 0.22 : 0.05,
        ior: 1.5,
        reflectivity: 0.94,
        sheen: 0.32,
        sheenRoughness: 0.26,
        sheenColor: new THREE.Color('#FFFFFF'),
        envMapIntensity: isMatteRoll ? 0.42 : 0.88,
      });

      const filmGlazeMat = new THREE.MeshPhysicalMaterial({
        color: '#FFFFFF',
        transparent: true,
        opacity: isMatteRoll ? 0.05 : 0.14,
        roughness: isMatteRoll ? 0.25 : 0.025,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        envMapIntensity: 1.22,
        depthWrite: false,
      });

      const filmEndMat = new THREE.MeshPhysicalMaterial({
        color: '#FFFFFF',
        map: filmEndTex,
        roughness: isMatteRoll ? 0.44 : 0.24,
        metalness: 0.02,
        clearcoat: isMatteRoll ? 0.22 : 0.68,
        clearcoatRoughness: 0.14,
        envMapIntensity: 0.56,
      });

      const kraftOuterMat = new THREE.MeshStandardMaterial({
        map: kraftOuterTex,
        roughness: 0.88,
        metalness: 0.0,
      });
      const kraftInnerMat = new THREE.MeshStandardMaterial({
        map: kraftInnerTex,
        roughness: 0.94,
        metalness: 0.0,
        side: THREE.BackSide,
      });
      const kraftRimMat = new THREE.MeshStandardMaterial({
        map: kraftRimTex,
        roughness: 0.88,
        metalness: 0.0,
      });

      const makePlanarAnnulus = (rIn: number, rOut: number) => {
        const geo = new THREE.RingGeometry(rIn, rOut, 56);
        const pos = geo.attributes.position;
        const uv = geo.attributes.uv;
        for (let i = 0; i < pos.count; i++) {
          uv.setXY(
            i,
            0.5 + pos.getX(i) / (rOut * 2),
            0.5 + pos.getY(i) / (rOut * 2),
          );
        }
        uv.needsUpdate = true;
        return geo;
      };

      const buildFilmRoll = (
        outerR: number,
        rollLen: number,
        protrudeBottom: boolean,
      ) => {
        const rollGroup = new THREE.Group();
        const coreOutR = outerR * coreOuterRatio;
        const coreInR = outerR * coreInnerRatio;
        const chamfer = Math.min(0.015, outerR * 0.062);
        const topProtrude = Math.max(0.018, outerR * 0.088);
        const botProtrude = protrudeBottom ? topProtrude : 0.001;

        // Lathe profile for rounded film roll shoulders + smooth cylindrical wrap
        const pts: THREE.Vector2[] = [
          new THREE.Vector2(coreOutR, 0),
          new THREE.Vector2(outerR - chamfer, 0),
          new THREE.Vector2(outerR - chamfer * 0.28, chamfer * 0.28),
          new THREE.Vector2(outerR, chamfer),
          new THREE.Vector2(outerR, rollLen - chamfer),
          new THREE.Vector2(outerR - chamfer * 0.28, rollLen - chamfer * 0.28),
          new THREE.Vector2(outerR - chamfer, rollLen),
          new THREE.Vector2(coreOutR, rollLen),
        ];
        const latheGeo = new THREE.LatheGeometry(pts, 56);
        const filmBody = new THREE.Mesh(latheGeo, filmBodyMat);
        rollGroup.add(filmBody);

        // Ultra-clear outer high-gloss LDPE specular glaze sleeve
        const glazeMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(
            outerR + 0.0008,
            outerR + 0.0008,
            Math.max(0.05, rollLen - chamfer * 1.9),
            56,
            1,
            true,
          ),
          filmGlazeMat,
        );
        glazeMesh.position.y = rollLen / 2;
        glazeMesh.userData.noCastShadow = true;
        rollGroup.add(glazeMesh);

        // Concentric tightly-wound film layer annular end-caps
        const endGeo = makePlanarAnnulus(coreOutR, outerR - chamfer * 0.35);
        const topEnd = new THREE.Mesh(endGeo, filmEndMat);
        topEnd.rotation.x = -Math.PI / 2;
        topEnd.position.y = rollLen + 0.0008;
        const botEnd = new THREE.Mesh(endGeo, filmEndMat);
        botEnd.rotation.x = Math.PI / 2;
        botEnd.position.y = -0.0008;
        rollGroup.add(topEnd, botEnd);

        // Thick spiral-wound brown kraft cardboard core (protruding cleanly past film rim)
        const totalCoreLen = rollLen + topProtrude + botProtrude;
        const coreCenterY = (rollLen + topProtrude - botProtrude) / 2;

        const coreOuterWall = new THREE.Mesh(
          new THREE.CylinderGeometry(coreOutR, coreOutR, totalCoreLen, 40, 1, true),
          kraftOuterMat,
        );
        coreOuterWall.position.y = coreCenterY;

        const coreInnerBore = new THREE.Mesh(
          new THREE.CylinderGeometry(coreInR, coreInR, totalCoreLen, 40, 1, true),
          kraftInnerMat,
        );
        coreInnerBore.position.y = coreCenterY;

        const coreRimGeo = makePlanarAnnulus(coreInR, coreOutR);
        const topCoreRim = new THREE.Mesh(coreRimGeo, kraftRimMat);
        topCoreRim.rotation.x = -Math.PI / 2;
        topCoreRim.position.y = rollLen + topProtrude;
        const botCoreRim = new THREE.Mesh(coreRimGeo, kraftRimMat);
        botCoreRim.rotation.x = Math.PI / 2;
        botCoreRim.position.y = -botProtrude;

        rollGroup.add(coreOuterWall, coreInnerBore, topCoreRim, botCoreRim);
        return rollGroup;
      };

      const wScale = THREE.MathUtils.clamp(W / 1.65, 0.86, 1.05);
      const hScale = THREE.MathUtils.clamp(H / 1.20, 0.80, 1.08);

      const standingSpecs = [
        // Back Center Tallest Roll
        { r: 0.255 * wScale, h: 1.18 * hScale, x: 0.14 * wScale, z: -0.47 * wScale },
        // Front Right Tall Roll
        { r: 0.255 * wScale, h: 0.94 * hScale, x: 0.56 * wScale, z: 0.02 * wScale },
        // Mid Left Medium Roll
        { r: 0.245 * wScale, h: 0.67 * hScale, x: -0.40 * wScale, z: -0.32 * wScale },
        // Front Center Compact Roll
        { r: 0.265 * wScale, h: 0.49 * hScale, x: 0.02 * wScale, z: 0.04 * wScale },
      ];

      const standingMeshes = standingSpecs.map((spec) => {
        const mesh = buildFilmRoll(spec.r, spec.h, false);
        mesh.position.set(spec.x, 0, spec.z);
        root.add(mesh);
        return { mesh, spec };
      });

      // Front Left Lying Roll centered along local Y, tilted toward front-right camera
      const lyingR = 0.225 * wScale;
      const lyingLen = 0.66 * wScale;
      const lyingRoll = buildFilmRoll(lyingR, lyingLen, true);
      lyingRoll.children.forEach((ch) => {
        ch.position.y -= lyingLen / 2;
      });
      const lyingPivot = new THREE.Group();
      lyingPivot.add(lyingRoll);
      lyingPivot.rotation.order = 'YXZ';
      lyingPivot.rotation.z = -Math.PI / 2;
      lyingPivot.rotation.y = -0.52;
      const lyingBaseX = -0.48 * wScale;
      const lyingBaseZ = 0.44 * wScale;
      lyingPivot.position.set(lyingBaseX, lyingR, lyingBaseZ);
      root.add(lyingPivot);

      applyOpenAmount = (open) => {
        const t = THREE.MathUtils.clamp(open, 0, 1);
        standingMeshes.forEach(({ mesh, spec }) => {
          mesh.position.set(
            spec.x * (1 + t * 0.22),
            0,
            spec.z * (1 + t * 0.22),
          );
        });
        lyingPivot.position.set(
          lyingBaseX * (1 + t * 0.20),
          lyingR,
          lyingBaseZ * (1 + t * 0.24),
        );
        lyingPivot.rotation.y = -0.52 - t * 0.36;
      };
    }
  } else if (archetype === 'label-bottle') {
    const radius = W * 0.46;
    const bottleH = H;

    // Lathe contour bottle profile
    const pts: THREE.Vector2[] = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(radius * 0.92, 0),
      new THREE.Vector2(radius, bottleH * 0.05),
      new THREE.Vector2(radius, bottleH * 0.68),
      new THREE.Vector2(radius * 0.82, bottleH * 0.78),
      new THREE.Vector2(radius * 0.42, bottleH * 0.86),
      new THREE.Vector2(radius * 0.42, bottleH * 0.94),
      new THREE.Vector2(0, bottleH * 0.94),
    ];
    const bottleGeo = new THREE.LatheGeometry(pts, 48);
    const bottleMat = new THREE.MeshPhysicalMaterial({
      color: '#5C3016',
      roughness: 0.14,
      metalness: 0.05,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
    });
    const bottleMesh = new THREE.Mesh(bottleGeo, bottleMat);
    root.add(bottleMesh);

    // Ribbed cap + collar + textured cap crest + base seal disc
    const capMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.47, radius * 0.47, bottleH * 0.14, 36),
      darkEdgeMat,
    );
    capMesh.position.y = bottleH * 0.93;
    const capTopDisc = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.46, 36),
      faceMaterials.top,
    );
    capTopDisc.rotation.x = -Math.PI / 2;
    capTopDisc.position.y = bottleH + 0.002;

    const bottleBaseDisc = new THREE.Mesh(
      new THREE.CircleGeometry(radius * 0.9, 40),
      faceMaterials.bottom,
    );
    bottleBaseDisc.rotation.x = Math.PI / 2;
    bottleBaseDisc.position.y = -0.001;

    const capRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.47, 0.015, 10, 36),
      metallicMat,
    );
    capRing.rotation.x = Math.PI / 2;
    capRing.position.y = bottleH * 0.865;
    root.add(capMesh, capTopDisc, bottleBaseDisc, capRing);

    // 4-sided radial label wrap
    const sleeveBottom = bottleH * 0.14;
    const sleeveH = bottleH * 0.5;
    const bottleArcs: { face: BoxFaceId; start: number; len: number }[] = [
      { face: 'front', start: -Math.PI * 0.25, len: Math.PI * 0.5 },
      { face: 'right', start: Math.PI * 0.25, len: Math.PI * 0.48 },
      { face: 'left', start: -Math.PI * 0.73, len: Math.PI * 0.48 },
      { face: 'back', start: Math.PI * 0.8, len: Math.PI * 0.4 },
    ];
    for (const arc of bottleArcs) {
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(
          radius + 0.006,
          radius + 0.006,
          sleeveH,
          24,
          1,
          true,
          arc.start,
          arc.len,
        ),
        faceMaterials[arc.face],
      );
      seg.position.y = sleeveBottom + sleeveH / 2;
      root.add(seg);
    }
  } else if (archetype === 'hang-tag') {
    const tagThick = Math.max(0.036, D * 0.8);
    const standGroup = new THREE.Group();
    const cardMidY = H / 2 + 0.14;

    // Rigid 450 GSM die-cut card core + all 6 printed surfaces/edges
    const cardBody = new THREE.Mesh(
      new THREE.BoxGeometry(W, H, tagThick),
      coreMat,
    );
    cardBody.position.y = cardMidY;
    standGroup.add(cardBody);

    const eps = 0.002;
    const fPanel = createTexturedQuad(W, H, faceMaterials.front);
    fPanel.position.set(0, cardMidY, tagThick / 2 + eps);
    const bPanel = createTexturedQuad(W, H, faceMaterials.back);
    bPanel.rotation.y = Math.PI;
    bPanel.position.set(0, cardMidY, -tagThick / 2 - eps);
    const lEdge = createTexturedQuad(tagThick, H, faceMaterials.left);
    lEdge.rotation.y = -Math.PI / 2;
    lEdge.position.set(-W / 2 - eps, cardMidY, 0);
    const rEdge = createTexturedQuad(tagThick, H, faceMaterials.right);
    rEdge.rotation.y = Math.PI / 2;
    rEdge.position.set(W / 2 + eps, cardMidY, 0);
    const tEdge = createTexturedQuad(W, tagThick, faceMaterials.top);
    tEdge.rotation.x = -Math.PI / 2;
    tEdge.position.set(0, H + 0.14 + eps, 0);
    const bEdge = createTexturedQuad(W, tagThick, faceMaterials.bottom);
    bEdge.rotation.x = Math.PI / 2;
    bEdge.position.set(0, 0.14 - eps, 0);
    standGroup.add(fPanel, bPanel, lEdge, rEdge, tEdge, bEdge);

    // Brass eyelet grommet & hang cord loop
    const eyeletY = H + 0.14 - Math.min(W, H) * 0.14;
    const eyelet = new THREE.Mesh(
      new THREE.TorusGeometry(0.042, 0.014, 14, 28),
      brassMat,
    );
    eyelet.position.set(0, eyeletY, 0);
    standGroup.add(eyelet);

    const cordCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, eyeletY + 0.02, 0),
      new THREE.Vector3(-0.07, eyeletY + 0.18, 0.02),
      new THREE.Vector3(0, eyeletY + 0.34, 0),
      new THREE.Vector3(0.07, eyeletY + 0.18, -0.02),
      new THREE.Vector3(0, eyeletY + 0.02, 0),
    ]);
    const cordMesh = new THREE.Mesh(
      new THREE.TubeGeometry(cordCurve, 28, 0.009, 8, true),
      darkEdgeMat,
    );
    standGroup.add(cordMesh);

    // Subtle tabletop acrylic stand base
    const standBase = new THREE.Mesh(
      new THREE.CylinderGeometry(W * 0.42, W * 0.48, 0.04, 32),
      darkEdgeMat,
    );
    standBase.position.y = 0.02;
    const standStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 0.15, 16),
      metallicMat,
    );
    standStem.position.y = 0.085;
    root.add(standBase, standStem, standGroup);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      standGroup.rotation.y = t * 0.55;
      standGroup.rotation.z = -t * 0.12;
    };
  } else if (archetype === 'booklet') {
    const coverThick = 0.024;
    const spineThick = Math.max(0.14, D * 0.95);
    const pageMat = new THREE.MeshStandardMaterial({
      color: '#F5F0E4',
      roughness: 0.88,
    });

    // Back Cover
    const backCover = new THREE.Mesh(
      new THREE.BoxGeometry(W, H, coverThick),
      coreMat,
    );
    backCover.position.set(0, H / 2, -spineThick / 2 + coverThick / 2);
    const backQuad = createTexturedQuad(W, H, faceMaterials.back);
    backQuad.rotation.y = Math.PI;
    backQuad.position.set(0, H / 2, -spineThick / 2 - 0.002);
    root.add(backCover, backQuad);

    // Cream Paper Block + Fore-Edge (Right), Head-Edge (Top), Foot-Edge (Bottom) textures
    const pbW = W - coverThick * 1.4;
    const pbH = H - coverThick * 1.5;
    const pbD = Math.max(0.04, spineThick - coverThick * 2);
    const pbCenterX = coverThick * 0.35;
    const paperBlock = new THREE.Mesh(
      new THREE.BoxGeometry(pbW, pbH, pbD),
      pageMat,
    );
    paperBlock.position.set(pbCenterX, H / 2, 0);

    const foreEdgeQuad = createTexturedQuad(pbD, pbH, faceMaterials.right);
    foreEdgeQuad.rotation.y = Math.PI / 2;
    foreEdgeQuad.position.set(pbCenterX + pbW / 2 + 0.002, H / 2, 0);

    const headEdgeQuad = createTexturedQuad(pbW, pbD, faceMaterials.top);
    headEdgeQuad.rotation.x = -Math.PI / 2;
    headEdgeQuad.position.set(pbCenterX, H / 2 + pbH / 2 + 0.002, 0);

    const footEdgeQuad = createTexturedQuad(pbW, pbD, faceMaterials.bottom);
    footEdgeQuad.rotation.x = Math.PI / 2;
    footEdgeQuad.position.set(pbCenterX, H / 2 - pbH / 2 - 0.002, 0);

    // Ruled interior cream page texture for realistic open-cover reveal
    const ruledCanvas = document.createElement('canvas');
    ruledCanvas.width = 512;
    ruledCanvas.height = 720;
    const rCtx = ruledCanvas.getContext('2d');
    if (rCtx) {
      rCtx.fillStyle = '#FAF6EC';
      rCtx.fillRect(0, 0, 512, 720);
      rCtx.fillStyle = '#E6DFD0';
      rCtx.fillRect(0, 0, 16, 720);
      rCtx.strokeStyle = 'rgba(180, 96, 112, 0.22)';
      rCtx.lineWidth = 1.5;
      rCtx.beginPath();
      rCtx.moveTo(64, 0);
      rCtx.lineTo(64, 720);
      rCtx.stroke();
      rCtx.strokeStyle = 'rgba(120, 130, 148, 0.26)';
      rCtx.lineWidth = 1.2;
      for (let y = 78; y < 680; y += 26) {
        rCtx.beginPath();
        rCtx.moveTo(28, y);
        rCtx.lineTo(486, y);
        rCtx.stroke();
      }
      rCtx.fillStyle = 'rgba(120, 130, 148, 0.35)';
      rCtx.fillRect(28, 48, 120, 4);
    }
    const ruledTex = new THREE.CanvasTexture(ruledCanvas);
    ruledTex.colorSpace = THREE.SRGBColorSpace;
    const ruledSheetMat = new THREE.MeshStandardMaterial({
      map: ruledTex,
      roughness: 0.84,
      metalness: 0.02,
    });
    const ruledFrontQuad = createTexturedQuad(pbW, pbH, ruledSheetMat);
    ruledFrontQuad.position.set(pbCenterX, H / 2, pbD / 2 + 0.0015);

    root.add(paperBlock, ruledFrontQuad, foreEdgeQuad, headEdgeQuad, footEdgeQuad);

    // Spine strip
    const spineMesh = new THREE.Mesh(
      new THREE.BoxGeometry(coverThick, H, spineThick),
      coreMat,
    );
    spineMesh.position.set(-W / 2, H / 2, 0);
    const spineQuad = createTexturedQuad(spineThick, H, faceMaterials.left);
    spineQuad.rotation.y = -Math.PI / 2;
    spineQuad.position.set(-W / 2 - coverThick / 2 - 0.002, H / 2, 0);
    root.add(spineMesh, spineQuad);

    // Bookmark satin ribbon at bottom
    const ribbon = new THREE.Mesh(
      new THREE.BoxGeometry(0.032, 0.18, 0.006),
      new THREE.MeshStandardMaterial({ color: '#9E2A3B', roughness: 0.55 }),
    );
    ribbon.position.set(W * 0.15, 0.06, spineThick * 0.15);
    ribbon.rotation.z = 0.18;
    root.add(ribbon);

    // Hinged Front Cover pivoting on spine (outer artwork + inner cream endpaper)
    const frontPivot = new THREE.Group();
    frontPivot.position.set(-W / 2, 0, spineThick / 2 - coverThick / 2);
    const frontBoard = new THREE.Mesh(
      new THREE.BoxGeometry(W, H, coverThick),
      coreMat,
    );
    frontBoard.position.set(W / 2, H / 2, 0);
    const frontQuad = createTexturedQuad(W, H, faceMaterials.front);
    frontQuad.position.set(W / 2, H / 2, coverThick / 2 + 0.002);
    const innerEndpaper = createTexturedQuad(W * 0.985, H * 0.985, innerCreamMat);
    innerEndpaper.rotation.y = Math.PI;
    innerEndpaper.position.set(W / 2, H / 2, -coverThick / 2 - 0.0015);
    frontPivot.add(frontBoard, frontQuad, innerEndpaper);
    root.add(frontPivot);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      frontPivot.rotation.y = -t * 1.9;
    };
  } else if (archetype === 'folded-leaflet') {
    const panelThick = 0.022;
    const panelW = W * 0.72;

    // Center standing panel + Top/Bottom edge trims
    const centerPanel = new THREE.Mesh(
      new THREE.BoxGeometry(panelW, H, panelThick),
      coreMat,
    );
    centerPanel.position.set(0, H / 2, 0);
    const centerFront = createTexturedQuad(panelW, H, faceMaterials.front);
    centerFront.position.set(0, H / 2, panelThick / 2 + 0.002);
    const centerBack = createTexturedQuad(panelW, H, faceMaterials.back);
    centerBack.rotation.y = Math.PI;
    centerBack.position.set(0, H / 2, -panelThick / 2 - 0.002);
    const centerTopEdge = createTexturedQuad(panelW, panelThick, faceMaterials.top);
    centerTopEdge.rotation.x = -Math.PI / 2;
    centerTopEdge.position.set(0, H + 0.002, 0);
    const centerBotEdge = createTexturedQuad(panelW, panelThick, faceMaterials.bottom);
    centerBotEdge.rotation.x = Math.PI / 2;
    centerBotEdge.position.set(0, -0.002, 0);
    root.add(centerPanel, centerFront, centerBack, centerTopEdge, centerBotEdge);

    // Left winged flap (outer front + reverse back + top/bottom edge trim)
    const leftPivot = new THREE.Group();
    leftPivot.position.set(-panelW / 2, H / 2, 0);
    const leftBoard = new THREE.Mesh(
      new THREE.BoxGeometry(panelW, H, panelThick),
      coreMat,
    );
    leftBoard.position.set(-panelW / 2, 0, 0);
    const leftQuad = createTexturedQuad(panelW, H, faceMaterials.left);
    leftQuad.position.set(-panelW / 2, 0, panelThick / 2 + 0.002);
    const leftBackQuad = createTexturedQuad(panelW, H, faceMaterials.left);
    leftBackQuad.rotation.y = Math.PI;
    leftBackQuad.position.set(-panelW / 2, 0, -panelThick / 2 - 0.002);
    const leftTopEdge = createTexturedQuad(panelW, panelThick, faceMaterials.top);
    leftTopEdge.rotation.x = -Math.PI / 2;
    leftTopEdge.position.set(-panelW / 2, H / 2 + 0.002, 0);
    const leftBotEdge = createTexturedQuad(panelW, panelThick, faceMaterials.bottom);
    leftBotEdge.rotation.x = Math.PI / 2;
    leftBotEdge.position.set(-panelW / 2, -H / 2 - 0.002, 0);
    leftPivot.add(leftBoard, leftQuad, leftBackQuad, leftTopEdge, leftBotEdge);

    // Right winged flap (correctly mapped to faceMaterials.right)
    const rightPivot = new THREE.Group();
    rightPivot.position.set(panelW / 2, H / 2, 0);
    const rightBoard = new THREE.Mesh(
      new THREE.BoxGeometry(panelW, H, panelThick),
      coreMat,
    );
    rightBoard.position.set(panelW / 2, 0, 0);
    const rightQuad = createTexturedQuad(panelW, H, faceMaterials.right);
    rightQuad.position.set(panelW / 2, 0, panelThick / 2 + 0.002);
    const rightBackQuad = createTexturedQuad(panelW, H, faceMaterials.right);
    rightBackQuad.rotation.y = Math.PI;
    rightBackQuad.position.set(panelW / 2, 0, -panelThick / 2 - 0.002);
    const rightTopEdge = createTexturedQuad(panelW, panelThick, faceMaterials.top);
    rightTopEdge.rotation.x = -Math.PI / 2;
    rightTopEdge.position.set(panelW / 2, H / 2 + 0.002, 0);
    const rightBotEdge = createTexturedQuad(panelW, panelThick, faceMaterials.bottom);
    rightBotEdge.rotation.x = Math.PI / 2;
    rightBotEdge.position.set(panelW / 2, -H / 2 - 0.002, 0);
    rightPivot.add(rightBoard, rightQuad, rightBackQuad, rightTopEdge, rightBotEdge);

    root.add(leftPivot, rightPivot);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      // 0 = standing tri-fold Z/zig-zag display, 1 = flat spread open
      leftPivot.rotation.y = (1 - t) * 0.62;
      rightPivot.rotation.y = -(1 - t) * 0.62;
    };
  } else if (archetype === 'tent-card') {
    const cardThick = 0.022;
    const tiltAngle = 0.24;
    const legH = H;
    const halfSpread = Math.sin(tiltAngle) * legH;

    // A-frame front + back panels + interlocking bottom base gusset + top apex ridge + left/right side edges
    const frontLeg = new THREE.Group();
    frontLeg.position.set(0, legH * Math.cos(tiltAngle), 0);
    frontLeg.rotation.x = -tiltAngle;
    const fBoard = new THREE.Mesh(
      new THREE.BoxGeometry(W, legH, cardThick),
      coreMat,
    );
    fBoard.position.y = -legH / 2;
    const fQuad = createTexturedQuad(W, legH, faceMaterials.front);
    fQuad.position.set(0, -legH / 2, cardThick / 2 + 0.002);
    const fLeftEdge = createTexturedQuad(cardThick, legH, faceMaterials.left);
    fLeftEdge.rotation.y = -Math.PI / 2;
    fLeftEdge.position.set(-W / 2 - 0.002, -legH / 2, 0);
    const fRightEdge = createTexturedQuad(cardThick, legH, faceMaterials.right);
    fRightEdge.rotation.y = Math.PI / 2;
    fRightEdge.position.set(W / 2 + 0.002, -legH / 2, 0);
    frontLeg.add(fBoard, fQuad, fLeftEdge, fRightEdge);

    const backLeg = new THREE.Group();
    backLeg.position.set(0, legH * Math.cos(tiltAngle), 0);
    backLeg.rotation.x = tiltAngle;
    const bBoard = new THREE.Mesh(
      new THREE.BoxGeometry(W, legH, cardThick),
      coreMat,
    );
    bBoard.position.y = -legH / 2;
    const bQuad = createTexturedQuad(W, legH, faceMaterials.back);
    bQuad.rotation.y = Math.PI;
    bQuad.position.set(0, -legH / 2, -cardThick / 2 - 0.002);
    const bLeftEdge = createTexturedQuad(cardThick, legH, faceMaterials.left);
    bLeftEdge.rotation.y = -Math.PI / 2;
    bLeftEdge.position.set(-W / 2 - 0.002, -legH / 2, 0);
    const bRightEdge = createTexturedQuad(cardThick, legH, faceMaterials.right);
    bRightEdge.rotation.y = Math.PI / 2;
    bRightEdge.position.set(W / 2 + 0.002, -legH / 2, 0);
    backLeg.add(bBoard, bQuad, bLeftEdge, bRightEdge);

    const topApexStrip = createTexturedQuad(W, cardThick * 1.4, faceMaterials.top);
    topApexStrip.rotation.x = -Math.PI / 2;
    topApexStrip.position.set(0, legH * Math.cos(tiltAngle) + cardThick * 0.6, 0);

    const baseBridge = new THREE.Mesh(
      new THREE.BoxGeometry(W * 0.99, cardThick, halfSpread * 2),
      innerCreamMat,
    );
    baseBridge.position.y = cardThick / 2;
    const baseTopQuad = createTexturedQuad(
      W * 0.98,
      halfSpread * 1.9,
      faceMaterials.bottom,
    );
    baseTopQuad.rotation.x = -Math.PI / 2;
    baseTopQuad.position.y = cardThick + 0.002;
    const baseBottomQuad = createTexturedQuad(
      W * 0.98,
      halfSpread * 1.9,
      faceMaterials.bottom,
    );
    baseBottomQuad.rotation.x = Math.PI / 2;
    baseBottomQuad.position.y = -0.001;

    root.add(frontLeg, backLeg, topApexStrip, baseBridge, baseTopQuad, baseBottomQuad);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      const a = 0.24 + t * 0.14;
      frontLeg.rotation.x = -a;
      backLeg.rotation.x = a;
      frontLeg.position.y = legH * Math.cos(a);
      backLeg.position.y = legH * Math.cos(a);
      topApexStrip.position.y = legH * Math.cos(a) + cardThick * 0.6;
    };
  } else if (archetype === 'rollup-standee') {
    const cassetteH = Math.max(0.08, H * 0.085);
    const cassetteD = Math.max(0.24, W * 0.36);

    // Anodized aluminium cassette housing + two swiveling feet + branded endcaps & base plate
    const cassetteW = W * 1.06;
    const cassette = new THREE.Mesh(
      new THREE.BoxGeometry(cassetteW, cassetteH, cassetteD),
      metallicMat,
    );
    cassette.position.y = cassetteH / 2;
    const casLeftCap = createTexturedQuad(cassetteD * 0.94, cassetteH * 0.9, faceMaterials.left);
    casLeftCap.rotation.y = -Math.PI / 2;
    casLeftCap.position.set(-cassetteW / 2 - 0.002, cassetteH / 2, 0);
    const casRightCap = createTexturedQuad(cassetteD * 0.94, cassetteH * 0.9, faceMaterials.right);
    casRightCap.rotation.y = Math.PI / 2;
    casRightCap.position.set(cassetteW / 2 + 0.002, cassetteH / 2, 0);
    const casTopQuad = createTexturedQuad(cassetteW * 0.96, cassetteD * 0.9, faceMaterials.bottom);
    casTopQuad.rotation.x = -Math.PI / 2;
    casTopQuad.position.set(0, cassetteH + 0.002, 0);
    const casBotQuad = createTexturedQuad(cassetteW * 0.96, cassetteD * 0.9, faceMaterials.bottom);
    casBotQuad.rotation.x = Math.PI / 2;
    casBotQuad.position.set(0, -0.001, 0);
    root.add(cassette, casLeftCap, casRightCap, casTopQuad, casBotQuad);

    for (const fx of [-W * 0.36, W * 0.36]) {
      const foot = new THREE.Mesh(
        new THREE.BoxGeometry(0.07, 0.018, cassetteD * 1.5),
        darkEdgeMat,
      );
      foot.position.set(fx, 0.009, 0);
      root.add(foot);
    }

    // Rear telescopic aluminium pole + top clamp rail
    const pole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.022, H + cassetteH, 16),
      metallicMat,
    );
    pole.position.set(0, (H + cassetteH) / 2, -0.05);
    root.add(pole);

    const bannerGroup = new THREE.Group();
    const bannerMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(W, H),
      faceMaterials.front,
    );
    bannerMesh.position.set(0, H / 2 + cassetteH, 0.005);
    const bannerBackMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(W, H),
      faceMaterials.back,
    );
    bannerBackMesh.rotation.y = Math.PI;
    bannerBackMesh.position.set(0, H / 2 + cassetteH, 0.001);

    const clampH = 0.052;
    const clampD = 0.050;
    const topClamp = new THREE.Mesh(
      new THREE.BoxGeometry(W * 1.03, clampH, clampD),
      metallicMat,
    );
    topClamp.position.set(0, H + cassetteH + 0.015, 0);
    const clampFrontQuad = createTexturedQuad(W * 1.01, clampH * 0.9, faceMaterials.top);
    clampFrontQuad.position.set(0, H + cassetteH + 0.015, clampD / 2 + 0.002);
    const clampTopQuad = createTexturedQuad(W * 1.01, clampD * 0.9, faceMaterials.top);
    clampTopQuad.rotation.x = -Math.PI / 2;
    clampTopQuad.position.set(0, H + cassetteH + 0.015 + clampH / 2 + 0.002, 0);

    bannerGroup.add(
      bannerMesh,
      bannerBackMesh,
      topClamp,
      clampFrontQuad,
      clampTopQuad,
    );
    root.add(bannerGroup);

    applyOpenAmount = (open) => {
      const scaleY = 1 - THREE.MathUtils.clamp(open, 0, 0.85);
      bannerMesh.scale.y = scaleY;
      bannerBackMesh.scale.y = scaleY;
      bannerMesh.position.y = (H * scaleY) / 2 + cassetteH;
      bannerBackMesh.position.y = (H * scaleY) / 2 + cassetteH;
      const topY = H * scaleY + cassetteH + 0.015;
      topClamp.position.y = topY;
      clampFrontQuad.position.y = topY;
      clampTopQuad.position.y = topY + clampH / 2 + 0.002;
    };
  } else if (archetype === 'desk-calendar') {
    const baseThick = 0.024;
    const standD = Math.max(0.55, H * 0.56);
    const baseStripH = H * 0.16;
    const legH = H + baseStripH;

    // Dark Kappa tent stand A-frame stopping cleanly inside the wiro spine channel
    const tentMat = darkEdgeMat;
    const standFront = new THREE.Mesh(
      new THREE.BoxGeometry(W, legH * 0.96, baseThick),
      tentMat,
    );
    standFront.position.set(0, legH * 0.465, standD * 0.2);
    standFront.rotation.x = -0.22;

    const standBack = new THREE.Mesh(
      new THREE.BoxGeometry(W, legH * 0.96, baseThick),
      tentMat,
    );
    standBack.position.set(0, legH * 0.465, -standD * 0.2);
    standBack.rotation.x = 0.22;

    const standBottom = new THREE.Mesh(
      new THREE.BoxGeometry(W, baseThick, standD * 0.92),
      tentMat,
    );
    standBottom.position.y = baseThick / 2;
    const standBottomQuad = createTexturedQuad(
      W * 0.96,
      standD * 0.86,
      faceMaterials.bottom,
    );
    standBottomQuad.rotation.x = Math.PI / 2;
    standBottomQuad.position.set(0, -0.001, 0);
    root.add(standFront, standBack, standBottom, standBottomQuad);

    // Slanted side edge strips showing stacked calendar leaves / Kappa board
    const sideL = createTexturedQuad(baseThick * 1.4, legH * 0.94, faceMaterials.left);
    sideL.rotation.y = -Math.PI / 2;
    sideL.rotation.x = -0.22;
    sideL.position.set(-W / 2 - 0.002, legH * 0.465, standD * 0.2);
    const sideR = createTexturedQuad(baseThick * 1.4, legH * 0.94, faceMaterials.right);
    sideR.rotation.y = Math.PI / 2;
    sideR.rotation.x = -0.22;
    sideR.position.set(W / 2 + 0.002, legH * 0.465, standD * 0.2);
    root.add(sideL, sideR);

    // Base branding strip mounted flush on front tent bottom (maps to faceMaterials.bottom)
    const baseStripQuad = createTexturedQuad(
      W * 0.96,
      baseStripH * 0.90,
      faceMaterials.bottom,
    );
    baseStripQuad.position.set(
      0,
      -(legH * 0.96) / 2 + baseStripH * 0.48,
      baseThick / 2 + 0.0025,
    );
    standFront.add(baseStripQuad);

    // Authentic 11-station Twin-Loop Chrome Wire-O Binding across the top spine
    const leafW = W * 0.96;
    const leafH = H * 0.87;
    const wiroY = legH * 0.945;
    const ringR = Math.max(0.046, Math.min(0.062, H * 0.058));
    const wireTube = Math.max(0.010, ringR * 0.225);
    const ringCenterY = wiroY + ringR * 0.34;

    // Slim recessed top spine cap sitting inside the wire core so coils wrap completely proud
    const spineCoreQuad = createTexturedQuad(W * 0.94, baseThick * 1.35, faceMaterials.top);
    spineCoreQuad.rotation.x = -Math.PI / 2;
    spineCoreQuad.position.set(0, wiroY + 0.002, 0);
    root.add(spineCoreQuad);

    const wiroAssembly = buildWiroCoilSection(
      DESK_WIRO_U,
      W,
      ringCenterY,
      0,
      ringR,
      wireTube,
    );
    root.add(wiroAssembly);

    const leafBackQuad = createTexturedQuad(
      W * 0.96,
      legH * 0.88,
      faceMaterials.back,
    );
    leafBackQuad.rotation.y = Math.PI;
    leafBackQuad.position.set(0, 0.015, -baseThick / 2 - 0.004);
    standBack.add(leafBackQuad);

    const sheetMats =
      calendarDeck && calendarDeck.materials.length === 12
        ? calendarDeck.materials
        : CALENDAR_2026_MONTHS.map(() => faceMaterials.front);
    const reverseMat = calendarDeck?.reverseMaterial ?? faceMaterials.back;

    const sheetCount = 12;
    const stackStep = 0.0026;
    const frontBaseZ = baseThick / 2 + 0.012;
    const backBaseZ = baseThick / 2 + 0.012;
    const hingeY = ringCenterY - ringR * 0.12;
    const frontTilt = -0.22;
    const backTilt = -(Math.PI * 2 - 0.22);

    const pageEntries: {
      pivot: THREE.Group;
      sheetHolder: THREE.Group;
      startZ: number;
      endZ: number;
    }[] = [];

    for (let m = 0; m < sheetCount; m++) {
      const pivot = new THREE.Group();
      pivot.position.set(0, hingeY, 0);

      const sheetHolder = new THREE.Group();
      const startZ = frontBaseZ + (sheetCount - 1 - m) * stackStep;
      const endZ = -(backBaseZ + m * stackStep);
      sheetHolder.position.set(0, -ringR * 0.46 - leafH / 2, startZ);

      const frontQ = createTexturedQuad(leafW, leafH, sheetMats[m]);
      frontQ.position.z = 0.0012;

      const backQ = createTexturedQuad(leafW, leafH, reverseMat);
      backQ.rotation.y = Math.PI;
      backQ.position.z = -0.0012;

      sheetHolder.add(frontQ, backQ);
      pivot.add(sheetHolder);
      pivot.rotation.x = frontTilt;
      root.add(pivot);

      pageEntries.push({ pivot, sheetHolder, startZ, endZ });
    }

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      const progress = t * (sheetCount - 1);
      for (let m = 0; m < sheetCount; m++) {
        const entry = pageEntries[m];
        const rawU = m < sheetCount - 1 ? THREE.MathUtils.clamp(progress - m, 0, 1) : 0;
        const eased = rawU * rawU * (3 - 2 * rawU);
        entry.pivot.rotation.x = THREE.MathUtils.lerp(frontTilt, backTilt, eased);
        // Smooth radial stack transition + gentle arc lift at top of wiro spine
        entry.sheetHolder.position.z =
          THREE.MathUtils.lerp(entry.startZ, entry.endZ, eased) +
          Math.sin(eased * Math.PI) * 0.025;
      }
    };
  } else if (archetype === 'wall-calendar') {
    const sheetThick = 0.011;
    const standStemH = 0.06;
    const midY = H / 2 + standStemH;
    const easelFrame = new THREE.Mesh(
      new THREE.BoxGeometry(W, H, sheetThick),
      coreMat,
    );
    easelFrame.position.set(0, midY, 0);

    const posterBackQuad = createTexturedQuad(W, H, faceMaterials.back);
    posterBackQuad.rotation.y = Math.PI;
    posterBackQuad.position.set(0, midY, -sheetThick / 2 - 0.0015);

    const sideLeftQuad = createTexturedQuad(sheetThick, H, faceMaterials.left);
    sideLeftQuad.rotation.y = -Math.PI / 2;
    sideLeftQuad.position.set(-W / 2 - 0.0015, midY, 0);
    const sideRightQuad = createTexturedQuad(sheetThick, H, faceMaterials.right);
    sideRightQuad.rotation.y = Math.PI / 2;
    sideRightQuad.position.set(W / 2 + 0.0015, midY, 0);

    // Real Fine 14-Loop Twin-Loop Chrome Wire-O Binding + Low-Profile Wire Hanger Hook
    const wiroY = H + standStemH;
    const ringR = Math.max(0.021, Math.min(0.028, W * 0.026));
    const wireTube = Math.max(0.0040, ringR * 0.165);
    const ringCenterY = wiroY + ringR * 0.18;

    const topSpineCap = createTexturedQuad(W * 0.992, sheetThick, faceMaterials.top);
    topSpineCap.rotation.x = -Math.PI / 2;
    topSpineCap.position.set(0, wiroY + 0.0015, 0);

    // Compact semicircular thumb-cut recess at top center of backing board
    const thumbCutDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(
        W * 0.024,
        W * 0.024,
        sheetThick * 1.05,
        24,
        1,
        false,
        -Math.PI * 0.5,
        Math.PI,
      ),
      punchMat,
    );
    thumbCutDisc.rotation.x = Math.PI / 2;
    thumbCutDisc.position.set(0, wiroY - 0.001, 0);

    // Left 7 twin-loop coils & Right 7 twin-loop coils (slim realistic wall-calendar Wire-O)
    const leftWiro = buildWiroCoilSection(
      WALL_WIRO_U.slice(0, 7),
      W,
      ringCenterY,
      0,
      ringR,
      wireTube,
    );
    const rightWiro = buildWiroCoilSection(
      WALL_WIRO_U.slice(7),
      W,
      ringCenterY,
      0,
      ringR,
      wireTube,
    );

    // Delicate chrome center wall hanger wire connecting the left & right Wire-O banks
    const hangerHalfW = W * 0.088;
    const hangerPeakY = ringCenterY + ringR * 1.48;
    const hangerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-hangerHalfW, ringCenterY + ringR * 0.12, -ringR * 0.78),
      new THREE.Vector3(-W * 0.068, ringCenterY + ringR * 0.36, -0.002),
      new THREE.Vector3(-W * 0.038, ringCenterY + ringR * 0.98, 0.002),
      new THREE.Vector3(0, hangerPeakY, 0.003),
      new THREE.Vector3(W * 0.038, ringCenterY + ringR * 0.98, 0.002),
      new THREE.Vector3(W * 0.068, ringCenterY + ringR * 0.36, -0.002),
      new THREE.Vector3(hangerHalfW, ringCenterY + ringR * 0.12, -ringR * 0.78),
    ]);
    const hangHookMesh = new THREE.Mesh(
      new THREE.TubeGeometry(hangerCurve, 36, wireTube * 1.0, 10, false),
      wiroMat,
    );

    // Neat anchor ferrules where hanger meets the Wire-O banks
    const anchorGeo = new THREE.CylinderGeometry(
      wireTube * 1.3,
      wireTube * 1.3,
      wireTube * 2.2,
      10,
    );
    const leftAnchor = new THREE.Mesh(anchorGeo, wiroMat);
    leftAnchor.rotation.z = Math.PI / 2;
    leftAnchor.position.set(-hangerHalfW, ringCenterY + ringR * 0.12, -ringR * 0.78);
    const rightAnchor = leftAnchor.clone();
    rightAnchor.position.x = hangerHalfW;

    const botTrimQuad = createTexturedQuad(W, sheetThick, faceMaterials.bottom);
    botTrimQuad.rotation.x = Math.PI / 2;
    botTrimQuad.position.set(0, standStemH - 0.0015, 0);

    root.add(
      easelFrame,
      posterBackQuad,
      sideLeftQuad,
      sideRightQuad,
      topSpineCap,
      thumbCutDisc,
      leftWiro,
      rightWiro,
      hangHookMesh,
      leftAnchor,
      rightAnchor,
      botTrimQuad,
    );

    // 12 Stacked Monthly Pages hinged directly through the slim twin-loop Wire-O rings (JAN..DEC 2026)
    const sheetMats =
      calendarDeck && calendarDeck.materials.length === 12
        ? calendarDeck.materials
        : CALENDAR_2026_MONTHS.map(() => faceMaterials.front);
    const reverseMat = calendarDeck?.reverseMaterial ?? faceMaterials.back;

    const sheetCount = 12;
    const stackStep = 0.0016;
    const frontStartOffset = sheetThick / 2 + 0.0025;
    const backEndOffset = sheetThick / 2 + 0.0035;
    const hingeY = ringCenterY - ringR * 0.08;
    const pageH = H * 0.982;
    const pageW = W * 0.992;

    const pageEntries: {
      pivot: THREE.Group;
      sheetHolder: THREE.Group;
      startZ: number;
      endZ: number;
    }[] = [];

    for (let m = 0; m < sheetCount; m++) {
      const pivot = new THREE.Group();
      pivot.position.set(0, hingeY, 0);

      const sheetHolder = new THREE.Group();
      const startZ = frontStartOffset + (sheetCount - 1 - m) * stackStep;
      const endZ = -(backEndOffset + m * stackStep);
      sheetHolder.position.set(0, -ringR * 0.34 - pageH / 2, startZ);

      const frontQ = createTexturedQuad(pageW, pageH, sheetMats[m]);
      frontQ.position.z = 0.001;

      const backQ = createTexturedQuad(pageW, pageH, reverseMat);
      backQ.rotation.y = Math.PI;
      backQ.position.z = -0.001;

      sheetHolder.add(frontQ, backQ);
      pivot.add(sheetHolder);
      root.add(pivot);

      pageEntries.push({ pivot, sheetHolder, startZ, endZ });
    }

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      const progress = t * (sheetCount - 1);
      for (let m = 0; m < sheetCount; m++) {
        const entry = pageEntries[m];
        const rawU = m < sheetCount - 1 ? THREE.MathUtils.clamp(progress - m, 0, 1) : 0;
        const eased = rawU * rawU * (3 - 2 * rawU);
        entry.pivot.rotation.x = -eased * (Math.PI * 2 - 0.06);
        entry.sheetHolder.position.z =
          THREE.MathUtils.lerp(entry.startZ, entry.endZ, eased) +
          Math.sin(eased * Math.PI) * 0.022;
      }
    };
  } else if (archetype === 'gum-pad') {
    const padThick = Math.max(0.15, D * 0.95);
    const tiltAngle = 0.55;
    const padGroup = new THREE.Group();

    const backingBoard = new THREE.Mesh(
      new THREE.BoxGeometry(W, 0.025, H),
      new THREE.MeshStandardMaterial({ color: '#9C7A54', roughness: 0.9 }),
    );
    backingBoard.position.y = 0.0125;

    const backBoardUnderQuad = createTexturedQuad(
      W * 0.98,
      H * 0.98,
      faceMaterials.back,
    );
    backBoardUnderQuad.rotation.set(Math.PI / 2, 0, Math.PI);
    backBoardUnderQuad.position.y = -0.002;

    const sheetStack = new THREE.Mesh(
      new THREE.BoxGeometry(W * 0.99, padThick, H * 0.99),
      new THREE.MeshStandardMaterial({ color: '#FBF9F4', roughness: 0.85 }),
    );
    sheetStack.position.y = 0.025 + padThick / 2;

    // Ruled sheet-stack Left & Right faces + bottom stack face
    const stackLeftQuad = createTexturedQuad(H * 0.99, padThick, faceMaterials.left);
    stackLeftQuad.rotation.y = -Math.PI / 2;
    stackLeftQuad.position.set(-W * 0.495 - 0.002, 0.025 + padThick / 2, 0);

    const stackRightQuad = createTexturedQuad(H * 0.99, padThick, faceMaterials.right);
    stackRightQuad.rotation.y = Math.PI / 2;
    stackRightQuad.position.set(W * 0.495 + 0.002, 0.025 + padThick / 2, 0);

    const stackBottomQuad = createTexturedQuad(
      W * 0.99,
      padThick + 0.02,
      faceMaterials.bottom,
    );
    stackBottomQuad.position.set(0, 0.015 + padThick / 2, H * 0.495 + 0.002);

    // Top gummed binding strip + textured top bind face
    const gumD = H * 0.075;
    const gumHeader = new THREE.Mesh(
      new THREE.BoxGeometry(W * 0.99, padThick + 0.015, gumD),
      new THREE.MeshStandardMaterial({ color: '#D8006C', roughness: 0.4 }),
    );
    gumHeader.position.set(0, 0.025 + padThick / 2, -H / 2 + gumD / 2);

    const gumTopQuad = createTexturedQuad(W * 0.99, gumD, faceMaterials.top);
    gumTopQuad.rotation.x = -Math.PI / 2;
    gumTopQuad.position.set(0, 0.034 + padThick, -H / 2 + gumD / 2);

    const gumRearQuad = createTexturedQuad(W * 0.99, padThick + 0.015, faceMaterials.top);
    gumRearQuad.rotation.y = Math.PI;
    gumRearQuad.position.set(0, 0.025 + padThick / 2, -H / 2 - 0.002);

    const topSheet = createTexturedQuad(W * 0.99, H * 0.99, faceMaterials.front);
    topSheet.rotation.x = -Math.PI / 2;
    topSheet.position.y = 0.026 + padThick + 0.002;

    padGroup.add(
      backingBoard,
      backBoardUnderQuad,
      sheetStack,
      stackLeftQuad,
      stackRightQuad,
      stackBottomQuad,
      gumHeader,
      gumTopQuad,
      gumRearQuad,
      topSheet,
    );
    padGroup.rotation.x = tiltAngle;
    padGroup.position.set(0, Math.sin(tiltAngle) * (H / 2) + 0.02, 0);
    root.add(padGroup);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      topSheet.position.y = 0.026 + padThick + 0.002 + t * 0.04;
      topSheet.rotation.x = -Math.PI / 2 - t * 0.25;
    };
  } else if (archetype === 'dangler-drop') {
    // Authentic Overhead Suspended Ceiling/Aisle Circular Die-Cut Retail Dangler
    const discR = Math.min(W, H) * 0.45;
    const thick = 0.022;
    const discMidY = discR + 0.16;
    const grommetY = discMidY + discR * 0.87;
    const ceilingY = discMidY + discR + 0.34;
    const pivotY = ceilingY - 0.018;

    // Stationary brushed aluminum / PVC ceiling clip rail & suspension eyelet
    const ceilingClipBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.024, 0.048),
      metallicMat,
    );
    ceilingClipBar.position.set(0, ceilingY, 0);
    const ceilingClipHook = new THREE.Mesh(
      new THREE.TorusGeometry(0.013, 0.0035, 8, 16),
      metallicMat,
    );
    ceilingClipHook.position.set(0, pivotY, 0);
    root.add(ceilingClipBar, ceilingClipHook);

    // Suspended hanging card group pivoting directly from the ceiling clip hook
    const wobblerGroup = new THREE.Group();
    wobblerGroup.position.set(0, pivotY, 0);
    const relDiscMidY = discMidY - pivotY;
    const relGrommetY = grommetY - pivotY;

    const discBody = new THREE.Mesh(
      new THREE.CylinderGeometry(discR, discR, thick, 64),
      coreMat,
    );
    discBody.rotation.x = Math.PI / 2;
    discBody.position.y = relDiscMidY;

    // Die-cut rim edge mapped to top/right/bottom/left
    const rimArcs: { face: BoxFaceId; start: number }[] = [
      { face: 'top', start: -Math.PI / 4 },
      { face: 'right', start: Math.PI / 4 },
      { face: 'bottom', start: Math.PI * 0.75 },
      { face: 'left', start: -Math.PI * 0.75 },
    ];
    for (const arc of rimArcs) {
      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(
          discR + 0.0015,
          discR + 0.0015,
          thick,
          20,
          1,
          true,
          arc.start,
          Math.PI / 2,
        ),
        faceMaterials[arc.face],
      );
      rim.rotation.x = Math.PI / 2;
      rim.position.y = relDiscMidY;
      wobblerGroup.add(rim);
    }

    const frontFace = new THREE.Mesh(
      new THREE.CircleGeometry(discR * 0.992, 64),
      faceMaterials.front,
    );
    frontFace.position.set(0, relDiscMidY, thick / 2 + 0.0015);

    const backFace = new THREE.Mesh(
      new THREE.CircleGeometry(discR * 0.992, 64),
      faceMaterials.back,
    );
    backFace.rotation.y = Math.PI;
    backFace.position.set(0, relDiscMidY, -thick / 2 - 0.0015);

    // Real punched hanging eyelet hole + chrome grommet ring at top of disc
    const grommetHole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, thick + 0.006, 18),
      punchMat,
    );
    grommetHole.rotation.x = Math.PI / 2;
    grommetHole.position.set(0, relGrommetY, 0);

    const grommetRingF = new THREE.Mesh(
      new THREE.TorusGeometry(0.016, 0.004, 10, 22),
      metallicMat,
    );
    grommetRingF.position.set(0, relGrommetY, thick / 2 + 0.002);
    const grommetRingB = grommetRingF.clone();
    grommetRingB.position.z = -thick / 2 - 0.002;

    // Fine clear nylon filament thread suspending the dangler from the ceiling clip
    const cordLen = Math.max(0.12, pivotY - grommetY);
    const cordMat = new THREE.MeshPhysicalMaterial({
      color: '#E5F2FF',
      roughness: 0.14,
      transmission: 0.55,
      transparent: true,
      opacity: 0.78,
    });
    const hangingCord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.004, 0.004, cordLen, 10),
      cordMat,
    );
    hangingCord.position.set(0, -cordLen / 2, 0);

    wobblerGroup.add(
      discBody,
      frontFace,
      backFace,
      grommetHole,
      grommetRingF,
      grommetRingB,
      hangingCord,
    );
    root.add(wobblerGroup);

    applyOpenAmount = (open) => {
      const t = THREE.MathUtils.clamp(open, 0, 1);
      wobblerGroup.rotation.z = Math.sin(t * Math.PI) * 0.14;
      wobblerGroup.rotation.y = Math.sin(t * Math.PI * 2) * 0.22;
    };
  } else if (archetype === 'bunting-banner') {
    // Curved sagging garland cord with 12 die-cut triangular pennants fanned perpendicularly along the arc (no poles)
    const span = 2.38;
    const halfSpan = span * 0.5;
    const tailExt = 0.15;
    const topY = 1.06;
    const sagY = 0.54;
    const garlandPoint = (x: number) => {
      const xn = x / halfSpan;
      return new THREE.Vector3(
        x,
        topY - sagY * (1 - xn * xn),
        0.025 * Math.max(0, 1 - xn * xn),
      );
    };

    const fullPts: THREE.Vector3[] = [];
    for (let k = 0; k <= 36; k++) {
      const x = -(halfSpan + tailExt) + ((span + tailExt * 2) * k) / 36;
      fullPts.push(garlandPoint(x));
    }
    const stringCurve = new THREE.CatmullRomCurve3(fullPts);
    const stringMesh = new THREE.Mesh(
      new THREE.TubeGeometry(stringCurve, 72, 0.006, 8, false),
      darkEdgeMat,
    );
    root.add(stringMesh);

    const innerPts: THREE.Vector3[] = [];
    for (let k = 0; k <= 36; k++) {
      const x = -halfSpan + (span * k) / 36;
      innerPts.push(garlandPoint(x));
    }
    const innerCurve = new THREE.CatmullRomCurve3(innerPts);

    const flagCount = 12;
    const flagRatio = THREE.MathUtils.clamp(H / Math.max(0.1, W), 1.24, 1.56);
    const flagThick = 0.0085;
    const ht = flagThick * 0.5;

    for (let idx = 0; idx < flagCount; idx++) {
      const u0 = idx / flagCount + 0.0018;
      const u1 = (idx + 1) / flagCount - 0.0018;
      const pL = innerCurve.getPointAt(u0);
      const pR = innerCurve.getPointAt(u1);
      const chord = new THREE.Vector3().subVectors(pR, pL);
      const chordW = chord.length();
      // Downward perpendicular normal in XY plane fans flags radially around the sagging garland curve
      const downDir = new THREE.Vector3(chord.y, -chord.x, 0).normalize();
      const midTop = new THREE.Vector3().addVectors(pL, pR).multiplyScalar(0.5);
      const swayZ = (idx % 2 === 0 ? 1 : -1) * 0.0035;
      const pTip = midTop
        .clone()
        .addScaledVector(downDir, chordW * flagRatio)
        .add(new THREE.Vector3(0, 0, swayZ));

      const eLeft = new THREE.Vector3().subVectors(pTip, pL);
      const frontN = new THREE.Vector3().crossVectors(eLeft, chord).normalize();

      const fL = pL.clone().addScaledVector(frontN, ht);
      const fR = pR.clone().addScaledVector(frontN, ht);
      const fT = pTip.clone().addScaledVector(frontN, ht);
      const bL = pL.clone().addScaledVector(frontN, -ht);
      const bR = pR.clone().addScaledVector(frontN, -ht);
      const bT = pTip.clone().addScaledVector(frontN, -ht);

      const frontGeo = new THREE.BufferGeometry();
      frontGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(
          [fL.x, fL.y, fL.z, fT.x, fT.y, fT.z, fR.x, fR.y, fR.z],
          3,
        ),
      );
      frontGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 0.5, 0, 1, 1], 2));
      frontGeo.setIndex([0, 1, 2]);
      frontGeo.computeVertexNormals();
      const frontTri = new THREE.Mesh(frontGeo, faceMaterials.front);

      const backGeo = new THREE.BufferGeometry();
      backGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(
          [bR.x, bR.y, bR.z, bT.x, bT.y, bT.z, bL.x, bL.y, bL.z],
          3,
        ),
      );
      backGeo.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 0.5, 0, 1, 1], 2));
      backGeo.setIndex([0, 1, 2]);
      backGeo.computeVertexNormals();
      const backTri = new THREE.Mesh(backGeo, faceMaterials.back);

      const leftEdge = createQuadFromCorners(
        [bT.x, bT.y, bT.z],
        [fT.x, fT.y, fT.z],
        [bL.x, bL.y, bL.z],
        [fL.x, fL.y, fL.z],
        faceMaterials.left,
      );
      const rightEdge = createQuadFromCorners(
        [fT.x, fT.y, fT.z],
        [bT.x, bT.y, bT.z],
        [fR.x, fR.y, fR.z],
        [bR.x, bR.y, bR.z],
        faceMaterials.right,
      );
      const topEdge = createQuadFromCorners(
        [fL.x, fL.y, fL.z],
        [fR.x, fR.y, fR.z],
        [bL.x, bL.y, bL.z],
        [bR.x, bR.y, bR.z],
        faceMaterials.top,
      );

      root.add(frontTri, backTri, leftEdge, rightEdge, topEdge);
    }
  } else if (archetype === 'promo-pen') {
    const barrelR = 0.068;
    const penCenterY = 0.165;

    const createHorizontalBarrelSegment = (
      rTop: number,
      rBot: number,
      segH: number,
      thetaStart: number,
      thetaLength: number,
      mat: THREE.Material,
      backRead: boolean,
    ) => {
      const segGeo = new THREE.CylinderGeometry(
        rTop,
        rBot,
        segH,
        28,
        1,
        true,
        thetaStart,
        thetaLength,
      );
      const uvAttr = segGeo.attributes.uv as THREE.BufferAttribute;
      for (let i = 0; i < uvAttr.count; i++) {
        const gu = uvAttr.getX(i);
        const gv = uvAttr.getY(i);
        if (backRead) {
          uvAttr.setXY(i, gv, 1 - gu);
        } else {
          uvAttr.setXY(i, 1 - gv, gu);
        }
      }
      uvAttr.needsUpdate = true;
      return new THREE.Mesh(segGeo, mat);
    };

    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: '#E4E7ED',
      roughness: 0.14,
      metalness: 0.94,
      clearcoat: 0.55,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.45,
    });
    const rubberGripMat = new THREE.MeshStandardMaterial({
      color: '#171A22',
      roughness: 0.88,
      metalness: 0.05,
    });
    const slateStandMat = new THREE.MeshStandardMaterial({
      color: '#1B1F29',
      roughness: 0.72,
      metalness: 0.18,
    });

    // ── Sculpted Architectural Pen Cradle Stand ──
    const standBaseShape = new THREE.Shape();
    const bw = 0.58;
    const bd = 0.19;
    const br = 0.022;
    standBaseShape.moveTo(-bw + br, -bd);
    standBaseShape.lineTo(bw - br, -bd);
    standBaseShape.quadraticCurveTo(bw, -bd, bw, -bd + br);
    standBaseShape.lineTo(bw, bd - br);
    standBaseShape.quadraticCurveTo(bw, bd, bw - br, bd);
    standBaseShape.lineTo(-bw + br, bd);
    standBaseShape.quadraticCurveTo(-bw, bd, -bw, bd - br);
    standBaseShape.lineTo(-bw, -bd + br);
    standBaseShape.quadraticCurveTo(-bw, -bd, -bw + br, -bd);

    const basePlinthGeo = new THREE.ExtrudeGeometry(standBaseShape, {
      depth: 0.036,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
    basePlinthGeo.rotateX(Math.PI / 2);
    const basePlinth = new THREE.Mesh(basePlinthGeo, slateStandMat);
    basePlinth.position.set(0, 0.044, 0);
    root.add(basePlinth);

    // Two grooved U-saddles physically cradling the pen barrel cleanly
    const buildCradleSaddle = (xPos: number, cradleR: number) => {
      const sShape = new THREE.Shape();
      const hw = cradleR + 0.024;
      const topH = penCenterY - 0.038;
      const cupBottom = penCenterY - cradleR - 0.002;
      sShape.moveTo(-hw, 0.038);
      sShape.lineTo(hw, 0.038);
      sShape.lineTo(hw * 0.84, topH + 0.032);
      sShape.lineTo(cradleR * 0.92, topH + 0.032);
      sShape.absarc(0, penCenterY, cradleR + 0.002, -0.18, Math.PI + 0.18, true);
      sShape.lineTo(-hw * 0.84, topH + 0.032);
      sShape.closePath();
      const sGeo = new THREE.ExtrudeGeometry(sShape, {
        depth: 0.036,
        bevelEnabled: true,
        bevelThickness: 0.003,
        bevelSize: 0.003,
        bevelSegments: 2,
      });
      sGeo.translate(0, 0, -0.018);
      sGeo.rotateY(Math.PI / 2);
      const mesh = new THREE.Mesh(sGeo, chromeMat);
      mesh.position.set(xPos, 0, -0.005);
      // Avoid clipping if saddle cup is too shallow by lifting gently
      if (cupBottom < 0.04) mesh.position.y = 0.04 - cupBottom;
      return mesh;
    };
    root.add(buildCradleSaddle(-0.34, barrelR * 1.0));
    root.add(buildCradleSaddle(0.24, barrelR * 0.95));

    // Tilted Front Display Nameplate + Bottom Under-Base Spec Plate
    const plaqueGroup = new THREE.Group();
    plaqueGroup.position.set(0, 0.094, 0.166);
    plaqueGroup.rotation.x = -0.52;
    const plaqueBacking = new THREE.Mesh(
      new THREE.BoxGeometry(0.64, 0.165, 0.012),
      chromeMat,
    );
    const plaqueFace = createTexturedQuad(0.62, 0.155, faceMaterials.bottom);
    plaqueFace.position.z = 0.007;
    plaqueGroup.add(plaqueBacking, plaqueFace);
    const underBasePlate = createTexturedQuad(0.76, 0.24, faceMaterials.bottom);
    underBasePlate.rotation.x = Math.PI / 2;
    underBasePlate.position.set(0, -0.001, 0);
    root.add(plaqueGroup, underBasePlate);

    // ── Executive Ballpoint Click Pen Assembly (aligned horizontally along World X) ──
    const penGroup = new THREE.Group();
    penGroup.position.set(0.02, penCenterY, 0);
    penGroup.rotation.z = Math.PI / 2;
    penGroup.rotation.x = 0;

    // 1. Main Imprintable Barrel Sleeve (4 horizontal UV-mapped panels covering 360°)
    const mainBarrelLen = 0.68;
    const mainBarrelCenterY = 0.065; // spans y = +0.405 (left/plunger) to y = -0.275 (right/mid)
    const barrelArcs: { face: BoxFaceId; start: number; len: number; backRead: boolean }[] = [
      { face: 'front', start: -Math.PI * (60 / 180), len: Math.PI * (120 / 180), backRead: false },
      { face: 'top', start: Math.PI * (60 / 180), len: Math.PI * (60 / 180), backRead: false },
      { face: 'back', start: Math.PI * (120 / 180), len: Math.PI * (120 / 180), backRead: true },
      { face: 'left', start: -Math.PI * (120 / 180), len: Math.PI * (60 / 180), backRead: false },
    ];
    for (const arc of barrelArcs) {
      const seg = createHorizontalBarrelSegment(
        barrelR,
        barrelR * 0.96,
        mainBarrelLen,
        arc.start,
        arc.len,
        faceMaterials[arc.face],
        arc.backRead,
      );
      seg.position.y = mainBarrelCenterY;
      penGroup.add(seg);
    }

    // 2. Plunger Collar, Twin Chrome Rings & Stepped Click Mechanism (left end: y = +0.405 .. +0.72)
    const clipCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelR * 1.02, barrelR * 1.01, 0.062, 32),
      chromeMat,
    );
    clipCollar.position.y = 0.436;
    const collarRingTop = new THREE.Mesh(
      new THREE.TorusGeometry(barrelR * 1.025, 0.0045, 10, 32),
      chromeMat,
    );
    collarRingTop.rotation.x = Math.PI / 2;
    collarRingTop.position.y = 0.466;
    const collarRingBot = new THREE.Mesh(
      new THREE.TorusGeometry(barrelR * 1.015, 0.0045, 10, 32),
      chromeMat,
    );
    collarRingBot.rotation.x = Math.PI / 2;
    collarRingBot.position.y = 0.406;

    const plungerNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelR * 0.72, barrelR * 0.94, 0.06, 32),
      chromeMat,
    );
    plungerNeck.position.y = 0.495;
    const plungerBtn = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelR * 0.56, barrelR * 0.66, 0.14, 32),
      chromeMat,
    );
    plungerBtn.position.y = 0.59;
    const plungerDome = new THREE.Mesh(
      new THREE.SphereGeometry(barrelR * 0.56, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.5),
      chromeMat,
    );
    plungerDome.scale.y = 0.38;
    plungerDome.position.y = 0.66;
    penGroup.add(clipCollar, collarRingTop, collarRingBot, plungerNeck, plungerBtn, plungerDome);

    // 3. Sculpted Bent Spring-Steel Pocket Clip mounted cleanly along TOP (+X_local = World +Y)
    const clipShape = new THREE.Shape();
    clipShape.moveTo(barrelR * 0.92, 0.448);
    clipShape.lineTo(barrelR * 1.46, 0.448);
    clipShape.quadraticCurveTo(barrelR * 1.58, 0.448, barrelR * 1.56, 0.37);
    clipShape.lineTo(barrelR * 1.44, 0.06);
    clipShape.quadraticCurveTo(barrelR * 1.38, -0.015, barrelR * 1.12, -0.01);
    clipShape.quadraticCurveTo(barrelR * 1.04, -0.005, barrelR * 1.08, 0.045);
    clipShape.lineTo(barrelR * 1.24, 0.065);
    clipShape.lineTo(barrelR * 1.32, 0.365);
    clipShape.quadraticCurveTo(barrelR * 1.32, 0.408, barrelR * 0.92, 0.412);
    clipShape.closePath();

    const clipGeo = new THREE.ExtrudeGeometry(clipShape, {
      depth: 0.028,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.0025,
      bevelSegments: 3,
    });
    clipGeo.translate(0, 0, -0.014);
    const clipMesh = new THREE.Mesh(clipGeo, chromeMat);
    penGroup.add(clipMesh);

    // 4. Mid-Barrel Chrome Divider Ring (y = -0.275)
    const midBand = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelR * 0.975, barrelR * 0.965, 0.022, 32),
      chromeMat,
    );
    midBand.position.y = -0.285;
    penGroup.add(midBand);

    // 5. Contoured Ergonomic Grip Sleeve (y = -0.296 .. -0.506) with Tactile Rubber Rings
    const gripLen = 0.21;
    const gripCenterY = -0.401;
    const gripFront = createHorizontalBarrelSegment(
      barrelR * 0.96,
      barrelR * 0.87,
      gripLen,
      -Math.PI / 2,
      Math.PI,
      faceMaterials.right,
      false,
    );
    gripFront.position.y = gripCenterY;
    const gripBack = createHorizontalBarrelSegment(
      barrelR * 0.96,
      barrelR * 0.87,
      gripLen,
      Math.PI / 2,
      Math.PI,
      faceMaterials.right,
      true,
    );
    gripBack.position.y = gripCenterY;
    penGroup.add(gripFront, gripBack);

    for (const [idx, ry] of [-0.445, -0.468, -0.491].entries()) {
      const rRadius = barrelR * (0.902 - idx * 0.014);
      const gripRing = new THREE.Mesh(
        new THREE.TorusGeometry(rRadius, 0.0036, 10, 32),
        rubberGripMat,
      );
      gripRing.rotation.x = Math.PI / 2;
      gripRing.position.y = ry;
      penGroup.add(gripRing);
    }

    // 6. Chrome Front Ferrule, Curved Ogive Nose Cone, Fine Nib & Carbide Ink Ball
    const noseFerrule = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelR * 0.88, barrelR * 0.85, 0.022, 32),
      chromeMat,
    );
    noseFerrule.position.y = -0.516;

    const ogivePts: THREE.Vector2[] = [];
    for (let i = 16; i >= 0; i--) {
      const t = i / 16;
      const py = -0.526 - t * 0.21;
      // Smooth curved executive bullet-ogive taper (bottom-to-top for outward Lathe normals)
      const pr = barrelR * 0.84 * Math.pow(1 - t * 0.78, 0.78);
      ogivePts.push(new THREE.Vector2(pr, py));
    }
    const ogiveCone = new THREE.Mesh(new THREE.LatheGeometry(ogivePts, 32), chromeMat);

    const writingNib = new THREE.Mesh(
      new THREE.CylinderGeometry(0.0085, 0.0135, 0.044, 20),
      chromeMat,
    );
    writingNib.position.y = -0.756;

    const inkBall = new THREE.Mesh(
      new THREE.SphereGeometry(0.0085, 16, 12),
      rubberGripMat,
    );
    inkBall.position.y = -0.78;

    penGroup.add(noseFerrule, ogiveCone, writingNib, inkBall);
    root.add(penGroup);
  }

  enableShadowsRecursive(root, true, true);
  root.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      if (child.userData?.noSelfShadow) child.receiveShadow = false;
      if (child.userData?.noCastShadow) child.castShadow = false;
    }
  });
  return { root, applyOpenAmount };
}

export const Mockup3DViewport = forwardRef<
  Mockup3DViewportHandle,
  Mockup3DViewportProps
>(function Mockup3DViewport(
  {
    archetype,
    dimensions,
    productName,
    sizeLabel,
    faceArtworks,
    finish,
    backdrop,
    openAmount,
    autoRotate,
    cameraPresetSignal,
    calendarAccentColor = '#D8006C',
    isPrecomposedCalendarFront = true,
    calendarMonthPhotos,
    artworkOrientation,
    sizeId,
    onWebGLError,
  },
  ref,
) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const modelHolderRef = useRef<THREE.Group | null>(null);
  const shadowDiscRef = useRef<THREE.Mesh | null>(null);
  const animRefsRef = useRef<AnimatedModelRefs | null>(null);

  const isSoftwareGlRef = useRef<boolean>(false);
  const dimensionsRef = useRef<NormalizedBoxDimensions>(dimensions);
  dimensionsRef.current = dimensions;
  const openTargetRef = useRef<number>(openAmount);
  const currentOpenRef = useRef<number>(openAmount);
  const autoRotateRef = useRef<boolean>(autoRotate);
  const prevAutoRotateRef = useRef<boolean>(autoRotate);
  const resetSpinToZeroRef = useRef<boolean>(false);
  const cameraTargetPosRef = useRef<THREE.Vector3 | null>(null);
  const cameraTargetLookRef = useRef<THREE.Vector3 | null>(null);

  const imageCacheRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const faceCanvasesRef = useRef<Record<BoxFaceId, HTMLCanvasElement> | null>(
    null,
  );
  const faceTexturesRef = useRef<Record<BoxFaceId, THREE.CanvasTexture> | null>(
    null,
  );
  const faceMaterialsRef = useRef<Record<BoxFaceId, THREE.Material> | null>(
    null,
  );
  const calendarDeckRef = useRef<CalendarDeckAssets | null>(null);
  const latestCalendarMonthPhotosRef = useRef<(string | null)[] | undefined>(
    calendarMonthPhotos,
  );
  latestCalendarMonthPhotosRef.current = calendarMonthPhotos;

  const requestRenderRef = useRef<() => void>(() => {});

  const getPresetVectors = (preset: CameraPreset) => {
    const dim = dimensionsRef.current;
    const isCal = archetype === 'desk-calendar' || archetype === 'wall-calendar';
    const isDangler = archetype === 'dangler-drop';
    const isCarryBag = archetype === 'carry-bag';
    const isPromoPen = archetype === 'promo-pen';
    const isBunting = archetype === 'bunting-banner';
    const calPadY = isCal ? 0.32 : isDangler ? 0.44 : isCarryBag ? 0.34 : 0.14;
    const targetY = isPromoPen
      ? 0.14
      : isBunting
        ? 0.72
        : Math.max(0.24, dim.height * 0.5 + (isCal || isCarryBag ? 0.08 : isDangler ? 0.10 : 0));
    const aspect = Math.max(0.38, cameraRef.current?.aspect || 1.35);
    const halfTan = Math.tan((18 * Math.PI) / 180);

    const hFill = aspect < 0.85 ? 0.64 : 0.76;
    const fitFaceDist = (fw: number, fh: number, fd: number) => {
      const distV = fh / (2 * halfTan * 0.72);
      const distH = fw / (2 * halfTan * aspect * hFill);
      return fd * 0.5 + Math.max(distV, distH, 1.25);
    };

    const isGumPad = archetype === 'gum-pad';
    const isSlimVertical = archetype === 'booklet' || archetype === 'wall-calendar';
    const isShrinkFilm = archetype === 'shrink-sleeve';

    if (preset === 'front') {
      const d = isPromoPen
        ? fitFaceDist(1.66, 0.42, 0.42)
        : isBunting
          ? fitFaceDist(2.92, 1.38, 0.30)
          : fitFaceDist(dim.width, dim.height + calPadY, dim.depth);
      if (isShrinkFilm) {
        return {
          pos: new THREE.Vector3(d * 0.06, targetY + d * 0.30, d * 0.96),
          look: new THREE.Vector3(0, targetY * 0.88, 0),
        };
      }
      if (isGumPad) {
        return {
          pos: new THREE.Vector3(0, targetY + d * 0.44, d * 0.88),
          look: new THREE.Vector3(0, targetY * 0.92, 0),
        };
      }
      return {
        pos: new THREE.Vector3(0, targetY + (isPromoPen ? 0.12 : 0.04), d),
        look: new THREE.Vector3(0, targetY, 0),
      };
    }
    if (preset === 'back') {
      const d = isPromoPen
        ? fitFaceDist(1.66, 0.42, 0.42)
        : isBunting
          ? fitFaceDist(2.92, 1.38, 0.30)
          : fitFaceDist(dim.width, dim.height + calPadY, dim.depth);
      if (isShrinkFilm) {
        return {
          pos: new THREE.Vector3(-d * 0.04, targetY + d * 0.28, -d * 0.96),
          look: new THREE.Vector3(0, targetY * 0.88, 0),
        };
      }
      if (isGumPad) {
        return {
          pos: new THREE.Vector3(0, Math.max(0.12, targetY * 0.34), -d * 0.94),
          look: new THREE.Vector3(0, targetY * 0.92, 0),
        };
      }
      return {
        pos: new THREE.Vector3(0, targetY + (isPromoPen ? 0.12 : 0.04), -d),
        look: new THREE.Vector3(0, targetY, 0),
      };
    }
    if (preset === 'left') {
      if (isPromoPen) {
        return {
          pos: new THREE.Vector3(-1.32, targetY + 0.34, 0.98),
          look: new THREE.Vector3(-0.08, targetY + 0.02, 0),
        };
      }
      if (isBunting) {
        const d = fitFaceDist(0.65, 1.15, 2.55);
        return {
          pos: new THREE.Vector3(-d, targetY + 0.06, 0.22),
          look: new THREE.Vector3(0, targetY, 0),
        };
      }
      const d = fitFaceDist(dim.depth, dim.height + calPadY, dim.width);
      return {
        pos: new THREE.Vector3(-d, targetY + (isShrinkFilm ? d * 0.24 : 0.05), 0.06),
        look: new THREE.Vector3(0, targetY * (isShrinkFilm ? 0.9 : 1), 0),
      };
    }
    if (preset === 'right') {
      if (isPromoPen) {
        return {
          pos: new THREE.Vector3(1.32, targetY + 0.28, 0.98),
          look: new THREE.Vector3(0.08, targetY + 0.02, 0),
        };
      }
      if (isBunting) {
        const d = fitFaceDist(0.65, 1.15, 2.55);
        return {
          pos: new THREE.Vector3(d, targetY + 0.06, 0.22),
          look: new THREE.Vector3(0, targetY, 0),
        };
      }
      const d = fitFaceDist(dim.depth, dim.height + calPadY, dim.width);
      return {
        pos: new THREE.Vector3(d, targetY + (isShrinkFilm ? d * 0.24 : 0.05), 0.06),
        look: new THREE.Vector3(0, targetY * (isShrinkFilm ? 0.9 : 1), 0),
      };
    }
    if (preset === 'top') {
      if (isBunting) {
        const dTop = fitFaceDist(2.68, 0.72, 1.12) + 0.25;
        return {
          pos: new THREE.Vector3(0.01, targetY + dTop * 0.92, dTop * 0.28),
          look: new THREE.Vector3(0, targetY, 0),
        };
      }
      if (isCarryBag) {
        // Elevated top-down view frames all 4 sides, inner cuffs, handles & reinforced bottom card cleanly
        const topDist = Math.max(
          fitFaceDist(dim.width * 1.25, dim.depth * 1.35 + dim.height * 0.65, dim.height),
          fitFaceDist(dim.width * 1.25, dim.height * 1.35, dim.depth) * 1.05,
          2.25,
        );
        return {
          pos: new THREE.Vector3(topDist * 0.24, targetY + topDist * 0.96, topDist * 0.34),
          look: new THREE.Vector3(0, targetY * 0.78, 0),
        };
      }
      if (isPromoPen) {
        const d = fitFaceDist(1.66, 0.44, 0.35);
        return {
          pos: new THREE.Vector3(0.02, targetY + d * 0.92, d * 0.28),
          look: new THREE.Vector3(0, targetY * 0.85, 0),
        };
      }
      if (isSlimVertical) {
        const topLookY = dim.height * 0.88;
        const dTop = fitFaceDist(dim.width, Math.max(0.28, dim.depth), 0.28);
        return {
          pos: new THREE.Vector3(0.01, topLookY + dTop * 0.96, dTop * 0.14),
          look: new THREE.Vector3(0, topLookY, 0),
        };
      }
      if (isShrinkFilm) {
        const dTop = fitFaceDist(dim.width * 1.15, dim.depth * 1.25, dim.height) + targetY * 0.65;
        return {
          pos: new THREE.Vector3(0.01, dTop + targetY * 0.5, 0.14),
          look: new THREE.Vector3(0, targetY * 0.72, -0.06),
        };
      }
      const d = fitFaceDist(dim.width, dim.depth, dim.height) + targetY * 0.45;
      return {
        pos: new THREE.Vector3(0.01, d + targetY * 0.5, 0.14),
        look: new THREE.Vector3(0, targetY * 0.76, 0),
      };
    }
    if (preset === 'bottom') {
      if (isBunting) {
        const dBot = fitFaceDist(2.68, 0.72, 1.12);
        return {
          pos: new THREE.Vector3(0.01, targetY - dBot * 0.90, dBot * 0.28),
          look: new THREE.Vector3(0, targetY, 0),
        };
      }
      if (isGumPad) {
        const dPad = fitFaceDist(dim.width * 1.18, dim.height * 1.18, dim.depth);
        return {
          pos: new THREE.Vector3(0.01, -dPad * 0.88, -dPad * 0.42),
          look: new THREE.Vector3(0, targetY * 0.72, 0),
        };
      }
      if (isSlimVertical) {
        const dBot = fitFaceDist(dim.width, Math.max(0.28, dim.depth), 0.28);
        return {
          pos: new THREE.Vector3(0.01, -dBot * 0.98, dBot * 0.06),
          look: new THREE.Vector3(0, 0.02, 0),
        };
      }
      if (isShrinkFilm) {
        const dBot = fitFaceDist(dim.width * 1.15, dim.depth * 1.22, dim.height);
        return {
          pos: new THREE.Vector3(0.01, -dBot * 0.96, dBot * 0.16),
          look: new THREE.Vector3(0, 0.02, -0.06),
        };
      }
      const d = isPromoPen
        ? fitFaceDist(1.35, 0.45, 0.35)
        : fitFaceDist(dim.width, dim.depth, dim.height);
      return {
        pos: new THREE.Vector3(0.01, -d * 0.96, d * 0.20),
        look: new THREE.Vector3(0, 0.02, 0),
      };
    }

    if (isPromoPen) {
      const d = fitFaceDist(1.68, 0.46, 0.45);
      return {
        pos: new THREE.Vector3(d * 0.46, targetY + d * 0.30, d * 0.82),
        look: new THREE.Vector3(0, targetY + 0.01, 0),
      };
    }

    if (isBunting) {
      const vertExtent = 1.46;
      const horizExtent = 2.86;
      const heroDist = Math.max(
        vertExtent / (2 * halfTan * 0.72),
        horizExtent / (2 * halfTan * aspect * (aspect < 0.85 ? 0.62 : 0.76)),
        2.6,
      );
      return {
        pos: new THREE.Vector3(
          heroDist * 0.22,
          targetY + heroDist * 0.11,
          heroDist * 0.96,
        ),
        look: new THREE.Vector3(0, targetY, 0),
      };
    }

    if (isShrinkFilm) {
      const vertExtent = dim.height * 1.05 + dim.depth * 0.42;
      const horizExtent = dim.width * 1.14;
      const heroDist = Math.max(
        vertExtent / (2 * halfTan * 0.76),
        horizExtent / (2 * halfTan * aspect * (aspect < 0.85 ? 0.66 : 0.80)),
        2.1,
      );
      return {
        pos: new THREE.Vector3(
          heroDist * 0.16,
          targetY + heroDist * 0.33,
          heroDist * 0.94,
        ),
        look: new THREE.Vector3(0, targetY * 0.88, 0),
      };
    }

    const vertExtent =
      dim.height * 0.96 +
      Math.max(dim.width, dim.depth) * 0.42 +
      (isCal ? 0.28 : isDangler ? 0.36 : isCarryBag ? 0.32 : 0.16);
    const horizExtent = Math.hypot(dim.width, dim.depth) * 1.02;
    const heroDist = Math.max(
      vertExtent / (2 * halfTan * 0.74),
      horizExtent / (2 * halfTan * aspect * (aspect < 0.85 ? 0.64 : 0.78)),
      1.85,
    );
    return {
      pos: new THREE.Vector3(
        heroDist * 0.62,
        targetY + heroDist * 0.36,
        heroDist * 0.76,
      ),
      look: new THREE.Vector3(0, targetY, 0),
    };
  };

  useImperativeHandle(ref, () => ({
    capturePngDataUrl: () => {
      const renderer = rendererRef.current;
      const scene = sceneRef.current;
      const camera = cameraRef.current;
      if (!renderer || !scene || !camera) return null;
      renderer.render(scene, camera);
      return renderer.domElement.toDataURL('image/png');
    },
    setCameraPreset: (preset: CameraPreset) => {
      const { pos, look } = getPresetVectors(preset);
      if (isSoftwareGlRef.current && cameraRef.current && controlsRef.current) {
        cameraRef.current.position.copy(pos);
        controlsRef.current.target.copy(look);
        controlsRef.current.update();
        requestRenderRef.current();
      } else {
        cameraTargetPosRef.current = pos;
        cameraTargetLookRef.current = look;
        requestRenderRef.current();
      }
    },
    resetCamera: () => {
      const { pos, look } = getPresetVectors('hero');
      if (isSoftwareGlRef.current && cameraRef.current && controlsRef.current) {
        cameraRef.current.position.copy(pos);
        controlsRef.current.target.copy(look);
        controlsRef.current.update();
        requestRenderRef.current();
      } else {
        cameraTargetPosRef.current = pos;
        cameraTargetLookRef.current = look;
        requestRenderRef.current();
      }
    },
    zoomBy: (factor: number) => {
      const camera = cameraRef.current;
      const controls = controlsRef.current;
      if (!camera || !controls) return;
      const offset = camera.position.clone().sub(controls.target);
      const nextDist = THREE.MathUtils.clamp(
        offset.length() * factor,
        controls.minDistance,
        controls.maxDistance,
      );
      offset.setLength(nextDist);
      cameraTargetPosRef.current = null;
      cameraTargetLookRef.current = null;
      camera.position.copy(controls.target).add(offset);
      controls.update();
      requestRenderRef.current();
    },
  }));

  // Initialize Three.js WebGL stage once
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    isSoftwareGlRef.current = isSoftwareGl;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      onWebGLError?.('WebGL 3D acceleration is unavailable in this browser.');
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.dataset.testid = 'mockup-3d-canvas';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(getBackdropHex(backdrop));
    sceneRef.current = scene;

    // PMREM studio IBL environment scaled cleanly so artwork ink stays rich & contrasty
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.30;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.08, 40);
    const initVecs = getPresetVectors('hero');
    camera.position.copy(initVecs.pos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(initVecs.look);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.enablePan = false;
    controls.minDistance = 0.65;
    controls.maxDistance = 8.5;
    controls.maxPolarAngle = Math.PI * 0.992;
    controls.minPolarAngle = 0.02;
    controls.update();
    controlsRef.current = controls;

    // Balanced High-Clarity Studio Lighting Rig (prevents washed-out glare on front & shadows on back/bottom)
    const keyLight = new THREE.DirectionalLight('#FFF8EE', 1.04);
    keyLight.position.set(2.4, 3.8, 4.1);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(2048, 2048);
      keyLight.shadow.camera.near = 0.5;
      keyLight.shadow.camera.far = 14;
      keyLight.shadow.camera.left = -2.6;
      keyLight.shadow.camera.right = 2.6;
      keyLight.shadow.camera.top = 2.6;
      keyLight.shadow.camera.bottom = -2.6;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight('#EEF4FF', '#B5ACA0', 0.56);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight('#E6F0FF', 0.86);
    rimLight.position.set(-2.9, 2.3, -3.7);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight('#FFFFFF', 0.32);
    fillLight.position.set(-2.6, 1.4, 3.4);
    scene.add(fillLight);

    const rearFillLight = new THREE.DirectionalLight('#FFFFFF', 0.36);
    rearFillLight.position.set(2.4, 1.0, -3.6);
    scene.add(rearFillLight);

    // Underside bounce lights so bottom panel & tilted greyboard back read brightly
    const bottomBounceLight = new THREE.DirectionalLight('#FFFDF9', 0.62);
    bottomBounceLight.position.set(0.2, -3.6, 1.0);
    scene.add(bottomBounceLight);

    const backBottomBounceLight = new THREE.DirectionalLight('#FFFDF9', 0.68);
    backBottomBounceLight.position.set(-0.2, -3.0, -2.8);
    scene.add(backBottomBounceLight);

    // Ground contact shadow + shadow-catcher plane (FrontSide only so underside bottom panel stays clear)
    const contactShadowTex = createRadialShadowTexture();
    const shadowDisc = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 2.6),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.78,
        side: THREE.FrontSide,
      }),
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -0.004;
    scene.add(shadowDisc);
    shadowDiscRef.current = shadowDisc;

    if (!isSoftwareGl) {
      const floorCatcher = new THREE.Mesh(
        new THREE.PlaneGeometry(14, 14),
        new THREE.ShadowMaterial({ opacity: 0.16, side: THREE.FrontSide }),
      );
      floorCatcher.rotation.x = -Math.PI / 2;
      floorCatcher.position.y = -0.005;
      floorCatcher.receiveShadow = true;
      scene.add(floorCatcher);
    }

    const holder = new THREE.Group();
    scene.add(holder);
    modelHolderRef.current = holder;

    // Create 6 high-resolution offscreen canvases & CanvasTextures for razor-sharp graphics
    const texSize = isSoftwareGl ? 1024 : 2048;
    const maxAniso = isSoftwareGl
      ? 4
      : Math.min(renderer.capabilities.getMaxAnisotropy(), 16);
    const faces: BoxFaceId[] = ALL_SIX_FACES;
    const canvases = {} as Record<BoxFaceId, HTMLCanvasElement>;
    const textures = {} as Record<BoxFaceId, THREE.CanvasTexture>;
    const materials = {} as Record<BoxFaceId, THREE.Material>;

    for (const faceId of faces) {
      const c = document.createElement('canvas');
      c.width = texSize;
      c.height = texSize;
      canvases[faceId] = c;

      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = maxAniso;
      t.minFilter = THREE.LinearMipmapLinearFilter;
      t.magFilter = THREE.LinearFilter;
      textures[faceId] = t;
      materials[faceId] = createMaterialForFace(t, finish);
    }

    faceCanvasesRef.current = canvases;
    faceTexturesRef.current = textures;
    faceMaterialsRef.current = materials;

    // 12-month 2026 Calendar Deck Canvases + Textures + Materials (lazy draw, always clean dispose)
    const calSize = isSoftwareGl ? 512 : 1024;
    const calCanvases: HTMLCanvasElement[] = [];
    const calTextures: THREE.CanvasTexture[] = [];
    const calMaterials: THREE.Material[] = [];
    for (let m = 0; m < 12; m++) {
      const cc = document.createElement('canvas');
      cc.width = calSize;
      cc.height = calSize;
      calCanvases.push(cc);
      const ct = new THREE.CanvasTexture(cc);
      ct.colorSpace = THREE.SRGBColorSpace;
      ct.anisotropy = maxAniso;
      ct.minFilter = THREE.LinearMipmapLinearFilter;
      ct.magFilter = THREE.LinearFilter;
      calTextures.push(ct);
      calMaterials.push(createMaterialForFace(ct, finish));
    }
    const revC = document.createElement('canvas');
    revC.width = calSize;
    revC.height = calSize;
    drawReverseCalendarNotesCanvas(
      revC,
      '#D8006C',
      finish,
      archetype === 'wall-calendar',
    );
    const revT = new THREE.CanvasTexture(revC);
    revT.colorSpace = THREE.SRGBColorSpace;
    revT.anisotropy = maxAniso;
    revT.minFilter = THREE.LinearMipmapLinearFilter;
    revT.magFilter = THREE.LinearFilter;
    const revM = createMaterialForFace(revT, finish);

    calendarDeckRef.current = {
      canvases: calCanvases,
      textures: calTextures,
      materials: calMaterials,
      reverseCanvas: revC,
      reverseTexture: revT,
      reverseMaterial: revM,
    };

    // Animation & render scheduling (with clean software WebGL pacing)
    let rafId = 0;
    let disposed = false;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      rafId = 0;
      if (disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      let needsMoreFrames = false;

      if (autoRotateRef.current && !isSoftwareGl && modelHolderRef.current) {
        modelHolderRef.current.rotation.y += dt * 0.42;
        needsMoreFrames = true;
      } else if (resetSpinToZeroRef.current && modelHolderRef.current) {
        if (isSoftwareGl) {
          modelHolderRef.current.rotation.y = 0;
          resetSpinToZeroRef.current = false;
        } else {
          modelHolderRef.current.rotation.y = THREE.MathUtils.damp(
            modelHolderRef.current.rotation.y,
            0,
            10,
            dt,
          );
          if (Math.abs(modelHolderRef.current.rotation.y) < 0.002) {
            modelHolderRef.current.rotation.y = 0;
            resetSpinToZeroRef.current = false;
          } else {
            needsMoreFrames = true;
          }
        }
      }

      if (
        animRefsRef.current &&
        Math.abs(currentOpenRef.current - openTargetRef.current) > 0.002
      ) {
        if (isSoftwareGl) {
          currentOpenRef.current = openTargetRef.current;
        } else {
          currentOpenRef.current = THREE.MathUtils.damp(
            currentOpenRef.current,
            openTargetRef.current,
            9,
            dt,
          );
          needsMoreFrames = true;
        }
        animRefsRef.current.applyOpenAmount(currentOpenRef.current);
      }

      if (cameraTargetPosRef.current && cameraTargetLookRef.current) {
        if (isSoftwareGl) {
          camera.position.copy(cameraTargetPosRef.current);
          controls.target.copy(cameraTargetLookRef.current);
          cameraTargetPosRef.current = null;
          cameraTargetLookRef.current = null;
        } else {
          camera.position.lerp(cameraTargetPosRef.current, 1 - Math.exp(-8 * dt));
          controls.target.lerp(
            cameraTargetLookRef.current,
            1 - Math.exp(-8 * dt),
          );
          if (
            camera.position.distanceTo(cameraTargetPosRef.current) < 0.015 &&
            controls.target.distanceTo(cameraTargetLookRef.current) < 0.015
          ) {
            camera.position.copy(cameraTargetPosRef.current);
            controls.target.copy(cameraTargetLookRef.current);
            cameraTargetPosRef.current = null;
            cameraTargetLookRef.current = null;
          } else {
            needsMoreFrames = true;
          }
        }
      }

      if (controls.enableDamping) {
        const moved = controls.update();
        if (moved) needsMoreFrames = true;
      } else {
        controls.update();
      }

      renderer.render(scene, camera);

      if (needsMoreFrames && !disposed) {
        scheduleRender();
      }
    };

    const scheduleRender = () => {
      if (disposed || rafId !== 0) return;
      rafId = window.requestAnimationFrame(drawFrame);
    };
    requestRenderRef.current = scheduleRender;

    const handleControlChange = () => {
      if (!isSoftwareGl) scheduleRender();
    };
    const handleControlEnd = () => {
      scheduleRender();
    };
    controls.addEventListener('change', handleControlChange);
    controls.addEventListener('end', handleControlEnd);

    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      const entry = entries[0];
      if (!entry) return;
      const cw = Math.max(entry.contentRect.width, 240);
      const ch = Math.max(entry.contentRect.height, 240);
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(cw, ch, false);
      scheduleRender();
    });
    resizeObserver.observe(container);

    const handleLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleRestored = () => {
      setContextLost(false);
      scheduleRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleRestored);

    scheduleRender();

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener('change', handleControlChange);
      controls.removeEventListener('end', handleControlEnd);
      renderer.domElement.removeEventListener('webglcontextlost', handleLost);
      renderer.domElement.removeEventListener(
        'webglcontextrestored',
        handleRestored,
      );
      controls.dispose();
      envTarget.dispose();
      contactShadowTex.dispose();

      const sharedAllTex = new Set<THREE.Texture>([
        ...Object.values(textures),
        ...(calendarDeckRef.current
          ? [...calendarDeckRef.current.textures, calendarDeckRef.current.reverseTexture]
          : []),
      ]);
      for (const faceId of faces) {
        textures[faceId].dispose();
        materials[faceId].dispose();
      }
      if (calendarDeckRef.current) {
        calendarDeckRef.current.textures.forEach((t) => t.dispose());
        calendarDeckRef.current.materials.forEach((m) => m.dispose());
        calendarDeckRef.current.reverseTexture.dispose();
        calendarDeckRef.current.reverseMaterial.dispose();
        calendarDeckRef.current = null;
      }
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (!m) return;
            const std = m as THREE.MeshStandardMaterial;
            if (std.map && !sharedAllTex.has(std.map)) std.map.dispose();
            if (std.bumpMap && !sharedAllTex.has(std.bumpMap)) std.bumpMap.dispose();
            m.dispose();
          });
        }
      });

      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update studio backdrop background
  useEffect(() => {
    if (!sceneRef.current) return;
    sceneRef.current.background = new THREE.Color(getBackdropHex(backdrop));
    requestRenderRef.current();
  }, [backdrop]);

  // Update autoRotate & openAmount targets (reset cleanly to front on spin stop)
  useEffect(() => {
    const wasSpinning = prevAutoRotateRef.current;
    prevAutoRotateRef.current = autoRotate;
    autoRotateRef.current = autoRotate;
    if (wasSpinning && !autoRotate) {
      if (modelHolderRef.current) {
        const twoPi = Math.PI * 2;
        let rot = ((modelHolderRef.current.rotation.y % twoPi) + twoPi) % twoPi;
        if (rot > Math.PI) rot -= twoPi;
        modelHolderRef.current.rotation.y = rot;
      }
      resetSpinToZeroRef.current = true;
    } else if (autoRotate) {
      resetSpinToZeroRef.current = false;
    }
    requestRenderRef.current();
  }, [autoRotate]);

  useEffect(() => {
    openTargetRef.current = openAmount;
    requestRenderRef.current();
  }, [openAmount]);

  // Respond to external camera preset triggers
  useEffect(() => {
    if (!cameraPresetSignal) return;
    const { pos, look } = getPresetVectors(cameraPresetSignal.preset);
    if (isSoftwareGlRef.current && cameraRef.current && controlsRef.current) {
      cameraRef.current.position.copy(pos);
      controlsRef.current.target.copy(look);
      controlsRef.current.update();
    } else {
      cameraTargetPosRef.current = pos;
      cameraTargetLookRef.current = look;
    }
    requestRenderRef.current();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cameraPresetSignal]);

  // Update face CanvasTextures whenever user artwork / colors / finish / dimensions change
  useEffect(() => {
    const canvases = faceCanvasesRef.current;
    const textures = faceTexturesRef.current;
    const materials = faceMaterialsRef.current;
    if (!canvases || !textures || !materials) return;

    const faceAspects = getProductFaceAspects(archetype, dimensions, sizeId);

    const redrawCalendarMonths = (rawFrontImg: HTMLImageElement | null) => {
      const deck = calendarDeckRef.current;
      if (!deck) return;
      if (archetype !== 'desk-calendar' && archetype !== 'wall-calendar') return;
      const isWall = archetype === 'wall-calendar';
      const calAspect = faceAspects.front || 1;

      for (let m = 0; m < 12; m++) {
        const customUrl = calendarMonthPhotos?.[m] ?? null;
        const cachedMonthImg = customUrl ? imageCacheRef.current.get(customUrl) : undefined;
        const hasLoadedMonthImg = Boolean(
          cachedMonthImg && cachedMonthImg.complete && cachedMonthImg.naturalWidth > 0,
        );

        renderCalendarMonthToCanvas(
          deck.canvases[m],
          canvases.front,
          m,
          calendarAccentColor,
          finish,
          hasLoadedMonthImg ? cachedMonthImg! : rawFrontImg,
          hasLoadedMonthImg ? false : isPrecomposedCalendarFront,
          productName,
          isWall,
          calAspect,
          artworkOrientation,
        );
        deck.textures[m].needsUpdate = true;

        const oldCalMat = deck.materials[m];
        const newCalMat = createMaterialForFace(deck.textures[m], finish);
        deck.materials[m] = newCalMat;
        if (modelHolderRef.current) {
          modelHolderRef.current.traverse((obj) => {
            if (obj instanceof THREE.Mesh && obj.material === oldCalMat) {
              obj.material = newCalMat;
            }
          });
        }
        oldCalMat.dispose();

        if (customUrl && !hasLoadedMonthImg) {
          const monthImg = new Image();
          monthImg.crossOrigin = 'anonymous';
          monthImg.onload = () => {
            imageCacheRef.current.set(customUrl, monthImg);
            if (latestCalendarMonthPhotosRef.current?.[m] !== customUrl) return;
            const liveDeck = calendarDeckRef.current;
            if (!liveDeck || !liveDeck.canvases[m]) return;
            renderCalendarMonthToCanvas(
              liveDeck.canvases[m],
              canvases.front,
              m,
              calendarAccentColor,
              finish,
              monthImg,
              false,
              productName,
              isWall,
              calAspect,
              artworkOrientation,
            );
            liveDeck.textures[m].needsUpdate = true;
            requestRenderRef.current();
          };
          monthImg.src = customUrl;
        }
      }

      drawReverseCalendarNotesCanvas(
        deck.reverseCanvas,
        calendarAccentColor,
        finish,
        isWall,
      );
      deck.reverseTexture.needsUpdate = true;
      const oldRevMat = deck.reverseMaterial;
      const newRevMat = createMaterialForFace(deck.reverseTexture, finish);
      deck.reverseMaterial = newRevMat;
      if (modelHolderRef.current) {
        modelHolderRef.current.traverse((obj) => {
          if (obj instanceof THREE.Mesh && obj.material === oldRevMat) {
            obj.material = newRevMat;
          }
        });
      }
      oldRevMat.dispose();
    };

    for (const faceId of ALL_SIX_FACES) {
      const cfg = faceArtworks[faceId];
      const canvas = canvases[faceId];
      const tex = textures[faceId];
      const aspect = faceAspects[faceId] || 1;

      // Replace material properties matching finish
      const oldMat = materials[faceId];
      const newMat = createMaterialForFace(tex, finish);
      materials[faceId] = newMat;
      if (modelHolderRef.current) {
        modelHolderRef.current.traverse((obj) => {
          if (obj instanceof THREE.Mesh && obj.material === oldMat) {
            obj.material = newMat;
          }
        });
      }
      oldMat.dispose();

      if (cfg.imageDataUrl) {
        const cached = imageCacheRef.current.get(cfg.imageDataUrl);
        if (cached && cached.complete && cached.naturalWidth > 0) {
          drawFaceCanvas(
            canvas,
            faceId,
            cfg,
            finish,
            cached,
            productName,
            sizeLabel,
            aspect,
            archetype === 'bunting-banner',
          );
          tex.needsUpdate = true;
          if (faceId === 'front') redrawCalendarMonths(cached);
        } else {
          drawFaceCanvas(
            canvas,
            faceId,
            cfg,
            finish,
            null,
            productName,
            sizeLabel,
            aspect,
            archetype === 'bunting-banner',
          );
          tex.needsUpdate = true;
          if (faceId === 'front') redrawCalendarMonths(null);
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => {
            imageCacheRef.current.set(cfg.imageDataUrl!, img);
            drawFaceCanvas(
              canvas,
              faceId,
              cfg,
              finish,
              img,
              productName,
              sizeLabel,
              aspect,
              archetype === 'bunting-banner',
            );
            tex.needsUpdate = true;
            if (faceId === 'front') redrawCalendarMonths(img);
            requestRenderRef.current();
          };
          img.src = cfg.imageDataUrl;
        }
      } else {
        drawFaceCanvas(
          canvas,
          faceId,
          cfg,
          finish,
          null,
          productName,
          sizeLabel,
          aspect,
          archetype === 'bunting-banner',
        );
        tex.needsUpdate = true;
        if (faceId === 'front') redrawCalendarMonths(null);
      }
    }

    requestRenderRef.current();
  }, [
    archetype,
    dimensions.width,
    dimensions.height,
    dimensions.depth,
    faceArtworks,
    finish,
    productName,
    sizeLabel,
    calendarAccentColor,
    isPrecomposedCalendarFront,
    calendarMonthPhotos,
    artworkOrientation,
    sizeId,
  ]);

  // Rebuild composite 3D packaging model whenever archetype, dimensions, or baseColor changes
  useEffect(() => {
    const holder = modelHolderRef.current;
    const materials = faceMaterialsRef.current;
    if (!holder || !materials) return;

    const sharedCalendarMats = calendarDeckRef.current
      ? [...calendarDeckRef.current.materials, calendarDeckRef.current.reverseMaterial]
      : [];
    const sharedTexSet = new Set<THREE.Texture>([
      ...(faceTexturesRef.current ? Object.values(faceTexturesRef.current) : []),
      ...(calendarDeckRef.current
        ? [...calendarDeckRef.current.textures, calendarDeckRef.current.reverseTexture]
        : []),
    ]);

    // Clear and dispose old model geometries (keep shared faceTextures, faceMaterials & calendar deck)
    while (holder.children.length > 0) {
      const child = holder.children[0];
      holder.remove(child);
      child.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (
            obj.material instanceof THREE.Material &&
            !Object.values(materials).includes(obj.material) &&
            !sharedCalendarMats.includes(obj.material)
          ) {
            const std = obj.material as THREE.MeshStandardMaterial;
            if (std.map && !sharedTexSet.has(std.map)) std.map.dispose();
            if (std.bumpMap && !sharedTexSet.has(std.bumpMap)) std.bumpMap.dispose();
            obj.material.dispose();
          }
        }
      });
    }

    holder.rotation.set(0, 0, 0);
    const built = buildPackagingModel(
      archetype,
      dimensions,
      materials,
      faceArtworks.front.backgroundColor,
      finish,
      calendarDeckRef.current,
      sizeId,
    );
    holder.add(built.root);
    animRefsRef.current = built;
    currentOpenRef.current = openTargetRef.current;
    built.applyOpenAmount(currentOpenRef.current);

    if (shadowDiscRef.current) {
      shadowDiscRef.current.scale.set(
        Math.max(1.1, dimensions.width * 1.45),
        Math.max(1.1, dimensions.depth * 1.45),
        1,
      );
    }

    if (cameraRef.current && controlsRef.current) {
      const { pos, look } = getPresetVectors('hero');
      cameraRef.current.position.copy(pos);
      controlsRef.current.target.copy(look);
      controlsRef.current.update();
    }

    requestRenderRef.current();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    archetype,
    dimensions.width,
    dimensions.height,
    dimensions.depth,
    faceArtworks.front.backgroundColor,
    finish,
    sizeId,
  ]);

  if (contextLost) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#EFECE4] dark:bg-[#151820] text-center p-6">
        <div className="max-w-xs space-y-2">
          <p className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#D8006C] font-semibold">
            3D Context Interrupted
          </p>
          <p className="text-xs text-[#4B5563] dark:text-[#D1D5DB]">
            Waiting for browser graphics context recovery…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
      aria-label={`Interactive 3D packaging model for ${productName}`}
    />
  );
});
