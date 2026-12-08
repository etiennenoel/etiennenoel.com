import { Inject, Injectable, OnDestroy, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ThemeMode } from '../models/theme-mode.type';

@Injectable({
  providedIn: 'root',
})
export class ThemeService implements OnDestroy {
  private readonly STORAGE_KEY = 'color-scheme';
  private readonly LEGACY_STORAGE_KEY = 'theme';
  private readonly DARK_THEME_CLASS = 'dark-theme';
  private readonly LIGHT_THEME_CLASS = 'light-theme';

  public readonly theme = signal<ThemeMode>('dark');
  public readonly isSystemDefault = signal<boolean>(true);

  private prefersDarkMQ: MediaQueryList | undefined;
  private mqListener: ((e: MediaQueryListEvent) => void) | undefined;
  private storageListener: ((e: StorageEvent) => void) | undefined;

  constructor(@Inject(PLATFORM_ID) private readonly platformId: object) {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.prefersDarkMQ = window.matchMedia('(prefers-color-scheme: dark)');
    this.syncFromEnvironment();

    // Respect OS theme changes only when no explicit override is pinned.
    // Never remove a stored override when the OS happens to match it.
    this.mqListener = () => {
      if (!this.readStoredScheme()) {
        this.syncFromEnvironment();
      }
    };
    this.prefersDarkMQ.addEventListener('change', this.mqListener);

    this.storageListener = (e: StorageEvent) => {
      if (e.key === this.STORAGE_KEY || e.key === null) {
        this.syncFromEnvironment();
      }
    };
    window.addEventListener('storage', this.storageListener);
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (this.prefersDarkMQ && this.mqListener) {
      this.prefersDarkMQ.removeEventListener('change', this.mqListener);
    }
    if (this.storageListener) {
      window.removeEventListener('storage', this.storageListener);
    }
  }

  toggleTheme(): void {
    const currentRendered = this.theme();
    const target: ThemeMode = currentRendered === 'dark' ? 'light' : 'dark';

    if (!isPlatformBrowser(this.platformId)) {
      this.theme.set(target);
      return;
    }

    const systemScheme = this.getSystemScheme();
    if (target === systemScheme) {
      this.clearStoredScheme();
      this.isSystemDefault.set(true);
      this.applyMetaAndClasses(target, 'light dark');
    } else {
      this.writeStoredScheme(target);
      this.isSystemDefault.set(false);
      this.applyMetaAndClasses(target, target);
    }
    this.theme.set(target);
  }

  isDarkMode(): boolean {
    return this.theme() === 'dark';
  }

  private getSystemScheme(): ThemeMode {
    return this.prefersDarkMQ?.matches ? 'dark' : 'light';
  }

  private readStoredScheme(): ThemeMode | null {
    try {
      const value = localStorage.getItem(this.STORAGE_KEY) ?? localStorage.getItem(this.LEGACY_STORAGE_KEY);
      if (value === 'dark' || value === 'light') {
        return value;
      }
    } catch {
      // Storage blocked in restricted contexts; fall back gracefully.
    }
    return null;
  }

  private writeStoredScheme(mode: ThemeMode): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, mode);
      localStorage.removeItem(this.LEGACY_STORAGE_KEY);
    } catch {
      // Still apply the active scheme even if persistence is unavailable.
    }
  }

  private clearStoredScheme(): void {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      localStorage.removeItem(this.LEGACY_STORAGE_KEY);
    } catch {
      // Ignore storage errors when clearing override.
    }
  }

  private syncFromEnvironment(): void {
    const stored = this.readStoredScheme();
    if (stored) {
      this.isSystemDefault.set(false);
      this.theme.set(stored);
      this.applyMetaAndClasses(stored, stored);
    } else {
      const resolved = this.getSystemScheme();
      this.isSystemDefault.set(true);
      this.theme.set(resolved);
      this.applyMetaAndClasses(resolved, 'light dark');
    }
  }

  private applyMetaAndClasses(resolved: ThemeMode, metaContent: 'light dark' | ThemeMode): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) {
      meta.content = metaContent;
    }

    const root = document.documentElement;
    root.dataset['theme'] = resolved;

    if (document.body) {
      document.body.classList.toggle(this.DARK_THEME_CLASS, resolved === 'dark');
      document.body.classList.toggle(this.LIGHT_THEME_CLASS, resolved === 'light');
    }
  }
}
