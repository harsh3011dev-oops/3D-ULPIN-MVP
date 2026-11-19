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
// MATERIALS (AUTHENTIC SOM BUNDLED-TUBE SPECIFICATION)
// ─────────────────────────────────────────────────────────────────────────────
const bronzeMullionMat = new THREE.MeshStandardMaterial({
  name: 'Willis_Stainless_Mullion',
  color: 0x1c1e22,       // Iconic black/dark anodized bronze aluminum framing
  roughness: 0.32,
  metalness: 0.82,
});

const glassWindowMat = new THREE.MeshStandardMaterial({
  name: 'Willis_Facade_Glass',
  color: 0x334155,       // Deep tinted bronze/smoke architectural curtain glazing
  roughness: 0.12,
  metalness: 0.78,
});

const mechanicalLouverMat = new THREE.MeshStandardMaterial({
  name: 'Willis_Mechanical_Louver',
  color: 0x0f1115,       // Recessed matte charcoal mechanical ventilation louvers
  roughness: 0.70,
  metalness: 0.50,
});

const roofTerraceMat = new THREE.MeshStandardMaterial({
  name: 'Willis_Roof_Terrace',
  color: 0x475569,       // Setback maintenance roof gravel/pavers
  roughness: 0.85,
  metalness: 0.12,
});

const antennaWhiteMat = new THREE.MeshStandardMaterial({
  name: 'Willis_Spire_Steel',
  color: 0xf8fafc,       // White aviation lattice antenna steel
  roughness: 0.25,
  metalness: 0.85,
});

const antennaRedMat = new THREE.MeshStandardMaterial({
  name: 'Willis_Antenna_Red_Band',
  color: 0xdc2626,       // Safety red aviation striped segments
  roughness: 0.35,
  metalness: 0.30,
});

const beaconRedMat = new THREE.MeshBasicMaterial({
  name: 'Willis_Aviation_Beacon',
  color: 0xff0040,       // Dual high-intensity FAA warning beacons
});

const ledgeGlassMat = new THREE.MeshStandardMaterial({
  name: 'Willis_The_Ledge_Glass',
  color: 0x93c5fd,       // All-glass cantilevered Skydeck observation boxes
  roughness: 0.08,
  metalness: 0.20,
  transparent: true,
  opacity: 0.72,
});

const plazaGraniteMat = new THREE.MeshStandardMaterial({
  name: 'Willis_Podium_Plinth',
  color: 0x64748b,       // Chicago Wacker Drive street plaza pavers
  roughness: 0.78,
  metalness: 0.15,
});

const sidewalkMat = new THREE.MeshStandardMaterial({
  name: 'Willis_Sidewalk_Concrete',
  color: 0x94a3b8,
  roughness: 0.85,
  metalness: 0.08,
});

const treeTrunkMat = new THREE.MeshStandardMaterial({
  name: 'Willis_Tree_Trunk',
  color: 0x3e2723,
  roughness: 0.90,
});

const treeFoliageMat = new THREE.MeshStandardMaterial({
  name: 'Willis_Tree_Foliage',
  color: 0x1b4332,
  roughness: 0.75,
});

