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
// PBR MATERIALS FOR FAMOUS ARCHITECTURAL LANDMARKS
// ─────────────────────────────────────────────────────────────────────────────

// 1. Pristine Makrana White Marble (Taj Mahal, Lotus Temple, Victoria Memorial)
const marbleWhiteMat = new THREE.MeshStandardMaterial({
  name: 'Landmark_Makrana_Marble',
  color: 0xf8fafc,
  roughness: 0.22,
  metalness: 0.08,
});

// 2. Gilded 24K Gold Leaf / Brass (Golden Temple, Shwedagon, Finials)
const goldGildedMat = new THREE.MeshStandardMaterial({
  name: 'Landmark_Gold_Leaf',
  color: 0xf59e0b,
  roughness: 0.12,
  metalness: 0.95,
});

// 3. Mughal Red Sandstone (Red Fort, Qutub Minar, Agra Fort)
const redSandstoneMat = new THREE.MeshStandardMaterial({
  name: 'Landmark_Red_Sandstone',
  color: 0x991b1b,
  roughness: 0.78,
  metalness: 0.05,
});

// 4. Bharatpur Pale Red & Yellow Sandstone (India Gate)
const ochreSandstoneMat = new THREE.MeshStandardMaterial({
  name: 'Landmark_Ochre_Sandstone',
  color: 0xc27845,
  roughness: 0.75,
  metalness: 0.06,
});

// 5. Indo-Saracenic Yellow Basalt (Gateway of India)
const yellowBasaltMat = new THREE.MeshStandardMaterial({
  name: 'Landmark_Yellow_Basalt',
  color: 0xb58c58,
  roughness: 0.78,
  metalness: 0.05,
});

// 6. Caelum Stucco & Granite (Charminar)
const stuccoGraniteMat = new THREE.MeshStandardMaterial({
  name: 'Landmark_Stucco_Granite',
  color: 0xc7ab88,
  roughness: 0.72,
  metalness: 0.05,
});

// 7. Indiana Limestone (Empire State Building)
const limestoneMat = new THREE.MeshStandardMaterial({
  name: 'Landmark_Limestone',
  color: 0xd6d3d1,
  roughness: 0.65,
  metalness: 0.12,
});

// 8. Puddle Iron Bronze (Eiffel Tower)
const puddleIronMat = new THREE.MeshStandardMaterial({
  name: 'Landmark_Puddle_Iron',
  color: 0x785338,
  roughness: 0.58,
  metalness: 0.72,
});

// 9. Reflective Sky-Blue Curtain Glass (Petronas, One WTC)
const skyCurtainGlassMat = new THREE.MeshStandardMaterial({
  name: 'Landmark_Facade_Glass',
  color: 0x60a5fa,
  roughness: 0.08,
  metalness: 0.90,
});

// 10. Stainless Steel Fins & Spires (Spire Tops, Mullions)
const stainlessSteelMat = new THREE.MeshStandardMaterial({
  name: 'Landmark_Stainless_Mullion',
  color: 0xf1f5f9,
  roughness: 0.14,
  metalness: 0.96,
});

// 11. Reflective Water (Pools, Sarovar, Yamuna, Arabian Sea)
const waterMat = new THREE.MeshStandardMaterial({
  name: 'Landmark_Water_Basin',
  color: 0x0284c7,
  roughness: 0.10,
  metalness: 0.35,
  transparent: true,
  opacity: 0.88,
});

// 12. Aviation Warning Beacon
const beaconRedMat = new THREE.MeshBasicMaterial({
  name: 'Landmark_Aviation_Beacon',
  color: 0xff0033,
});

