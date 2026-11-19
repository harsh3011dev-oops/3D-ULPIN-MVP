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
// AUTHENTIC SILVER-GREY & STAINLESS STEEL MATERIALS PALETTE
// Real Burj Khalifa: Guardian SunGuard Silver Reflective Curtain Wall + 316L Steel
// NOT BLUE / NOT CYAN — TRUE ARCHITECTURAL COOL SILVER-GREY
// ─────────────────────────────────────────────────────────────────────────────

// Main Facade Panels: Authentic Cool Silver-Grey Architectural Curtain Wall
// NOT CYAN / NOT BLUE GLASS — Guardian SunGuard Neutral Silver Metallic Sheen
const silverGreyFacadeMat = new THREE.MeshStandardMaterial({
  name: 'Burj_Facade_Silver_Grey',
  color: 0xa6afba,       // Authentic cool silver-grey architectural curtain wall
  roughness: 0.32,       // Solid architectural sheen, NOT glassy or cyan
  metalness: 0.42,       // Clean stainless steel & aluminum coating reflection
});

// Horizontal Floor Spandrel Lines: Crisp Anodized Aluminum Bands
const spandrelFloorMat = new THREE.MeshStandardMaterial({
  name: 'Burj_Spandrel_Band',
  color: 0x64748b,       // Contrast cool-grey floor slab divider line
  roughness: 0.42,
  metalness: 0.48,
});

// 316L Polished Stainless Steel Vertical Mullions & Architectural Fins
const stainlessFinMat = new THREE.MeshStandardMaterial({
  name: 'Burj_Stainless_Mullion',
  color: 0xf8fafc,       // Pure bright silver-white polished steel highlight
  roughness: 0.16,
  metalness: 0.88,
});

// Dark Mechanical Louver Floors (Levels 17-18, 40-42, 73-75, 109-111, 136-138, 155-159)
const mechanicalLouverMat = new THREE.MeshStandardMaterial({
  name: 'Burj_Mechanical_Louver',
  color: 0x1e2530,       // Deep matte charcoal mechanical ventilation louvers
  roughness: 0.82,
  metalness: 0.28,
});

// Setback Roof Terraces & Bullnose Parapet Trims
const terraceCapMat = new THREE.MeshStandardMaterial({
  name: 'Burj_Roof_Terrace',
  color: 0x94a3b8,       // Cool grey terrace pavers and metallic parapets
  roughness: 0.50,
  metalness: 0.35,
});

// Telescopic Architectural Steel Spire (605m to 828.0m)
const spireSteelMat = new THREE.MeshStandardMaterial({
  name: 'Burj_Spire_Steel',
  color: 0xdbe2ea,       // Gleaming silver structural steel
  roughness: 0.20,
  metalness: 0.85,
});

// Apex Aviation Warning Beacon
const beaconRedMat = new THREE.MeshBasicMaterial({
  name: 'Burj_Aviation_Beacon',
  color: 0xff0040,       // High-intensity FAA red beacon
});

// Ground Podium Granite Plinth
const podiumGraniteMat = new THREE.MeshStandardMaterial({
  name: 'Burj_Podium_Plinth',
  color: 0x94a3b8,       // Neutral light grey granite concourse
  roughness: 0.70,
  metalness: 0.12,
});

// Dubai Fountain Reflective Lake Water Basin
const fountainWaterMat = new THREE.MeshStandardMaterial({
  name: 'Burj_Fountain_Water',
  color: 0x0369a1,       // Deep realistic lake water
  roughness: 0.18,
  metalness: 0.25,
  transparent: true,
  opacity: 0.75,
});

// Palm Trees for Waterfront Promenade
const palmTrunkMat = new THREE.MeshStandardMaterial({ name: 'Palm_Trunk', color: 0x4a3728, roughness: 0.9 });
const palmFoliageMat = new THREE.MeshStandardMaterial({ name: 'Palm_Foliage', color: 0x14532d, roughness: 0.7 });

