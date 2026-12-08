import { Component, Inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { WebAiApiDemo } from '../../../models/webai-api-demo.interface';
import { WebAiEvalRow } from '../../../models/webai-eval-row.interface';
import { ContentService } from '../../../services/content.service';

@Component({
  selector: 'app-web-ai-studio-page',
  standalone: false,
  templateUrl: './web-ai-studio-page.component.html',
  styleUrl: './web-ai-studio-page.component.scss',
})
export class WebAiStudioPageComponent implements OnDestroy {
  readonly apis: WebAiApiDemo[];
  readonly evalRows: WebAiEvalRow[];

  activeTab: 'playgrounds' | 'evals' = 'playgrounds';
  selectedApi: WebAiApiDemo;
  codeOpen = false;
  runningEvalIndex = -1;
  evalSummary = '4 / 4 sample checks matched · Runs locally in Chrome';

  private evalTimer: ReturnType<typeof setInterval> | null = null;

  constructor(
    private readonly contentService: ContentService,
    @Inject(PLATFORM_ID) private readonly platformId: object,
  ) {
    this.apis = this.contentService.getWebAiApis();
    this.evalRows = this.contentService.getWebAiEvalRows();
    this.selectedApi = this.apis[0];
  }

  ngOnDestroy(): void {
    if (this.evalTimer) {
      clearInterval(this.evalTimer);
      this.evalTimer = null;
    }
  }

  selectTab(tab: 'playgrounds' | 'evals'): void {
    this.activeTab = tab;
  }

  selectApi(api: WebAiApiDemo): void {
    this.selectedApi = api;
  }

  toggleCode(): void {
    this.codeOpen = !this.codeOpen;
  }

  runEvalPreview(): void {
    if (this.evalTimer) {
      clearInterval(this.evalTimer);
      this.evalTimer = null;
    }
    if (!isPlatformBrowser(this.platformId)) {
      this.runningEvalIndex = -1;
      return;
    }
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      this.runningEvalIndex = -1;
      this.evalSummary = '4 / 4 sample checks matched · Runs locally in Chrome';
      return;
    }
    let step = 0;
    this.evalSummary = 'Stepping through 4 sample rows…';
    this.runningEvalIndex = 0;
    this.evalTimer = setInterval(() => {
      step++;
      if (step >= this.evalRows.length) {
        if (this.evalTimer) {
          clearInterval(this.evalTimer);
          this.evalTimer = null;
        }
        this.runningEvalIndex = -1;
        this.evalSummary = '4 / 4 sample checks matched · Runs locally in Chrome';
      } else {
        this.runningEvalIndex = step;
      }
    }, 240);
  }
}
