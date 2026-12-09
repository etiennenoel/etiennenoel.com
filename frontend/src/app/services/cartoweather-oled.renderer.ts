import { Injectable } from '@angular/core';
import { CircadianKey } from '../models/circadian-key.type';
import { CircadianPalette } from '../models/circadian-palette.interface';
import { CwCityPoint } from '../models/cw-city-point.interface';
import { CwHeroEra } from '../models/cw-hero-era.type';
import { CwLedgerPoint } from '../models/cw-ledger-point.interface';
import { CwWarmingStripe } from '../models/cw-warming-stripe.interface';
import { OledChapterId } from '../models/oled-chapter-id.type';
import { OledSampleMetrics } from '../models/oled-sample-metrics.interface';

type CoordPair = [number, number];
type Projector = (lng: number, lat: number) => CoordPair;

const NA_COAST: CoordPair[] = [
  [-166, 60], [-161, 58.5], [-156, 57.5], [-152, 59.5], [-148, 60.5], [-142, 60], [-136, 58.2], [-131.5, 55.2],
  [-129.5, 52.8], [-127.5, 50.5], [-124.8, 48.5], [-124.2, 46.2], [-124.4, 43.0], [-124.3, 40.4],
  [-123.0, 38.3], [-122.4, 37.6], [-121.8, 36.2], [-120.6, 34.5], [-118.5, 34.0], [-117.2, 32.6],
  [-115.6, 29.6], [-113.8, 26.8], [-111.5, 24.4], [-109.9, 22.9], [-109.4, 24.2], [-111.3, 27.0],
  [-113.5, 30.2], [-114.6, 31.6], [-112.8, 29.4], [-110.8, 26.8], [-108.4, 24.6], [-105.6, 21.5],
  [-103.5, 18.8], [-99.5, 16.8], [-95.2, 15.9], [-92.0, 14.6], [-88.2, 15.8], [-87.0, 21.4],
  [-90.4, 21.2], [-91.6, 18.7], [-94.8, 18.4], [-96.8, 20.2], [-97.8, 22.5], [-97.4, 25.9],
  [-97.0, 27.8], [-94.5, 29.6], [-91.2, 29.3], [-89.2, 29.2], [-88.0, 30.4], [-84.8, 29.8],
  [-82.7, 28.1], [-81.2, 25.2], [-80.1, 25.7], [-80.4, 28.4], [-81.4, 30.7], [-80.1, 32.7],
  [-77.8, 34.2], [-75.5, 35.2], [-75.9, 37.4], [-74.6, 39.3], [-73.9, 40.6], [-71.2, 41.4],
  [-70.0, 41.8], [-70.7, 43.2], [-68.2, 44.4], [-66.1, 45.1], [-63.5, 44.6], [-60.8, 45.7],
  [-64.2, 46.6], [-65.4, 48.0], [-68.2, 49.0], [-64.2, 50.3], [-59.5, 51.2], [-55.8, 52.6],
  [-59.2, 55.5], [-62.5, 58.5], [-65.2, 60.3], [-69.5, 58.8], [-74.5, 61.6], [-78.0, 62.5],
  [-78.8, 56.5], [-80.2, 52.0], [-82.4, 54.8], [-88.5, 56.6], [-93.8, 58.8], [-94.5, 62.8],
  [-102, 65.5], [-118, 67.5], [-138, 68.5], [-160, 67.5], [-166, 60],
];

const GREAT_LAKES: CoordPair[][] = [
  [[-92.1, 46.8], [-90.2, 47.8], [-87.2, 48.8], [-84.8, 47.8], [-84.6, 46.5], [-86.8, 46.4], [-89.5, 46.8], [-92.1, 46.8]],
  [[-87.8, 42.0], [-87.4, 44.2], [-86.8, 45.7], [-84.7, 46.0], [-82.2, 45.8], [-80.2, 44.8], [-82.3, 43.0], [-83.4, 44.3], [-85.6, 45.2], [-86.4, 42.3], [-87.8, 42.0]],
  [[-83.3, 41.7], [-81.2, 42.6], [-78.9, 42.9], [-79.6, 42.1], [-81.8, 41.5], [-83.3, 41.7]],
  [[-79.8, 43.3], [-77.6, 44.1], [-76.2, 44.1], [-76.4, 43.4], [-78.8, 43.2], [-79.8, 43.3]],
];

const VANCOUVER_ISL: CoordPair[] = [[-128.1, 50.7], [-126.2, 50.3], [-124.0, 49.0], [-123.4, 48.4], [-125.6, 49.0], [-128.1, 50.7]];
const NEWFOUNDLAND: CoordPair[] = [[-59.2, 47.6], [-56.0, 47.0], [-52.7, 47.5], [-54.0, 49.5], [-56.2, 51.4], [-59.2, 47.6]];
const CUBA: CoordPair[] = [[-84.9, 21.8], [-82.3, 23.1], [-79.5, 22.8], [-76, 21.1], [-74.1, 20.2], [-77.5, 19.8], [-80.5, 21.8], [-84.9, 21.8]];
const GREENLAND: CoordPair[] = [[-52, 60], [-44, 60], [-36, 66], [-22, 70], [-20, 76], [-42, 78], [-55, 72], [-53, 65], [-52, 60]];
const ICELAND: CoordPair[] = [[-24, 65.5], [-22.5, 64], [-19, 63.4], [-14, 64.8], [-14.5, 66.2], [-19.5, 66.1], [-24, 65.5]];
const EUROPE: CoordPair[] = [
  [-9.5, 37], [-9, 43], [-2, 43.5], [-4.5, 48.4], [2, 51], [6, 53.5], [8.5, 57], [11, 58], [5, 61], [10, 64],
  [18, 69], [28, 70], [32, 65], [26, 60], [20, 55], [14, 54], [24, 46], [28, 41], [22, 37], [15, 38], [12, 44], [5, 43], [0, 39], [-5.5, 36], [-9.5, 37],
];
const UK: CoordPair[] = [[-5.5, 50], [-3, 53], [-5, 58], [-2, 58.5], [1.5, 52.5], [1, 51], [-5.5, 50]];
const AFRICA: CoordPair[] = [[-17, 15], [-13, 28], [-6, 35.8], [10, 37], [25, 32], [33, 31], [42, 12], [35, -15], [18, -34], [12, -15], [8, 4], [-8, 5], [-17, 15]];

const CITIES: CwCityPoint[] = [
  { name: 'Seattle', lng: -122.33, lat: 47.61, live: 8, fc: 6, h98: 4, oledTemp: '54°', align: 'right', dx: -12, dy: -2, time: '13:24', ox: -130, oy: -22 },
  { name: 'San Francisco', lng: -122.42, lat: 37.77, live: 13, fc: 15, h98: 11, oledTemp: '58°', align: 'right', dx: -12, dy: 0, time: '13:24', ox: -158, oy: 4 },
  { name: 'Palm Springs', lng: -116.55, lat: 33.83, live: 19, fc: 21, h98: 17, oledTemp: '60°', align: 'left', dx: 11, dy: -3, time: '13:24', ox: 18, oy: 26 },
  { name: 'Austin', lng: -97.74, lat: 30.27, live: 22, fc: 19, h98: 16, oledTemp: '60°', align: 'left', dx: 11, dy: -2, time: '15:24', ox: -22, oy: 30 },
  { name: 'Miami', lng: -80.19, lat: 25.76, live: 24, fc: 26, h98: 25, oledTemp: '74°', align: 'left', dx: 11, dy: -2, time: '16:24', ox: 18, oy: 4 },
  { name: 'Montréal', lng: -73.57, lat: 45.50, live: -4, fc: -7, h98: -15, oledTemp: '53°', align: 'right', dx: -12, dy: -2, time: '16:24', ox: 18, oy: -16 },
  { name: 'Paris', lng: 2.35, lat: 48.85, live: 9, fc: 6, h98: 8, oledTemp: '48°', align: 'left', dx: 11, dy: -2, time: '22:24', ox: 16, oy: -12 },
];

const CIRCADIAN_PALETTES: Record<CircadianKey, CircadianPalette> = {
  day: {
    nits: 'Day · 38–48 nits',
    gain: 1.0,
    overlayOpacity: 1.0,
    sapphire: '#5AB4FF',
    amber: '#E8A458',
    text: '#EFECE6',
    muted: '#9AA8BC',
    land: '#141922',
    stroke: 'rgba(130,152,184,0.18)',
  },
  evening: {
    nits: 'Evening · 14–22 nits',
    gain: 0.84,
    overlayOpacity: 0.88,
    sapphire: '#4D92DE',
    amber: '#D6924E',
    text: '#E6DFD3',
    muted: '#8E9BAE',
    land: '#10141C',
    stroke: 'rgba(110,132,164,0.14)',
  },
  night: {
    nits: 'Night · 4–8 nits',
    gain: 0.54,
    overlayOpacity: 0.64,
    sapphire: '#3566A6',
    amber: '#A66F3B',
    text: '#C4B5A0',
    muted: '#6D7685',
    land: '#090C12',
    stroke: 'rgba(84,102,130,0.10)',
  },
};