// ─────────────────────────────────────────────────────────────────────────────
// WILLIS TOWER BUNDLED TUBE GENERATOR
// ─────────────────────────────────────────────────────────────────────────────
// 3x3 Grid of 9 square tubes (each 22.8m x 22.8m, total base = 68.4m x 68.4m).
// Setback Elevations (Fazlur Khan SOM bundled tube system):
// - Tier 1: 0m to 205.0m  (Floor 1 to 50):  All 9 tubes
// - Tier 2: 205m to 268.0m (Floor 50 to 66): 7 tubes (drop NW and SE corners: [0,0] & [2,2])
// - Tier 3: 268m to 365.0m (Floor 66 to 90): 5 tubes (cruciform cross: drop [0,2] & [2,0])
// - Tier 4: 365m to 442.1m (Floor 90 to 108): 2 tubes (only [1,0] and [1,1] rise to roof)
// - Twin Antennas: 442.1m to 527.0m (84.9m tall steel broadcast towers)
// ─────────────────────────────────────────────────────────────────────────────
export function createWillisTowerScene() {
  const root = new THREE.Group();
  root.name = 'Willis_Tower_Digital_Twin_442m';

  const tubeSize = 22.6; // 22.6m width per tube
  const tubeSpacing = 22.8; // 0.2m setback groove between bundled tubes
  const totalBase = 3 * tubeSpacing;

  // 1. ── CHICAGO STREET PLAZA & SURROUNDINGS (0m to 2m) ──
  const plazaGeo = new THREE.BoxGeometry(110, 2.0, 110);
  const plaza = new THREE.Mesh(plazaGeo, plazaGraniteMat);
  plaza.position.y = 1.0;
  plaza.receiveShadow = true;
  root.add(plaza);

  // Sidewalk Border Ring
  const sidewalkGeo = new THREE.BoxGeometry(125, 0.4, 125);
  const sidewalk = new THREE.Mesh(sidewalkGeo, sidewalkMat);
  sidewalk.position.y = 0.2;
  sidewalk.receiveShadow = true;
  root.add(sidewalk);

  // Street Trees around Wacker Drive & Franklin St
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    const dist = 52.0;
    const tx = Math.cos(angle) * dist;
    const tz = Math.sin(angle) * dist;

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.4, 4.5, 6), treeTrunkMat);
    trunk.position.set(tx, 2.0 + 2.25, tz);
    trunk.castShadow = true;
    root.add(trunk);

    const foliage = new THREE.Mesh(new THREE.SphereGeometry(2.2, 8, 8), treeFoliageMat);
    foliage.position.set(tx, 2.0 + 5.5, tz);
    foliage.scale.set(1.0, 1.3, 1.0);
    foliage.castShadow = true;
    root.add(foliage);
  }

  // 2. ── ENTRANCE PAVILION (Wacker Drive Granite & Glass Lobby, 2m to 12m) ──
  const lobbyGeo = new THREE.BoxGeometry(72, 8.5, 72);
  const lobby = new THREE.Mesh(lobbyGeo, bronzeMullionMat);
  lobby.position.y = 2.0 + 4.25;
  lobby.castShadow = true;
  root.add(lobby);

  // Glass Entrance Vestibules
  const vestibuleGeo = new THREE.BoxGeometry(28, 6.0, 5.0);
  const vestibuleNorth = new THREE.Mesh(vestibuleGeo, glassWindowMat);
  vestibuleNorth.position.set(0, 5.0, 37.0);
  root.add(vestibuleNorth);

  const vestibuleSouth = new THREE.Mesh(vestibuleGeo, glassWindowMat);
  vestibuleSouth.position.set(0, 5.0, -37.0);
  root.add(vestibuleSouth);

  // 3. ── THE 9 BUNDLED TUBES & 4 SETBACK TIERS ──
  // Grid definition:
  // [0,0] [0,1] [0,2]   North row
  // [1,0] [1,1] [1,2]   Center row
  // [2,0] [2,1] [2,2]   South row

  // Height definitions for each of the 9 tubes:
  // Tube [0,0] (NW corner): steps back at Tier 1 (205.0m)
  // Tube [2,2] (SE corner): steps back at Tier 1 (205.0m)
  // Tube [0,2] (NE corner): steps back at Tier 2 (268.0m)
  // Tube [2,0] (SW corner): steps back at Tier 2 (268.0m)
  // Tube [0,1] (North):     steps back at Tier 3 (365.0m)
  // Tube [1,2] (East):      steps back at Tier 3 (365.0m)
  // Tube [2,1] (South):     steps back at Tier 3 (365.0m)
  // Tube [1,0] (West):      rises to main roof (442.1m)
  // Tube [1,1] (Center):    rises to main roof (442.1m)

  const tubeMaxHeights = [
    [205.0, 365.0, 268.0],
    [442.1, 442.1, 365.0],
    [268.0, 365.0, 205.0],
  ];

  // Elevation intervals for intermediate floor spandrel & mechanical levels
  // Mechanical levels occur around: 110m, 200m, 260m, 360m, 435m
  const mechanicalHeights = [110, 200, 260, 360, 435];

  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const maxHeight = tubeMaxHeights[r][c];
      const centerX = (c - 1) * tubeSpacing;
      const centerZ = (r - 1) * tubeSpacing;

      // Build vertical segments for this tube up to its max height
      const tubeSegments = [
        { bottom: 10.5, top: Math.min(maxHeight, 110.0) },
        { bottom: 110.0, top: Math.min(maxHeight, 205.0) },
        { bottom: 205.0, top: Math.min(maxHeight, 268.0) },
        { bottom: 268.0, top: Math.min(maxHeight, 365.0) },
        { bottom: 365.0, top: maxHeight },
      ].filter(s => s.top > s.bottom + 1.0);

      tubeSegments.forEach((seg, sIdx) => {
        const segH = seg.top - seg.bottom;
        const segMidY = seg.bottom + segH / 2;

        // Main Bronze Curtain Wall Body of the tube
        const bodyGeo = new THREE.BoxGeometry(tubeSize, segH, tubeSize);
        const bodyMesh = new THREE.Mesh(bodyGeo, glassWindowMat);
        bodyMesh.position.set(centerX, segMidY, centerZ);
        bodyMesh.castShadow = true;
        bodyMesh.receiveShadow = true;
        bodyMesh.name = `Willis_Tube_[${r},${c}]_Seg_${sIdx + 1}`;
        root.add(bodyMesh);

        // Prominent Structural Tube Vertical Mullions along outer corners & faces
        const mullionOffsets = [-tubeSize / 2 + 0.35, 0, tubeSize / 2 - 0.35];
        mullionOffsets.forEach((moX) => {
          mullionOffsets.forEach((moZ) => {
            // Corner & center structural columns
            const colGeo = new THREE.BoxGeometry(0.5, segH, 0.5);
            const colMesh = new THREE.Mesh(colGeo, bronzeMullionMat);
            colMesh.position.set(centerX + moX, segMidY, centerZ + moZ);
            colMesh.castShadow = true;
            root.add(colMesh);
          });
        });

        // Horizontal Mechanical Band at the top of major sections
        if (mechanicalHeights.some(mh => Math.abs(seg.top - mh) < 6.0)) {
          const louverGeo = new THREE.BoxGeometry(tubeSize + 0.25, 4.5, tubeSize + 0.25);
          const louverMesh = new THREE.Mesh(louverGeo, mechanicalLouverMat);
          louverMesh.position.set(centerX, seg.top - 2.5, centerZ);
          louverMesh.castShadow = true;
          root.add(louverMesh);
        }
      });

      // Roof Terrace at the top of this tube's setback termination!
      const roofH = 1.2;
      const roofGeo = new THREE.BoxGeometry(tubeSize + 0.3, roofH, tubeSize + 0.3);
      const roofMesh = new THREE.Mesh(roofGeo, roofTerraceMat);
      roofMesh.position.set(centerX, maxHeight - roofH / 2, centerZ);
      roofMesh.castShadow = true;
      roofMesh.receiveShadow = true;
      root.add(roofMesh);

      // Roof Parapet Perimeter Railing
      const parapetGeo = new THREE.BoxGeometry(tubeSize + 0.45, 1.4, tubeSize + 0.45);
      const parapetLine = new THREE.LineSegments(
        new THREE.EdgesGeometry(parapetGeo),
        bronzeMullionMat
      );
      parapetLine.position.set(centerX, maxHeight + 0.7, centerZ);
      root.add(parapetLine);

      // Recessed Mechanical Bulkhead Box on roof terraces
      const bulkheadH = maxHeight >= 440 ? 6.5 : 3.5;
      const bulkheadGeo = new THREE.BoxGeometry(tubeSize * 0.45, bulkheadH, tubeSize * 0.45);
      const bulkheadMesh = new THREE.Mesh(bulkheadGeo, mechanicalLouverMat);
      bulkheadMesh.position.set(centerX, maxHeight + bulkheadH / 2, centerZ);
      bulkheadMesh.castShadow = true;
      root.add(bulkheadMesh);
    }
  }

  // 4. ── THE FAMOUS SKYDECK "THE LEDGE" (Floor 103, 412.0m on West Facade) ──
  // Protruding glass boxes on the West face of Tube [1,0]
  const ledgeY = 412.0;
  const ledgeCenterX = -tubeSpacing; // West tube
  const ledgeCenterZ = -tubeSpacing * 0.5;
  for (let b = 0; b < 4; b++) {
    const lz = ledgeCenterZ + (b - 1.5) * 3.8;
    // Glass box extending 1.5m outward from west facade (x = -tubeSpacing - tubeSize/2 - 0.75)
    const lx = -tubeSpacing - tubeSize / 2 - 0.8;
    const boxGeo = new THREE.BoxGeometry(1.6, 3.2, 1.8);
    const boxMesh = new THREE.Mesh(boxGeo, ledgeGlassMat);
    boxMesh.position.set(lx, ledgeY, lz);
    boxMesh.name = `Willis_Skydeck_The_Ledge_${b + 1}`;
    root.add(boxMesh);

    // Steel support bracket frame
    const bracketGeo = new THREE.EdgesGeometry(boxGeo);
    const bracket = new THREE.LineSegments(bracketGeo, bronzeMullionMat);
    bracket.position.set(lx, ledgeY, lz);
    root.add(bracket);
  }

  // 5. ── THE ICONIC TWIN BROADCAST ANTENNAS (442.1m to 527.0m) ──
  // 84.9 meters of towering broadcast steelwork on the 108th floor roof!
  const roofElev = 442.1;
  const antennaHeight = 84.9; // Reaches 527.0m

  // Twin antenna positions (West antenna on Tube [1,0], East antenna on Tube [1,1])
  const antennaLocations = [
    { name: 'West_Broadcast_Antenna', x: -tubeSpacing + 3.0, z: 0 },
    { name: 'East_Broadcast_Antenna', x: 2.0, z: 0 },
  ];

  antennaLocations.forEach((loc) => {
    // 5.1 Robust Quad-Leg Steel Lattice Base (442.1m to 465m, 23m tall)
    const baseCylGeo = new THREE.CylinderGeometry(2.4, 3.8, 23.0, 12);
    const baseMesh = new THREE.Mesh(baseCylGeo, antennaWhiteMat);
    baseMesh.position.set(loc.x, roofElev + 11.5, loc.z);
    baseMesh.castShadow = true;
    baseMesh.name = `${loc.name}_Base`;
    root.add(baseMesh);

    // Microwave Dish Radomes on lower mast (facing Chicago skyline)
    for (let d = 0; d < 3; d++) {
      const da = (d / 3) * Math.PI * 2;
      const dish = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.8, 16), antennaWhiteMat);
      dish.position.set(loc.x + Math.cos(da) * 3.2, roofElev + 16.0, loc.z + Math.sin(da) * 3.2);
      dish.rotation.z = Math.PI / 2;
      dish.rotation.y = da;
      dish.castShadow = true;
      root.add(dish);
    }

    // Platform Catwalk Ring 1 (at 465m)
    const ring1 = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.8, 16), antennaWhiteMat);
    ring1.position.set(loc.x, roofElev + 23.0, loc.z);
    root.add(ring1);

    // 5.2 Red-and-White Banded Mid Mast (465m to 495m, 30m tall)
    // 6 alternating red & white safety bands
    const bandCount = 6;
    const bandH = 30.0 / bandCount;
    for (let b = 0; b < bandCount; b++) {
      const by = roofElev + 23.0 + b * bandH + bandH / 2;
      const bGeo = new THREE.CylinderGeometry(1.6, 1.9 - (b * 0.05), bandH, 12);
      const bMat = b % 2 === 0 ? antennaRedMat : antennaWhiteMat;
      const bMesh = new THREE.Mesh(bGeo, bMat);
      bMesh.position.set(loc.x, by, loc.z);
      bMesh.castShadow = true;
      root.add(bMesh);
    }

    // Platform Catwalk Ring 2 (at 495m)
    const ring2 = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.6, 16), antennaWhiteMat);
    ring2.position.set(loc.x, roofElev + 53.0, loc.z);
    root.add(ring2);

    // 5.3 Slender Needle Mast (495m to 525m, 30m tall)
    const needleGeo = new THREE.CylinderGeometry(0.5, 1.4, 30.0, 12);
    const needle = new THREE.Mesh(needleGeo, antennaWhiteMat);
    needle.position.set(loc.x, roofElev + 53.0 + 15.0, loc.z);
    needle.castShadow = true;
    needle.name = `${loc.name}_Needle`;
    root.add(needle);

    // 5.4 Apex Lightning Mast (525m to 527.0m, 2m tall)
    const apexMast = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.45, 2.0, 8), antennaWhiteMat);
    apexMast.position.set(loc.x, roofElev + 83.9, loc.z);
    root.add(apexMast);

    // 5.5 High-Intensity Aviation Obstacle Warning Beacon (at 527.0m)
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.85, 12, 12), beaconRedMat);
    beacon.position.set(loc.x, 527.0, loc.z);
    beacon.name = `${loc.name}_Beacon_527m`;
    root.add(beacon);

    // Warning light reflector ring
    const beaconRing = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.12, 8, 16), bronzeMullionMat);
    beaconRing.position.set(loc.x, 526.8, loc.z);
    beaconRing.rotateX(Math.PI / 2);
    root.add(beaconRing);
  });

  return root;
}

// ─────────────────────────────────────────────────────────────────────────────
// EXPORT SCENE TO BINARY GLB FILE
// ─────────────────────────────────────────────────────────────────────────────
async function exportGLB() {
  const scene = createWillisTowerScene();
  const exporter = new GLTFExporter();

  const outputPath = path.resolve(modelsDir, 'willis-tower.glb');
  console.log(`Exporting Willis Tower 3D Architectural Model to ${outputPath}...`);

  exporter.parse(
    scene,
    (gltf) => {
      const buffer = Buffer.from(gltf);
      fs.writeFileSync(outputPath, buffer);
      console.log(`✅ Successfully generated Willis Tower GLB: ${outputPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
    },
    (err) => {
      console.error('❌ Error exporting GLB:', err);
      process.exit(1);
    },
    { binary: true }
  );
}

exportGLB();