// ─────────────────────────────────────────────────────────────────────────────
// TRI-AXIAL HYMENOCALLIS Y-SHAPED CROSS SECTION BUILDER
// ─────────────────────────────────────────────────────────────────────────────
function createTriAxialLobeShape(lengths, lobeRadii, coreRadius) {
  const shape = new THREE.Shape();
  const angles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2]; // 30°, 150°, 270°
  const pts = [];

  for (let w = 0; w < 3; w++) {
    const ang = angles[w];
    const u = [Math.cos(ang), Math.sin(ang)];
    const v = [-Math.sin(ang), Math.cos(ang)];

    const L = Math.max(lengths[w], coreRadius + 0.5);
    const R = lobeRadii[w];

    // Right flank
    pts.push([u[0] * L + v[0] * R, u[1] * L + v[1] * R]);

    // Rounded aerodynamic nose arc (12 segments for smooth curvature)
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

    // Curved concave valley between adjacent wings
    const nextW = (w + 1) % 3;
    const nextAng = angles[nextW];
    let midAng = (ang + nextAng) / 2;
    if (w === 2) midAng += Math.PI;

    const valleyRadius = Math.max(coreRadius * 0.90, 4.0);
    pts.push([Math.cos(midAng) * valleyRadius, Math.sin(midAng) * valleyRadius]);
  }

  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    shape.lineTo(pts[i][0], pts[i][1]);
  }
  shape.closePath();
  return shape;
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN SCENE GENERATOR
// ─────────────────────────────────────────────────────────────────────────────
export function createBurjKhalifaScene() {
  const root = new THREE.Group();
  root.name = 'Burj_Khalifa_Silver_Grey_828m';

  const angles = [Math.PI / 6, (5 * Math.PI) / 6, (3 * Math.PI) / 2];

  // 1. ── ARCHITECTURAL PODIUM PLAZA & REFLECTION POOL (0m to 2.5m) ──
  // Clean, realistic granite plaza matching Downtown Dubai
  const plazaGeo = new THREE.CylinderGeometry(110, 115, 2.0, 48);
  const plaza = new THREE.Mesh(plazaGeo, podiumGraniteMat);
  plaza.position.y = 1.0;
  plaza.receiveShadow = true;
  root.add(plaza);

  // Dubai Fountain Crescent Reflection Pool Basin (Southeast waterfront promenade)
  const poolShape = new THREE.Shape();
  poolShape.absarc(0, 0, 105, 0, Math.PI, false);
  poolShape.absarc(0, 20, 85, Math.PI, 0, true);
  const poolGeo = new THREE.ShapeGeometry(poolShape);
  poolGeo.rotateX(-Math.PI / 2);
  const pool = new THREE.Mesh(poolGeo, fountainWaterMat);
  pool.position.set(0, 2.05, 0);
  pool.receiveShadow = true;
  root.add(pool);

  // Pool Granite Coping Border
  const copingGeo = new THREE.TorusGeometry(95, 1.2, 8, 36, Math.PI);
  copingGeo.rotateX(Math.PI / 2);
  const coping = new THREE.Mesh(copingGeo, stainlessFinMat);
  coping.position.set(0, 2.1, 10);
  root.add(coping);

  // 2. ── Y-SHAPED CURVED ENTRANCE PODIUM & CONCOURSES (2.0m to 16.0m) ──
  // 4-storey curvilinear entry pavilion housing Armani Hotel & Residential Concourse
  const podiumShape = createTriAxialLobeShape([72, 72, 72], [14.0, 14.0, 14.0], 24);
  const podiumGeo = new THREE.ExtrudeGeometry(podiumShape, {
    depth: 14.0,
    bevelEnabled: true,
    bevelThickness: 1.2,
    bevelSize: 1.0,
    bevelSegments: 4,
  });
  podiumGeo.rotateX(-Math.PI / 2);
  const podium = new THREE.Mesh(podiumGeo, silverGreyFacadeMat);
  podium.position.y = 2.0;
  podium.castShadow = true;
  podium.receiveShadow = true;
  root.add(podium);

  // Cantilevered Steel Entrance Canopies for Each of the 3 Wings
  for (let w = 0; w < 3; w++) {
    const ang = angles[w];
    const u = [Math.cos(ang), Math.sin(ang)];
    const canopyGeo = new THREE.BoxGeometry(22, 1.2, 16);
    const canopy = new THREE.Mesh(canopyGeo, stainlessFinMat);
    canopy.position.set(u[0] * 76, 7.5, u[1] * 76);
    canopy.rotation.y = -ang + Math.PI / 2;
    canopy.castShadow = true;
    root.add(canopy);
  }

  // 3. ── TOWER SHAFT: 26 SPIRAL SETBACK TIERS IN SILVER-GREY & STEEL ──
  const tierCount = 26;
  const startY = 16.0;
  const topTowerY = 585.0;
  const totalTowerH = topTowerY - startY;
  const tierH = totalTowerH / tierCount; // ~21.88m per tier (~6 floors each)

  // Calibrated initial wing lengths & widths
  const curLengths = [64.0, 64.0, 64.0];
  const curRadii = [8.8, 8.8, 8.8];
  let curCoreR = 15.0;

  // Mechanical floor belts (dark matte charcoal louvers as seen in the real tower)
  const mechanicalTiers = new Set([2, 6, 11, 16, 21, 25]);

  for (let t = 0; t < tierCount; t++) {
    const yBottom = startY + t * tierH;
    const yTop = yBottom + tierH;
    const isMech = mechanicalTiers.has(t);
    const mainMat = isMech ? mechanicalLouverMat : silverGreyFacadeMat;

    // 3.1 Primary Extruded Silver-Grey Curtain Wall Body
    const tierShape = createTriAxialLobeShape(curLengths, curRadii, curCoreR);
    const extrudeGeo = new THREE.ExtrudeGeometry(tierShape, {
      depth: tierH - 0.25,
      bevelEnabled: false,
    });
    extrudeGeo.rotateX(-Math.PI / 2);
    const tierMesh = new THREE.Mesh(extrudeGeo, mainMat);
    tierMesh.position.y = yBottom;
    tierMesh.castShadow = true;
    tierMesh.receiveShadow = true;
    tierMesh.name = `Burj_Tier_${t + 1}_${isMech ? 'Mechanical' : 'Silver_Facade'}`;
    root.add(tierMesh);

    // 3.2 Horizontal Floor Spandrel Lines (Every ~3.6m per floor)
    const floorsInTier = 6;
    const subFloorH = (tierH - 0.25) / floorsInTier;
    for (let f = 1; f < floorsInTier; f++) {
      const spandrelGeo = new THREE.ExtrudeGeometry(tierShape, { depth: 0.35, bevelEnabled: false });
      spandrelGeo.rotateX(-Math.PI / 2);
      const spandrelMesh = new THREE.Mesh(spandrelGeo, spandrelFloorMat);
      spandrelMesh.position.y = yBottom + f * subFloorH;
      spandrelMesh.scale.set(1.006, 1.0, 1.006);
      root.add(spandrelMesh);
    }

    // 3.3 Gleaming Vertical 316L Stainless Steel Mullion Fins
    for (let w = 0; w < 3; w++) {
      if (curLengths[w] > curCoreR + 1.5) {
        const ang = angles[w];
        const u = [Math.cos(ang), Math.sin(ang)];
        const v = [-Math.sin(ang), Math.cos(ang)];
        const L = curLengths[w];
        const R = curRadii[w];

        // 5 vertical stainless fins on each curved wing nose
        const finFractions = [-0.85, -0.45, 0.0, 0.45, 0.85];
        for (const frac of finFractions) {
          const fx = u[0] * L + v[0] * (R * frac);
          const fz = u[1] * L + v[1] * (R * frac);
          const finGeo = new THREE.BoxGeometry(0.35, tierH, 0.55);
          const finMesh = new THREE.Mesh(finGeo, stainlessFinMat);
          finMesh.position.set(fx, yBottom + tierH / 2, fz);
          finMesh.rotation.y = -ang + Math.PI / 2;
          finMesh.castShadow = true;
          root.add(finMesh);
        }
      }
    }

    // 3.4 Spiral Setback Logic & Bullnose Terrace Caps
    const setbackWing = t % 3;
    const prevL = curLengths[setbackWing];
    const prevR = curRadii[setbackWing];

    if (curLengths[setbackWing] > curCoreR + 3.0) {
      const stepDecr = t < 14 ? 5.6 : 4.4;
      const newL = Math.max(curLengths[setbackWing] - stepDecr, curCoreR);

      const ang = angles[setbackWing];
      const u = [Math.cos(ang), Math.sin(ang)];
      const midDist = (prevL + newL) / 2;
      const terraceLen = prevL - newL;

      // Flat roof terrace pavers
      const terraceGeo = new THREE.BoxGeometry(prevR * 1.95, 0.8, terraceLen);
      const terrace = new THREE.Mesh(terraceGeo, terraceCapMat);
      terrace.position.set(u[0] * midDist, yTop - 0.2, u[1] * midDist);
      terrace.rotation.y = -ang + Math.PI / 2;
      terrace.castShadow = true;
      terrace.receiveShadow = true;
      root.add(terrace);

      // Curved bullnose metallic cap along the setback edge
      const bullnoseGeo = new THREE.CylinderGeometry(0.6, 0.6, prevR * 2.0, 16);
      bullnoseGeo.rotateZ(Math.PI / 2);
      const bullnose = new THREE.Mesh(bullnoseGeo, stainlessFinMat);
      bullnose.position.set(u[0] * prevL, yTop + 0.3, u[1] * prevL);
      bullnose.rotation.y = -ang + Math.PI / 2;
      bullnose.castShadow = true;
      root.add(bullnose);

      // Recessed mechanical equipment box on the terrace
      const mechBoxGeo = new THREE.BoxGeometry(prevR * 1.2, 2.5, terraceLen * 0.6);
      const mechBox = new THREE.Mesh(mechBoxGeo, mechanicalLouverMat);
      mechBox.position.set(u[0] * midDist, yTop + 1.25, u[1] * midDist);
      mechBox.rotation.y = -ang + Math.PI / 2;
      mechBox.castShadow = true;
      root.add(mechBox);

      curLengths[setbackWing] = newL;
      curRadii[setbackWing] = Math.max(prevR * 0.97, 4.8);
    }

    curCoreR = Math.max(curCoreR * 0.985, 7.5);
  }

  // 4. ── CENTRAL MECHANICAL PENTHOUSE (585m to 605m) ──
  const penthouseGeo = new THREE.CylinderGeometry(7.0, 8.2, 20.0, 32);
  const penthouse = new THREE.Mesh(penthouseGeo, mechanicalLouverMat);
  penthouse.position.y = 585 + 10.0;
  penthouse.castShadow = true;
  penthouse.name = 'Burj_Mechanical_Penthouse';
  root.add(penthouse);

  // Penthouse stainless steel crown ring
  const crownRingGeo = new THREE.TorusGeometry(7.2, 0.6, 12, 32);
  crownRingGeo.rotateX(Math.PI / 2);
  const crownRing = new THREE.Mesh(crownRingGeo, stainlessFinMat);
  crownRing.position.y = 605.0;
  root.add(crownRing);

  // 5. ── THE ICONIC TELESCOPIC STEEL SPIRE (605m to 828.0m) ──
  // 5.1 Spire Base (605m to 650m, 45m tall, octagonal braced collar)
  const spireBaseGeo = new THREE.CylinderGeometry(5.0, 6.8, 45.0, 8);
  const spireBase = new THREE.Mesh(spireBaseGeo, spireSteelMat);
  spireBase.position.y = 605 + 22.5;
  spireBase.castShadow = true;
  spireBase.name = 'Burj_Spire_Base_Octagonal';
  root.add(spireBase);

  // Maintenance Catwalk Platform 1 (at 650m)
  const platform1 = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 0.9, 24), stainlessFinMat);
  platform1.position.y = 650.0;
  root.add(platform1);

  // 5.2 Spire Stage 2 (650m to 705m, 55m tall, circular steel column)
  const spire2Geo = new THREE.CylinderGeometry(3.5, 4.8, 55.0, 24);
  const spire2 = new THREE.Mesh(spire2Geo, spireSteelMat);
  spire2.position.y = 650 + 27.5;
  spire2.castShadow = true;
  spire2.name = 'Burj_Spire_Stage_2';
  root.add(spire2);

  // Maintenance Catwalk Platform 2 (at 705m)
  const platform2 = new THREE.Mesh(new THREE.CylinderGeometry(4.0, 4.0, 0.8, 24), stainlessFinMat);
  platform2.position.y = 705.0;
  root.add(platform2);

  // 5.3 Spire Stage 3 (705m to 765m, 60m tall, slender steel mast)
  const spire3Geo = new THREE.CylinderGeometry(2.1, 3.3, 60.0, 24);
  const spire3 = new THREE.Mesh(spire3Geo, spireSteelMat);
  spire3.position.y = 705 + 30.0;
  spire3.castShadow = true;
  spire3.name = 'Burj_Spire_Stage_3';
  root.add(spire3);

  // Maintenance Catwalk Platform 3 (at 765m)
  const platform3 = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, 0.7, 24), stainlessFinMat);
  platform3.position.y = 765.0;
  root.add(platform3);

  // 5.4 Slender Needle Spire (765m to 812m, 47m tall)
  const needleGeo = new THREE.CylinderGeometry(0.85, 1.9, 47.0, 24);
  const needle = new THREE.Mesh(needleGeo, spireSteelMat);
  needle.position.y = 765 + 23.5;
  needle.castShadow = true;
  needle.name = 'Burj_Spire_Slender_Needle';
  root.add(needle);

  // 5.5 Communications Mast & Lightning Rod (812m to 828.0m, 16m tall)
  // Reaches EXACTLY 828.0 METERS architectural height!
  const mastGeo = new THREE.CylinderGeometry(0.18, 0.8, 16.0, 16);
  const mast = new THREE.Mesh(mastGeo, stainlessFinMat);
  mast.position.y = 812 + 8.0;
  mast.castShadow = true;
  mast.name = 'Burj_Apex_Mast_828m';
  root.add(mast);

  // 6. ── HIGH-INTENSITY AVIATION OBSTACLE WARNING BEACON (Apex at 828.0m) ──
  const beaconGeo = new THREE.SphereGeometry(0.9, 16, 16);
  const beacon = new THREE.Mesh(beaconGeo, beaconRedMat);
  beacon.position.y = 828.0;
  beacon.name = 'Burj_Aviation_Beacon_Apex';
  root.add(beacon);

  // Beacon reflector rim
  const beaconRing = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.15, 8, 16), stainlessFinMat);
  beaconRing.position.y = 827.8;
  beaconRing.rotateX(Math.PI / 2);
  root.add(beaconRing);

  return root;
}

// ─────────────────────────────────────────────────────────────────────────────
// EXPORT SCENE TO BINARY GLB FILE
// ─────────────────────────────────────────────────────────────────────────────
async function exportGLB() {
  const scene = createBurjKhalifaScene();
  const exporter = new GLTFExporter();

  const outputPath = path.resolve(modelsDir, 'burj-khalifa.glb');
  console.log(`Exporting True Silver-Grey Burj Khalifa 3D Model to ${outputPath}...`);

  exporter.parse(
    scene,
    (gltf) => {
      const buffer = Buffer.from(gltf);
      fs.writeFileSync(outputPath, buffer);
      console.log(`✅ Successfully generated True Silver-Grey Burj Khalifa GLB: ${outputPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
    },
    (err) => {
      console.error('❌ Error exporting GLB:', err);
      process.exit(1);
    },
    { binary: true }
  );
}

exportGLB();
