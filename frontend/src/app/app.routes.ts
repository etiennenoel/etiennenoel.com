import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './components/layout/layout.component';
import { HomeComponent } from './pages/home/home.component';
import { CareerComponent } from './pages/career/career.component';
import { AppsComponent } from './pages/apps/apps.component';
import { CartoweatherPageComponent } from './pages/apps/cartoweather/cartoweather-page.component';
import { PharePageComponent } from './pages/apps/phare/phare-page.component';
import { LisettePageComponent } from './pages/apps/lisette/lisette-page.component';
import { WebAiStudioPageComponent } from './pages/apps/web-ai-studio/web-ai-studio-page.component';
import { NoelPageComponent } from './pages/apps/noel/noel-page.component';
import { ContactMeComponent } from './pages/contact-me/contact-me.component';
import { EducationComponent } from './pages/education/education.component';
import { ArticlesComponent } from './pages/articles/articles.component';
import { ArticlePageComponent } from './pages/articles/article-page/article-page.component';
import { BonneFeteAudreyComponent } from './pages/bonne-fete-audrey/bonne-fete-audrey.component';

export const routes: Routes = [
  {
    path: 'bonne-fete-audrey',
    component: BonneFeteAudreyComponent,
    title: 'Bonne fête Audrey',
  },
  {
    path: 'apps/cartoweather',
    component: CartoweatherPageComponent,
    title: 'CartoWeather — Etienne Noël',
  },
  {
    path: 'apps/phare',
    component: PharePageComponent,
    title: 'Phare — Etienne Noël',
  },
  {
    path: 'apps/lisette',
    component: LisettePageComponent,
    title: 'Lisette Lists — Etienne Noël',
  },
  {
    path: 'apps/web-ai-studio',
    component: WebAiStudioPageComponent,
    title: 'WebAI Studio — Etienne Noël',
  },
  {
    path: 'apps/noel',
    component: NoelPageComponent,
    title: 'Noel — Etienne Noël',
  },
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        component: HomeComponent,
        title: 'Etienne Noël — Chrome AI Platform Lead',
      },
      {
        path: 'career',
        component: CareerComponent,
        title: 'Career — Etienne Noël',
      },
      {
        path: 'apps',
        component: AppsComponent,
        title: 'Apps & Open Source — Etienne Noël',
      },
      {
        path: 'projects',
        redirectTo: '/apps',
        pathMatch: 'full',
      },
      {
        path: 'about-me',
        redirectTo: '/career',
        pathMatch: 'full',
      },
      {
        path: 'education',
        component: EducationComponent,
        title: 'Education — Etienne Noël',
      },
      {
        path: 'articles',
        component: ArticlesComponent,
        title: 'Articles — Etienne Noël',
      },
      {
        path: 'articles/:slug',
        component: ArticlePageComponent,
      },
      {
        path: 'contact-me',
        component: ContactMeComponent,
        title: 'Contact — Etienne Noël',
      },
    ],
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      anchorScrolling: 'enabled',
      scrollPositionRestoration: 'enabled',
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
