import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { CartoweatherPinComponent } from '../../components/cartoweather-pin/cartoweather-pin.component';
import { LisetteMarkComponent } from '../../components/lisette-mark/lisette-mark.component';
import { ChromeMarkComponent } from '../../components/chrome-mark/chrome-mark.component';
import { MicrosoftMarkComponent } from '../../components/microsoft-mark/microsoft-mark.component';
import { AppsComponent } from './apps.component';

describe('AppsComponent', () => {
  let component: AppsComponent;
  let fixture: ComponentFixture<AppsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [
        AppsComponent,
        CartoweatherPinComponent,
        LisetteMarkComponent,
        ChromeMarkComponent,
        MicrosoftMarkComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(AppsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should render all 5 flagship apps with primary showcase buttons and 3 open-source labs', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelectorAll('a.btn-primary').length).toBe(5);
    expect(el.querySelector('app-cartoweather-pin')).toBeTruthy();
    expect(el.querySelector('img[src="/images/redesign/phare-logo.webp"]')).toBeTruthy();
    expect(el.querySelector('a[href="https://phare.dev"]')).toBeTruthy();
    expect(el.querySelector('app-lisette-mark')).toBeTruthy();
    expect(el.querySelector('app-microsoft-mark')).toBeTruthy();
    expect(el.querySelector('a[href="https://ai.etiennenoel.com"]')).toBeTruthy();
  });

  it('should filter visible groups correctly', () => {
    component.setFilter('oss');
    expect(component.isGroupVisible('oss')).toBeTrue();
    expect(component.isGroupVisible('public')).toBeFalse();
    expect(component.isGroupVisible('private')).toBeFalse();
  });
});
