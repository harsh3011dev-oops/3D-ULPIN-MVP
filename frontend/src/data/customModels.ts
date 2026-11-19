/**
 * customModels.ts
 * Registry and matching engine for custom 3D architectural model assets (GLB / GLTF).
 * 
 * IMPORTANT:
 * - This configuration ONLY selects pre-built/imported model assets.
 * - It never synthesizes geometry based on building names.
 * - If no custom model exists, the pipeline continues through OSM2World / OSM fallbacks.
 */

import { Building, CampusMetadata } from '../types';

export interface CustomModelConfig {
  id: string;
  name: string;
  aliases: string[];
  lat: number;
  lon: number;
  modelUrl: string;
  scale: number;
  /** Euler rotation in radians or degrees [x, y, z] for local / scenegraph alignment */
  rotation: [number, number, number];
  groundOffset: number;
  elevation?: number;
  description?: string;
  category?: string;
  buildingType?: string;
  floorCount?: number;
  floorHeight?: number;
  calibratedHeightM?: number;
  calibratedDimensions?: { width: number; depth: number; height: number };
  attribution?: string;
  isLidar?: boolean;
  lidarPrecision?: string;
  subterraneanFloors?: number;
  datasetDoi?: string;
  campus?: CampusMetadata;

  /** Renderer-specific transform overrides */
  threeTransform?: {
    scale?: number;
    rotation?: [number, number, number];
    offset?: [number, number, number];
  };
  deckTransform?: {
    scale?: number;
    orientation?: [number, number, number]; // [pitch, yaw, roll] in degrees for ScenegraphLayer
    elevation?: number;
    groundOffset?: number;
  };
}

/**
 * Shared transform metadata interface consumed by both Three.js Studio and deck.gl
 */
export interface SharedModelTransform {
  modelUrl: string;
  latitude: number;
  longitude: number;
  elevation: number;
  scale: number;
  rotationX: number;
  rotationY: number;
  rotationZ: number;
  groundOffset: number;
}

/**
 * Registered repository of high-detail architectural 3D models & LiDAR datasets
 */
