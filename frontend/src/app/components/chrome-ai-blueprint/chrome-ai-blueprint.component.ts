import { Component } from '@angular/core';
import { ChromeAiLayerId } from '../../models/chrome-ai-layer-id.type';
import { ChromeAiLayer } from '../../models/chrome-ai-layer.interface';
import { ContentService } from '../../services/content.service';

@Component({
  selector: 'app-chrome-ai-blueprint',
  standalone: false,
  templateUrl: './chrome-ai-blueprint.component.html',
  styleUrl: './chrome-ai-blueprint.component.scss',
})
export class ChromeAiBlueprintComponent {
  selectedId: ChromeAiLayerId = 'ondevice';

  constructor(private readonly contentService: ContentService) {}

  get activeLayer(): ChromeAiLayer {
    return this.contentService.getChromeAiLayer(this.selectedId);
  }

  selectLayer(id: ChromeAiLayerId): void {
    this.selectedId = id;
  }
}