// ─────────────────────────────────────────────────────────────────────────────
// 1. TAJ MAHAL SCENE (AGRA, 73.0m)
// ─────────────────────────────────────────────────────────────────────────────
function createTajMahalScene() {
  const root = new THREE.Group();
  root.name = 'Taj_Mahal_Digital_Twin';

  // Red Sandstone Outer Plinth (120m x 120m x 3m)
  const redPlinth = new THREE.Mesh(new THREE.BoxGeometry(120, 3, 120), redSandstoneMat);
  redPlinth.position.y = 1.5;
  root.add(redPlinth);

  // Sacred Yamuna / Charbagh Water Reflecting Pools
  const pool = new THREE.Mesh(new THREE.BoxGeometry(24, 0.4, 90), waterMat);
  pool.position.set(0, 3.2, 50);
  root.add(pool);

  // White Makrana Marble Inner Plinth (95m x 95m x 4m)
  const marblePlinth = new THREE.Mesh(new THREE.BoxGeometry(95, 4, 95), marbleWhiteMat);
  marblePlinth.position.y = 5.0;
  root.add(marblePlinth);

  // 4 Corner Minarets (41.6m tall each, 3 tiers with balconies)
  const minaretOffsets = [-42, 42];
  minaretOffsets.forEach((mx) => {
    minaretOffsets.forEach((mz) => {
      const minaret = new THREE.Group();
      minaret.position.set(mx, 7.0, mz);

      // Base Octagonal Plinth
      const base = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.8, 6, 8), marbleWhiteMat);
      base.position.y = 3;
      minaret.add(base);

      // Tapering Shaft 1
      const shaft1 = new THREE.Mesh(new THREE.CylinderGeometry(2.0, 2.4, 12, 16), marbleWhiteMat);
      shaft1.position.y = 12;
      minaret.add(shaft1);

      // Balcony 1
      const balc1 = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.8, 16), marbleWhiteMat);
      balc1.position.y = 18.4;
      minaret.add(balc1);

      // Shaft 2
      const shaft2 = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 2.0, 10, 16), marbleWhiteMat);
      shaft2.position.y = 23.8;
      minaret.add(shaft2);

      // Balcony 2
      const balc2 = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.2, 0.8, 16), marbleWhiteMat);
      balc2.position.y = 29.2;
      minaret.add(balc2);

      // Shaft 3
      const shaft3 = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.6, 8, 16), marbleWhiteMat);
      shaft3.position.y = 33.6;
      minaret.add(shaft3);

      // Chhatri Dome & Gilded Finial
      const chhatriDome = new THREE.Mesh(new THREE.SphereGeometry(1.5, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), marbleWhiteMat);
      chhatriDome.position.y = 38.0;
      minaret.add(chhatriDome);

      const finial = new THREE.Mesh(new THREE.ConeGeometry(0.35, 2.2, 8), goldGildedMat);
      finial.position.y = 40.0;
      minaret.add(finial);

      root.add(minaret);
    });
  });

  // Main Mausoleum Chamber (57m x 57m chamfered cube, 35m tall)
  const chamberShape = new THREE.Shape();
  const cR = 28.5;
  const cut = 8.0;
  chamberShape.moveTo(-cR + cut, -cR);
  chamberShape.lineTo(cR - cut, -cR);
  chamberShape.lineTo(cR, -cR + cut);
  chamberShape.lineTo(cR, cR - cut);
  chamberShape.lineTo(cR - cut, cR);
  chamberShape.lineTo(-cR + cut, cR);
  chamberShape.lineTo(-cR, cR - cut);
  chamberShape.lineTo(-cR, -cR + cut);
  chamberShape.closePath();

  const chamberGeo = new THREE.ExtrudeGeometry(chamberShape, { depth: 33, bevelEnabled: false });
  chamberGeo.rotateX(-Math.PI / 2);
  const chamber = new THREE.Mesh(chamberGeo, marbleWhiteMat);
  chamber.position.y = 7.0;
  chamber.castShadow = true;
  root.add(chamber);

  // 4 Grand Pishtaq Arches (Recessed Vaulted Portals)
  const archAngles = [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2];
  archAngles.forEach((ang) => {
    const archPortal = new THREE.Mesh(new THREE.BoxGeometry(16, 24, 4), redSandstoneMat);
    archPortal.position.set(Math.cos(ang) * 27.5, 19, Math.sin(ang) * 27.5);
    archPortal.rotation.y = -ang + Math.PI / 2;
    root.add(archPortal);
  });

  // Central Marble Drum (Cylinder, 24m dia, 12m tall)
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(12, 12, 12, 32), marbleWhiteMat);
  drum.position.y = 40 + 6;
  root.add(drum);

  // Iconic Bulbous Marble Onion Dome (35m tall, reaches 68m)
  const domeGeo = new THREE.SphereGeometry(14.5, 32, 24);
  domeGeo.scale(1.0, 1.35, 1.0);
  const dome = new THREE.Mesh(domeGeo, marbleWhiteMat);
  dome.position.y = 52.0;
  dome.castShadow = true;
  root.add(dome);

  // Gilded Lotus & Crescent Brass Kalash Finial (9m tall, reaches 73.0m!)
  const kalash = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 1.4, 9.0, 16), goldGildedMat);
  kalash.position.y = 68.5;
  root.add(kalash);

  // 4 Surrounding Chhatris around the Dome
  const chhatriAngles = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];
  chhatriAngles.forEach((ca) => {
    const ch = new THREE.Group();
    ch.position.set(Math.cos(ca) * 19, 40, Math.sin(ca) * 19);

    const pillars = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, 7.5, 8, 1, true), marbleWhiteMat);
    pillars.position.y = 3.75;
    ch.add(pillars);

    const chDome = new THREE.Mesh(new THREE.SphereGeometry(4.4, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), marbleWhiteMat);
    chDome.position.y = 7.5;
    ch.add(chDome);

    const chFin = new THREE.Mesh(new THREE.ConeGeometry(0.5, 3.2, 8), goldGildedMat);
    chFin.position.y = 10.5;
    ch.add(chFin);

    root.add(ch);
  });

  return root;
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. EMPIRE STATE BUILDING SCENE (NEW YORK, 381.0m / 443.2m SPIRE)
// ─────────────────────────────────────────────────────────────────────────────
function createEmpireStateBuildingScene() {
  const root = new THREE.Group();
  root.name = 'Empire_State_Building_Digital_Twin';

  // Base Podium (Floors 1-5, 60m x 45m x 20m)
  const base = new THREE.Mesh(new THREE.BoxGeometry(60, 20, 45), limestoneMat);
  base.position.y = 10;
  base.castShadow = true;
  root.add(base);

  // Setback Tier 1 (Floors 6-20, 48m x 36m x 60m, elevation 20 to 80m)
  const tier1 = new THREE.Mesh(new THREE.BoxGeometry(48, 60, 36), limestoneMat);
  tier1.position.y = 50;
  tier1.castShadow = true;
  root.add(tier1);

  // Setback Tier 2 (Floors 21-30, 40m x 30m x 45m, elevation 80 to 125m)
  const tier2 = new THREE.Mesh(new THREE.BoxGeometry(40, 45, 30), limestoneMat);
  tier2.position.y = 102.5;
  tier2.castShadow = true;
  root.add(tier2);

  // Setback Tier 3 (Main Tower Shaft, Floors 31-85, 32m x 22m x 215m, elevation 125m to 340m)
  const shaft = new THREE.Mesh(new THREE.BoxGeometry(32, 215, 22), limestoneMat);
  shaft.position.y = 232.5;
  shaft.castShadow = true;
  root.add(shaft);

  // Vertical Stainless Steel Mullion Fins along facade
  for (let m = -14; m <= 14; m += 3.5) {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.35, 215, 0.4), stainlessSteelMat);
    fin.position.set(m, 232.5, 11.2);
    root.add(fin);
    const finBack = fin.clone();
    finBack.position.z = -11.2;
    root.add(finBack);
  }

  // 86th Floor Observation Deck (Elevation 340m to 355m)
  const deck86 = new THREE.Mesh(new THREE.BoxGeometry(22, 15, 16), limestoneMat);
  deck86.position.y = 347.5;
  root.add(deck86);

  // Art Deco Mooring Mast (Elevation 355m to 381m, 26m tall)
  const mastBase = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 8.5, 26, 16), stainlessSteelMat);
  mastBase.position.y = 368;
  root.add(mastBase);

  // 102nd Floor Glass Observatory (at 373m)
  const deck102 = new THREE.Mesh(new THREE.CylinderGeometry(7.0, 7.0, 3.5, 16), skyCurtainGlassMat);
  deck102.position.y = 373;
  root.add(deck102);

  // Pinnacle Broadcast Antenna Mast (Elevation 381m to 443.2m, 62.2m tall steel needle)
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 2.8, 62.2, 12), stainlessSteelMat);
  antenna.position.y = 412.1;
  root.add(antenna);

  // Aviation Beacon at Apex (443.2m)
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(1.0, 12, 12), beaconRedMat);
  beacon.position.y = 443.2;
  root.add(beacon);

  return root;
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. GOLDEN TEMPLE SCENE (AMRITSAR, 20.0m)
// ─────────────────────────────────────────────────────────────────────────────
function createGoldenTempleScene() {
  const root = new THREE.Group();
  root.name = 'Golden_Temple_Harmandir_Sahib_Digital_Twin';

  // Sacred Amrit Sarovar (Water Tank, 150m x 150m)
  const sarovar = new THREE.Mesh(new THREE.BoxGeometry(150, 1.5, 150), waterMat);
  sarovar.position.y = 0.75;
  root.add(sarovar);

  // White Makrana Marble Parikrama (Circumambulatory walkway around the pool)
  const parikrama = new THREE.Mesh(new THREE.RingGeometry(65, 85, 32), marbleWhiteMat);
  parikrama.rotateX(-Math.PI / 2);
  parikrama.position.y = 1.6;
  root.add(parikrama);

  // Causey Bridge (Marble Causeway connecting Parikrama to Sanctum, 60m long)
  const causeway = new THREE.Mesh(new THREE.BoxGeometry(6.5, 1.8, 55), marbleWhiteMat);
  causeway.position.set(0, 0.9, -32);
  root.add(causeway);

  // Central Sanctum Platform (18m x 18m marble island plinth)
  const island = new THREE.Mesh(new THREE.BoxGeometry(22, 2.2, 22), marbleWhiteMat);
  island.position.y = 1.1;
  root.add(island);

  // Ground Storey (White Makrana Marble with Inlaid Floral Pietra Dura)
  const groundStorey = new THREE.Mesh(new THREE.BoxGeometry(16, 5.5, 16), marbleWhiteMat);
  groundStorey.position.y = 4.85;
  root.add(groundStorey);

  // Upper Storey & Parapets (Gilded with Pure 24K Gold Leaf)
  const goldStorey = new THREE.Mesh(new THREE.BoxGeometry(14.5, 5.0, 14.5), goldGildedMat);
  goldStorey.position.y = 10.1;
  goldStorey.castShadow = true;
  root.add(goldStorey);

  // Gilded Fluted Onion Dome & Umbrella Chhatri (Elevation 12.6m to 19.5m)
  const dome = new THREE.Mesh(new THREE.SphereGeometry(4.8, 24, 16), goldGildedMat);
  dome.position.y = 15.0;
  dome.scale.set(1.0, 1.25, 1.0);
  root.add(dome);

  // Golden Kalash Finial (Reaching 20.0m)
  const kalash = new THREE.Mesh(new THREE.ConeGeometry(0.6, 2.8, 16), goldGildedMat);
  kalash.position.y = 18.6;
  root.add(kalash);

  // 4 Corner Golden Chhatris
  const chOffsets = [-6.2, 6.2];
  chOffsets.forEach((cx) => {
    chOffsets.forEach((cz) => {
      const ch = new THREE.Mesh(new THREE.SphereGeometry(1.6, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), goldGildedMat);
      ch.position.set(cx, 13.0, cz);
      root.add(ch);
    });
  });

  return root;
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. INDIA GATE SCENE (NEW DELHI, 42.0m)
// ─────────────────────────────────────────────────────────────────────────────
function createIndiaGateScene() {
  const root = new THREE.Group();
  root.name = 'India_Gate_Digital_Twin';

  // Red Sandstone Plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(42, 2.5, 30), ochreSandstoneMat);
  plinth.position.y = 1.25;
  root.add(plinth);

  // Left & Right Pylons (Pillar Bases, 10m x 24m, 32m tall)
  const leftPylon = new THREE.Mesh(new THREE.BoxGeometry(10.5, 30, 22), ochreSandstoneMat);
  leftPylon.position.set(-11.5, 17.5, 0);
  leftPylon.castShadow = true;
  root.add(leftPylon);

  const rightPylon = new THREE.Mesh(new THREE.BoxGeometry(10.5, 30, 22), ochreSandstoneMat);
  rightPylon.position.set(11.5, 17.5, 0);
  rightPylon.castShadow = true;
  root.add(rightPylon);

  // Main Triumphal Arch Vault (Central opening: 9m wide, 25m tall)
  const archTop = new THREE.Mesh(new THREE.CylinderGeometry(6.5, 6.5, 22, 16, 1, false, 0, Math.PI), ochreSandstoneMat);
  archTop.position.set(0, 25, 0);
  archTop.rotation.z = Math.PI / 2;
  root.add(archTop);

  // Entablature & Upper Attic (Elevation 32.5m to 40.5m)
  const attic = new THREE.Mesh(new THREE.BoxGeometry(34, 8, 24), ochreSandstoneMat);
  attic.position.y = 36.5;
  attic.castShadow = true;
  root.add(attic);

  // Stepped Cornice & Shallow Domed Bowl (Cenotaph Bowl at 42.0m)
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(36, 1.5, 26), redSandstoneMat);
  cornice.position.y = 41.25;
  root.add(cornice);

  // Amar Jawan Jyoti Cenotaph in the Arch Center
  const cenotaph = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.2, 2.5), redSandstoneMat);
  cenotaph.position.set(0, 3.1, 0);
  root.add(cenotaph);

  return root;
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. EIFFEL TOWER SCENE (PARIS, 330.0m)
// ─────────────────────────────────────────────────────────────────────────────
function createEiffelTowerScene() {
  const root = new THREE.Group();
  root.name = 'Eiffel_Tower_Digital_Twin';

  // 4 Incurved Puddle Iron Lattice Legs (Base spread: 125m x 125m)
  const legCoords = [
    [-42, -42],
    [42, -42],
    [42, 42],
    [-42, 42],
  ];

  legCoords.forEach(([lx, lz]) => {
    const legGeo = new THREE.CylinderGeometry(3.5, 8.0, 58, 8);
    const leg = new THREE.Mesh(legGeo, puddleIronMat);
    leg.position.set(lx * 0.72, 29, lz * 0.72);
    leg.castShadow = true;
    root.add(leg);
  });

  // Level 1 Platform (Elevation 58m, 65m x 65m)
  const plat1 = new THREE.Mesh(new THREE.BoxGeometry(65, 4, 65), puddleIronMat);
  plat1.position.y = 58;
  root.add(plat1);

  // Intermediate Incurved Shaft (Level 1 to Level 2: 58m to 116m)
  const midShaft = new THREE.Mesh(new THREE.CylinderGeometry(18, 30, 58, 8), puddleIronMat);
  midShaft.position.y = 87;
  midShaft.castShadow = true;
  root.add(midShaft);

  // Level 2 Platform (Elevation 116m, 36m x 36m)
  const plat2 = new THREE.Mesh(new THREE.BoxGeometry(36, 3.5, 36), puddleIronMat);
  plat2.position.y = 116;
  root.add(plat2);

  // Soaring Slender Lattice Pylon (Level 2 to Level 3 / Observation: 116m to 276m)
  const pylon = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 17.5, 160, 8), puddleIronMat);
  pylon.position.y = 196;
  pylon.castShadow = true;
  root.add(pylon);

  // Level 3 Observation Cupola & Lantern Dome (Elevation 276m to 300m)
  const cupola = new THREE.Mesh(new THREE.CylinderGeometry(7.0, 7.0, 14, 16), puddleIronMat);
  cupola.position.y = 283;
  root.add(cupola);

  const dome = new THREE.Mesh(new THREE.SphereGeometry(6.5, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), puddleIronMat);
  dome.position.y = 290;
  root.add(dome);

  // Television Broadcast Spire Antenna Mast (Elevation 300m to 330.0m)
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 1.8, 30.0, 8), stainlessSteelMat);
  spire.position.y = 315;
  root.add(spire);

  // Aviation Beacon at 330m
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(1.2, 12, 12), beaconRedMat);
  beacon.position.y = 330.0;
  root.add(beacon);

  return root;
}

