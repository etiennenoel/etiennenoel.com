import { Injectable } from '@angular/core';
import { LisetteAisleMeta } from '../models/lisette-aisle-meta.interface';
import { LisetteClassification } from '../models/lisette-classification.interface';
import { LisetteFixture } from '../models/lisette-fixture.interface';

@Injectable({
  providedIn: 'root',
})
export class LisetteClassifierService {
  public readonly aisles: Record<string, LisetteAisleMeta> = {
    Produce: { bg: '#E4F2E8', ink: '#14502F', idx: 1 },
    Bakery: { bg: '#FAEED9', ink: '#7A420A', idx: 4 },
    'Dairy & Eggs': { bg: '#E4EFFA', ink: '#1C477A', idx: 14 },
    Frozen: { bg: '#E0F2FE', ink: '#075985', idx: 16 },
    Household: { bg: '#EFE8F7', ink: '#513175', idx: 19 },
    Other: { bg: '#FAE7E2', ink: '#962F1D', idx: 23 },
  };

  public readonly fixtures: LisetteFixture[] = [
    {
      key: 'lait',
      label: 'lait 2%',
      input: 'lait 2%',
      normalized: 'lait',
      lang: 'fr',
      aisleId: 14,
      aisle: 'Dairy & Eggs',
      deterministic: true,
    },
    {
      key: 'pq',
      label: 'PQ',
      input: 'PQ',
      normalized: 'pq',
      lang: 'fr-colloquial',
      aisleId: 19,
      aisle: 'Household & Paper',
      deterministic: true,
    },
    {
      key: 'baguette',
      label: 'baguette',
      input: 'baguette',
      normalized: 'baguette',
      lang: 'en/fr',
      aisleId: 4,
      aisle: 'Bakery',
      deterministic: true,
    },
    {
      key: 'avocados',
      label: 'avocados',
      input: 'avocados',
      normalized: 'avocado',
      lang: 'en',
      aisleId: 1,
      aisle: 'Produce',
      deterministic: true,
    },
  ];

  normalize(raw: string): string {
    return raw
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/\b\d+\s?(?:%|(?:g|kg|ml|l)\b)/g, '')
      .trim();
  }

  classify(raw: string, learnedDairy: ReadonlySet<string>): LisetteClassification {
    const t0 = typeof performance !== 'undefined' ? performance.now() : 0;
    const norm = this.normalize(raw);
    let aisle = 'Other';
    let why = 'Unknown brand — tap “Where?” to teach your family list';

    if (learnedDairy.has(norm)) {
      aisle = 'Dairy & Eggs';
      why = 'remembered from your family’s saved preference';
    } else if (
      /avocado|banana|banane|coriandre|cilantro|tomat|apple|pomme|salade|oignon|onion|citron|lime|fraise/.test(norm)
    ) {
      aisle = 'Produce';
      why = 'matched English/French produce item locally';
    } else if (/baguette|pain|bread|croissant|bagel|brioche|muffin|sourdough/.test(norm)) {
      aisle = 'Bakery';
      why = 'matched English/French bakery item locally';
    } else if (/lait|milk|egg|oeuf|fromage|cheese|beurre|butter|creme|cream|yogurt|yaourt/.test(norm)) {
      aisle = 'Dairy & Eggs';
      why = 'matched dairy staple locally';
    } else if (/frozen|surgel|peas|pois|glace|ice cream|pizza/.test(norm)) {
      aisle = 'Frozen';
      why = 'matched frozen food item locally';
    } else if (/^pq$|papier|toilet|soap|savon|towel|essuie|lessive|detergent|sponge/.test(norm)) {
      aisle = 'Household';
      why = 'recognized French shorthand for toilet paper locally';
    }

    const elapsed = typeof performance !== 'undefined' ? performance.now() - t0 : 0.2;
    const dt = Math.max(0.2, elapsed).toFixed(1);
    return { norm, aisle, why, dt };
  }
}
