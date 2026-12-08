import { Component, Inject, OnDestroy, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AskNoelIntent } from '../../../models/ask-noel-intent.interface';
import { NoelChatMessage } from '../../../models/noel-chat-message.interface';
import { NoelStep } from '../../../models/noel-step.interface';
import { ContentService } from '../../../services/content.service';

@Component({
  selector: 'app-noel-page',
  standalone: false,
  templateUrl: './noel-page.component.html',
  styleUrl: './noel-page.component.scss',
})
export class NoelPageComponent implements OnDestroy {
  readonly steps: NoelStep[];
  readonly askIntents: AskNoelIntent[];

  activeStep = 1;
  selectedIntent: AskNoelIntent;
  playBtnLabel = 'Play 4-Step Flow ▶';
  followUpSent = false;
  prMerged = false;

  chatFeed: NoelChatMessage[] = [
    {
      sender: 'Agent',
      status: 'Agent',
      text: 'Reproduced the wake retry bug and added exponential backoff. Running tests now.',
      fromUser: false,
    },
  ];

  private journeyTimer: ReturnType<typeof setInterval> | null = null;
  private replyTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    private readonly contentService: ContentService,
    @Inject(PLATFORM_ID) private readonly platformId: object,
  ) {
    this.steps = this.contentService.getNoelSteps();
    this.askIntents = this.contentService.getAskNoelIntents();
    this.selectedIntent = this.askIntents[0];
  }

  ngOnDestroy(): void {
    if (this.journeyTimer) {
      clearInterval(this.journeyTimer);
    }
    if (this.replyTimer) {
      clearTimeout(this.replyTimer);
    }
  }

  get currentStepInfo(): NoelStep {
    return this.steps.find((s) => s.step === this.activeStep) ?? this.steps[0];
  }

  setStep(step: number): void {
    this.activeStep = step;
  }

  playJourney(): void {
    if (this.journeyTimer) {
      clearInterval(this.journeyTimer);
      this.journeyTimer = null;
    }
    this.activeStep = 1;
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      return;
    }
    let cur = 1;
    this.playBtnLabel = 'Playing (1/4)…';
    this.journeyTimer = setInterval(() => {
      cur++;
      if (cur > 4) {
        if (this.journeyTimer) {
          clearInterval(this.journeyTimer);
          this.journeyTimer = null;
        }
        this.playBtnLabel = 'Play 4-Step Flow ▶';
        return;
      }
      this.activeStep = cur;
      this.playBtnLabel = `Playing (${cur}/4)…`;
    }, 2200);
  }

  sendFollowUp(): void {
    if (this.followUpSent) {
      return;
    }
    this.followUpSent = true;
    this.chatFeed = [
      ...this.chatFeed,
      {
        sender: 'You',
        status: 'You · Delivered',
        text: 'Also add a regression test for wake recovery.',
        fromUser: true,
      },
    ];
    const delay =
      isPlatformBrowser(this.platformId) && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 450;
    this.replyTimer = setTimeout(() => {
      this.chatFeed = [
        ...this.chatFeed,
        {
          sender: 'Agent',
          status: 'Agent',
          text: 'Added regression test — 42/42 green. Opening PR #42.',
          fromUser: false,
        },
      ];
    }, delay);
  }

  togglePrMerge(): void {
    this.prMerged = !this.prMerged;
  }

  selectIntent(intent: AskNoelIntent): void {
    this.selectedIntent = intent;
  }
}
