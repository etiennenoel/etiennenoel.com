import { AfterViewInit, Component, ElementRef, HostListener, Inject, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CircadianKey } from '../../../models/circadian-key.type';
import { CwHeroEra } from '../../../models/cw-hero-era.type';
import { CwNormalCity } from '../../../models/cw-normal-city.interface';
import { CwWarmingStripe } from '../../../models/cw-warming-stripe.interface';
import { OledChapterId } from '../../../models/oled-chapter-id.type';
import { OledSampleMetrics } from '../../../models/oled-sample-metrics.interface';
import { ContentService } from '../../../services/content.service';
import { CartoweatherOledRenderer } from '../../../services/cartoweather-oled.renderer';

const OLED_CYCLE: OledChapterId[] = ['morning', 'atlas', 'horizon', 'ledger', 'christmas', 'gazette'];

const OLED_WALL_GLOWS: Record<OledChapterId, string> = {
  atlas: '0 42px 110px -12px rgba(0,0,0,0.96), 0 0 80px -22px rgba(226,158,84,0.22)',
  christmas: '0 42px 110px -12px rgba(0,0,0,0.96), 0 0 80px -22px rgba(58,116,196,0.24)',
  horizon: '0 42px 110px -12px rgba(0,0,0,0.96), 0 0 80px -22px rgba(232,146,72,0.24)',
  ledger: '0 42px 110px -12px rgba(0,0,0,0.96), 0 0 80px -22px rgba(130,170,235,0.18)',
  morning: '0 42px 110px -12px rgba(0,0,0,0.96), 0 0 80px -22px rgba(104,168,248,0.20)',
  gazette: '0 42px 110px -12px rgba(0,0,0,0.96), 0 0 80px -22px rgba(216,207,192,0.12)',
};

const OLED_NOTES: Record<OledChapterId, string> = {
  morning:
    'Morning · Dawn Briefing (5:30–10:00 AM): Readable from across the room — silky daylight curve, commute forecast, and sibling cities on pure black.',
  atlas:
    'Atlas · Living Map: Plots your pinned cities across shaded North American terrain, sweeping golden twilight, and Pacific cyclone winds over pure black.',
  horizon:
    'Horizon · Terrain & Sky: Uses real elevation data for Mt. San Jacinto behind Palm Springs to tell you when mountain shade arrives before official sunset.',
  ledger:
    'Ledger · 80-Year Tapestry: Luminous vertical fiber-optic reeds comparing every January 6 from 1946 to 2026. Click “Scrub 80-Yr Data” above to inspect individual years.',
  christmas:
    'White Christmas Edition (Dec 24–25): Pure-black evergreen silhouette and Mont-Royal skyline paired with Montréal’s real 80-year snow-on-the-ground barcode.',
  gazette:
    'Broadsheet Edition (Nov 11): Quiet dark broadsheet pairing today’s weather with the real November 11, 1918 meteorological record.',
};

@Component({
  selector: 'app-cartoweather-page',
  standalone: false,
  templateUrl: './cartoweather-page.component.html',
  styleUrl: './cartoweather-page.component.scss',
})
export class CartoweatherPageComponent implements AfterViewInit, OnDestroy {
  @ViewChild('heroCanvas') heroCanvasRef?: ElementRef<HTMLCanvasElement>;
  @ViewChild('oledCanvas') oledCanvasRef?: ElementRef<HTMLCanvasElement>;
  @ViewChild('wearCanvas') wearCanvasRef?: ElementRef<HTMLCanvasElement>;
  @ViewChild('portraitCanvas') portraitCanvasRef?: ElementRef<HTMLCanvasElement>;
  @ViewChild('proofCanvas') proofCanvasRef?: ElementRef<HTMLCanvasElement>;

  readonly normalCities: CwNormalCity[];
  readonly oledChapters: { id: OledChapterId; label: string }[] = [
    { id: 'morning', label: 'Morning' },
    { id: 'atlas', label: 'Atlas' },
    { id: 'horizon', label: 'Horizon' },
    { id: 'ledger', label: 'Ledger' },
    { id: 'christmas', label: 'White Christmas' },
    { id: 'gazette', label: 'Broadsheet' },
  ];

