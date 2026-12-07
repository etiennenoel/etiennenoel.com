import { AfterViewInit, Component, Inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { CareerRole } from '../../models/career-role.interface';
import { Education } from '../../models/education.model';
import { ContentService } from '../../services/content.service';

@Component({
  selector: 'app-career',
  standalone: false,
  templateUrl: './career.component.html',
  styleUrl: './career.component.scss',
})
export class CareerComponent implements AfterViewInit, OnDestroy {
  readonly roles: CareerRole[];
  readonly education: Education[];
  highlightedRoleId: string | null = null;
  private fragmentSub?: Subscription;

  constructor(
    private readonly contentService: ContentService,
    private readonly route: ActivatedRoute,
    @Inject(PLATFORM_ID) private readonly platformId: object,
  ) {
    this.roles = this.contentService.getCareerRoles();
    this.education = this.contentService.getEducation();
  }

  ngAfterViewInit(): void {
    this.fragmentSub = this.route.fragment.subscribe((fragment) => {
      if (!fragment || !fragment.startsWith('career-role-')) {
        this.highlightedRoleId = null;
        return;
      }
      const roleId = fragment.replace('career-role-', '');
      this.highlightedRoleId = null;
      if (!isPlatformBrowser(this.platformId)) {
        this.highlightedRoleId = roleId;
        return;
      }
      requestAnimationFrame(() => {
        this.highlightedRoleId = roleId;
        const target = document.getElementById(fragment);
        if (target) {
          const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }
      });
    });
  }

  ngOnDestroy(): void {
    this.fragmentSub?.unsubscribe();
  }
}
