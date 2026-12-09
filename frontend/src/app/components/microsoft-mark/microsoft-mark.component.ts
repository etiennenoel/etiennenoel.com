import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-microsoft-mark',
  standalone: false,
  template: `
    <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 24 24" aria-hidden="true" class="shrink-0 block">
      <rect x="1" y="1" width="10.2" height="10.2" fill="#F25022" />
      <rect x="12.8" y="1" width="10.2" height="10.2" fill="#7FBA00" />
      <rect x="1" y="12.8" width="10.2" height="10.2" fill="#00A4EF" />
      <rect x="12.8" y="12.8" width="10.2" height="10.2" fill="#FFB900" />
    </svg>
  `,
})
export class MicrosoftMarkComponent {
  @Input() size = 18;
}