  heroMode: 'capture' | 'map' = 'capture';
  heroEra: CwHeroEra = 'live';
  selectedCity: CwNormalCity;
  warmingStripes: CwWarmingStripe[];

  oledMode: OledChapterId = 'atlas';
  circKey: CircadianKey = 'evening';
  wearEqOn = false;
  proofOpen = false;
  macDualOn = false;
  inEclipse = false;

  proofYear = 1998;
  proofReadout = '1998 · −14.8°C · 85 mm Freezing Rain (Grand Verglas)';
  metrics: OledSampleMetrics = {
    pureBlackPct: '72.4%',
    aplPct: '6.2%',
    nitsLabel: 'Evening · 14–22 nits',
  };

  private animId: number | null = null;
  private prefersReduced = false;
  private lastSample = 0;
  private resizeListener?: () => void;
  private eclipseTimers: ReturnType<typeof setTimeout>[] = [];

  constructor(
    private readonly contentService: ContentService,
    private readonly oledRenderer: CartoweatherOledRenderer,
    @Inject(PLATFORM_ID) private readonly platformId: object,
  ) {
    this.normalCities = this.contentService.getCwNormalCities();
    this.selectedCity = this.normalCities[0];
    this.warmingStripes = this.oledRenderer.buildWarmingStripes(this.selectedCity.seed);
  }

  @HostListener('window:keydown.escape')
  onEscape(): void {
    if (this.proofOpen) {
      this.toggleProofSheet();
    }
  }

  get heroEpochReadout(): string {
    switch (this.heroEra) {
      case 'forecast':
        return 'Thu Dec 10, 2026 · Forecast';
      case '1998':
        return 'Jan 6, 1998 · Great Ice Storm';
      default:
        return 'Dec 6, 2026 · Live';
    }
  }

  get oledWallShadow(): string {
    return OLED_WALL_GLOWS[this.oledMode];
  }

  get oledNote(): string {
    return OLED_NOTES[this.oledMode];
  }

  get overlayOpacity(): number {
    return this.oledRenderer.getCircadianPalette(this.circKey).overlayOpacity;
  }

  get normalBandLeftPct(): string {
    return `${this.calcTempPct(this.selectedCity.normLow).toFixed(1)}%`;
  }

  get normalBandWidthPct(): string {
    const low = this.calcTempPct(this.selectedCity.normLow);
    const high = this.calcTempPct(this.selectedCity.normHigh);
    return `${Math.max(4, high - low).toFixed(1)}%`;
  }

