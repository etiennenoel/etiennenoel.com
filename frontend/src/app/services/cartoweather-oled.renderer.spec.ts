import { TestBed } from '@angular/core/testing';
import { CircadianKey } from '../models/circadian-key.type';
import { OledChapterId } from '../models/oled-chapter-id.type';
import { CartoweatherOledRenderer } from './cartoweather-oled.renderer';

describe('CartoweatherOledRenderer', () => {
  let renderer: CartoweatherOledRenderer;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    renderer = TestBed.inject(CartoweatherOledRenderer);
  });

  it('should generate 52 warming stripes spanning 1940 to 2026', () => {
    const stripes = renderer.buildWarmingStripes(0);
    expect(stripes.length).toBe(52);
    expect(stripes[0].year).toBe(1940);
    expect(stripes[stripes.length - 1].year).toBe(2026);
  });

  it('should render all 6 OLED chapters across all 3 circadian palettes without errors', () => {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 360;
    const ctx = canvas.getContext('2d');
    expect(ctx).toBeTruthy();

    const chapters: OledChapterId[] = ['morning', 'atlas', 'horizon', 'ledger', 'christmas', 'gazette'];
    const circadians: CircadianKey[] = ['day', 'evening', 'night'];

    for (const circ of circadians) {
      for (const ch of chapters) {
        expect(() => renderer.drawOledStage(ctx!, 640, 360, 1000, ch, circ, true)).not.toThrow();
      }
      expect(() => renderer.drawPortraitCanvas(ctx!, 320, 480, 1000, circ, true)).not.toThrow();
    }

    expect(() => renderer.drawMercatorHero(ctx!, 640, 400, 1000, 'live', true)).not.toThrow();
    expect(() => renderer.drawMercatorHero(ctx!, 640, 400, 1000, '1998', true)).not.toThrow();

    const eclipseMetrics = renderer.sampleOledMetrics(canvas, null, 'evening', true, false);
    expect(eclipseMetrics.pureBlackPct).toBe('100.0%');
    expect(eclipseMetrics.aplPct).toBe('0.0%');
  });
});
