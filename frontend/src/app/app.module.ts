import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app.routes';
import { HeaderComponent } from './components/header/header.component';
import { LayoutComponent } from './components/layout/layout.component';
import { RootComponent } from './components/root/root.component';
import { NeuralBackgroundComponent } from './components/neural-background/neural-background.component';
import { FloatingNavComponent } from './components/floating-nav/floating-nav.component';
import { GlitchTextComponent } from './components/glitch-text/glitch-text.component';
import { GlassCardComponent } from './components/glass-card/glass-card.component';
import { NavItemComponent } from './components/floating-nav/nav-item/nav-item.component';
import { NeoGraphComponent } from './components/content/neo-graph/neo-graph.component';
import { NeoImageComponent } from './components/content/neo-image/neo-image.component';
import { ModalComponent } from './components/modal/modal.component';
import { ThemeToggleComponent } from './components/theme-toggle/theme-toggle.component';
import { NeoCodeComponent } from './components/content/neo-code/neo-code.component';
import { GoogleMarkComponent } from './components/google-mark/google-mark.component';
import { ChromeMarkComponent } from './components/chrome-mark/chrome-mark.component';
import { AppdirectLogoComponent } from './components/appdirect-logo/appdirect-logo.component';
import { BoostmiLogoComponent } from './components/boostmi-logo/boostmi-logo.component';
import { EatonLogoComponent } from './components/eaton-logo/eaton-logo.component';
import { LisetteMarkComponent } from './components/lisette-mark/lisette-mark.component';
import { MicrosoftMarkComponent } from './components/microsoft-mark/microsoft-mark.component';
import { SiteLogoComponent } from './components/site-logo/site-logo.component';
import { CartoweatherPinComponent } from './components/cartoweather-pin/cartoweather-pin.component';
import { ChromeAiBlueprintComponent } from './components/chrome-ai-blueprint/chrome-ai-blueprint.component';

import { HomeComponent } from './pages/home/home.component';
import { CareerComponent } from './pages/career/career.component';
import { AppsComponent } from './pages/apps/apps.component';
import { CartoweatherPageComponent } from './pages/apps/cartoweather/cartoweather-page.component';
import { PharePageComponent } from './pages/apps/phare/phare-page.component';
import { LisettePageComponent } from './pages/apps/lisette/lisette-page.component';
import { WebAiStudioPageComponent } from './pages/apps/web-ai-studio/web-ai-studio-page.component';
import { NoelPageComponent } from './pages/apps/noel/noel-page.component';
import { ContactMeComponent } from './pages/contact-me/contact-me.component';
import { AboutMeComponent } from './pages/about-me/about-me.component';
import { EducationComponent } from './pages/education/education.component';
import { CourseViewerComponent } from './pages/education/course-viewer/course-viewer.component';
import { ArticlePageComponent } from './pages/articles/article-page/article-page.component';
import { ArticlesComponent } from './pages/articles/articles.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { BonneFeteAudreyComponent } from './pages/bonne-fete-audrey/bonne-fete-audrey.component';

@NgModule({
  declarations: [
    HeaderComponent,
    LayoutComponent,
    RootComponent,
    NeuralBackgroundComponent,
    NavItemComponent,
    FloatingNavComponent,
    GlitchTextComponent,
    GlassCardComponent,
    EducationComponent,
    CourseViewerComponent,
    NeoCodeComponent,
    NeoGraphComponent,
    NeoImageComponent,
    ArticlePageComponent,
    ModalComponent,
    ArticlesComponent,
    ProjectsComponent,
    ThemeToggleComponent,
    BonneFeteAudreyComponent,
    GoogleMarkComponent,
    ChromeMarkComponent,
    AppdirectLogoComponent,
    BoostmiLogoComponent,
    EatonLogoComponent,
    LisetteMarkComponent,
    MicrosoftMarkComponent,
    SiteLogoComponent,
    CartoweatherPinComponent,
    ChromeAiBlueprintComponent,

    // Pages
    HomeComponent,
    CareerComponent,
    AppsComponent,
    CartoweatherPageComponent,
    PharePageComponent,
    LisettePageComponent,
    WebAiStudioPageComponent,
    NoelPageComponent,
    ContactMeComponent,
    AboutMeComponent,
  ],
  imports: [
    AppRoutingModule,
    CommonModule,
    BrowserModule,
    FormsModule,
    RouterModule,
    HttpClientModule,
  ],
  providers: [provideClientHydration()],
  bootstrap: [RootComponent],
})
export class AppModule {}
