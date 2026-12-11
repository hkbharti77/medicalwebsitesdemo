import * as THREE from 'three';

export interface SceneTextures {
  bottleLabel: THREE.CanvasTexture;
  foilBump: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  documentFace: THREE.CanvasTexture;
}

export function createProceduralTextures(maxAnisotropy: number): SceneTextures {
  // 1. Clinical bottle label (SRGB)
  const labelCanvas = document.createElement('canvas');
  labelCanvas.width = 512;
  labelCanvas.height = 256;
  const lctx = labelCanvas.getContext('2d')!;
  lctx.fillStyle = '#F8FAFC';
  lctx.fillRect(0, 0, 512, 256);
  lctx.fillStyle = '#064E3B';
  lctx.fillRect(0, 0, 512, 54);
  lctx.fillStyle = '#0D9488';
  lctx.fillRect(0, 54, 512, 8);
  lctx.fillStyle = '#FFFFFF';
  lctx.font = 'bold 24px sans-serif';
  lctx.fillText('AAROGYA PHARMACY', 28, 36);
  lctx.fillStyle = '#0F172A';
  lctx.font = '600 22px sans-serif';
  lctx.fillText('CLINICAL FORMULA · DEMO', 28, 108);
  lctx.fillStyle = '#64748B';
  lctx.font = '500 16px monospace';
  lctx.fillText('BATCH: UP-2026-DEMO   |   25°C', 28, 145);
  lctx.fillStyle = '#E2E8F0';
  lctx.fillRect(28, 174, 340, 10);
  lctx.fillRect(28, 196, 260, 10);
  lctx.fillStyle = '#0D9488';
  lctx.fillRect(420, 96, 60, 18);
  lctx.fillRect(441, 75, 18, 60);

  const bottleLabel = new THREE.CanvasTexture(labelCanvas);
  bottleLabel.colorSpace = THREE.SRGBColorSpace;
  bottleLabel.anisotropy = maxAnisotropy;

  // 2. Brushed foil bump texture (linear)
  const foilCanvas = document.createElement('canvas');
  foilCanvas.width = 256;
  foilCanvas.height = 256;
  const fctx = foilCanvas.getContext('2d')!;
  fctx.fillStyle = '#808080';
  fctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    const shade = 115 + ((y * 17) % 30);
    fctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    fctx.fillRect(0, y, 256, 1);
  }
  const foilBump = new THREE.CanvasTexture(foilCanvas);
  foilBump.wrapS = THREE.RepeatWrapping;
  foilBump.wrapT = THREE.RepeatWrapping;

  // 3. Soft radial contact shadow
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 256;
  shadowCanvas.height = 256;
  const sctx = shadowCanvas.getContext('2d')!;
  const grad = sctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  grad.addColorStop(0, 'rgba(6, 78, 59, 0.42)');
  grad.addColorStop(0.55, 'rgba(15, 23, 42, 0.16)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  sctx.fillStyle = grad;
  sctx.fillRect(0, 0, 256, 256);
  const contactShadow = new THREE.CanvasTexture(shadowCanvas);

  // 4. Compliance dossier document face (SRGB)
  const docCanvas = document.createElement('canvas');
  docCanvas.width = 512;
  docCanvas.height = 640;
  const dctx = docCanvas.getContext('2d')!;
  dctx.fillStyle = '#F8FAFC';
  dctx.fillRect(0, 0, 512, 640);
  dctx.fillStyle = '#0F172A';
  dctx.fillRect(0, 0, 512, 92);
  dctx.fillStyle = '#10B981';
  dctx.fillRect(0, 92, 512, 8);
  dctx.fillStyle = '#FFFFFF';
  dctx.font = 'bold 26px sans-serif';
  dctx.fillText('PUBLIC DISCLOSURE', 36, 56);
  dctx.fillStyle = '#0F172A';
  dctx.font = 'bold 20px sans-serif';
  dctx.fillText('AAROGYA PHARMACY (DEMO)', 36, 152);
  dctx.fillStyle = '#CBD5E1';
  for (let i = 0; i < 8; i++) {
    const w = i % 3 === 0 ? 320 : 420;
    dctx.fillRect(36, 192 + i * 36, w, 14);
  }
  dctx.save();
  dctx.translate(256, 420);
  dctx.rotate(-0.28);
  dctx.strokeStyle = 'rgba(13, 148, 136, 0.45)';
  dctx.lineWidth = 5;
  dctx.strokeRect(-160, -34, 320, 68);
  dctx.fillStyle = 'rgba(13, 148, 136, 0.55)';
  dctx.font = 'bold 24px monospace';
  dctx.textAlign = 'center';
  dctx.fillText('SAMPLE RECORD', 0, 8);
  dctx.restore();

  const documentFace = new THREE.CanvasTexture(docCanvas);
  documentFace.colorSpace = THREE.SRGBColorSpace;
  documentFace.anisotropy = maxAnisotropy;

  return { bottleLabel, foilBump, contactShadow, documentFace };
}