const LEDGER_80: CwLedgerPoint[] = Array.from({ length: 81 }, (_, i) => {
  const year = 1946 + i;
  const seed = Math.sin(year * 12.9898) * 43758.5453;
  const r = seed - Math.floor(seed);
  let val = -11 + r * 14 + (i / 80) * 2.4;
  let special: 'ghost' | 'today' | null = null;
  if (year === 1998) {
    val = -14.8;
    special = 'ghost';
  }
  if (year === 2026) {
    val = -3.8;
    special = 'today';
  }
  return { year, val: Number(val.toFixed(1)), special };
});

@Injectable({
  providedIn: 'root',
})
export class CartoweatherOledRenderer {
  private staticCacheKey = '';
  private staticCacheCanvas: HTMLCanvasElement | null = null;
  private portraitCacheKey = '';
  private portraitCacheCanvas: HTMLCanvasElement | null = null;
  private sampleCanvas: HTMLCanvasElement | null = null;

  getCircadianPalette(key: CircadianKey): CircadianPalette {
    return CIRCADIAN_PALETTES[key];
  }

  getLedgerData(): CwLedgerPoint[] {
    return LEDGER_80;
  }

  buildWarmingStripes(seedOffset: number): CwWarmingStripe[] {
    const palette = [
      '#08306B', '#08519C', '#2171B5', '#4292C6', '#6BAED6', '#9ECAE1',
      '#E2E8F0', '#FDE0A6', '#F7B955', '#EF8A47', '#D9482F', '#991B1B',
    ];
    const count = 52;
    const stripes: CwWarmingStripe[] = [];
    for (let i = 0; i < count; i++) {
      const year = Math.round(1940 + (i / (count - 1)) * 86);
      const trend = (i / (count - 1)) * 0.78;
      const wave = Math.sin((i + seedOffset * 4) * 1.45) * 0.16 + Math.cos((i - seedOffset * 2) * 0.62) * 0.12;
      const score = Math.max(0, Math.min(1, trend + wave + 0.08));
      const color = palette[Math.min(palette.length - 1, Math.floor(score * palette.length))];
      const anomaly = ((score - 0.42) * 2.4).toFixed(1);
      const sign = Number(anomaly) >= 0 ? '+' : '';
      stripes.push({ year, color, title: `${year} · ${sign}${anomaly}°C vs 1971–2000` });
    }
    return stripes;
  }

  fitCanvas(el: HTMLCanvasElement | null): { w: number; h: number } | null {
    if (!el || typeof window === 'undefined') {
      return null;
    }
    const r = el.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) {
      return null;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(r.width * dpr);
    const h = Math.round(r.height * dpr);
    if (el.width !== w || el.height !== h) {
      el.width = w;
      el.height = h;
    }
    return { w, h };
  }

