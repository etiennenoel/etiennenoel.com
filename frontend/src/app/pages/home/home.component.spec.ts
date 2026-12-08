import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { GoogleMarkComponent } from '../../components/google-mark/google-mark.component';
import { ChromeAiBlueprintComponent } from '../../components/chrome-ai-blueprint/chrome-ai-blueprint.component';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [HomeComponent, GoogleMarkComponent, ChromeAiBlueprintComponent],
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
});