export const REGISTERED_CUSTOM_MODELS: CustomModelConfig[] = [
  {
    id: 'burj-khalifa-dubai',
    name: 'Burj Khalifa',
    aliases: [
      'burj khalifa',
      'burjkhalifa',
      'burj dubai',
      'khalifa tower',
      'burj',
      'burj khalifa, dubai',
    ],
    lat: 25.1972,
    lon: 55.2744,
    modelUrl: '/models/burj-khalifa.glb',
    scale: 1.0,
    rotation: [0, 0, 0],
    groundOffset: 0,
    elevation: 0,
    calibratedHeightM: 828.0,
    floorCount: 163,
    floorHeight: 3.5,
    category: 'Megatall Skyscraper / Tri-Axial Buttressed Core',
    buildingType: 'skyscraper',
    description: 'World tallest megatall skyscraper with authentic Y-shaped tri-axial geometry, 26 helical setbacks, reflective silver-blue curtain wall, and 243-meter steel architectural spire reaching 828 meters.',
    attribution: 'Verified Architectural Digital Twin',
    threeTransform: {
      scale: 1.0,
      rotation: [0, 0, 0],
      offset: [0, 0, 0],
    },
    deckTransform: {
      scale: 1.0,
      orientation: [0, 0, 0],
      elevation: 0,
      groundOffset: 0,
    },
  },
  {
    id: 'willis-tower-chicago',
    name: 'Willis Tower',
    aliases: [
      'willis tower',
      'willis',
      'sears tower',
      'sears',
      'willis tower, chicago',
    ],
    lat: 41.8789,
    lon: -87.6359,
    modelUrl: '/models/willis-tower.glb',
    scale: 1.0,
    rotation: [0, 0, 0],
    groundOffset: 0,
    elevation: 0,
    calibratedHeightM: 442.1,
    floorCount: 108,
    floorHeight: 3.8,
    category: 'Iconic Skyscraper / Bundled-Tube Structural System',
    buildingType: 'skyscraper',
    description: 'Iconic 108-story bundled-tube skyscraper in downtown Chicago designed by SOM with 9 square tubes, 4 asymmetric setback tiers, Skydeck Ledge, and dual 85-meter broadcast antennas reaching 527.0m.',
    attribution: 'Verified Architectural Digital Twin',
    threeTransform: {
      scale: 1.0,
      rotation: [0, 0, 0],
      offset: [0, 0, 0],
    },
    deckTransform: {
      scale: 1.0,
      orientation: [0, 0, 0],
      elevation: 0,
      groundOffset: 0,
    },
  },
  {
    id: 'world-one-mumbai',
    name: 'World One',
    aliases: [
      'world one',
      'lodha world one',
      'world towers',
      'lodha the world towers',
      'world view',
      'world crest',
      'world one, mumbai',
    ],
    lat: 18.9976,
    lon: 72.8258,
    modelUrl: '/models/world-one.glb',
    scale: 1.0,
    rotation: [0, 0, 0],
    groundOffset: 0,
    elevation: 0,
    calibratedHeightM: 280.2,
    floorCount: 76,
    floorHeight: 3.68,
    category: 'Curved Supertall Skyscraper / Pei Cobb Freed Architecture',
    buildingType: 'residential supertall',
    description: 'Iconic 76-story curved supertall residential tower in Lower Parel, Mumbai designed by Pei Cobb Freed & Partners with 3-lobed trefoil geometry, continuous wrap-around balconies, sculpted curved crown, and the Lodha World Towers ensemble.',
    attribution: 'Verified Architectural Digital Twin',
    threeTransform: {
      scale: 1.0,
      rotation: [0, 0, 0],
      offset: [0, 0, 0],
    },
    deckTransform: {
      scale: 1.0,
      orientation: [0, 0, 0],
      elevation: 0,
      groundOffset: 0,
    },
  },
  {
    id: 'taj-mahal-agra',
    name: 'Taj Mahal',
    aliases: [
      'taj mahal',
      'taj',
      'tajmahal',
      'mumtaz mahal',
      'taj mahal agra',
      'taj mahal, agra',
    ],
    lat: 27.1751,
    lon: 78.0421,
    modelUrl: '/models/taj_mahal.glb',
    scale: 1.0,
    rotation: [0, 0, 0],
    groundOffset: 0,
    elevation: 0,
    calibratedHeightM: 73.0,
    floorCount: 3,
    floorHeight: 8.0,
    category: 'UNESCO World Heritage / Mughal White Marble Architecture',
    buildingType: 'mausoleum',
    description: '17th-century Mughal white marble mausoleum commissioned by Shah Jahan on the Yamuna riverbank in Agra with 4 minarets, central bulbous dome, and Charbagh gardens.',
    attribution: 'Verified Architectural Digital Twin',
    threeTransform: {
      scale: 1.0,
      rotation: [0, 0, 0],
      offset: [0, 0, 0],
    },
    deckTransform: {
      scale: 1.0,
      orientation: [0, 0, 0],
      elevation: 0,
      groundOffset: 0,
    },
  },
  {
    id: 'empire-state-building',
    name: 'Empire State Building',
    aliases: [
      'empire state building',
      'empire state',
      'esb',
      'empire state new york',
      'empire state building, new york',
    ],
    lat: 40.7484,
    lon: -73.9857,
    modelUrl: '/models/empire_state_building.glb',
    scale: 1.0,
    rotation: [0, 0, 0],
    groundOffset: 0,
    elevation: 0,
    calibratedHeightM: 381.0,
    floorCount: 102,
    floorHeight: 3.7,
    category: 'Art Deco Supertall Skyscraper',
    buildingType: 'skyscraper',
    description: 'Iconic 102-story Art Deco supertall skyscraper in Midtown Manhattan designed by Shreve, Lamb & Harmon with Indiana limestone, stainless steel mullions, and 62m broadcast antenna reaching 443.2m.',
    attribution: 'Verified Architectural Digital Twin',
    threeTransform: {
      scale: 1.0,
      rotation: [0, 0, 0],
      offset: [0, 0, 0],
    },
    deckTransform: {
      scale: 1.0,
      orientation: [0, 0, 0],
      elevation: 0,
      groundOffset: 0,
    },
  },
  {
    id: 'golden-temple-amritsar',
    name: 'Golden Temple (Harmandir Sahib)',
    aliases: [
      'golden temple',
      'harmandir sahib',
      'harmandir',
      'darbar sahib',
      'sri harmandir sahib',
      'amritsar temple',
    ],
    lat: 31.6200,
    lon: 74.8765,
    modelUrl: '/models/golden_temple.glb',
    scale: 1.0,
    rotation: [0, 0, 0],
    groundOffset: 0,
    elevation: 0,
    calibratedHeightM: 20.0,
    floorCount: 2,
    floorHeight: 5.0,
    category: 'Spiritual Sanctum / Gilded Gold & White Marble Architecture',
    buildingType: 'gurdwara / temple',
    description: 'Sacred Sikh sanctum gilded with 24K pure gold leaf and white Makrana marble, surrounded by the holy Amrit Sarovar water basin in Amritsar.',
    attribution: 'Verified Architectural Digital Twin',
    threeTransform: {
      scale: 1.0,
      rotation: [0, 0, 0],
      offset: [0, 0, 0],
    },
    deckTransform: {
      scale: 1.0,
      orientation: [0, 0, 0],
      elevation: 0,
      groundOffset: 0,
    },
  },
  {
    id: 'india-gate-delhi',
    name: 'India Gate',
    aliases: [
      'india gate',
      'all india war memorial',
      'india gate delhi',
      'india gate new delhi',
    ],
    lat: 28.6129,
    lon: 77.2295,
    modelUrl: '/models/india_gate.glb',
    scale: 1.0,
    rotation: [0, 0, 0],
    groundOffset: 0,
    elevation: 0,
    calibratedHeightM: 42.0,
    floorCount: 1,
    floorHeight: 42.0,
    category: 'National Monument / Sandstone Triumphal Arch',
    buildingType: 'monument',
    description: '42-meter triumphal arch on the Kartavya Path ceremonial axis in New Delhi designed by Sir Edwin Lutyens with Bharatpur pale red and yellow sandstone.',
    attribution: 'Verified Architectural Digital Twin',
    threeTransform: {
      scale: 1.0,
      rotation: [0, 0, 0],
      offset: [0, 0, 0],
    },
    deckTransform: {
      scale: 1.0,
      orientation: [0, 0, 0],
      elevation: 0,
      groundOffset: 0,
    },
  },
  {
    id: 'eiffel-tower-paris',
    name: 'Eiffel Tower',
    aliases: [
      'eiffel tower',
      'tour eiffel',
      'eiffel',
      'eiffel tower paris',
      'eiffel tower, paris',
    ],
    lat: 48.8584,
    lon: 2.2945,
    modelUrl: '/models/eiffel_tower.glb',
    scale: 1.0,
    rotation: [0, 0, 0],
    groundOffset: 0,
    elevation: 0,
    calibratedHeightM: 330.0,
    floorCount: 3,
    floorHeight: 50.0,
    category: 'Puddle Iron Lattice World Monument',
    buildingType: 'monument / tower',
    description: '330-meter wrought-iron lattice tower on the Champ de Mars in Paris designed by Gustave Eiffel with four arched legs, 2 observation platforms, and broadcast spire.',
    attribution: 'Verified Architectural Digital Twin',
    threeTransform: {
      scale: 1.0,
      rotation: [0, 0, 0],
      offset: [0, 0, 0],
    },
    deckTransform: {
      scale: 1.0,
      orientation: [0, 0, 0],
      elevation: 0,
      groundOffset: 0,
    },
  },
  {
    id: 'ayodhya-ram-mandir-demo',
    name: 'Ayodhya Ram Mandir',
    aliases: [
      'ram mandir',
      'ayodhya ram mandir',
      'shri ram janmabhoomi mandir',
      'ram janmabhoomi',
      'shree ram mandir',
      'ram temple',
      'ayodhya temple',
      'ram janmabhoomi temple',
    ],
    lat: 26.7956,
    lon: 82.1944,
    modelUrl: '/models/ram-mandir.glb',
    scale: 1.0,
    rotation: [0, 0, 0],
    groundOffset: 0,
    elevation: 0,
    calibratedHeightM: 49.2, // ~161 ft
    floorCount: 3,
    floorHeight: 4.8,
    category: 'Sacred Architecture / Nagara Temple',
    buildingType: 'temple',
    description: 'High-detail 3D Nagara-style architectural model of Shri Ram Janmabhoomi Mandir with multi-tiered Shikhara, Mandapas, and colonnaded ardha-mandapas.',
    attribution: 'Architectural Reference Model',
    threeTransform: {
      scale: 1.0,
      rotation: [0, 0, 0],
      offset: [0, 0, 0],
    },
    deckTransform: {
      scale: 1.0,
      orientation: [0, 0, 0],
      elevation: 0,
      groundOffset: 0,
    },
  },
  {
    id: 'aam-khas-bagh-lidar',
    name: 'Aam Khas Bagh (Mughal Complex & Subterranean Channels)',
    aliases: [
      'aam khas bagh',
      'aam khas bagh sirhind',
      'aam khas bagh hammam',
      'sirhind hammam',
      'mughal hammam sirhind',
      'aam khas bagh complex',
    ],
    lat: 30.6277,
    lon: 76.3888,
    modelUrl: '/models/aam-khas-bagh.glb',
    scale: 1.0,
    rotation: [0, 0, 0],
    groundOffset: 0,
    elevation: 0,
    calibratedHeightM: 9.5,
    floorCount: 2,
    subterraneanFloors: 1,
    floorHeight: 4.5,
    isLidar: true,
    lidarPrecision: '±0.02m (TLS Point Cloud)',
    datasetDoi: '10.26301/7csx-ne47',
    category: 'Mughal Heritage / Terrestrial Laser Scan (TLS)',
    buildingType: 'hammam / royal complex',
    description: 'Terrestrial LiDAR point cloud digital twin of the 16th-century Mughal royal garden complex in Sirhind, Punjab, featuring the Shahi Hammam with hypocaust heating, Daulat Khana-e-Khas palace pavilion, Baradari, and Charbagh water canals.',
    attribution: 'CyArk, Archaeological Survey of India (ASI) & Autodesk (OpenHeritage3D)',
    campus: {
      isMultiBuilding: true,
      buildingCount: 3,
      campusDescription: '16th-century Mughal Royal Garden & Subterranean Complex',
      buildings: [
        {
          id: 'Building_1_Shahi_Hammam',
          name: 'Shahi Hammam & Subterranean Hypocaust',
          shortLabel: 'Hammam',
          buildingType: 'Royal Bathhouse & Subterranean Heating',
          heightM: 9.5,
          floors: 2,
          subterraneanFloors: 1,
          floorHeightM: 4.5,
          localOffset: [0, -18],
          color: '#38bdf8',
          icon: '♨️',
          description: 'Imperial Mughal royal bath complex with octagonal caldarium, tepidarium, vaulted domes, and subterranean hypocaust fuel chamber channels.'
        },
        {
          id: 'Building_2_Daulat_Khana_e_Khas',
          name: 'Daulat Khana-e-Khas Palace Pavilion',
          shortLabel: 'Palace',
          buildingType: 'Mughal Imperial Palace',
          heightM: 10.0,
          floors: 2,
          floorHeightM: 4.5,
          localOffset: [0, 18],
          color: '#f59e0b',
          icon: '👑',
          description: 'Two-story private imperial residence of Mughal Emperor Shah Jahan with cusped arch colonnade and ornamental stone roof parapets.'
        },
        {
          id: 'Building_3_Baradari_Pavilion',
          name: 'Baradari Garden Pavilion',
          shortLabel: 'Baradari',
          buildingType: 'Garden Pavilion',
          heightM: 8.0,
          floors: 1,
          floorHeightM: 5.0,
          localOffset: [18, 0],
          color: '#10b981',
          icon: '🏛️',
          description: 'Twelve-door pillared summer pavilion overlooking the Charbagh geometric gardens and central water channel fountains.'
        }
      ]
    },
  },
  {
    id: 'rani-ki-vav-lidar',
    name: "Rani ki Vav (The Queen's Stepwell & Torana)",
    aliases: [
      'rani ki vav',
      'queen stepwell',
      'queens stepwell',
      'rani ni vav',
      'patan stepwell',
      'raniki vav',
    ],
    lat: 23.8589,
    lon: 72.1017,
    modelUrl: '/models/rani-ki-vav.glb',
    scale: 1.0,
    rotation: [0, 0, 0],
    groundOffset: 0,
    elevation: 0,
    calibratedHeightM: 4.5, // Ground level pavilion height
    floorCount: 1,
    subterraneanFloors: 7, // 7 descending subterranean strata levels down to 28m
    floorHeight: 4.0,
    calibratedDimensions: { width: 20.0, depth: 65.0, height: 28.0 },
    isLidar: true,
    lidarPrecision: '±0.015m (TLS Point Cloud)',
    category: 'UNESCO World Heritage / Terrestrial Laser Scan (TLS)',
    buildingType: 'stepwell',
    description: 'High-density Terrestrial Laser Scan (TLS) 3D digital twin of the 11th-century Maru-Gurjara inverted temple stepwell with entrance Torana gateway, 7 subterranean pavilion tiers descending 28m, and circular well.',
    attribution: 'CyArk & Archaeological Survey of India (ASI) Heritage Digital Archive',
    campus: {
      isMultiBuilding: true,
      buildingCount: 3,
      campusDescription: '11th-century UNESCO Stepwell Subterranean Complex',
      buildings: [
        {
          id: 'Entrance_Torana_Pavilion',
          name: 'Torana Gateway & Ground Pavilion',
          shortLabel: 'Torana',
          buildingType: 'Ceremonial Gateway',
          heightM: 4.5,
          floors: 1,
          subterraneanFloors: 0,
          floorHeightM: 4.5,
          localOffset: [0, 38],
          color: '#f97316',
          icon: '⛩️',
          description: 'Carved stone entrance torana gateway pillars and stepped transition pavilion to the inverted underground temple.'
        },
        {
          id: 'Subterranean_Pavilion_Tiers',
          name: 'Descending Subterranean Strata (Tiers 1-7)',
          shortLabel: 'Strata 1-7',
          buildingType: 'Subterranean Stepped Corridor',
          heightM: 28.0,
          floors: 1,
          subterraneanFloors: 7,
          floorHeightM: 4.0,
          localOffset: [0, 0],
          color: '#06b6d4',
          icon: '📐',
          description: 'Seven progressive subterranean pavilion tiers descending 28 metres below ground level with over 500 sculpted niches.'
        },
        {
          id: 'Deep_Well_Shaft_Reservoir',
          name: 'Circular Deep Well Chamber',
          shortLabel: 'Well Shaft',
          buildingType: 'Deep Water Shaft',
          heightM: 28.0,
          floors: 1,
          subterraneanFloors: 7,
          floorHeightM: 4.0,
          localOffset: [0, -30],
          color: '#3b82f6',
          icon: '💧',
          description: 'Circular vertical well shaft lined with carved bracket figures reaching the historical water table at -28m elevation.'
        }
      ]
    },
  },
  {
    id: 'thiruvananthapuram-tald-lidar',
    name: 'Thiruvananthapuram Smart City (TALD LiDAR Campus)',
    aliases: [
      'thiruvananthapuram lidar',
      'tald lidar',
      'trivandrum lidar',
      'tald',
      'thiruvananthapuram airborne lidar',
      'thiruvananthapuram smart city',
      'trivandrum smart city',
    ],
    lat: 8.5241,
    lon: 76.9366,
    modelUrl: '/models/tald-smart-city.glb',
    scale: 1.0,
    rotation: [0, 0, 0],
    groundOffset: 0,
    elevation: 0,
    calibratedHeightM: 32.0,
    floorCount: 8,
    floorHeight: 3.8,
    isLidar: true,
    lidarPrecision: '±0.05m (Airborne Laser Scanning)',
    category: 'Smart City Multi-Building Tech Campus / Airborne Laser Scanning (ALS)',
    buildingType: 'smart city multi-building campus',
    description: 'High-density Airborne Laser Scanning (ALS) digital twin of Thiruvananthapuram Smart City commercial tech campus, featuring the 8-story Commercial Tower, 5-story IT Wing, 3-story Innovation Hub, connecting skybridge, and smart urban concourse.',
    attribution: 'Indian Institute of Space Science and Technology (IIST / ISRO)',
    campus: {
      isMultiBuilding: true,
      buildingCount: 4,
      campusDescription: 'High-density Airborne LiDAR Multi-Building Tech Campus',
      buildings: [
        {
          id: 'Tower_A_Commercial_HighRise',
          name: 'Tower A — Commercial High-Rise',
          shortLabel: 'Tower A',
          buildingType: 'Commercial Office Tower',
          heightM: 32.0,
          floors: 8,
          floorHeightM: 3.8,
          localOffset: [-12, -8],
          color: '#0284c7',
          icon: '🏢',
          description: '8-story primary commercial tower with glass curtain facade, corporate offices, rooftop plant room, and ground reception concourse.'
        },
        {
          id: 'Tower_B_IT_Operations_Wing',
          name: 'Tower B — IT Operations Wing',
          shortLabel: 'Tower B',
          buildingType: 'IT Operations Wing',
          heightM: 20.0,
          floors: 5,
          floorHeightM: 3.8,
          localOffset: [14, -8],
          color: '#10b981',
          icon: '💻',
          description: '5-story tech operations and data infrastructure wing with dedicated server bays, connected to Tower A via Level 4 Skybridge.'
        },
        {
          id: 'Elevated_Skybridge_L4',
          name: 'Elevated Skybridge (Level 4 Link)',
          shortLabel: 'Skybridge',
          buildingType: 'Elevated Pedestrian Link',
          heightM: 4.0,
          floors: 1,
          floorHeightM: 4.0,
          localOffset: [1, -8],
          color: '#f59e0b',
          icon: '🌉',
          description: 'Structural pedestrian skybridge linking Tower A and Tower B at Level 4 (+14.5m elevation) across the central boulevard.'
        },
        {
          id: 'Wing_C_Innovation_Research_Hub',
          name: 'Wing C — Innovation & Research Hub',
          shortLabel: 'Wing C',
          buildingType: 'R&D Innovation Facility',
          heightM: 12.0,
          floors: 3,
          floorHeightM: 3.8,
          localOffset: [0, 15],
          color: '#8b5cf6',
          icon: '🔬',
          description: '3-story incubation lab and auditorium with outdoor green terrace and solar canopy array.'
        }
      ]
    },
  },
];

