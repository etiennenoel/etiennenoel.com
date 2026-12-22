export interface PhareIncidentStep {
  id: 'detect' | 'trace' | 'page' | 'recover';
  stepNumber: number;
  time: string;
  tabLabel: string;
  kicker: string;
  title: string;
  body: string;
  tags: ReadonlyArray<{ label: string; tone: 'red' | 'amber' | 'teal' | 'blue' | 'violet' | 'green' | 'neutral' }>;
}
