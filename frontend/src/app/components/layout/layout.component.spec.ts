import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HeaderComponent } from '../header/header.component';
import { SiteLogoComponent } from '../site-logo/site-logo.component';
import { FloatingNavComponent } from '../floating-nav/floating-nav.component';
import { NeuralBackgroundComponent } from '../neural-background/neural-background.component';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle.component';
import { LayoutComponent } from './layout.component';

describe('LayoutComponent', () => {
  let component: LayoutComponent;
  let fixture: ComponentFixture<LayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [
        LayoutComponent,
        HeaderComponent,
        SiteLogoComponent,
        FloatingNavComponent,
        NeuralBackgroundComponent,
        ThemeToggleComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create with adaptive site logo and preserved top + bottom navigation', () => {
    expect(component).toBeTruthy();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('app-site-logo')).toBeTruthy();
    expect(el.querySelector('header nav')).toBeTruthy();
    expect(el.querySelector('app-floating-nav')).toBeTruthy();
  });
});
