// API Configuration
// In production (Vercel), this will use the environment variable
// In development, it will use the local server
export const API_BASE_URL = import.meta.env.VITE_API_URL || '';

// Helper to construct full API URLs
export function getApiUrl(path: string): string {
  // If path starts with /, remove it since API_BASE_URL may or may not have trailing slash
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  
  // If no API_BASE_URL is set (development), use relative path
  if (!API_BASE_URL) {
    return `/${cleanPath}`;
  }
  
  // In production, use the full URL
  return `${API_BASE_URL}/${cleanPath}`;
}