export function createGlassMaterial(
  colorHex: number,
  isSoftwareGl: boolean,
  opacityFallback = 0.42,
): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: colorHex,
    roughness: 0.08,
    metalness: 0.05,
    transmission: isSoftwareGl ? 0 : 0.88,
    transparent: true,
    opacity: isSoftwareGl ? opacityFallback : 1,
    ior: 1.52,
    thickness: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.35,
    depthWrite: false,
  });
}

// Composite 7-part Glass Medicine Bottle (bottom-center pivot)
export function createGlassMedicineBottle(
  textures: SceneTextures,
  isSoftwareGl: boolean,
  tintHex = 0x14b8a6,
): THREE.Group {
  const group = new THREE.Group();

  // 1. Primary silhouette: Lathe contoured glass vessel
  const profile: THREE.Vector2[] = [
    new THREE.Vector2(0.001, 0),
    new THREE.Vector2(0.46, 0),
    new THREE.Vector2(0.54, 0.08),
    new THREE.Vector2(0.55, 1.12),
    new THREE.Vector2(0.49, 1.36),
    new THREE.Vector2(0.28, 1.52),
    new THREE.Vector2(0.28, 1.72),
    new THREE.Vector2(0.31, 1.76),
    new THREE.Vector2(0.24, 1.78),
  ];
  const glassGeo = new THREE.LatheGeometry(profile, 32);
  const glassMat = createGlassMaterial(0xdcfce7, isSoftwareGl, 0.36);
  const bottleMesh = new THREE.Mesh(glassGeo, glassMat);
  bottleMesh.renderOrder = 3;
  bottleMesh.castShadow = !isSoftwareGl;
  group.add(bottleMesh);

  // 2. Inner clinical liquid / elixir volume
  const liquidGeo = new THREE.CylinderGeometry(0.47, 0.46, 0.86, 28);
  const liquidMat = new THREE.MeshPhysicalMaterial({
    color: tintHex,
    roughness: 0.14,
    metalness: 0.05,
    transparent: true,
    opacity: 0.72,
    clearcoat: 0.8,
  });
  const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
  liquidMesh.position.y = 0.48;
  liquidMesh.renderOrder = 1;
  group.add(liquidMesh);

  // 3. Matte paper clinical label wrap (roughness contrast >= 0.6 vs glass)
  const labelGeo = new THREE.CylinderGeometry(0.562, 0.562, 0.68, 32, 1, true, -Math.PI * 0.65, Math.PI * 1.3);
  const labelMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: textures.bottleLabel,
    roughness: 0.78,
    metalness: 0.02,
    side: THREE.FrontSide,
  });
  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  labelMesh.position.y = 0.64;
  labelMesh.renderOrder = 4;
  group.add(labelMesh);

  // 4. Tamper-evident neck collar
  const collarGeo = new THREE.TorusGeometry(0.295, 0.032, 12, 28);
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0x0d9488,
    roughness: 0.35,
    metalness: 0.25,
  });
  const collar = new THREE.Mesh(collarGeo, collarMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 1.66;
  group.add(collar);

  // 5. Brushed metallic child-resistant cap
  const capGeo = new THREE.CylinderGeometry(0.33, 0.33, 0.26, 28);
  const capMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.22,
    metalness: 0.85,
  });
  const cap = new THREE.Mesh(capGeo, capMat);
  cap.position.y = 1.84;
  cap.castShadow = !isSoftwareGl;
  group.add(cap);

  // 6. Cap top emerald accent disc
  const capTopGeo = new THREE.CylinderGeometry(0.27, 0.29, 0.04, 24);
  const capTopMat = new THREE.MeshStandardMaterial({
    color: 0x064e3b,
    roughness: 0.42,
    metalness: 0.2,
  });
  const capTop = new THREE.Mesh(capTopGeo, capTopMat);
  capTop.position.y = 1.98;
  group.add(capTop);

  // 7. Glass base reinforcement rim
  const baseRingGeo = new THREE.TorusGeometry(0.45, 0.028, 10, 28);
  const baseRingMat = new THREE.MeshStandardMaterial({
    color: 0xccfbf1,
    roughness: 0.12,
    metalness: 0.3,
  });
  const baseRing = new THREE.Mesh(baseRingGeo, baseRingMat);
  baseRing.rotation.x = Math.PI / 2;
  baseRing.position.y = 0.03;
  group.add(baseRing);

  return group;
}

