import { ChromeMarkComponent } from './chrome-mark.component';

describe('ChromeMarkComponent', () => {
  it('should generate unique SVG gradient IDs per instance', () => {
    const first = new ChromeMarkComponent();
    const second = new ChromeMarkComponent();
    expect(first.redId).not.toBe(second.redId);
    expect(first.yelId).not.toBe(second.yelId);
    expect(first.grnId).not.toBe(second.grnId);
  });
});
