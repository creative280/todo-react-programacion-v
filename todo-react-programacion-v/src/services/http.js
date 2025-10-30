const BASE_URL = import.meta && import.meta.env && import.meta.env.DEV
  ? '/api'
  : 'https://apiciaf.posnube.xyz/api';

export function buildUrl(path, params = []) {
  const encoded = params.map((p) => encodeURIComponent(String(p)));
  const segments = [BASE_URL, path.replace(/^\/+|\/+$/g, ''), ...encoded];
  return segments.join('/');
}

export async function getJson(url) {
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'Accept': 'application/json'
    }
  });
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`HTTP ${response.status}: ${text || 'Solicitud fallida'}`);
  }
  return response.json();
}


