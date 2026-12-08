import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';

describe('ThemeService', () => {
  let service: ThemeService;
  let metaEl: HTMLMetaElement;

  beforeEach(() => {
    localStorage.removeItem('color-scheme');
    localStorage.removeItem('theme');
    metaEl = document.querySelector('meta[name="color-scheme"]') as HTMLMetaElement;
    if (!metaEl) {
      metaEl = document.createElement('meta');
      metaEl.name = 'color-scheme';
      metaEl.content = 'light dark';
      document.head.appendChild(metaEl);
    } else {
      metaEl.content = 'light dark';
    }

    TestBed.configureTestingModule({
      providers: [{ provide: PLATFORM_ID, useValue: 'browser' }],
    });
    service = TestBed.inject(ThemeService);
  });

  afterEach(() => {
    localStorage.removeItem('color-scheme');
    localStorage.removeItem('theme');
  });

  it('should default to system color scheme when no override is stored', () => {
    expect(service).toBeTruthy();
    expect(service.isSystemDefault()).toBeTrue();
    expect(metaEl.content).toBe('light dark');
  });

  it('should pin opposite scheme on first toggle and revert to system on second toggle', () => {
    const initial = service.theme();
    const opposite = initial === 'dark' ? 'light' : 'dark';

    service.toggleTheme();
    expect(service.theme()).toBe(opposite);
    expect(service.isSystemDefault()).toBeFalse();
    expect(localStorage.getItem('color-scheme')).toBe(opposite);
    expect(metaEl.content).toBe(opposite);

    service.toggleTheme();
    expect(service.theme()).toBe(initial);
    expect(service.isSystemDefault()).toBeTrue();
    expect(localStorage.getItem('color-scheme')).toBeNull();
    expect(metaEl.content).toBe('light dark');
  });
});
