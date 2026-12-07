import { Component } from '@angular/core';
import { LisetteAisleGroup } from '../../../models/lisette-aisle-group.interface';
import { LisetteFixture } from '../../../models/lisette-fixture.interface';
import { LisetteItem } from '../../../models/lisette-item.interface';
import { LisetteClassifierService } from '../../../services/lisette-classifier.service';

@Component({
  selector: 'app-lisette-page',
  standalone: false,
  templateUrl: './lisette-page.component.html',
  styleUrl: './lisette-page.component.scss',
})
export class LisettePageComponent {
  readonly fixtures: LisetteFixture[];
  selectedFixture: LisetteFixture;
  newItemText = '';
  offline = false;
  partnerPresence = 'Alex';
  latencyBadge = 'Instant · No internet needed';
  traceItem = 'Lait 2%';
  traceAisle = 'Dairy & Eggs';
  traceReason = 'recognized French dairy item right on your phone';
  learnedToast: string | null = null;

  private readonly learnedDairy = new Set<string>();
  private partnerStep = 0;
  private items: LisetteItem[] = [
    { id: 1, name: 'Avocados', aisle: 'Produce', done: true },
    { id: 2, name: 'Bananas', aisle: 'Produce', done: false },
    { id: 3, name: 'Baguette', aisle: 'Bakery', done: false },
    { id: 4, name: 'Lait 2%', aisle: 'Dairy & Eggs', done: false },
    { id: 5, name: 'Fairlife', aisle: 'Other', done: false, askWhere: true },
    { id: 6, name: 'PQ', aisle: 'Household', done: false },
  ];

  constructor(private readonly classifier: LisetteClassifierService) {
    this.fixtures = this.classifier.fixtures;
    this.selectedFixture = this.fixtures[0];
  }

  get groupedAisles(): LisetteAisleGroup[] {
    const grouped: Record<string, LisetteItem[]> = {};
    this.items.forEach((it) => {
      if (!grouped[it.aisle]) {
        grouped[it.aisle] = [];
      }
      grouped[it.aisle].push(it);
    });
    return Object.keys(grouped)
      .sort((a, b) => this.classifier.aisles[a].idx - this.classifier.aisles[b].idx)
      .map((name) => ({
        name,
        meta: this.classifier.aisles[name],
        items: grouped[name],
      }));
  }

  get remainingCount(): number {
    return this.items.filter((i) => !i.done).length;
  }

  get selectedFixtureJson(): string {
    const { input, normalized, lang, aisleId, aisle, deterministic } = this.selectedFixture;
    return JSON.stringify({ input, normalized, lang, aisleId, aisle, deterministic }, null, 2);
  }

  addItem(raw: string): void {
    const clean = raw.trim();
    if (!clean) {
      return;
    }
    const res = this.classifier.classify(clean, this.learnedDairy);
    const existing = this.items.find((i) => i.name.toLowerCase() === clean.toLowerCase());
    if (existing) {
      existing.done = false;
    } else {
      this.items.push({
        id: Date.now() + Math.floor(Math.random() * 1000),
        name: clean,
        aisle: res.aisle,
        done: false,
        askWhere: res.aisle === 'Other',
      });
    }
    this.latencyBadge = `Sorted in ${res.dt} ms · Offline ready`;
    this.traceItem = clean;
    this.traceAisle = res.aisle;
    this.traceReason = res.why;
  }

  submitForm(e: Event): void {
    e.preventDefault();
    if (this.newItemText.trim()) {
      this.addItem(this.newItemText);
      this.newItemText = '';
    }
  }

  toggleCheck(item: LisetteItem): void {
    item.done = !item.done;
  }

  assignToDairy(item: LisetteItem): void {
    item.aisle = 'Dairy & Eggs';
    item.askWhere = false;
    this.learnedDairy.add(this.classifier.normalize(item.name));
    this.learnedToast = `Saved ${item.name} → Dairy & Eggs for your whole family.`;
  }

  toggleOffline(): void {
    this.offline = !this.offline;
  }

  simulatePartnerTick(): void {
    const step = this.partnerStep % 4;
    this.partnerStep++;
    if (step === 0) {
      const baguette = this.items.find((i) => i.name.toLowerCase() === 'baguette');
      if (baguette) baguette.done = !baguette.done;
      else this.addItem('Baguette');
      this.partnerPresence = 'Alex · Bakery';
    } else if (step === 1) {
      this.addItem('Crème 35%');
      this.partnerPresence = 'Alex · Dairy';
    } else if (step === 2) {
      const bananas = this.items.find((i) => i.name.toLowerCase() === 'bananas');
      if (bananas) bananas.done = !bananas.done;
      else this.addItem('Bananas');
      this.partnerPresence = 'Alex · Produce';
    } else {
      this.addItem('Croissants');
      this.partnerPresence = 'Alex · Bakery';
    }
  }

  selectFixture(fixture: LisetteFixture): void {
    this.selectedFixture = fixture;
  }
}
