import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { GoogleMarkComponent } from '../../components/google-mark/google-mark.component';
import { ChromeMarkComponent } from '../../components/chrome-mark/chrome-mark.component';
import { AppdirectLogoComponent } from '../../components/appdirect-logo/appdirect-logo.component';
import { BoostmiLogoComponent } from '../../components/boostmi-logo/boostmi-logo.component';
import { EatonLogoComponent } from '../../components/eaton-logo/eaton-logo.component';
import { CartoweatherPinComponent } from '../../components/cartoweather-pin/cartoweather-pin.component';
import { LisetteMarkComponent } from '../../components/lisette-mark/lisette-mark.component';
import { MicrosoftMarkComponent } from '../../components/microsoft-mark/microsoft-mark.component';
import { ChromeAiBlueprintComponent } from '../../components/chrome-ai-blueprint/chrome-ai-blueprint.component';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [
        HomeComponent,
        GoogleMarkComponent,
        ChromeMarkComponent,
        AppdirectLogoComponent,
        BoostmiLogoComponent,
        EatonLogoComponent,
        CartoweatherPinComponent,
        LisetteMarkComponent,
        MicrosoftMarkComponent,
        ChromeAiBlueprintComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and render all 4 flagship apps and 5 career roles', () => {
    expect(component).toBeTruthy();
    expect(component.flagshipApps.length).toBe(4);
    expect(component.careerRoles.length).toBe(5);
  });

  it('should display Etienne portrait, title in identity card, and real company logos', () => {
    const el: HTMLElement = fixture.nativeElement;
    const portrait = el.querySelector<HTMLImageElement>('img[src="/images/redesign/etienne-portrait-cutout.webp"]');
    expect(portrait).toBeTruthy();
    expect(el.textContent).toContain('Etienne Noël');
    expect(el.textContent).toContain('Chrome AI Platform Lead');
    expect(el.querySelector('app-appdirect-logo')).toBeTruthy();
    expect(el.querySelector('app-boostmi-logo')).toBeTruthy();
    expect(el.querySelector('app-eaton-logo')).toBeTruthy();
    expect(el.querySelector('app-chrome-mark')).toBeTruthy();
  });
});
