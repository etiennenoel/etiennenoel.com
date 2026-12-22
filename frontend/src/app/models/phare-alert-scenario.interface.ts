export interface PhareAlertScenario {
  id: string;
  label: string;
  source: string;
  conditionKey: string;
  severity: 'INFO' | 'WARNING' | 'ERROR' | 'CRITICAL';
  serviceLabel: string;
  statusCode: string;
  summary: string;
  recoverySummary: string;
}
