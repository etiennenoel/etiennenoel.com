import { TestBed } from '@angular/core/testing';
import { LisetteClassifierService } from './lisette-classifier.service';

describe('LisetteClassifierService', () => {
  let service: LisetteClassifierService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LisetteClassifierService);
  });

  it('should normalize accents and strip weight/fat units', () => {
    expect(service.normalize('Lait 2%')).toBe('lait');
    expect(service.normalize('Crème 35%')).toBe('creme');
  });

  it('should classify bilingual staples and French colloquial shorthand locally', () => {
    const empty = new Set<string>();
    expect(service.classify('Lait 2%', empty).aisle).toBe('Dairy & Eggs');
    expect(service.classify('PQ', empty).aisle).toBe('Household');
    expect(service.classify('Baguette', empty).aisle).toBe('Bakery');
    expect(service.classify('Coriandre', empty).aisle).toBe('Produce');
    expect(service.classify('Frozen peas', empty).aisle).toBe('Frozen');
  });

  it('should place unknown brands in Other until learned by the family', () => {
    const learned = new Set<string>();
    expect(service.classify('Fairlife', learned).aisle).toBe('Other');

    learned.add(service.normalize('Fairlife'));
    expect(service.classify('Fairlife', learned).aisle).toBe('Dairy & Eggs');
  });
});
