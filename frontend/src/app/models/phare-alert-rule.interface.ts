export interface PhareAlertRule {
  priority: number;
  name: string;
  condition: string;
  actionLabel: string;
  actionTone: 'amber' | 'red' | 'teal' | 'blue' | 'green';
  sources: string[];
  pattern: string;
  minSeverity: 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL';
  channels: string[];
  continueMatching?: boolean;
}