  drawMercatorHero(c: CanvasRenderingContext2D, W: number, H: number, t: number, era: CwHeroEra, prefersReduced: boolean): void {
    const s = W / 1280;
    c.fillStyle = '#040B1A';
    c.fillRect(0, 0, W, H);

    const bath = c.createRadialGradient(W * 0.56, H * 0.38, W * 0.05, W * 0.54, H * 0.42, W * 0.68);
    bath.addColorStop(0, 'rgba(22,48,96,0.42)');
    bath.addColorStop(0.55, 'rgba(8,20,44,0.25)');
    bath.addColorStop(1, 'transparent');
    c.fillStyle = bath;
    c.fillRect(0, 0, W, H);

    const bounds = { w: -144, e: 26, s: 12, n: 64 };
    const driftX = prefersReduced ? 0 : Math.sin(t * 0.00012) * (W * 0.008);
    const proj = this.makeProj(bounds, W, H, driftX + W * 0.04, -H * 0.05);

    c.strokeStyle = 'rgba(148,163,184,0.065)';
    c.lineWidth = Math.max(1, s);
    for (let lng = -140; lng <= 40; lng += 15) {
      c.beginPath();
      for (let lat = 10; lat <= 70; lat += 6) {
        const [x, y] = proj(lng, lat);
        if (lat === 10) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
    }
    for (let lat = 15; lat <= 65; lat += 15) {
      c.beginPath();
      for (let lng = -145; lng <= 35; lng += 10) {
        const [x, y] = proj(lng, lat);
        if (lng === -145) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
    }

    const shapes = [NA_COAST, VANCOUVER_ISL, NEWFOUNDLAND, CUBA, GREENLAND, ICELAND, UK, EUROPE, AFRICA];
    shapes.forEach((poly) => {
      this.drawPoly(c, poly, proj);
      c.fillStyle = '#0A152B';
      c.fill();
      c.strokeStyle = era === '1998' ? 'rgba(247,185,85,0.42)' : era === 'forecast' ? 'rgba(34,211,238,0.36)' : 'rgba(90,180,255,0.26)';
      c.lineWidth = Math.max(1, 1.2 * s);
      c.stroke();
    });
    GREAT_LAKES.forEach((lake) => {
      this.drawPoly(c, lake, proj);
      c.fillStyle = '#061024';
      c.fill();
    });

    const termLng = -62 - (era === 'forecast' ? 14 : era === '1998' ? -12 : 0) - (prefersReduced ? 0 : Math.sin(t * 0.00008) * 1.4);
    const termPts: CoordPair[] = [];
    for (let lat = 8; lat <= 72; lat += 2) {
      termPts.push(proj(termLng - (lat - 35) * 0.45, lat));
    }
    const midX = termPts[Math.floor(termPts.length / 2)][0];
    c.save();
    c.beginPath();
    c.moveTo(0, H);
    c.lineTo(0, 0);
    c.lineTo(termPts[termPts.length - 1][0], 0);
    for (let i = termPts.length - 1; i >= 0; i--) {
      c.lineTo(termPts[i][0], termPts[i][1]);
    }
    c.lineTo(termPts[0][0], H);
    c.closePath();
    const tCol = era === 'forecast' ? '34,211,238' : '247,185,85';
    const sg = c.createLinearGradient(midX - W * 0.26, 0, midX + W * 0.04, 0);
    sg.addColorStop(0, 'transparent');
    sg.addColorStop(0.70, `rgba(${tCol},0.09)`);
    sg.addColorStop(1, `rgba(${tCol},0.26)`);
    c.fillStyle = sg;
    c.fill();

    c.beginPath();
    termPts.forEach(([x, y], i) => (i === 0 ? c.moveTo(x, y) : c.lineTo(x, y)));
    if (era !== 'live') c.setLineDash([7 * s, 5 * s]);
    c.strokeStyle = `rgba(${tCol},0.82)`;
    c.lineWidth = Math.max(1.6, 2.2 * s);
    c.shadowColor = `rgba(${tCol},0.85)`;
    c.shadowBlur = 14;
    c.stroke();
    c.restore();

    const spotIdx = Math.floor((t * 0.00022) % CITIES.length);
    CITIES.forEach((city, idx) => {
      const [x, y] = proj(city.lng, city.lat);
      const isSpot = idx === spotIdx;
      const val = era === 'forecast' ? city.fc : era === '1998' ? city.h98 : city.live;
      const accent = era === '1998' ? '#F7B955' : era === 'forecast' ? '#22D3EE' : isSpot ? '#F7B955' : '#5AB4FF';
      const r = (isSpot ? 18 : 11) * s;
      const glow = c.createRadialGradient(x, y, 0, x, y, r);
      glow.addColorStop(0, accent);
      glow.addColorStop(1, 'transparent');
      c.fillStyle = glow;
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = '#F0F6FC';
      c.beginPath();
      c.arc(x, y, (isSpot ? 3.8 : 2.8) * s, 0, Math.PI * 2);
      c.fill();

      if (W > 460) {
        const ox = city.ox < -100 ? 14 : city.ox;
        const lx = Math.max(16 * s, Math.min(W - 140 * s, x + ox * s));
        const ly = Math.max(24 * s, Math.min(H - 24 * s, y + city.oy * s));
        c.font = `600 ${Math.max(12, Math.round(21 * s))}px -apple-system, sans-serif`;
        c.fillStyle = isSpot ? accent : '#F0F6FC';
        c.textAlign = 'left';
        c.textBaseline = 'middle';
        c.fillText(`${val}°`, lx, ly);
        const tw = c.measureText(`${val}°`).width;
        c.font = `500 ${Math.max(11, Math.round(13 * s))}px -apple-system, sans-serif`;
        c.fillStyle = '#DCE8F7';
        c.fillText(city.name, lx + tw + 6 * s, ly - 5 * s);
        c.font = `500 ${Math.max(10, Math.round(11 * s))}px "SF Mono", monospace`;
        c.fillStyle = '#8FA5C4';
        c.fillText(city.time, lx + tw + 6 * s, ly + 9 * s);
      }
    });
  }

  drawOledStage(
    c: CanvasRenderingContext2D,
    W: number,
    H: number,
    t: number,
    mode: OledChapterId,
    circKey: CircadianKey,
    prefersReduced: boolean,
  ): void {
    const pal = CIRCADIAN_PALETTES[circKey];
    const s = W / 1280;
    const g = pal.gain;
    c.fillStyle = '#000000';
    c.fillRect(0, 0, W, H);

    if (mode === 'atlas') {
      this.drawAtlasOled(c, W, H, t, circKey, pal, prefersReduced);
      return;
    }

    if (mode === 'morning') {
      this.drawMorningOled(c, W, H, t, pal, prefersReduced);
      return;
    }

    if (mode === 'horizon') {
      this.drawHorizonOled(c, W, H, t, circKey, pal, prefersReduced);
      return;
    }

    if (mode === 'ledger') {
      this.drawLedgerOled(c, W, H, t, pal, prefersReduced);
      return;
    }

    if (mode === 'christmas') {
      this.drawChristmasOled(c, W, H, t, circKey, pal, prefersReduced);
      return;
    }

    // Broadsheet (Remembrance Day)
    const mX = W * 0.068;
    const mTop = H * 0.095;
    const mBot = H * 0.90;
    c.strokeStyle = `rgba(216,207,192,${(0.30 * g).toFixed(3)})`;
    c.lineWidth = Math.max(1, 1.3 * s);
    c.beginPath(); c.moveTo(mX, mTop); c.lineTo(W - mX, mTop); c.stroke();
    c.beginPath(); c.moveTo(mX, mTop + 4 * s); c.lineTo(W - mX, mTop + 4 * s); c.stroke();
    c.beginPath(); c.moveTo(mX, H * 0.27); c.lineTo(W - mX, H * 0.27); c.stroke();
    c.beginPath(); c.moveTo(W * 0.48, H * 0.64); c.lineTo(W * 0.48, H * 0.85); c.stroke();
    c.beginPath(); c.moveTo(mX, mBot); c.lineTo(W - mX, mBot); c.stroke();

    const px = W * 0.81;
    const py = H * 0.47;
    const glow = c.createRadialGradient(px, py, 2 * s, px, py, 86 * s);
    glow.addColorStop(0, `rgba(185,28,28,${(0.28 * g).toFixed(3)})`);
    glow.addColorStop(1, 'transparent');
    c.fillStyle = glow;
    c.beginPath(); c.arc(px, py, 86 * s, 0, Math.PI * 2); c.fill();
    c.strokeStyle = `rgba(110,124,106,${(0.45 * g).toFixed(3)})`;
    c.lineWidth = 2.2 * s;
    c.beginPath();
    c.moveTo(px, py + 12 * s);
    c.quadraticCurveTo(px - 8 * s, py + 58 * s, px + 4 * s, py + 108 * s);
    c.stroke();

    const petals: [number, number, number][] = [[-18, -14, 0.3], [18, -12, -0.3], [-17, 15, -0.25], [17, 14, 0.25]];
    petals.forEach(([dx, dy, rot], idx) => {
      c.save();
      c.translate(px + dx * s, py + dy * s);
      c.rotate(rot);
      const pg = c.createRadialGradient(-4 * s, -4 * s, 2 * s, 0, 0, 29 * s);
      pg.addColorStop(0, idx % 2 === 0 ? '#E02424' : '#C81E1E');
      pg.addColorStop(1, '#6E1313');
      c.fillStyle = pg;
      c.beginPath();
      c.ellipse(0, 0, 26 * s, 22 * s, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    });
    c.fillStyle = '#09090B';
    c.beginPath(); c.arc(px, py, 9.5 * s, 0, Math.PI * 2); c.fill();
    c.strokeStyle = `rgba(216,207,192,${(0.48 * g).toFixed(3)})`;
    c.setLineDash([2 * s, 3 * s]);
    c.beginPath(); c.arc(px, py, 13.5 * s, 0, Math.PI * 2); c.stroke();
    c.setLineDash([]);
  }

  drawPortraitCanvas(
    c: CanvasRenderingContext2D,
    W: number,
    H: number,
    t: number,
    circKey: CircadianKey,
    prefersReduced: boolean,
  ): void {
    const pal = CIRCADIAN_PALETTES[circKey];
    const g = pal.gain;
    const cacheKey = `portrait:${W}x${H}:${circKey}`;
    if (typeof document !== 'undefined') {
      if (!this.portraitCacheCanvas) {
        this.portraitCacheCanvas = document.createElement('canvas');
      }
      if (this.portraitCacheKey !== cacheKey) {
        this.portraitCacheCanvas.width = W;
        this.portraitCacheCanvas.height = H;
        const pc = this.portraitCacheCanvas.getContext('2d');
        if (pc) {
          pc.fillStyle = '#000000';
          pc.fillRect(0, 0, W, H);
          this.drawRainierPeak(pc, W, H, W * 0.50, H * 0.72, W * 0.96, H * 0.98, g);
        }
        this.portraitCacheKey = cacheKey;
      }
      c.drawImage(this.portraitCacheCanvas, 0, 0);
    } else {
      c.fillStyle = '#000000';
      c.fillRect(0, 0, W, H);
      this.drawRainierPeak(c, W, H, W * 0.50, H * 0.72, W * 0.96, H * 0.98, g);
    }

    const hy = H * 0.56;
    const glowB = c.createRadialGradient(W * 0.28, hy + 8, 2, W * 0.28, hy + 8, W * 0.42);
    glowB.addColorStop(0, `rgba(68,140,255,${(0.22 * g).toFixed(3)})`);
    glowB.addColorStop(1, 'transparent');
    c.fillStyle = glowB;
    c.fillRect(0, hy - H * 0.2, W, H * 0.4);

    const glowA = c.createRadialGradient(W * 0.72, hy - 8, 2, W * 0.72, hy - 8, W * 0.42);
    glowA.addColorStop(0, `rgba(242,174,88,${(0.24 * g).toFixed(3)})`);
    glowA.addColorStop(1, 'transparent');
    c.fillStyle = glowA;
    c.fillRect(0, hy - H * 0.2, W, H * 0.4);

    const grad = c.createLinearGradient(0, hy, W, hy);
    grad.addColorStop(0, `rgba(52,120,235,${(0.35 * g).toFixed(3)})`);
    grad.addColorStop(0.25, `rgba(96,178,255,${(0.95 * g).toFixed(3)})`);
    grad.addColorStop(0.56, `rgba(220,236,255,${(0.98 * g).toFixed(3)})`);
    grad.addColorStop(0.76, `rgba(248,188,104,${(0.95 * g).toFixed(3)})`);
    grad.addColorStop(1, `rgba(180,108,42,${(0.25 * g).toFixed(3)})`);
    c.save();
    c.beginPath();
    const phase = prefersReduced ? 0 : t * 0.0005;
    for (let x = 0; x <= W; x += 4) {
      const u = x / W;
      const y = hy + Math.sin(u * Math.PI * 2 + phase * 0.5) * (H * 0.036) - Math.cos(u * Math.PI * 1.4) * (H * 0.018);
      if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.strokeStyle = grad;
    c.lineWidth = Math.max(2, W * 0.006);
    c.shadowColor = `rgba(160,206,255,${(0.8 * g).toFixed(3)})`;
    c.shadowBlur = 16;
    c.stroke();
    c.restore();
  }

  drawProofChart(pc: HTMLCanvasElement, selectedYear: number): string {
    const pctx = pc.getContext('2d');
    if (!pctx) {
      return '';
    }
    const W = pc.width;
    const H = pc.height;
    pctx.clearRect(0, 0, W, H);
    const pad = 28;
    const bw = (W - pad * 2) / LEDGER_80.length;
    let selected = LEDGER_80[0];
    LEDGER_80.forEach((row, i) => {
      const x = pad + i * bw;
      const norm = (row.val + 16) / 22;
      const bh = Math.max(12, norm * (H - 44));
      const isSel = row.year === selectedYear;
      if (isSel) {
        selected = row;
      }
      pctx.fillStyle = isSel ? '#FDE047' : row.special === 'ghost' ? '#FFFFFF' : norm > 0.62 ? '#D98A4E' : '#3B82F6';
      pctx.globalAlpha = isSel ? 1 : 0.65;
      pctx.fillRect(x, H - 22 - bh, Math.max(2, bw - 2), bh);
    });
    pctx.globalAlpha = 1;
    const note =
      selected.year === 1998
        ? ' · 85 mm Freezing Rain (Grand Verglas)'
        : selected.year === 2026
          ? ' · Today (78th Percentile)'
          : ' · Verified Station Record';
    return `${selected.year} · ${selected.val}°C${note}`;
  }

  sampleOledMetrics(
    src: HTMLCanvasElement | null,
    wearCanvas: HTMLCanvasElement | null,
    circKey: CircadianKey,
    inEclipse: boolean,
    wearEqOn: boolean,
  ): OledSampleMetrics {
    if (inEclipse) {
      return { pureBlackPct: '100.0%', aplPct: '0.0%', nitsLabel: '0 nits (Resetting)' };
    }
    if (!src || src.width < 10 || typeof document === 'undefined') {
      return { pureBlackPct: '72.4%', aplPct: '6.2%', nitsLabel: CIRCADIAN_PALETTES[circKey].nits };
    }
    if (!this.sampleCanvas) {
      this.sampleCanvas = document.createElement('canvas');
      this.sampleCanvas.width = 64;
      this.sampleCanvas.height = 36;
    }
    const sctx = this.sampleCanvas.getContext('2d', { willReadFrequently: true });
    if (!sctx) {
      return { pureBlackPct: '72.4%', aplPct: '6.2%', nitsLabel: CIRCADIAN_PALETTES[circKey].nits };
    }
    sctx.drawImage(src, 0, 0, 64, 36);
    const data = sctx.getImageData(0, 0, 64, 36).data;
    let black = 0;
    let lumSum = 0;
    const total = 64 * 36;
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      if (r + g + b <= 10) black++;
      lumSum += (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    }

    if (wearEqOn && wearCanvas) {
      const wctx = wearCanvas.getContext('2d');
      if (wctx) {
        wctx.clearRect(0, 0, wearCanvas.width, wearCanvas.height);
        const cw = wearCanvas.width / 32;
        const ch = wearCanvas.height / 18;
        for (let gy = 0; gy < 18; gy++) {
          for (let gx = 0; gx < 32; gx++) {
            const idx = (gy * 2 * 64 + gx * 2) * 4;
            const lum = (data[idx] + data[idx + 1] + data[idx + 2]) / 765;
            wctx.fillStyle = lum > 0.12 ? `rgba(245,158,11,${(0.14 + lum * 0.35).toFixed(3)})` : 'rgba(16,185,129,0.06)';
            wctx.fillRect(gx * cw + 1, gy * ch + 1, cw - 2, ch - 2);
          }
        }
      }
    }

    return {
      pureBlackPct: `${((black / total) * 100).toFixed(1)}%`,
      aplPct: `${((lumSum / total) * 100).toFixed(1)}%`,
      nitsLabel: CIRCADIAN_PALETTES[circKey].nits,
    };
  }

  private hash1D(n: number): number {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  private mercatorYDeg(lat: number): number {
    const rad = (Math.max(-82, Math.min(82, lat)) * Math.PI) / 180;
    return Math.log(Math.tan(Math.PI / 4 + rad / 2)) * (180 / Math.PI);
  }

  private makeProj(bounds: { w: number; e: number; s: number; n: number }, W: number, H: number, dx = 0, dy = 0): Projector {
    const yMin = this.mercatorYDeg(bounds.s);
    const yMax = this.mercatorYDeg(bounds.n);
    const scale = Math.min((W * 0.88) / (bounds.e - bounds.w), (H * 0.82) / (yMax - yMin));
    const cx = (bounds.w + bounds.e) / 2;
    const cy = (yMin + yMax) / 2;
    return (lng, lat) => [W / 2 + (lng - cx) * scale + dx, H / 2 - (this.mercatorYDeg(lat) - cy) * scale + dy];
  }

  private makeAtlasProj(W: number): Projector {
    const lngW = -168;
    const lngSpan = 108;
    const scale = W / lngSpan;
    const yTop = 73.5;
    return (lng, lat) => [(lng - lngW) * scale, (yTop - this.mercatorYDeg(lat)) * scale];
  }

  private drawPoly(c: CanvasRenderingContext2D, pts: CoordPair[], proj: Projector): void {
    c.beginPath();
    pts.forEach(([lng, lat], i) => {
      const [x, y] = proj(lng, lat);
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    });
    c.closePath();
  }

  private drawFractalRidge(
    c: CanvasRenderingContext2D,
    W: number,
    H: number,
    baseY: number,
    anchorPts: CoordPair[],
    fill: string,
    rough: number,
    seed: number,
    rimColor?: string,
  ): void {
    const samples = 140;
    const pts: CoordPair[] = [];
    for (let i = 0; i <= samples; i++) {
      const u = i / samples;
      let seg = 0;
      while (seg < anchorPts.length - 2 && anchorPts[seg + 1][0] < u) seg++;
      const [x0, y0] = anchorPts[seg];
      const [x1, y1] = anchorPts[seg + 1];
      const f = Math.max(0, Math.min(1, (u - x0) / Math.max(0.0001, x1 - x0)));
      const yNorm = y0 + (y1 - y0) * f;
      const crag =
        (this.hash1D(i * 1.13 + seed * 19) - 0.5) * rough +
        (Math.sin(u * 42 + seed * 5.2) * 0.45 + Math.cos(u * 97 + seed * 11.4) * 0.25) * rough * 0.55;
      pts.push([u * W, baseY + (yNorm + crag) * H]);
    }
    c.save();
    c.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? c.moveTo(x, y) : c.lineTo(x, y)));
    c.lineTo(W + 4, H + 4);
    c.lineTo(-4, H + 4);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (rimColor) {
      c.beginPath();
      pts.forEach(([x, y], i) => (i === 0 ? c.moveTo(x, y) : c.lineTo(x, y)));
      c.strokeStyle = rimColor;
      c.lineWidth = Math.max(1.1, W / 960);
      c.stroke();
    }
    c.restore();
  }

  private drawSpruceTree(c: CanvasRenderingContext2D, x: number, baseY: number, h: number, fill: string): void {
    const tiers = 5;
    c.fillStyle = fill;
    c.beginPath();
    c.moveTo(x, baseY - h);
    c.lineTo(x - h * 0.08, baseY - h * 0.78);
    c.lineTo(x + h * 0.08, baseY - h * 0.78);
    c.closePath();
    c.fill();
    for (let t = 0; t < tiers; t++) {
      const f0 = t / tiers;
      const f1 = (t + 1) / tiers;
      const topY = baseY - h * (0.86 - f0 * 0.66);
      const botY = baseY - h * (0.64 - f1 * 0.62);
      const halfW = h * (0.09 + f1 * 0.22);
      c.beginPath();
      c.moveTo(x, topY);
      c.lineTo(x - halfW, botY);
      c.lineTo(x - halfW * 0.25, botY - h * 0.025);
      c.lineTo(x + halfW * 0.25, botY - h * 0.025);
      c.lineTo(x + halfW, botY);
      c.closePath();
      c.fill();
    }
  }

  private drawRainierPeak(c: CanvasRenderingContext2D, W: number, H: number, cx: number, peakY: number, baseW: number, baseY: number, g: number): void {
    const leftX = cx - baseW * 0.54;
    const rightX = cx + baseW * 0.56;
    const profile: CoordPair[] = [
      [leftX, baseY],
      [cx - baseW * 0.34, baseY - (baseY - peakY) * 0.32],
      [cx - baseW * 0.20, baseY - (baseY - peakY) * 0.62],
      [cx - baseW * 0.11, peakY + (baseY - peakY) * 0.14],
      [cx - baseW * 0.04, peakY + (baseY - peakY) * 0.03],
      [cx + baseW * 0.02, peakY],
      [cx + baseW * 0.08, peakY + (baseY - peakY) * 0.09],
      [cx + baseW * 0.18, baseY - (baseY - peakY) * 0.60],
      [cx + baseW * 0.34, baseY - (baseY - peakY) * 0.30],
      [rightX, baseY],
    ];
    const halo = c.createRadialGradient(cx, peakY + (baseY - peakY) * 0.4, baseW * 0.05, cx, baseY, baseW * 0.72);
    halo.addColorStop(0, `rgba(110,136,174,${(0.16 * g).toFixed(3)})`);
    halo.addColorStop(0.55, `rgba(42,56,78,${(0.08 * g).toFixed(3)})`);
    halo.addColorStop(1, 'transparent');
    c.fillStyle = halo;
    c.fillRect(cx - baseW, peakY - 40, baseW * 2, baseY - peakY + 60);

    c.save();
    c.beginPath();
    profile.forEach(([x, y], i) => (i === 0 ? c.moveTo(x, y) : c.lineTo(x, y)));
    c.closePath();
    const bodyGrad = c.createLinearGradient(cx, peakY, cx, baseY);
    bodyGrad.addColorStop(0, `rgba(46,56,72,${(0.92 * g).toFixed(3)})`);
    bodyGrad.addColorStop(0.45, `rgba(14,18,26,${(0.96 * g).toFixed(3)})`);
    bodyGrad.addColorStop(1, '#000000');
    c.fillStyle = bodyGrad;
    c.fill();
    c.clip();

    const ribs: CoordPair[][] = [
      [[0.02, 0.01], [-0.04, 0.14], [-0.12, 0.36], [-0.18, 0.56]],
      [[0.02, 0.01], [0.05, 0.18], [0.11, 0.42], [0.20, 0.62]],
      [[-0.04, 0.04], [-0.08, 0.22], [-0.02, 0.46]],
      [[0.07, 0.10], [0.14, 0.28], [0.26, 0.52]],
    ];
    ribs.forEach((rib, idx) => {
      c.beginPath();
      rib.forEach(([rx, ry], i) => {
        const px = cx + rx * baseW;
        const py = peakY + ry * (baseY - peakY);
        if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
      });
      c.strokeStyle = `rgba(195,212,235,${((idx < 2 ? 0.34 : 0.18) * g).toFixed(3)})`;
      c.lineWidth = Math.max(1, baseW * 0.0045);
      c.stroke();
    });
    c.fillStyle = `rgba(182,202,228,${(0.14 * g).toFixed(3)})`;
    c.beginPath();
    c.moveTo(cx + baseW * 0.02, peakY);
    c.lineTo(cx - baseW * 0.09, peakY + (baseY - peakY) * 0.28);
    c.lineTo(cx - baseW * 0.01, peakY + (baseY - peakY) * 0.22);
    c.lineTo(cx + baseW * 0.10, peakY + (baseY - peakY) * 0.34);
    c.closePath();
    c.fill();

    const baseFade = c.createLinearGradient(0, peakY + (baseY - peakY) * 0.52, 0, baseY);
    baseFade.addColorStop(0, 'transparent');
    baseFade.addColorStop(1, '#000000');
    c.fillStyle = baseFade;
    c.fillRect(leftX - 10, peakY, baseW * 1.3, baseY - peakY + 10);
    c.restore();
  }

  private drawWithStaticCache(
    c: CanvasRenderingContext2D,
    cacheKey: string,
    W: number,
    H: number,
    builder: (ctx: CanvasRenderingContext2D) => void,
  ): void {
    if (typeof document === 'undefined') {
      builder(c);
      return;
    }
    if (!this.staticCacheCanvas) {
      this.staticCacheCanvas = document.createElement('canvas');
    }
    if (this.staticCacheKey !== cacheKey) {
      this.staticCacheCanvas.width = W;
      this.staticCacheCanvas.height = H;
      const sc = this.staticCacheCanvas.getContext('2d');
      if (sc) {
        builder(sc);
      }
      this.staticCacheKey = cacheKey;
    }
    c.drawImage(this.staticCacheCanvas, 0, 0);
  }

  private buildAtlasOledBackdrop(c: CanvasRenderingContext2D, W: number, H: number, pal: CircadianPalette): void {
    const s = W / 1280;
    const g = pal.gain;
    const proj = this.makeAtlasProj(W);
    c.fillStyle = '#000000';
    c.fillRect(0, 0, W, H);

    c.save();
    c.beginPath();
    [NA_COAST, VANCOUVER_ISL, NEWFOUNDLAND, CUBA].forEach((poly) => {
      poly.forEach(([lng, lat], i) => {
        const [x, y] = proj(lng, lat);
        if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
      });
      c.closePath();
    });

    const landGrad = c.createLinearGradient(W * 0.35, 0, W, H * 0.6);
    landGrad.addColorStop(0, `rgba(26,31,40,${(0.98 * g + 0.02).toFixed(3)})`);
    landGrad.addColorStop(0.55, `rgba(17,22,31,${(0.98 * g + 0.02).toFixed(3)})`);
    landGrad.addColorStop(1, `rgba(12,16,24,${(0.98 * g + 0.02).toFixed(3)})`);
    c.fillStyle = landGrad;
    c.fill();
    c.clip();

    c.strokeStyle = `rgba(180,196,220,${(0.042 * g).toFixed(3)})`;
    c.lineWidth = Math.max(0.75, 0.9 * s);
    const [b0x, b0y] = proj(-123, 49);
    const [b1x, b1y] = proj(-95, 49);
    c.beginPath(); c.moveTo(b0x, b0y); c.lineTo(b1x, b1y); c.stroke();
    for (const lat of [32, 37, 41, 45]) {
      const [x0, y0] = proj(-124, lat);
      const [x1, y1] = proj(-72, lat);
      c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    }
    for (const lng of [-117, -111, -104, -96, -90, -84]) {
      const [x0, y0] = proj(lng, 49);
      const [x1, y1] = proj(lng, 29);
      c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke();
    }

    const mountainSpines: CoordPair[][] = [
      [[-134, 59], [-126, 54], [-119, 49], [-114, 45], [-110, 41], [-107, 37], [-106, 33], [-104, 28], [-100, 22], [-97, 18]],
      [[-123, 48], [-122, 44], [-121, 40], [-119, 37], [-117, 34]],
      [[-84, 35], [-81, 38], [-78, 41], [-74, 44], [-70, 46]],
    ];
    mountainSpines.forEach((spine, sIdx) => {
      for (let k = 0; k < spine.length - 1; k++) {
        const [lngA, latA] = spine[k];
        const [lngB, latB] = spine[k + 1];
        for (let sub = 0; sub < 8; sub++) {
          const f = sub / 8;
          const lng = lngA + (lngB - lngA) * f + (this.hash1D(k * 31 + sub + sIdx * 97) - 0.5) * 4.5;
          const lat = latA + (latB - latA) * f + (this.hash1D(k * 17 + sub * 7 + sIdx * 43) - 0.5) * 2.4;
          const [rx, ry] = proj(lng, lat);
          const rad = (14 + this.hash1D(k * 13 + sub * 11) * 24) * s;
          const rg = c.createRadialGradient(rx - rad * 0.25, ry - rad * 0.2, 0, rx, ry, rad);
          rg.addColorStop(0, `rgba(255,255,255,${((sIdx === 0 ? 0.065 : 0.04) * g).toFixed(3)})`);
          rg.addColorStop(0.55, `rgba(0,0,0,${(0.14 * g).toFixed(3)})`);
          rg.addColorStop(1, 'transparent');
          c.fillStyle = rg;
          c.beginPath(); c.arc(rx, ry, rad, 0, Math.PI * 2); c.fill();
        }
      }
    });

    const termCoords = (
      [[-137, 63], [-128, 56], [-120, 49], [-113, 42], [-107, 35], [-102, 28], [-98, 21], [-95, 14]] as CoordPair[]
    ).map(([lng, lat]) => proj(lng, lat));

    const steps = 16;
    c.lineCap = 'round';
    c.lineJoin = 'round';
    for (let k = 0; k < steps; k++) {
      const f = k / (steps - 1);
      const width = (240 - f * 222) * s;
      const r = Math.round(168 + f * 84);
      const gr = Math.round(108 + f * 96);
      const b = Math.round(52 + f * 86);
      const alpha = (0.022 + Math.pow(f, 1.35) * 0.052) * g;
      c.beginPath();
      termCoords.forEach(([x, y], i) => {
        if (i === 0) c.moveTo(x, y);
        else {
          const [px, py] = termCoords[i - 1];
          c.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2);
        }
      });
      c.lineTo(termCoords[termCoords.length - 1][0], termCoords[termCoords.length - 1][1]);
      c.strokeStyle = `rgba(${r},${gr},${b},${alpha.toFixed(4)})`;
      c.lineWidth = Math.max(2, width);
      c.stroke();
    }

    for (let i = 0; i < 65; i++) {
      const f = i / 65;
      const idx = Math.min(termCoords.length - 2, Math.floor(f * (termCoords.length - 1)));
      const lf = f * (termCoords.length - 1) - idx;
      const bx = termCoords[idx][0] + (termCoords[idx + 1][0] - termCoords[idx][0]) * lf;
      const by = termCoords[idx][1] + (termCoords[idx + 1][1] - termCoords[idx][1]) * lf;
      const ox = (this.hash1D(i * 7.3) - 0.5) * 84 * s;
      const oy = (this.hash1D(i * 11.9) - 0.5) * 32 * s;
      c.strokeStyle = `rgba(255,214,154,${(0.10 * g).toFixed(3)})`;
      c.lineWidth = Math.max(0.8, 1.1 * s);
      c.beginPath();
      c.moveTo(bx + ox - 8 * s, by + oy + 5 * s);
      c.quadraticCurveTo(bx + ox, by + oy - 4 * s, bx + ox + 10 * s, by + oy + 3 * s);
      c.stroke();
    }
    c.restore();

    GREAT_LAKES.forEach((lake) => {
      this.drawPoly(c, lake, proj);
      c.fillStyle = '#000000';
      c.fill();
    });

    [NA_COAST, VANCOUVER_ISL, NEWFOUNDLAND, CUBA].forEach((poly) => {
      this.drawPoly(c, poly, proj);
      c.strokeStyle = `rgba(140,162,194,${(0.11 * g).toFixed(3)})`;
      c.lineWidth = Math.max(0.8, 1.0 * s);
      c.stroke();
    });
  }

  private drawAtlasOled(
    c: CanvasRenderingContext2D,
    W: number,
    H: number,
    t: number,
    circKey: CircadianKey,
    pal: CircadianPalette,
    prefersReduced: boolean,
  ): void {
    const s = W / 1280;
    const g = pal.gain;
    this.drawWithStaticCache(c, `atlas:${W}x${H}:${circKey}`, W, H, (sc) => this.buildAtlasOledBackdrop(sc, W, H, pal));

    const eyeX = W * 0.23;
    const eyeY = H * 0.25;
    const drift = prefersReduced ? 0 : t * 0.00022;
    c.save();
    c.lineCap = 'round';
    for (let ring = 0; ring < 13; ring++) {
      const rx = (28 + ring * 26) * s;
      const ry = (18 + ring * 18) * s;
      const aBase = (0.09 + (1 - ring / 14) * 0.16) * g;
      c.strokeStyle = `rgba(74,98,176,${aBase.toFixed(3)})`;
      c.lineWidth = Math.max(0.8, 1.15 * s);
      c.beginPath();
      const steps = 44;
      for (let k = 0; k <= steps; k++) {
        const ang = -0.85 + (k / steps) * (Math.PI * 1.48);
        const wobble = Math.sin(ang * 2.2 + ring * 0.45 + drift) * 14 * s;
        const x = eyeX + Math.cos(ang) * (rx + wobble) - ring * 5 * s;
        const y = eyeY + Math.sin(ang) * (ry + wobble * 0.5) + Math.cos(ang + 0.6) * 12 * s;
        if (k === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke();
    }
    for (let i = 0; i < 5; i++) {
      const y0 = H * (0.44 + i * 0.036);
      c.strokeStyle = `rgba(74,98,176,${((0.12 + i * 0.02) * g).toFixed(3)})`;
      c.lineWidth = Math.max(0.8, 1.0 * s);
      c.beginPath();
      c.moveTo(W * 0.87, y0 + 26 * s);
      c.quadraticCurveTo(W * 0.94, y0 + Math.sin(drift + i) * 6 * s, W * 1.02, y0 - 18 * s);
      c.stroke();
    }
    c.restore();

    const proj = this.makeAtlasProj(W);
    CITIES.slice(0, 6).forEach((city, idx) => {
      const [x, y] = proj(city.lng, city.lat);
      const pulse = prefersReduced ? 1 : 0.9 + Math.sin(t * 0.0014 + idx * 1.3) * 0.1;

      const halo = c.createRadialGradient(x, y, 0, x, y, 13 * s * pulse);
      halo.addColorStop(0, `rgba(255,250,242,${(0.75 * g).toFixed(3)})`);
      halo.addColorStop(0.35, `rgba(232,208,176,${(0.24 * g).toFixed(3)})`);
      halo.addColorStop(1, 'transparent');
      c.fillStyle = halo;
      c.beginPath(); c.arc(x, y, 13 * s * pulse, 0, Math.PI * 2); c.fill();

      c.fillStyle = `rgba(255,252,246,${(0.96 * g).toFixed(3)})`;
      c.beginPath(); c.arc(x, y, 2.3 * s, 0, Math.PI * 2); c.fill();

      if (W > 420) {
        const tx = x + city.dx * s;
        const ty = y + city.dy * s;
        c.textAlign = city.align;
        c.textBaseline = 'middle';
        c.font = `400 ${Math.max(11, Math.round(15 * s))}px -apple-system, BlinkMacSystemFont, sans-serif`;
        c.fillStyle = `rgba(232,236,242,${(0.92 * g).toFixed(3)})`;
        c.fillText(city.name, tx, ty - 7 * s);
        c.font = `300 ${Math.max(10, Math.round(14 * s))}px -apple-system, BlinkMacSystemFont, sans-serif`;
        c.fillStyle = `rgba(156,168,186,${(0.84 * g).toFixed(3)})`;
        c.fillText(city.oledTemp, tx, ty + 11 * s);
      }
    });
  }

  private drawMorningOled(c: CanvasRenderingContext2D, W: number, H: number, t: number, pal: CircadianPalette, prefersReduced: boolean): void {
    const s = W / 1280;
    const g = pal.gain;
    const hy = H * 0.56;
    this.drawRainierPeak(c, W, H, W * 0.62, H * 0.60, W * 0.44, H * 0.90, g * 0.85);

    const dawnL = c.createRadialGradient(W * 0.28, hy, W * 0.01, W * 0.28, hy, W * 0.36);
    dawnL.addColorStop(0, `rgba(74,142,240,${(0.16 * g).toFixed(3)})`);
    dawnL.addColorStop(1, 'transparent');
    c.fillStyle = dawnL; c.fillRect(0, 0, W, H);

    const dawnR = c.createRadialGradient(W * 0.72, hy - H * 0.04, W * 0.01, W * 0.72, hy - H * 0.04, W * 0.34);
    dawnR.addColorStop(0, `rgba(232,162,78,${(0.20 * g).toFixed(3)})`);
    dawnR.addColorStop(1, 'transparent');
    c.fillStyle = dawnR; c.fillRect(0, 0, W, H);

    const x0 = W * 0.075;
    const x1 = W * 0.925;
    const hrs: { h: string; t: number; mark?: string }[] = [
      { h: '07h', t: 8 }, { h: '09h', t: 9 }, { h: '11h', t: 10 }, { h: '13h', t: 11 },
      { h: '14h', t: 11, mark: 'RAIN 2 PM' }, { h: '16h', t: 9, mark: 'SUNSET 16:18' }, { h: '18h', t: 8 }, { h: '20h', t: 7 },
    ];
    const pts = hrs.map((d, i) => ({
      x: x0 + ((x1 - x0) * i) / (hrs.length - 1),
      y: hy - H * 0.02 - ((d.t - 6.5) / 5.5) * (H * 0.14) + (prefersReduced ? 0 : Math.sin(t * 0.0009 + i * 0.55) * 1.6),
      ...d,
    }));

    c.strokeStyle = `rgba(216,226,240,${(0.10 * g).toFixed(3)})`;
    c.lineWidth = Math.max(0.8, s);
    c.beginPath(); c.moveTo(x0, hy + H * 0.02); c.lineTo(x1, hy + H * 0.02); c.stroke();

    const lg = c.createLinearGradient(x0, 0, x1, 0);
    lg.addColorStop(0, `rgba(66,138,245,${(0.88 * g).toFixed(3)})`);
    lg.addColorStop(0.48, `rgba(164,206,255,${(0.95 * g).toFixed(3)})`);
    lg.addColorStop(0.76, `rgba(242,180,96,${(0.96 * g).toFixed(3)})`);
    lg.addColorStop(1, `rgba(186,118,52,${(0.55 * g).toFixed(3)})`);

    c.save();
    c.beginPath();
    pts.forEach((p, i) => {
      if (i === 0) c.moveTo(p.x, p.y);
      else {
        const pr = pts[i - 1];
        c.quadraticCurveTo(pr.x, pr.y, (pr.x + p.x) / 2, (pr.y + p.y) / 2);
      }
    });
    c.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
    c.strokeStyle = lg;
    c.lineWidth = Math.max(2.2, 3.2 * s);
    c.shadowColor = `rgba(164,206,255,${(0.65 * g).toFixed(3)})`;
    c.shadowBlur = 18 * s;
    c.stroke();
    c.restore();

    pts.forEach((p) => {
      c.fillStyle = p.mark ? pal.amber : '#E8F1FC';
      c.beginPath(); c.arc(p.x, p.y, (p.mark ? 3.8 : 2.4) * s, 0, Math.PI * 2); c.fill();
      c.textAlign = 'center';
      c.font = `400 ${Math.max(11, Math.round(15 * s))}px -apple-system, sans-serif`;
      c.fillStyle = pal.text; c.fillText(`${p.t}°`, p.x, p.y - 16 * s);
      c.font = `400 ${Math.max(10, Math.round(11.5 * s))}px "SF Mono", monospace`;
      c.fillStyle = pal.muted; c.fillText(p.h, p.x, hy + H * 0.055);
      if (p.mark) {
        c.font = `500 ${Math.max(9.5, Math.round(10.5 * s))}px "SF Mono", monospace`;
        c.fillStyle = pal.amber; c.fillText(p.mark, p.x, p.y - 34 * s);
      }
    });
  }

  private drawHorizonOled(
    c: CanvasRenderingContext2D,
    W: number,
    H: number,
    t: number,
    circKey: CircadianKey,
    pal: CircadianPalette,
    prefersReduced: boolean,
  ): void {
    const g = pal.gain;
    this.drawWithStaticCache(c, `horizon:${W}x${H}:${circKey}`, W, H, (sc) => {
      const s = W / 1280;
      sc.fillStyle = '#000000';
      sc.fillRect(0, 0, W, H);
      const sky = sc.createLinearGradient(0, H * 0.20, 0, H * 0.72);
      sky.addColorStop(0, '#000000');
      sky.addColorStop(0.32, `rgba(12,15,32,${(0.95 * g).toFixed(3)})`);
      sky.addColorStop(0.68, `rgba(68,36,48,${(0.84 * g).toFixed(3)})`);
      sky.addColorStop(1, `rgba(218,136,64,${(0.70 * g).toFixed(3)})`);
      sc.fillStyle = sky;
      sc.fillRect(0, H * 0.20, W, H * 0.54);

      const sun = sc.createRadialGradient(W * 0.66, H * 0.55, W * 0.01, W * 0.66, H * 0.56, W * 0.34);
      sun.addColorStop(0, `rgba(255,198,118,${(0.64 * g).toFixed(3)})`);
      sun.addColorStop(0.38, `rgba(224,132,68,${(0.28 * g).toFixed(3)})`);
      sun.addColorStop(1, 'transparent');
      sc.fillStyle = sun;
      sc.fillRect(0, H * 0.18, W, H * 0.62);

      sc.save();
      const shadowRay = sc.createLinearGradient(W * 0.76, H * 0.40, W * 0.16, H * 0.72);
      shadowRay.addColorStop(0, `rgba(10,12,24,${(0.55 * g).toFixed(3)})`);
      shadowRay.addColorStop(1, 'transparent');
      sc.fillStyle = shadowRay;
      sc.beginPath();
      sc.moveTo(W * 0.76, H * 0.40);
      sc.lineTo(W * 0.05, H * 0.72);
      sc.lineTo(W * 0.05, H * 0.88);
      sc.lineTo(W * 0.85, H * 0.58);
      sc.closePath();
      sc.fill();
      sc.restore();

      const far: CoordPair[] = [[0, 0.06], [0.20, 0.01], [0.38, -0.04], [0.54, -0.12], [0.68, -0.22], [0.78, -0.28], [0.88, -0.20], [1, -0.14]];
      const mid: CoordPair[] = [[0, 0.10], [0.24, 0.05], [0.46, -0.01], [0.62, -0.15], [0.75, -0.24], [0.86, -0.17], [1, -0.10]];
      const near: CoordPair[] = [[0, 0.15], [0.30, 0.12], [0.48, 0.04], [0.64, -0.13], [0.74, -0.20], [0.84, -0.11], [1, -0.06]];
      this.drawFractalRidge(sc, W, H, H * 0.62, far, `rgba(16,19,34,${(0.92 * g + 0.08).toFixed(3)})`, 0.014, 3);
      this.drawFractalRidge(sc, W, H, H * 0.65, mid, `rgba(8,10,18,${(0.96 * g + 0.04).toFixed(3)})`, 0.018, 9, `rgba(246,174,94,${(0.42 * g).toFixed(3)})`);
      this.drawFractalRidge(sc, W, H, H * 0.69, near, '#000000', 0.016, 17, `rgba(235,148,72,${(0.18 * g).toFixed(3)})`);

      const palms: [number, number, number][] = [[0.07, 0.84, 58], [0.11, 0.86, 46], [0.15, 0.88, 38]];
      palms.forEach(([px, py, ph], idx) => {
        const x = W * px;
        const y = H * py;
        const topY = y - ph * s;
        sc.strokeStyle = '#000000';
        sc.lineWidth = Math.max(1.8, 2.6 * s);
        sc.beginPath(); sc.moveTo(x, y); sc.quadraticCurveTo(x + (idx % 2 ? 4 : -4) * s, y - ph * 0.5 * s, x, topY); sc.stroke();
        for (let f = 0; f < 7; f++) {
          const ang = -Math.PI * 0.92 + (f / 6) * Math.PI * 1.15;
          const fl = (15 + (f % 2) * 5) * s;
          sc.lineWidth = Math.max(1.1, 1.6 * s);
          sc.beginPath();
          sc.moveTo(x, topY);
          sc.quadraticCurveTo(x + Math.cos(ang) * fl * 0.6, topY + Math.sin(ang) * fl * 0.4 - 4 * s, x + Math.cos(ang) * fl, topY + Math.sin(ang) * fl + 6 * s);
          sc.stroke();
        }
      });
    });

    const breath = prefersReduced ? 1 : 0.92 + Math.sin(t * 0.0007) * 0.08;
    const rimGlow = c.createRadialGradient(W * 0.72, H * 0.44, 0, W * 0.72, H * 0.44, W * 0.22);
    rimGlow.addColorStop(0, `rgba(255,186,102,${(0.14 * g * breath).toFixed(3)})`);
    rimGlow.addColorStop(1, 'transparent');
    c.fillStyle = rimGlow;
    c.fillRect(0, 0, W, H * 0.70);
  }

  private drawLedgerOled(c: CanvasRenderingContext2D, W: number, H: number, t: number, pal: CircadianPalette, prefersReduced: boolean): void {
    const s = W / 1280;
    const g = pal.gain;
    const x0 = W * 0.435;
    const x1 = W * 0.93;
    const yTop = H * 0.13;
    const yBot = H * 0.855;
    const plotW = x1 - x0;
    const nReeds = 48;
    const rw = plotW / (nReeds - 1);
    const iceIdx = 28;

    for (let i = 0; i < nReeds; i++) {
      const u = i / (nReeds - 1);
      const rx = x0 + i * rw;
      const is1998 = i === iceIdx;
      const shimmer = prefersReduced ? 1 : 0.94 + Math.sin(t * 0.001 + i * 0.45) * 0.06;

      let rCol: number;
      let gCol: number;
      let bCol: number;
      if (is1998) {
        rCol = 255; gCol = 253; bCol = 248;
      } else if (u < 0.56) {
        const f = u / 0.56;
        rCol = Math.round(48 + f * 72);
        gCol = Math.round(98 + f * 66);
        bCol = Math.round(186 + f * 24);
      } else {
        const f = (u - 0.56) / 0.44;
        rCol = Math.round(136 + f * 96);
        gCol = Math.round(142 + f * 18);
        bCol = Math.round(168 - f * 92);
      }

      const topY = is1998 ? H * 0.11 : yTop + this.hash1D(i * 4.3) * 0.04 * H;
      const botY = is1998 ? H * 0.87 : yBot - this.hash1D(i * 8.1) * 0.03 * H;
      const peakAlpha = (is1998 ? 0.96 : 0.34 + this.hash1D(i * 11.7) * 0.34) * g * shimmer;

      const gr = c.createLinearGradient(rx, topY, rx, botY);
      gr.addColorStop(0, 'rgba(0,0,0,0)');
      gr.addColorStop(0.16, `rgba(${rCol},${gCol},${bCol},${(peakAlpha * 0.58).toFixed(3)})`);
      gr.addColorStop(0.52, `rgba(${rCol},${gCol},${bCol},${peakAlpha.toFixed(3)})`);
      gr.addColorStop(0.84, `rgba(${rCol},${gCol},${bCol},${(peakAlpha * 0.52).toFixed(3)})`);
      gr.addColorStop(1, 'rgba(0,0,0,0)');

      if (is1998) {
        const bloom = c.createRadialGradient(rx, H * 0.48, 0, rx, H * 0.48, 36 * s);
        bloom.addColorStop(0, `rgba(215,232,255,${(0.24 * g).toFixed(3)})`);
        bloom.addColorStop(1, 'transparent');
        c.fillStyle = bloom;
        c.fillRect(rx - 38 * s, topY, 76 * s, botY - topY);
      }

      c.fillStyle = gr;
      const w = is1998 ? Math.max(2.4, 3.0 * s) : Math.max(1.5, 2.2 * s);
      c.fillRect(rx - w / 2, topY, w, botY - topY);
    }

    const x1998 = x0 + iceIdx * rw;
    c.save();
    c.beginPath();
    for (let k = 0; k <= 80; k++) {
      const u = k / 80;
      const px = x0 + u * plotW;
      const dip = Math.exp(-Math.pow((u - iceIdx / (nReeds - 1)) / 0.11, 2)) * (H * 0.068);
      const wave = Math.sin(u * Math.PI * 1.9 + 0.4) * (H * 0.022);
      const py = H * 0.475 + wave + dip;
      if (k === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    const curveGrad = c.createLinearGradient(x0, 0, x1, 0);
    curveGrad.addColorStop(0, `rgba(214,158,92,${(0.55 * g).toFixed(3)})`);
    curveGrad.addColorStop(0.55, `rgba(255,236,192,${(0.96 * g).toFixed(3)})`);
    curveGrad.addColorStop(1, `rgba(232,174,100,${(0.85 * g).toFixed(3)})`);
    c.strokeStyle = curveGrad;
    c.lineWidth = Math.max(1.8, 2.4 * s);
    c.shadowColor = `rgba(245,196,120,${(0.85 * g).toFixed(3)})`;
    c.shadowBlur = 14 * s;
    c.stroke();
    c.restore();

    c.font = `400 ${Math.max(11, Math.round(14 * s))}px -apple-system, sans-serif`;
    c.fillStyle = `rgba(238,240,245,${(0.92 * g).toFixed(3)})`;
    c.textAlign = 'center';
    c.fillText('1998', x1998, H * 0.082);
    c.fillText('1998', x1998, H * 0.915);
    c.fillStyle = `rgba(138,148,164,${(0.75 * g).toFixed(3)})`;
    c.textAlign = 'left'; c.fillText('1946', x0 - 4 * s, H * 0.915);
    c.textAlign = 'right'; c.fillText('2026', x1 + 4 * s, H * 0.915);
  }

  private drawChristmasOled(
    c: CanvasRenderingContext2D,
    W: number,
    H: number,
    t: number,
    circKey: CircadianKey,
    pal: CircadianPalette,
    prefersReduced: boolean,
  ): void {
    const s = W / 1280;
    const g = pal.gain;
    this.drawWithStaticCache(c, `christmas:${W}x${H}:${circKey}`, W, H, (sc) => {
      sc.fillStyle = '#000000';
      sc.fillRect(0, 0, W, H);

      const sky = sc.createLinearGradient(0, H * 0.30, 0, H * 0.78);
      sky.addColorStop(0, '#000000');
      sky.addColorStop(0.32, `rgba(9,24,48,${(0.95 * g).toFixed(3)})`);
      sky.addColorStop(0.68, `rgba(24,49,82,${(0.94 * g).toFixed(3)})`);
      sky.addColorStop(1, `rgba(42,68,96,${(0.88 * g).toFixed(3)})`);
      sc.fillStyle = sky;
      sc.fillRect(0, H * 0.30, W, H * 0.50);

      const glow = sc.createRadialGradient(W * 0.46, H * 0.72, W * 0.02, W * 0.46, H * 0.70, W * 0.32);
      glow.addColorStop(0, `rgba(240,190,114,${(0.56 * g).toFixed(3)})`);
      glow.addColorStop(0.45, `rgba(186,142,88,${(0.24 * g).toFixed(3)})`);
      glow.addColorStop(1, 'transparent');
      sc.fillStyle = glow;
      sc.fillRect(0, H * 0.35, W, H * 0.45);

      const bx = W * 0.515;
      const by = H * 0.395;
      const bw = W * 0.40;
      const bh = H * 0.088;
      const bars = 80;
      for (let i = 0; i < bars; i++) {
        const snowy = (i * 11 + 5) % 10 > 2;
        const isWarmRecent = i >= 54 && i <= 68 && snowy;
        const isDecade = i % 10 === 0;
        const x = bx + (bw * i) / bars;
        const tickH = isDecade ? bh * 0.96 : snowy ? bh * (0.64 + this.hash1D(i * 3.7) * 0.24) : bh * 0.38;
        const yTop = by + (bh - tickH) * 0.5;
        if (isWarmRecent) {
          sc.fillStyle = `rgba(235,204,142,${(0.88 * g).toFixed(3)})`;
        } else if (snowy) {
          sc.fillStyle = `rgba(138,166,198,${((isDecade ? 0.68 : 0.48) * g).toFixed(3)})`;
        } else {
          sc.fillStyle = `rgba(82,104,132,${(0.26 * g).toFixed(3)})`;
        }
        sc.fillRect(x, yTop, Math.max(1.2, 1.8 * s), tickH);
      }

      const montRoyal: CoordPair[] = [[0, 0.24], [0.18, 0.16], [0.36, 0.19], [0.50, 0.14], [0.62, 0.04], [0.71, -0.02], [0.80, 0.03], [0.90, 0.10], [1, 0.14]];
      this.drawFractalRidge(sc, W, H, H * 0.61, montRoyal, `rgba(11,21,36,${(0.96 * g + 0.04).toFixed(3)})`, 0.004, 7);

      const spireX = W * 0.708;
      const spireBaseY = H * 0.592;
      sc.strokeStyle = `rgba(12,22,38,${(0.95 * g).toFixed(3)})`;
      sc.lineWidth = Math.max(1.2, 1.8 * s);
      sc.beginPath(); sc.moveTo(spireX, spireBaseY); sc.lineTo(spireX, spireBaseY - 18 * s); sc.stroke();
      sc.lineWidth = Math.max(0.8, 1.1 * s);
      sc.beginPath(); sc.moveTo(spireX + 9 * s, spireBaseY + 2 * s); sc.lineTo(spireX + 9 * s, spireBaseY - 10 * s); sc.stroke();

      const mistValley: CoordPair[] = [[0, 0.16], [0.22, 0.08], [0.42, 0.15], [0.56, 0.22], [0.76, 0.14], [1, 0.12]];
      this.drawFractalRidge(sc, W, H, H * 0.65, mistValley, `rgba(54,76,104,${(0.55 * g).toFixed(3)})`, 0.006, 13);

      for (let i = 0; i < 68; i++) {
        const u = i / 68;
        const valleyCurve = Math.sin(u * Math.PI) * 0.11;
        const baseY = H * (0.68 + valleyCurve) + (this.hash1D(i * 19.3) - 0.5) * 14 * s;
        const th = (24 + this.hash1D(i * 7.1) * 32) * s * (1.2 - Math.sin(u * Math.PI) * 0.45);
        this.drawSpruceTree(sc, u * W, baseY, th, `rgba(8,14,24,${(0.92 * g + 0.08).toFixed(3)})`);
      }

      const fgLeft: CoordPair[] = [[0, 0.02], [0.16, 0.09], [0.34, 0.18], [0.52, 0.24], [0.70, 0.16], [0.88, 0.08], [1, 0.04]];
      this.drawFractalRidge(sc, W, H, H * 0.72, fgLeft, '#000000', 0.008, 29);

      for (let i = 0; i < 46; i++) {
        const u = i / 45;
        const edgeWeight = Math.pow(Math.abs(u - 0.52) * 2, 1.35);
        if (edgeWeight < 0.22 && i % 2 === 0) continue;
        const baseY = H * (0.86 - edgeWeight * 0.16) + (this.hash1D(i * 23.1) - 0.5) * 16 * s;
        const th = (42 + edgeWeight * 105 + this.hash1D(i * 9.7) * 38) * s;
        this.drawSpruceTree(sc, u * W + (this.hash1D(i * 3.1) - 0.5) * 18 * s, baseY, th, '#000000');
      }
      sc.fillStyle = '#000000';
      sc.fillRect(0, H * 0.87, W, H * 0.14);
    });

    for (let i = 0; i < 42; i++) {
      const sx = ((this.hash1D(i * 19.1) * W + (prefersReduced ? 0 : Math.sin(t * 0.0004 + i) * 16 * s)) % W + W) % W;
      const syBase = H * (0.40 + this.hash1D(i * 37.3) * 0.34);
      const sy = H * 0.40 + (((syBase - H * 0.40) + (prefersReduced ? 0 : t * 0.006 * (0.6 + (i % 3) * 0.35))) % (H * 0.36));
      const tw = prefersReduced ? 1 : 0.55 + Math.sin(t * 0.002 + i * 2.1) * 0.45;
      const isWarm = i % 3 === 0;
      c.fillStyle = isWarm
        ? `rgba(248,214,152,${(0.55 * g * tw).toFixed(3)})`
        : `rgba(220,234,252,${(0.42 * g * tw).toFixed(3)})`;
      c.beginPath();
      c.arc(sx, sy, (0.9 + (i % 3) * 0.45) * s, 0, Math.PI * 2);
      c.fill();
    }
  }
}
