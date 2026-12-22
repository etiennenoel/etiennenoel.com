import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { PharePageComponent } from './phare-page.component';

describe('PharePageComponent', () => {
  let component: PharePageComponent;
  let fixture: ComponentFixture<PharePageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [PharePageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PharePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should render clean visual hero, 3 studio gallery visuals, 4-step story, and manifesto', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(component).toBeTruthy();
    expect(el.textContent).toContain('Production breaks in the dark.');
    expect(el.textContent).toContain('Self-Hosted Control Center');
    expect(el.textContent).toContain('One calm hub instead of six dashboards.');
    expect(el.textContent).toContain('A lighthouse stays silent until you need its beam.');
    expect(el.textContent).toContain('CartoWeather · Lisette Lists · WebAI Studio · Noel · Phare Control Center');
    expect(el.querySelector('a[href="https://phare.dev"]')).toBeTruthy();
    expect(el.querySelector('img[src="/images/redesign/phare-mobile-oncall.jpg"]')).toBeTruthy();
    expect(el.querySelector('img[src="/images/redesign/phare-host-telemetry.jpg"]')).toBeTruthy();
    expect(el.querySelector('img[src="/images/redesign/phare-backups-releases.jpg"]')).toBeTruthy();
    expect(el.querySelectorAll('[role="tab"]').length).toBe(4);
  });

  it('should smoothly scroll to the 3:14 AM walkthrough section when the hero button is clicked', () => {
    const el: HTMLElement = fixture.nativeElement;
    const section = el.querySelector<HTMLElement>('#phare-incident-walkthrough');
    expect(section).toBeTruthy();
    const scrollSpy = spyOn(section!, 'scrollIntoView');

    const getByIdSpy = spyOn(document, 'getElementById').and.returnValue(section);
    component.scrollToWalkthrough();

    expect(getByIdSpy).toHaveBeenCalledWith('phare-incident-walkthrough');
    expect(scrollSpy).toHaveBeenCalled();
  });

  it('should step through the 3:14 AM incident story via click and arrow keys', () => {
    expect(component.activeIncidentStep).toBe('detect');

    component.onIncidentTabKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }), 0);
    expect(component.activeIncidentStep).toBe('trace');

    component.onIncidentTabKeydown(new KeyboardEvent('keydown', { key: 'End' }), 1);
    expect(component.activeIncidentStep).toBe('recover');

    component.onIncidentTabKeydown(new KeyboardEvent('keydown', { key: 'Home' }), 3);
    expect(component.activeIncidentStep).toBe('detect');
  });

  it('should dynamically evaluate alert routes and update recovery state on scenario change', () => {
    expect(component.getRuleState(2)).toBe('matched');
    expect(component.isScenarioMuted).toBeFalse();

    component.toggleIncidentResolved();
    expect(component.incidentResolved).toBeTrue();

    const stagingScenario = component.alertScenarios.find((s) => s.id === 'staging-silent');
    expect(stagingScenario).toBeTruthy();

    component.selectScenario(stagingScenario!);
    expect(component.incidentResolved).toBeFalse();
    expect(component.isScenarioMuted).toBeTrue();
    expect(component.getRuleState(1)).toBe('muted');
    expect(component.getRuleState(2)).toBe('skipped');
  });
});
