import { Component, ElementRef, Inject, OnDestroy, PLATFORM_ID, QueryList, ViewChildren } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { PhareAlertRouteEvaluation } from '../../../models/phare-alert-route-evaluation.interface';
import { PhareAlertRule } from '../../../models/phare-alert-rule.interface';
import { PhareAlertScenario } from '../../../models/phare-alert-scenario.interface';
import { PhareIncidentStep } from '../../../models/phare-incident-step.interface';
import { ContentService } from '../../../services/content.service';
import { PhareAlertRouteEvaluator } from '../../../services/phare-alert-route.evaluator';

@Component({
  selector: 'app-phare-page',
  standalone: false,
  templateUrl: './phare-page.component.html',
  styleUrl: './phare-page.component.scss',
})
export class PharePageComponent implements OnDestroy {
  @ViewChildren('incidentTabBtn') incidentTabButtons?: QueryList<ElementRef<HTMLButtonElement>>;

  readonly incidentSteps: PhareIncidentStep[];
  readonly alertRules: PhareAlertRule[];
  readonly alertScenarios: PhareAlertScenario[];
  readonly uptimeBars: readonly number[] = Array.from({ length: 24 }, (_, index) => index);

  activeIncidentStep: PhareIncidentStep['id'] = 'detect';
  incidentPlayLabel = 'Play Story ▶';
  selectedScenario: PhareAlertScenario;
  routeEvaluation: PhareAlertRouteEvaluation;
  incidentResolved = false;

  private incidentTimer: ReturnType<typeof setInterval> | null = null;

  constructor(
    private readonly contentService: ContentService,
    @Inject(PLATFORM_ID) private readonly platformId: object,
  ) {
    this.incidentSteps = this.contentService.getPhareIncidentSteps();
    this.alertRules = this.contentService.getPhareAlertRules();
    this.alertScenarios = this.contentService.getPhareAlertScenarios();

    this.selectedScenario = this.alertScenarios[0];
    this.routeEvaluation = PhareAlertRouteEvaluator.evaluate(this.selectedScenario, this.alertRules);
  }

  ngOnDestroy(): void {
    this.stopIncidentPlayback();
  }

  scrollToWalkthrough(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const target = document.getElementById('phare-incident-walkthrough');
    if (!target) {
      return;
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }

  selectIncidentStep(stepId: PhareIncidentStep['id'], focusTab = false): void {
    this.stopIncidentPlayback();
    this.activeIncidentStep = stepId;
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const index = this.incidentSteps.findIndex((step) => step.id === stepId);
    const button = this.incidentTabButtons?.get(index)?.nativeElement;
    if (button) {
      button.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (focusTab) {
        button.focus();
      }
    }
  }

  onIncidentTabKeydown(event: KeyboardEvent, currentIndex: number): void {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % this.incidentSteps.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + this.incidentSteps.length) % this.incidentSteps.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = this.incidentSteps.length - 1;
    }
    if (nextIndex !== null) {
      event.preventDefault();
      this.selectIncidentStep(this.incidentSteps[nextIndex].id, true);
    }
  }

  playIncidentWalkthrough(): void {
    this.stopIncidentPlayback();
    this.activeIncidentStep = this.incidentSteps[0].id;
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    let idx = 0;
    this.incidentPlayLabel = 'Playing (1/4)…';
    this.incidentTimer = setInterval(() => {
      idx++;
      if (idx >= this.incidentSteps.length) {
        this.stopIncidentPlayback();
        return;
      }
      this.activeIncidentStep = this.incidentSteps[idx].id;
      this.incidentPlayLabel = `Playing (${idx + 1}/4)…`;
    }, 2400);
  }

  selectScenario(scenario: PhareAlertScenario): void {
    this.selectedScenario = scenario;
    this.routeEvaluation = PhareAlertRouteEvaluator.evaluate(scenario, this.alertRules);
    this.incidentResolved = false;
  }

  getRuleState(priority: number): 'matched' | 'muted' | 'skipped' {
    if (this.routeEvaluation.mutedByPriority === priority) {
      return 'muted';
    }
    if (this.routeEvaluation.matchedPriorities.includes(priority)) {
      return 'matched';
    }
    return 'skipped';
  }

  get isScenarioMuted(): boolean {
    return this.routeEvaluation.mutedByPriority !== null;
  }

  toggleIncidentResolved(): void {
    this.incidentResolved = !this.incidentResolved;
  }

  private stopIncidentPlayback(): void {
    if (this.incidentTimer) {
      clearInterval(this.incidentTimer);
      this.incidentTimer = null;
    }
    this.incidentPlayLabel = 'Play Story ▶';
  }
}
