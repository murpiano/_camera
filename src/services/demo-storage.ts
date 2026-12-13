import { AxiosAdapter, AxiosError } from 'axios';

export const isDemo = import.meta.env.MODE !== 'test' &&
  new URLSearchParams(window.location.search).get('source') !== 'api';

export function readSaved<T>(key: string, fallback: T): T {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) || 'null');
    if (Array.isArray(fallback)) {
      return Array.isArray(saved) && saved.every((item) => typeof item === 'string' || (item !== null && typeof item === 'object' && 'id' in item)) ? saved as T : fallback;
    }
    return typeof saved === typeof fallback && saved !== null ? saved as T : fallback;
  } catch {
    return fallback;
  }
}

export function save(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function demoAdapter(handle: (url: string, method: string, body: Record<string, unknown>) => unknown): AxiosAdapter {
  return (config) => {
    const body = typeof config.data === 'string' ? JSON.parse(config.data) as Record<string, unknown> : {};
    try {
      const data = handle(config.url || '', config.method || 'get', body);
      return Promise.resolve({ data, status: 200, statusText: 'OK', headers: {}, config });
    } catch (error) {
      return Promise.reject(new AxiosError(error instanceof Error ? error.message : 'Demo request failed', 'ERR_BAD_REQUEST', config));
    }
  };
}
