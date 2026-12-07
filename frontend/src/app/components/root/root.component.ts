import { Component } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './root.component.html',
  styleUrl: './root.component.scss',
})
export class RootComponent {
  // Inject ThemeService at root so stored color-scheme syncs on every route.
  constructor(private readonly _themeService: ThemeService) {}
}
