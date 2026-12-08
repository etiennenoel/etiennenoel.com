import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-cartoweather-pin',
  standalone: false,
  template: `
    <svg [attr.width]="size" [attr.height]="size" viewBox="0 0 64 64" aria-hidden="true" class="shrink-0">
      <rect width="64" height="64" rx="14" fill="#10203A" />
      <path d="M32 58 C 28 51 13.5 41 13.5 27 A 18.5 18.5 0 1 1 50.5 27 C 50.5 41 36 51 32 58 Z" fill="#F0F6FC" />
      <circle cx="37.5" cy="22" r="8" fill="#F7B955" />
      <path d="M22.5 37 a5.5 5.5 0 0 1 1.2 -10.8 a7.5 7.5 0 0 1 14 2.2 a4.5 4.5 0 0 1 0.3 8.6 Z" fill="#F0F6FC" stroke="#F0F6FC" stroke-width="3" stroke-linejoin="round" />
      <path d="M22.5 37 a5.5 5.5 0 0 1 1.2 -10.8 a7.5 7.5 0 0 1 14 2.2 a4.5 4.5 0 0 1 0.3 8.6 Z" fill="#3D8FE0" />
    </svg>
  `,
})
export class CartoweatherPinComponent {
  @Input() size = 28;
}
