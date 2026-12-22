import { TestBed } from '@angular/core/testing';
import { ContentService } from './content.service';

describe('ContentService', () => {
  let service: ContentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContentService);
  });

  it('should expose Chrome AI Platform Lead with all 5 career chapters and accurate ownership', () => {
    const roles = service.getCareerRoles();
    expect(roles.length).toBe(5);
    expect(roles[0].title).toBe('Chrome AI Platform Lead');
    expect(roles[0].company).toBe('Google');

    const storageRole = roles.find((r) => r.id === 'chrome-storage');
    expect(storageRole).toBeTruthy();
    const serializedStorage = JSON.stringify(storageRole);
    expect(serializedStorage).not.toContain('Project Fugu');
    expect(serializedStorage).not.toContain('Installable Web Apps');
    expect(serializedStorage).not.toContain('40%');
  });

  it('should include Semantic Embedder and Web Speech in Built-In AI Web APIs layer', () => {
    const apiLayer = service.getChromeAiLayer('apis');
    expect(apiLayer.description).toContain('Semantic Embedder');
    expect(apiLayer.description).toContain('Web Speech');
  });

  it('should provide 10 WebAI Studio API demos using current Built-In AI APIs only', () => {
    const apis = service.getWebAiApis();
    expect(apis.length).toBe(10);
    const allCode = apis.map((a) => a.code).join('\n');
    expect(allCode).not.toContain('window.ai');
    expect(allCode).not.toContain('self.ai');
    expect(allCode).not.toContain('"readily"');
    expect(allCode).not.toContain('"after-download"');
  });

  it('should provide valid CartoWeather normal bounds for all 4 cities', () => {
    const cities = service.getCwNormalCities();
    expect(cities.length).toBe(4);
    for (const city of cities) {
      expect(city.recCold).toBeLessThan(city.normLow);
      expect(city.normLow).toBeLessThan(city.normHigh);
      expect(city.normHigh).toBeLessThan(city.recHot);
      expect(city.todayHigh).toBeGreaterThanOrEqual(city.recCold);
      expect(city.todayHigh).toBeLessThanOrEqual(city.recHot);
    }
  });

  it('should expose Phare flagship app and complete interactive showcase datasets', () => {
    const phare = service.getFlagshipApps().find((app) => app.id === 'phare');
    expect(phare).toBeTruthy();
    expect(phare?.route).toBe('/apps/phare');
    expect(phare?.externalUrl).toBe('https://phare.dev');

    expect(service.getPhareIncidentSteps().length).toBe(4);
    expect(service.getPhareAlertRules().length).toBe(4);
    expect(service.getPhareAlertScenarios().length).toBe(4);
  });
});