// ─────────────────────────────────────────────────────────────────────────────
// EXPORT ALL NEW FAMOUS GLB ASSETS
// ─────────────────────────────────────────────────────────────────────────────
async function exportAllFamousModels() {
  const exporter = new GLTFExporter();

  const configs = [
    { scene: createTajMahalScene(), filename: 'taj_mahal.glb', name: 'Taj Mahal (Agra)' },
    { scene: createEmpireStateBuildingScene(), filename: 'empire_state_building.glb', name: 'Empire State Building (New York)' },
    { scene: createGoldenTempleScene(), filename: 'golden_temple.glb', name: 'Golden Temple (Amritsar)' },
    { scene: createIndiaGateScene(), filename: 'india_gate.glb', name: 'India Gate (New Delhi)' },
    { scene: createEiffelTowerScene(), filename: 'eiffel_tower.glb', name: 'Eiffel Tower (Paris)' },
  ];

  for (const item of configs) {
    const outPath = path.resolve(modelsDir, item.filename);
    console.log(`Generating Photorealistic 3D Model: ${item.name}...`);

    await new Promise((resolve, reject) => {
      exporter.parse(
        item.scene,
        (gltf) => {
          const buffer = Buffer.from(gltf);
          fs.writeFileSync(outPath, buffer);
          console.log(`✅ Exported ${item.filename} (${(buffer.length / 1024).toFixed(1)} KB)`);
          resolve(true);
        },
        (err) => {
          console.error(`❌ Error exporting ${item.filename}:`, err);
          reject(err);
        },
        { binary: true }
      );
    });
  }

  console.log('🎉 All famous architectural landmarks generated successfully!');
}

exportAllFamousModels();