// Composite 5-part Two-Tone Translucent Medicine Capsule
export function createTwoToneCapsule(
  shellHex: number,
  pelletHex: number,
  isSoftwareGl: boolean,
): THREE.Group {
  const group = new THREE.Group();
  const radius = 0.22;
  const halfLen = 0.32;

  // 1. Opaque glossy lower half
  const lowerMat = new THREE.MeshPhysicalMaterial({
    color: shellHex,
    roughness: 0.14,
    metalness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  const lowerBody = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, halfLen, 24),
    lowerMat,
  );
  lowerBody.position.y = -halfLen * 0.5;
  group.add(lowerBody);

  const lowerCap = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 24, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    lowerMat,
  );
  lowerCap.position.y = -halfLen;
  group.add(lowerCap);

  // 2. Translucent upper gelatin half
  const upperMat = createGlassMaterial(0xf0f9ff, isSoftwareGl, 0.44);
  const upperBody = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.98, radius * 0.98, halfLen, 24),
    upperMat,
  );
  upperBody.position.y = halfLen * 0.5;
  upperBody.renderOrder = 3;
  group.add(upperBody);

  const upperCap = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 0.98, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    upperMat,
  );
  upperCap.position.y = halfLen;
  upperCap.renderOrder = 3;
  group.add(upperCap);

  // 3. Metallic seam band
  const seam = new THREE.Mesh(
    new THREE.TorusGeometry(radius + 0.005, 0.016, 10, 24),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.82 }),
  );
  seam.rotation.x = Math.PI / 2;
  group.add(seam);

  // 4. Internal sustained-release micro-granules inside transparent dome
  const pelletGeo = new THREE.SphereGeometry(0.045, 10, 10);
  const pelletMat = new THREE.MeshStandardMaterial({
    color: pelletHex,
    roughness: 0.65,
    metalness: 0.05,
  });
  const pelletOffsets = [
    [-0.07, 0.12, 0.05],
    [0.08, 0.16, -0.04],
    [0.0, 0.24, 0.07],
    [-0.06, 0.28, -0.06],
    [0.07, 0.34, 0.03],
    [-0.02, 0.08, -0.08],
    [0.05, 0.22, -0.07],
  ];
  for (const [px, py, pz] of pelletOffsets) {
    const p = new THREE.Mesh(pelletGeo, pelletMat);
    p.position.set(px, py, pz);
    group.add(p);
  }

  return group;
}

// Composite 8-part Pharmaceutical Blister Pack
export function createBlisterPack(
  textures: SceneTextures,
  isSoftwareGl: boolean,
): THREE.Group {
  const group = new THREE.Group();

  // 1. Rounded beveled foil base card
  const shape = new THREE.Shape();
  const w = 1.25;
  const h = 0.78;
  const r = 0.12;
  shape.moveTo(-w / 2 + r, -h / 2);
  shape.lineTo(w / 2 - r, -h / 2);
  shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  shape.lineTo(w / 2, h / 2 - r);
  shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  shape.lineTo(-w / 2 + r, h / 2);
  shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  shape.lineTo(-w / 2, -h / 2 + r);
  shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);

  const cardGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.035,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 3,
  });
  cardGeo.center();

  const foilMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.3,
    metalness: 0.85,
    bumpMap: textures.foilBump,
    bumpScale: 0.008,
  });
  const foilCard = new THREE.Mesh(cardGeo, foilMat);
  group.add(foilCard);

  // 2. Printed teal strip accent on foil edge
  const trim = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.06, 0.048),
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.55, metalness: 0.15 }),
  );
  trim.position.set(0, -0.3, 0.004);
  group.add(trim);

  // 3. 6 blister domes + 6 matte-white tablets
  const domeGeo = new THREE.SphereGeometry(0.14, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2);
  const domeMat = createGlassMaterial(0xffffff, isSoftwareGl, 0.35);
  const tabGeo = new THREE.CylinderGeometry(0.105, 0.105, 0.06, 20);
  const tabMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.82,
    metalness: 0.02,
  });

  const cols = [-0.36, 0, 0.36];
  const rows = [0.16, -0.11];
  for (const cx of cols) {
    for (const cy of rows) {
      const tab = new THREE.Mesh(tabGeo, tabMat);
      tab.rotation.x = Math.PI / 2;
      tab.position.set(cx, cy, 0.055);
      group.add(tab);

      const dome = new THREE.Mesh(domeGeo, domeMat);
      dome.rotation.x = Math.PI / 2;
      dome.position.set(cx, cy, 0.025);
      dome.renderOrder = 3;
      group.add(dome);
    }
  }

  return group;
}

