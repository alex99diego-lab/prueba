import { APPS_SCRIPT_URL } from '../constants';
import type { User, Evaluation, ParticipantStatus, Metric, AdminParticipantStatus } from '../types';

interface ApiResponse<T> {
  status: 'success' | 'error';
  data?: T;
  message?: string;
}

async function fetchFromScript<T>(action: string, payload: object): Promise<T> {
  // A simple check for placeholder URL
  if (APPS_SCRIPT_URL.includes('AKfycbyf2p-T0q2q7B0b5D7b2d5f8G2H9i6k4j1m0l9o8p7n6m5l4k3j2h1g0')) {
      console.warn("Using placeholder APPS_SCRIPT_URL. Please replace it in constants.ts");
  }

  const response = await fetch(APPS_SCRIPT_URL, {
    method: 'POST',
    mode: 'cors',
    redirect: 'follow',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({ action, payload }),
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  const result: ApiResponse<T> = await response.json();

  if (result.status === 'error') {
    throw new Error(result.message || 'An unknown error occurred in the script.');
  }

  return result.data as T;
}

export const login = async (username: string, password: string): Promise<User | null> => {
  return fetchFromScript<User | null>('login', { username, password });
};

export const getDashboardData = async (judgeId: string): Promise<ParticipantStatus[]> => {
    return fetchFromScript<ParticipantStatus[]>('getDashboardData', { judgeId });
};

export const saveEvaluation = async (evaluation: Evaluation): Promise<Evaluation> => {
  return fetchFromScript<Evaluation>('saveEvaluation', { evaluation });
};

export const getMetricsData = async (): Promise<Metric[]> => {
    return fetchFromScript<Metric[]>('getMetricsData', {});
};

export const getAdminDashboardData = async (): Promise<AdminParticipantStatus[]> => {
    return fetchFromScript<AdminParticipantStatus[]>('getAdminDashboardData', {});
};