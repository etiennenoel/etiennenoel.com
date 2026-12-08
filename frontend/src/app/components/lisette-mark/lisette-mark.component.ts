import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-lisette-mark',
  standalone: false,
  template: `
    <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 64 64" aria-hidden="true" class="shrink-0 block">
      <rect width="64" height="64" rx="16" fill="#1E6B47" />
      <path d="M23 21 V37 L31 46 L47 24" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="23" cy="13" r="4.5" fill="#D9482F" />
    </svg>
  `,
})
export class LisetteMarkComponent {
  @Input() size = 28;
}
