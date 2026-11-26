import axios from 'axios';
import { AutoDetectBuildingPayload, AutoDetectBuildingResult, Building, CreateBuildingPayload, JobStatus, JobStatusResponse, SpatialValidation, ValidationResult, SocietyProcessRequest, SocietyProcessResponse } from '../types';

const RENDER_BACKEND_URL = 'https://threed-ulpin-backend-v9ur.onrender.com/api';

/**
 * Resolve API base URL for local dev vs deployed Vercel production.
 * Automatically routes deployed builds away from offline ngrok tunnels or localhost.
 */
export function resolveApiBaseUrl(): string {
  const envUrl = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/+$/, '');
  const isLocalHost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  if (isLocalHost) {
    return envUrl || 'http://localhost:8000/api';
  }

  if (!envUrl || envUrl.includes('ngrok') || envUrl.includes('localhost') || envUrl.includes('127.0.0.1')) {
    return RENDER_BACKEND_URL;
  }

  return envUrl;
}

const BASE_URL = resolveApiBaseUrl();

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 120000,
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true',
  },
});

/**
 * Auto-fill coordinates / height / floors for a famous building.
 */
export async function autoDetectBuilding(payload: AutoDetectBuildingPayload): Promise<AutoDetectBuildingResult> {
  const response = await apiClient.post('/buildings/auto-detect', payload);
  const data = response.data;
  // Normalize: backend may return floor_count; frontend type expects `floors`
  return {
    ...data,
    floors: data.floors ?? data.floor_count ?? null,
    height_meters: data.height_meters ?? null,
  };
}

/**
 * Submit a building for 3D ULPIN generation via Axios.
 */
export async function createBuilding(buildingData: CreateBuildingPayload): Promise<{ building_id: string; job_id: string; status: string; message?: string }> {
  const response = await apiClient.post('/buildings/create', buildingData);
  return response.data;
}

/**
 * Poll job status via Axios.
 */
export async function getJobStatus(jobId: string): Promise<JobStatusResponse> {
  const response = await apiClient.get(`/jobs/${jobId}/status`, { timeout: 10000 });
  return response.data;
}

/**
 * Fetch building record with volumetric units via Axios.
 */
export async function getBuilding(buildingId: string): Promise<Building> {
  const response = await apiClient.get(`/buildings/${buildingId}`);
  return response.data;
}

/**
 * Fetch spatial validation report via Axios.
 */
export async function getValidation(buildingId: string): Promise<SpatialValidation> {
  const response = await apiClient.get(`/validation/${buildingId}`);
  return response.data;
}

/**
 * buildingAPI wrapper object as specified in frontend build guide
 */
export const buildingAPI = {
  create: async (data: {
    parcel_id: string;
    address?: string;
    latitude?: number;
    longitude?: number;
    height_meters: number;
    floor_count: number;
    aerial_image_url?: string;
    parcel_boundary?: any;
  }) => {
    return apiClient.post<{ job_id: string; status: string; building_id?: string }>('/buildings/create', data);
  },

  jobStatus: async (jobId: string) => {
    return apiClient.get<JobStatus>(`/jobs/${jobId}/status`);
  },

  getBuilding: async (buildingId: string) => {
    return apiClient.get<Building>(`/buildings/${buildingId}`);
  },

  getValidation: async (buildingId: string) => {
    return apiClient.get<ValidationResult>(`/validation/${buildingId}`);
  },
};

const _geminiInferenceCache = new Map<string, any>();

/**
 * Optional Gemini AI architectural metadata inference.
 * Only called when key architectural attributes are missing from OSM.
 */
export async function inferBuildingMetadata(
  payload: any
): Promise<any | null> {
  const cacheKey = `${payload.osm_id || ''}_${payload.building_name || ''}_${payload.footprint_metrics?.area_sqm || 0}_${payload.footprint_metrics?.circularity || 0}`;
  if (_geminiInferenceCache.has(cacheKey)) {
    return _geminiInferenceCache.get(cacheKey)!;
  }

  try {
    const response = await apiClient.post('/ai/infer-building-metadata', payload, {
      timeout: 4000,
    });
    if (response.data && response.data.confidence > 0) {
      _geminiInferenceCache.set(cacheKey, response.data);
      return response.data;
    }
    return null;
  } catch (err) {
    console.debug('Optional Gemini inference skipped or unavailable:', err);
    return null;
  }
}

/**
 * Submit a multi-building residential society parcel to the AI pipeline.
 */
export async function processSociety(payload: SocietyProcessRequest): Promise<SocietyProcessResponse> {
  const response = await apiClient.post<SocietyProcessResponse>('/societies/process', payload, {
    timeout: 180000, // 3 minutes timeout for high-res satellite downloading, OSM queries & ML segmentation
  });
  return response.data;
}

/**
 * Fetch persisted residential society record with all its child buildings.
 */
export async function getSociety(societyId: string): Promise<SocietyProcessResponse> {
  const response = await apiClient.get<SocietyProcessResponse>(`/societies/${societyId}`);
  return response.data;
}


