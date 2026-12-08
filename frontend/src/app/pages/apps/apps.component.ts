import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AppFilter } from '../../models/app-filter.type';
import { FlagshipAppCard } from '../../models/flagship-app-card.interface';
import { ContentService } from '../../services/content.service';
import { CartoweatherOledRenderer } from '../../services/cartoweather-oled.renderer';

@Component({
  selector: 'app-apps',
  standalone: false,
  templateUrl: './apps.component.html',
  styleUrl: './apps.component.scss',
})
export class AppsComponent implements AfterViewInit, OnDestroy {
  @ViewChild('cwLiveCanvas') cwLiveCanvasRef?: ElementRef<HTMLCanvasElement>;

  readonly apps: FlagshipAppCard[];
  activeFilter: AppFilter = 'all';
  cwView: 'photo' | 'live' = 'photo';

  private animId: number | null = null;
  private prefersReduced = false;
  private resizeListener?: () => void;

  constructor(
    private readonly contentService: ContentService,
    private readonly oledRenderer: CartoweatherOledRenderer,
    @Inject(PLATFORM_ID) private readonly platformId: object,
  ) {
    this.apps = this.contentService.getFlagshipApps();
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.resizeListener = () => {
      if (this.cwView === 'live') {
        this.renderLiveMap(performance.now());
      }
    };
    window.addEventListener('resize', this.resizeListener);
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.stopLoop();
    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
    }
  }

  setFilter(filter: AppFilter): void {
    this.activeFilter = filter;
  }

  isGroupVisible(group: 'public' | 'private' | 'oss'): boolean {
    return this.activeFilter === 'all' || this.activeFilter === group;
  }

  setCwView(view: 'photo' | 'live'): void {
    this.cwView = view;
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (view === 'live') {
      requestAnimationFrame((t) => {
        this.renderLiveMap(t);
        if (!this.prefersReduced) {
          const loop = (ts: number) => {
            this.renderLiveMap(ts);
            if (this.cwView === 'live') {
              this.animId = requestAnimationFrame(loop);
            }
          };
          this.animId = requestAnimationFrame(loop);
        }
      });
    } else {
      this.stopLoop();
    }
  }

  private renderLiveMap(t: number): void {
    const canvas = this.cwLiveCanvasRef?.nativeElement;
    if (!canvas) {
      return;
    }
    this.oledRenderer.fitCanvas(canvas);
    const ctx = canvas.getContext('2d');
    if (ctx && canvas.width > 10) {
      this.oledRenderer.drawOledStage(ctx, canvas.width, canvas.height, t, 'atlas', 'evening', this.prefersReduced);
    }
  }

  private stopLoop(): void {
    if (this.animId !== null) {
      cancelAnimationFrame(this.animId);
      this.animId = null;
    }
  }
}
