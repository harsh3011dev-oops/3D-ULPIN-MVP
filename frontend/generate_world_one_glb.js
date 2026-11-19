import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

// Polyfill FileReader for Three.js GLTFExporter in Node.js
if (typeof globalThis.FileReader === 'undefined') {
  class NodeFileReader {
    constructor() {
      this.onloadend = null;
      this.result = null;
    }
    async readAsArrayBuffer(blob) {
      const buffer = await blob.arrayBuffer();
      this.result = buffer;
      if (this.onloadend) {
        this.onloadend({ target: this });
      }
    }
  }
  globalThis.FileReader = NodeFileReader;
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const modelsDir = path.resolve(__dirname, 'public/models');
if (!fs.existsSync(modelsDir)) {
  fs.mkdirSync(modelsDir, { recursive: true });
}

// ─────────────────────────────────────────────────────────────────────────────
// PHOTOREALISTIC PBR MATERIALS (LODHA THE WORLD TOWERS / PEI COBB FREED)
// ─────────────────────────────────────────────────────────────────────────────
const glassCurtainMat = new THREE.MeshStandardMaterial({
  name: 'WorldOne_Facade_Glass',
  color: 0x5b708b,       // Elegant ocean-tinted slate/blue-grey curtain wall
  roughness: 0.08,
  metalness: 0.86,
});

const whiteBalconyMat = new THREE.MeshStandardMaterial({
  name: 'WorldOne_Stainless_Mullion',
  color: 0xf8fafc,       // Brilliant continuous curved white balcony slabs & architectural ribs
  roughness: 0.25,
  metalness: 0.35,
});

const balustradeGlassMat = new THREE.MeshStandardMaterial({
  name: 'WorldOne_Balustrade_Glass',
  color: 0xa5b4fc,       // Curved glass balustrade ribbon
  roughness: 0.05,
  metalness: 0.25,
  transparent: true,
  opacity: 0.65,
});

const mechanicalLouverMat = new THREE.MeshStandardMaterial({
  name: 'WorldOne_Mechanical_Louver',
  color: 0x1e293b,       // Matte dark charcoal mechanical ventilation belts
  roughness: 0.70,
  metalness: 0.50,
});

const crownSculptedMat = new THREE.MeshStandardMaterial({
  name: 'WorldOne_Roof_Terrace',
  color: 0xf1f5f9,       // Sculpted sweeping curved crown fins & crest
  roughness: 0.16,
  metalness: 0.90,
});

const beaconRedMat = new THREE.MeshBasicMaterial({
  name: 'WorldOne_Aviation_Beacon',
  color: 0xff0040,       // Dual rooftop FAA warning beacons at 280.2m
});

const podiumGraniteMat = new THREE.MeshStandardMaterial({
  name: 'WorldOne_Podium_Plinth',
  color: 0x94a3b8,       // Lodha World Towers elevated entry concourse
  roughness: 0.65,
  metalness: 0.15,
});

const podiumLawnMat = new THREE.MeshStandardMaterial({
  name: 'WorldOne_Podium_Lawn',
  color: 0x15803d,       // Landscaped private gardens
  roughness: 0.90,
  metalness: 0.02,
});

const poolWaterMat = new THREE.MeshStandardMaterial({
  name: 'WorldOne_Pool_Water',
  color: 0x0284c7,       // Sky-blue podium infinity lap pool
  roughness: 0.10,
  metalness: 0.35,
  transparent: true,
  opacity: 0.88,
});

const palmTrunkMat = new THREE.MeshStandardMaterial({ name: 'Palm_Trunk', color: 0x5d4037, roughness: 0.85 });
const palmFoliageMat = new THREE.MeshStandardMaterial({ name: 'Palm_Foliage', color: 0x166534, roughness: 0.70 });

// ─────────────────────────────────────────────────────────────────────────────
// SHAPE BUILDER: CURVED 3-LOBED TREFOIL / CLOVERLEAF CROSS SECTION
// Signature aerodynamic cloverleaf by Pei Cobb Freed & Partners
// ─────────────────────────────────────────────────────────────────────────────
function createTrefoilShape(length, lobeRadius, waistRadius, angleOffsets = [0, 0, 0]) {
  const shape = new THREE.Shape();
  const baseAngles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2]; // 30°, 150°, 270°
  const pts = [];

  for (let w = 0; w < 3; w++) {
    const ang = baseAngles[w] + angleOffsets[w];
    const u = [Math.cos(ang), Math.sin(ang)];
    const v = [-Math.sin(ang), Math.cos(ang)];

    const L = length;
    const R = lobeRadius;

    // Right flank
    pts.push([u[0] * L + v[0] * R, u[1] * L + v[1] * R]);

    // Sweeping rounded aerodynamic lobe arc (12 segments for ultra-smooth curve)
    const arcSegments = 12;
    for (let s = 1; s <= arcSegments; s++) {
      const theta = (s / arcSegments) * Math.PI;
      const arcU = Math.sin(theta);
      const arcV = Math.cos(theta);
      pts.push([
        u[0] * L + u[0] * R * arcU - v[0] * R * arcV,
        u[1] * L + u[1] * R * arcU - v[1] * R * arcV,
      ]);
    }

    // Left flank
    pts.push([u[0] * L - v[0] * R, u[1] * L - v[1] * R]);

    // Concave aerodynamic waist
    const nextW = (w + 1) % 3;
    const nextAng = baseAngles[nextW] + angleOffsets[nextW];
    let midAng = (ang + nextAng) / 2;
    if (w === 2) midAng += Math.PI;
    pts.push([Math.cos(midAng) * waistRadius, Math.sin(midAng) * waistRadius]);
  }

  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    shape.lineTo(pts[i][0], pts[i][1]);
  }
  shape.closePath();
  return shape;
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPER: BUILD A HIGH-DETAIL CURVED TOWER
// ─────────────────────────────────────────────────────────────────────────────
function buildCurvedTower(name, floorCount, totalHeight, scale = 1.0, hasSculptedCrown = true) {
  const g = new THREE.Group();
  g.name = name;

  const floorHeight = totalHeight / floorCount; // ~3.68m per floor
  const towerShape = createTrefoilShape(25.5 * scale, 12.0 * scale, 9.8 * scale);

  // Mechanical floor intervals (typically Floors 24, 48, 70)
  const mechanicalFloors = new Set([
    Math.round(floorCount * 0.32),
    Math.round(floorCount * 0.64),
    Math.round(floorCount * 0.92),
  ]);

  // Main extruded glass body (Floors 1 to Floor N-5)
  const mainBodyFloors = hasSculptedCrown ? floorCount - 5 : floorCount;
  const mainBodyHeight = mainBodyFloors * floorHeight;

  // 1. Primary Glass Curtain Wall
  const glassGeo = new THREE.ExtrudeGeometry(towerShape, { depth: mainBodyHeight, bevelEnabled: false });
  glassGeo.rotateX(-Math.PI / 2);
  const glassMesh = new THREE.Mesh(glassGeo, glassCurtainMat);
  glassMesh.castShadow = true;
  glassMesh.receiveShadow = true;
  g.add(glassMesh);

  // 2. Continuous Curved Wrap-Around White Balconies & Spandrels at EVERY floor!
  // This produces the iconic white-banded curved appearance from the Wikipedia photo!
  for (let f = 1; f <= mainBodyFloors; f++) {
    const y = f * floorHeight;
    const isMech = mechanicalFloors.has(f);

    if (isMech) {
      // Dark mechanical louver band around the waist
      const louverGeo = new THREE.ExtrudeGeometry(towerShape, { depth: floorHeight * 0.95, bevelEnabled: false });
      louverGeo.rotateX(-Math.PI / 2);
      const louverMesh = new THREE.Mesh(louverGeo, mechanicalLouverMat);
      louverMesh.position.y = y - floorHeight * 0.95;
      louverMesh.scale.set(1.015, 1.0, 1.015);
      g.add(louverMesh);
    } else {
      // Continuous cantilevered white balcony slab
      const slabGeo = new THREE.ExtrudeGeometry(towerShape, { depth: 0.45, bevelEnabled: false });
      slabGeo.rotateX(-Math.PI / 2);
      const slabMesh = new THREE.Mesh(slabGeo, whiteBalconyMat);
      slabMesh.position.y = y - 0.22;
      slabMesh.scale.set(1.025, 1.0, 1.025);
      g.add(slabMesh);

      // Curved glass balustrade ribbon
      const balustradeGeo = new THREE.ExtrudeGeometry(towerShape, { depth: 0.85, bevelEnabled: false });
      balustradeGeo.rotateX(-Math.PI / 2);
      const balustrade = new THREE.Mesh(balustradeGeo, balustradeGlassMat);
      balustrade.position.y = y;
      balustrade.scale.set(1.03, 1.0, 1.03);
      g.add(balustrade);
    }
  }

  // 3. Iconic Sweeping Curved Crown (Pei Cobb Freed signature crown, 260m to 280.2m)
  if (hasSculptedCrown) {
    const crownStartY = mainBodyHeight;
    const crownFloors = floorCount - mainBodyFloors; // 5 floors = ~18.5m
    const crownHeight = crownFloors * floorHeight;

    // The crown steps up in a sweeping curve:
    // South lobe terminates first, West lobe terminates second, North lobe reaches the apex!
    const crownSteps = [
      { hRatio: 0.35, lobeScale: [1.0, 0.8, 0.6] },
      { hRatio: 0.65, lobeScale: [1.0, 0.5, 0.3] },
      { hRatio: 1.00, lobeScale: [1.0, 0.2, 0.1] },
    ];

    crownSteps.forEach((step, idx) => {
      const stepElev = crownStartY + (idx * crownHeight) / crownSteps.length;
      const stepH = crownHeight / crownSteps.length;

      const stepShape = createTrefoilShape(
        24.0 * scale * step.lobeScale[0],
        11.5 * scale * step.lobeScale[0],
        9.0 * scale
      );
      const stepGeo = new THREE.ExtrudeGeometry(stepShape, { depth: stepH, bevelEnabled: false });
      stepGeo.rotateX(-Math.PI / 2);
      const stepMesh = new THREE.Mesh(stepGeo, glassCurtainMat);
      stepMesh.position.y = stepElev;
      stepMesh.castShadow = true;
      g.add(stepMesh);

      // Sweeping white crown rib
      const ribGeo = new THREE.ExtrudeGeometry(stepShape, { depth: 0.6, bevelEnabled: false });
      ribGeo.rotateX(-Math.PI / 2);
      const rib = new THREE.Mesh(ribGeo, crownSculptedMat);
      rib.position.y = stepElev + stepH - 0.3;
      rib.scale.set(1.02, 1.0, 1.02);
      g.add(rib);
    });

    // Sculpted Curved Parapet Crest (at 280.2m)
    const apexGeo = new THREE.CylinderGeometry(8.0 * scale, 9.5 * scale, 3.5, 32, 1, false, 0, Math.PI * 1.3);
    const apex = new THREE.Mesh(apexGeo, crownSculptedMat);
    apex.position.set(0, totalHeight - 1.75, 5 * scale);
    apex.castShadow = true;
    g.add(apex);

    // Dual Aviation Obstacle Warning Beacons (at 280.2m)
    const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 12), beaconRedMat);
    b1.position.set(-6 * scale, totalHeight, 0);
    g.add(b1);

    const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.75, 12, 12), beaconRedMat);
    b2.position.set(6 * scale, totalHeight, 0);
    g.add(b2);
  }

  return g;
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN LODHA THE WORLD TOWERS ENSEMBLE SCENE GENERATOR
// Includes World One (280.2m), World View (277.6m), World Crest (222.5m)
// exactly as photographed from Lower Parel!
// ─────────────────────────────────────────────────────────────────────────────
export function createWorldOneScene() {
  const root = new THREE.Group();
  root.name = 'Lodha_World_Towers_Digital_Twin';

  // 1. ── 17-ACRE ELEVATED PODIUM & LANDSCAPE (0m to 12m) ──
  const podiumGeo = new THREE.BoxGeometry(220, 12.0, 180);
  const podium = new THREE.Mesh(podiumGeo, podiumGraniteMat);
  podium.position.y = 6.0;
  podium.receiveShadow = true;
  root.add(podium);

  // Landscaped Private Gardens on Podium Roof (at 12m)
  const lawnGeo = new THREE.BoxGeometry(205, 0.4, 165);
  const lawn = new THREE.Mesh(lawnGeo, podiumLawnMat);
  lawn.position.y = 12.2;
  lawn.receiveShadow = true;
  root.add(lawn);

  // Infinity Lap Pool on Podium
  const poolGeo = new THREE.BoxGeometry(45, 0.6, 18);
  const pool = new THREE.Mesh(poolGeo, poolWaterMat);
  pool.position.set(15, 12.35, -55);
  root.add(pool);

  // Circular Entrance Driveway with Fountain
  const driveGeo = new THREE.RingGeometry(18, 32, 32);
  driveGeo.rotateX(-Math.PI / 2);
  const drive = new THREE.Mesh(driveGeo, podiumGraniteMat);
  drive.position.set(0, 12.25, 50);
  root.add(drive);

  const fountain = new THREE.Mesh(new THREE.CylinderGeometry(8, 8, 1.2, 24), poolWaterMat);
  fountain.position.set(0, 12.8, 50);
  root.add(fountain);

  // Royal Palms around the driveway & gardens
  for (let i = 0; i < 28; i++) {
    const angle = (i / 28) * Math.PI * 2;
    const px = Math.cos(angle) * 75 + (i % 2 === 0 ? 10 : -10);
    const pz = Math.sin(angle) * 60;

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.45, 7.0, 8), palmTrunkMat);
    trunk.position.set(px, 12.2 + 3.5, pz);
    trunk.castShadow = true;
    root.add(trunk);

    const foliage = new THREE.Mesh(new THREE.SphereGeometry(2.4, 8, 8), palmFoliageMat);
    foliage.position.set(px, 12.2 + 7.5, pz);
    foliage.scale.set(1.1, 0.7, 1.1);
    foliage.castShadow = true;
    root.add(foliage);
  }

  // 2. ── WORLD ONE (MAIN SUPERTALL TOWER, 280.2m, 76 FLOORS) ──
  // Located at center [0, 12.0, 0]
  const worldOne = buildCurvedTower('World_One_Tower_280m', 76, 268.2, 1.0, true);
  worldOne.position.set(0, 12.0, 0);
  root.add(worldOne);

  // 3. ── WORLD VIEW (SISTER SUPERTALL TOWER, 277.6m, 73 FLOORS) ──
  // Located on the right as seen in the Wikipedia photo!
  const worldview = buildCurvedTower('World_View_Tower_277m', 73, 265.6, 0.95, false);
  worldview.position.set(65, 12.0, 12);
  worldview.rotation.y = 0.35;
  root.add(worldview);

  // 4. ── WORLD CREST (SISTER RESIDENTIAL TOWER, 222.5m, 57 FLOORS) ──
  // Located on the left as seen in the Wikipedia photo!
  const worldcrest = buildCurvedTower('World_Crest_Tower_222m', 57, 210.5, 0.90, false);
  worldcrest.position.set(-68, 12.0, -15);
  worldcrest.rotation.y = -0.45;
  root.add(worldcrest);

  return root;
}

// ─────────────────────────────────────────────────────────────────────────────
// EXPORT SCENE TO BINARY GLB FILE
// ─────────────────────────────────────────────────────────────────────────────
async function exportGLB() {
  const scene = createWorldOneScene();
  const exporter = new GLTFExporter();

  const outputPath = path.resolve(modelsDir, 'world-one.glb');
  console.log(`Exporting Photorealistic World One 3D Model to ${outputPath}...`);

  exporter.parse(
    scene,
    (gltf) => {
      const buffer = Buffer.from(gltf);
      fs.writeFileSync(outputPath, buffer);
      console.log(`✅ Successfully generated Photorealistic World One GLB: ${outputPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
    },
    (err) => {
      console.error('❌ Error exporting GLB:', err);
      process.exit(1);
    },
    { binary: true }
  );
}

exportGLB();