// Composite 4-part Beveled Medical Cross
export function createMedicalCross(accentHex = 0x0d9488): THREE.Group {
  const group = new THREE.Group();

  const crossShape = new THREE.Shape();
  const a = 0.16;
  const b = 0.48;
  crossShape.moveTo(-a, b);
  crossShape.lineTo(a, b);
  crossShape.lineTo(a, a);
  crossShape.lineTo(b, a);
  crossShape.lineTo(b, -a);
  crossShape.lineTo(a, -a);
  crossShape.lineTo(a, -b);
  crossShape.lineTo(-a, -b);
  crossShape.lineTo(-a, -a);
  crossShape.lineTo(-b, -a);
  crossShape.lineTo(-b, a);
  crossShape.lineTo(-a, a);
  crossShape.closePath();

  const bodyGeo = new THREE.ExtrudeGeometry(crossShape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 4,
  });
  bodyGeo.center();

  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: accentHex,
    roughness: 0.18,
    metalness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  group.add(new THREE.Mesh(bodyGeo, bodyMat));

  // Brushed metallic halo ring framing the cross
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.64, 0.032, 16, 48),
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.2,
      metalness: 0.9,
    }),
  );
  group.add(ring);

  // Inner luminous white inlay cross
  const inlayGeo = new THREE.BoxGeometry(0.12, 0.62, 0.25);
  const inlayGeoH = new THREE.BoxGeometry(0.62, 0.12, 0.25);
  const inlayMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: accentHex,
    emissiveIntensity: 0.35,
    roughness: 0.4,
  });
  group.add(new THREE.Mesh(inlayGeo, inlayMat));
  group.add(new THREE.Mesh(inlayGeoH, inlayMat));

  return group;
}

// Composite 4-part Translucent Healthcare Shield
export function createHealthcareShield(
  accentHex: number,
  isSoftwareGl: boolean,
): THREE.Group {
  const group = new THREE.Group();

  const shieldShape = new THREE.Shape();
  shieldShape.moveTo(0, 0.72);
  shieldShape.lineTo(0.56, 0.52);
  shieldShape.quadraticCurveTo(0.56, -0.25, 0, -0.74);
  shieldShape.quadraticCurveTo(-0.56, -0.25, -0.56, 0.52);
  shieldShape.closePath();

  const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 3,
  });
  shieldGeo.center();

  const shieldMesh = new THREE.Mesh(
    shieldGeo,
    createGlassMaterial(accentHex, isSoftwareGl, 0.4),
  );
  shieldMesh.renderOrder = 2;
  group.add(shieldMesh);

  // Inner solid emblem plate
  const innerPlate = new THREE.Mesh(
    shieldGeo.clone().scale(0.84, 0.84, 0.45),
    new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.55,
      metalness: 0.15,
    }),
  );
  innerPlate.position.z = -0.02;
  group.add(innerPlate);

  // Embedded cross badge
  const badgeMat = new THREE.MeshStandardMaterial({
    color: accentHex,
    roughness: 0.25,
    metalness: 0.25,
  });
  const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.38, 0.16), badgeMat);
  const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.11, 0.16), badgeMat);
  vBar.position.z = 0.04;
  hBar.position.z = 0.04;
  group.add(vBar, hBar);

  return group;
}

// Composite 4-part Glass Compliance Dossier Slab
export function createComplianceDossier(
  textures: SceneTextures,
  isSoftwareGl: boolean,
): THREE.Group {
  const group = new THREE.Group();

  const slabGeo = new THREE.BoxGeometry(1.35, 1.72, 0.09);
  const glassMat = createGlassMaterial(0xccfbf1, isSoftwareGl, 0.36);
  const slab = new THREE.Mesh(slabGeo, glassMat);
  slab.renderOrder = 2;
  group.add(slab);

  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(1.22, 1.56),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textures.documentFace,
      roughness: 0.65,
      metalness: 0.05,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  face.position.z = 0.052;
  group.add(face);

  const clip = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.14, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.25, metalness: 0.78 }),
  );
  clip.position.set(0, 0.88, 0.02);
  group.add(clip);

  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 1.78, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.6 }),
  );
  frame.position.z = -0.045;
  group.add(frame);

  return group;
}