/**
 * Calculates geodetic distance in meters using the Haversine formula
 */
function haversineDistanceMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371000; // Earth radius in meters
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Finds a matching custom model asset for a building by URL, proximity, or alias lookup.
 * Pure asset matching — never generates geometry dynamically from building names.
 */
export function findCustomModel(
  building?: Building | null,
  searchQuery?: string,
  targetLat?: number,
  targetLon?: number
): CustomModelConfig | null {
  // 1. Direct explicit model URL on building object
  if (building && (building as any).custom_model_url) {
    const customUrl = (building as any).custom_model_url;
    const directMatch = REGISTERED_CUSTOM_MODELS.find((m) => m.modelUrl === customUrl);
    if (directMatch) return directMatch;

    // Return dynamic config for custom model URL
    return {
      id: `custom-${building.building_id || 'model'}`,
      name: building.building_name || 'Custom Architectural Model',
      aliases: [],
      lat: building.latitude || targetLat || 0,
      lon: building.longitude || targetLon || 0,
      modelUrl: customUrl,
      scale: (building as any).custom_model_scale || 1.0,
      rotation: (building as any).custom_model_rotation || [0, 0, 0],
      groundOffset: (building as any).custom_model_ground_offset || 0,
      calibratedHeightM: building.height_meters || building.height || 30,
      floorCount: building.floor_count || 3,
      floorHeight: 3.5,
    };
  }

  const query = (searchQuery || building?.building_name || building?.address || '').toLowerCase().trim();
  const bLat = building?.latitude ?? targetLat;
  const bLon = building?.longitude ?? targetLon;

  for (const model of REGISTERED_CUSTOM_MODELS) {
    // 2. Exact or alias name matching
    if (query.length > 0) {
      if (model.name.toLowerCase() === query) return model;
      if (model.id.toLowerCase() === query) return model;
      if (model.aliases.some((alias) => query.includes(alias) || alias.includes(query))) {
        return model;
      }
    }

    // 3. Geographic coordinate proximity matching (within 1.5 km of registered landmark coordinate)
    if (bLat != null && bLon != null && !isNaN(bLat) && !isNaN(bLon) && bLat !== 0 && bLon !== 0) {
      const dist = haversineDistanceMeters(bLat, bLon, model.lat, model.lon);
      if (dist < 1500) {
        return model;
      }
    }
  }

  return null;
}

/**
 * Builds the normalized shared transform metadata between deck.gl and Three.js Studio
 */
export function getSharedModelTransform(
  model: CustomModelConfig,
  overrides?: Partial<SharedModelTransform>
): SharedModelTransform {
  return {
    modelUrl: overrides?.modelUrl || model.modelUrl,
    latitude: overrides?.latitude ?? model.lat,
    longitude: overrides?.longitude ?? model.lon,
    elevation: overrides?.elevation ?? model.elevation ?? 0,
    scale: overrides?.scale ?? model.scale,
    rotationX: overrides?.rotationX ?? model.rotation[0],
    rotationY: overrides?.rotationY ?? model.rotation[1],
    rotationZ: overrides?.rotationZ ?? model.rotation[2],
    groundOffset: overrides?.groundOffset ?? model.groundOffset,
  };
}
