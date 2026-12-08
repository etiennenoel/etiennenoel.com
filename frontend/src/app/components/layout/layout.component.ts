import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
})
export class LayoutComponent implements OnInit, OnDestroy {
  private pointerHandler: ((e: PointerEvent) => void) | undefined;

  constructor(
    public readonly themeService: ThemeService,
    @Inject(PLATFORM_ID) private readonly platformId: object,
  ) {}

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.pointerHandler = (e: PointerEvent) => {
      document.querySelectorAll<HTMLElement>('.surface-card').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (e.clientY < r.top - 120 || e.clientY > r.bottom + 120) {
          return;
        }
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };
    document.addEventListener('pointermove', this.pointerHandler, { passive: true });
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId) && this.pointerHandler) {
      document.removeEventListener('pointermove', this.pointerHandler);
    }
  }
}