// Composite Contact Hero Objects (Phone Handset + Location Pin + Message Bubbles)
export function createContactObjects(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();

  // 1. Curved glass telephone handset (TubeGeometry + 2 acoustic caps)
  const phoneGroup = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.55, 0.42, 0),
    new THREE.Vector3(-0.22, 0.05, 0.12),
    new THREE.Vector3(0.22, -0.05, 0.12),
    new THREE.Vector3(0.55, -0.42, 0),
  ]);
  const tubeGeo = new THREE.TubeGeometry(curve, 28, 0.11, 16, false);
  const tealGlass = new THREE.MeshPhysicalMaterial({
    color: 0x0d9488,
    roughness: 0.16,
    metalness: 0.1,
    clearcoat: 1.0,
  });
  phoneGroup.add(new THREE.Mesh(tubeGeo, tealGlass));

  const capGeo = new THREE.CylinderGeometry(0.17, 0.14, 0.18, 20);
  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    roughness: 0.2,
    metalness: 0.88,
  });
  const ear1 = new THREE.Mesh(capGeo, chromeMat);
  ear1.position.set(-0.55, 0.42, 0.08);
  ear1.rotation.z = 0.6;
  const ear2 = new THREE.Mesh(capGeo, chromeMat);
  ear2.position.set(0.55, -0.42, 0.08);
  ear2.rotation.z = 0.6;
  phoneGroup.add(ear1, ear2);
  phoneGroup.position.set(-1.15, 0.35, 0.1);
  group.add(phoneGroup);

  // 2. Transparent location pin (LatheGeometry + inner orb + ring)
  const pinGroup = new THREE.Group();
  const pinProfile = [
    new THREE.Vector2(0.001, 0),
    new THREE.Vector2(0.18, 0.34),
    new THREE.Vector2(0.42, 0.78),
    new THREE.Vector2(0.45, 0.98),
    new THREE.Vector2(0.32, 1.24),
    new THREE.Vector2(0.001, 1.34),
  ];
  const pinMesh = new THREE.Mesh(
    new THREE.LatheGeometry(pinProfile, 28),
    createGlassMaterial(0x38bdf8, isSoftwareGl, 0.48),
  );
  pinMesh.renderOrder = 2;
  pinGroup.add(pinMesh);

  const pinCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.17, 20, 20),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.25, metalness: 0.3 }),
  );
  pinCore.position.y = 0.92;
  pinGroup.add(pinCore);

  const pinBaseRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.38, 0.025, 10, 32),
    new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.3, metalness: 0.6 }),
  );
  pinBaseRing.rotation.x = Math.PI / 2;
  pinBaseRing.position.y = 0.02;
  pinGroup.add(pinBaseRing);
  pinGroup.position.set(0.2, -0.45, 0.2);
  group.add(pinGroup);

  // 3. Floating translucent message bubbles
  const bubbleMat = createGlassMaterial(0xccfbf1, isSoftwareGl, 0.45);
  const bubble1 = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.48, 0.14), bubbleMat);
  bubble1.position.set(1.28, 0.62, -0.1);
  bubble1.renderOrder = 2;
  const bubbleLine = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.06, 0.16),
    new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.4 }),
  );
  bubbleLine.position.set(1.28, 0.65, -0.09);
  const bubble2 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.36, 0.12), bubbleMat);
  bubble2.position.set(1.08, -0.12, 0.22);
  bubble2.renderOrder = 2;
  group.add(bubble1, bubbleLine, bubble2);

  return group;
}

// Reflective Studio Glass Platform with Contact Shadow
export function createReflectivePlatform(
  textures: SceneTextures,
  radius: number,
  isSoftwareGl: boolean,
): THREE.Group {
  const group = new THREE.Group();

  const slab = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius * 1.04, 0.14, 48),
    new THREE.MeshPhysicalMaterial({
      color: 0xe6fffa,
      roughness: 0.1,
      metalness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      transparent: true,
      opacity: 0.78,
    }),
  );
  slab.position.y = -0.07;
  slab.receiveShadow = !isSoftwareGl;
  group.add(slab);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(radius, 0.028, 12, 64),
    new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.22,
      metalness: 0.9,
    }),
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0;
  group.add(rim);

  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(radius * 0.92, 36),
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    }),
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.015;
  group.add(shadowDisc);

  return group;
}