  get todayMarkerLeftPct(): string {
    return `${this.calcTempPct(this.selectedCity.todayHigh).toFixed(1)}%`;
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.resizeCanvases();
    this.sampleMetrics();

    this.resizeListener = () => this.resizeCanvases();
    window.addEventListener('resize', this.resizeListener);

    const tick = (t: number) => {
      this.renderFrame(t);
      if (!this.inEclipse && t - this.lastSample > 750) {
        this.sampleMetrics();
        this.lastSample = t;
      }
      if (!this.prefersReduced) {
        this.animId = requestAnimationFrame(tick);
      }
    };
    this.animId = requestAnimationFrame(tick);
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (this.animId !== null) {
      cancelAnimationFrame(this.animId);
    }
    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
    }
    this.eclipseTimers.forEach((id) => clearTimeout(id));
  }

  setHeroMode(mode: 'capture' | 'map'): void {
    this.heroMode = mode;
    if (mode === 'map' && isPlatformBrowser(this.platformId)) {
      requestAnimationFrame((t) => {
        this.oledRenderer.fitCanvas(this.heroCanvasRef?.nativeElement ?? null);
        this.renderFrame(t);
      });
    }
  }

  setHeroEra(era: CwHeroEra): void {
    this.heroEra = era;
    if (isPlatformBrowser(this.platformId)) {
      this.renderFrame(performance.now());
    }
  }

  selectNormalCity(city: CwNormalCity): void {
    this.selectedCity = city;
    this.warmingStripes = this.oledRenderer.buildWarmingStripes(city.seed);
  }

  setOledMode(mode: OledChapterId): void {
    this.oledMode = mode;
    if (isPlatformBrowser(this.platformId)) {
      this.renderFrame(performance.now());
      this.sampleMetrics();
    }
  }

  setCircadian(key: CircadianKey): void {
    this.circKey = key;
    if (isPlatformBrowser(this.platformId)) {
      this.renderFrame(performance.now());
      this.sampleMetrics();
    }
  }

  toggleWearEq(): void {
    this.wearEqOn = !this.wearEqOn;
    if (isPlatformBrowser(this.platformId)) {
      this.sampleMetrics();
    }
  }

  toggleProofSheet(): void {
    this.proofOpen = !this.proofOpen;
    if (this.proofOpen && isPlatformBrowser(this.platformId)) {
      requestAnimationFrame(() => this.redrawProofChart());
    }
  }

  onProofYearChange(rawValue: string): void {
    this.proofYear = Number(rawValue);
    this.redrawProofChart();
  }

  toggleMacDual(): void {
    this.macDualOn = !this.macDualOn;
    if (isPlatformBrowser(this.platformId)) {
      requestAnimationFrame(() => this.resizeCanvases());
    }
  }

  triggerEclipse(): void {
    if (this.inEclipse || !isPlatformBrowser(this.platformId)) {
      return;
    }
    this.inEclipse = true;
    this.sampleMetrics();
    const t1 = setTimeout(() => {
      const next = OLED_CYCLE[(OLED_CYCLE.indexOf(this.oledMode) + 1) % OLED_CYCLE.length];
      this.oledMode = next;
      this.renderFrame(performance.now());
    }, 1200);
    const t2 = setTimeout(() => {
      this.inEclipse = false;
      this.sampleMetrics();
    }, 2900);
    this.eclipseTimers.push(t1, t2);
  }

  private calcTempPct(temp: number): number {
    const span = Math.max(1, this.selectedCity.recHot - this.selectedCity.recCold);
    return Math.max(3, Math.min(97, ((temp - this.selectedCity.recCold) / span) * 100));
  }

  private resizeCanvases(): void {
    this.oledRenderer.fitCanvas(this.heroCanvasRef?.nativeElement ?? null);
    const oledFit = this.oledRenderer.fitCanvas(this.oledCanvasRef?.nativeElement ?? null);
    const wear = this.wearCanvasRef?.nativeElement;
    if (oledFit && wear) {
      wear.width = oledFit.w;
      wear.height = oledFit.h;
    }
    this.oledRenderer.fitCanvas(this.portraitCanvasRef?.nativeElement ?? null);
    if (this.proofOpen) {
      this.redrawProofChart();
    }
    this.renderFrame(performance.now());
  }

  private renderFrame(t: number): void {
    if (this.heroMode === 'map') {
      const hc = this.heroCanvasRef?.nativeElement;
      const hctx = hc?.getContext('2d');
      if (hc && hctx && hc.width > 10) {
        this.oledRenderer.drawMercatorHero(hctx, hc.width, hc.height, t, this.heroEra, this.prefersReduced);
      }
    }

    const oc = this.oledCanvasRef?.nativeElement;
    const octx = oc?.getContext('2d');
    if (oc && octx && oc.width > 10) {
      this.oledRenderer.drawOledStage(octx, oc.width, oc.height, t, this.oledMode, this.circKey, this.prefersReduced);
    }

    if (this.macDualOn) {
      const pc = this.portraitCanvasRef?.nativeElement;
      const pctx = pc?.getContext('2d');
      if (pc && pctx && pc.width > 10) {
        this.oledRenderer.drawPortraitCanvas(pctx, pc.width, pc.height, t, this.circKey, this.prefersReduced);
      }
    }
  }

  private redrawProofChart(): void {
    const pc = this.proofCanvasRef?.nativeElement;
    if (!pc) {
      return;
    }
    const r = pc.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    pc.width = Math.max(400, Math.round(r.width * dpr));
    pc.height = Math.max(150, Math.round(r.height * dpr));
    this.proofReadout = this.oledRenderer.drawProofChart(pc, this.proofYear);
  }

  private sampleMetrics(): void {
    this.metrics = this.oledRenderer.sampleOledMetrics(
      this.oledCanvasRef?.nativeElement ?? null,
      this.wearCanvasRef?.nativeElement ?? null,
      this.circKey,
      this.inEclipse,
      this.wearEqOn,
    );
  }
}
