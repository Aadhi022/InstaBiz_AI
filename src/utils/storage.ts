import { DEMO_PROFILES } from '../services/instagramEngine';
import type { InstagramProfile } from '../services/instagramEngine';

const STORAGE_KEY = 'instabiz_analysis_history';

// Initialize with some default history profiles if localStorage is empty
export function initHistoryStore(): void {
  if (!localStorage.getItem(STORAGE_KEY)) {
    const defaultHistory = [
      { ...DEMO_PROFILES.boostmedia, analyzedAt: new Date(Date.now() - 3600000 * 2).toISOString() },
      { ...DEMO_PROFILES.coffeecult, analyzedAt: new Date(Date.now() - 3600000 * 24).toISOString() },
      { ...DEMO_PROFILES.pulsefit, analyzedAt: new Date(Date.now() - 3600000 * 48).toISOString() }
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultHistory));
  }
}

export function getProfileHistory(): InstagramProfile[] {
  initHistoryStore();
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to parse history data:', e);
    return [];
  }
}

export function saveProfileToHistory(profile: InstagramProfile): InstagramProfile[] {
  const history = getProfileHistory();
  // Filter out any existing item with the same username
  const filtered = history.filter(p => p.username.toLowerCase() !== profile.username.toLowerCase());
  // Prepend new profile to history
  const updated = [profile, ...filtered];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteProfileFromHistory(username: string): InstagramProfile[] {
  const history = getProfileHistory();
  const updated = history.filter(p => p.username.toLowerCase() !== username.toLowerCase());
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function clearHistory(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
}
