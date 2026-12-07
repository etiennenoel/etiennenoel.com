import { Component } from '@angular/core';
import { CareerRole } from '../../models/career-role.interface';
import { Education } from '../../models/education.model';
import { FlagshipAppCard } from '../../models/flagship-app-card.interface';
import { ContentService } from '../../services/content.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly flagshipApps: FlagshipAppCard[];
  readonly careerRoles: CareerRole[];
  readonly education: Education[];
  readonly currentYear = new Date().getFullYear();

  constructor(private readonly contentService: ContentService) {
    this.flagshipApps = this.contentService.getFlagshipApps();
    this.careerRoles = this.contentService.getCareerRoles();
    this.education = this.contentService.getEducation();
  }
}
