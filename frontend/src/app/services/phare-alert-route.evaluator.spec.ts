import { PhareAlertRule } from '../models/phare-alert-rule.interface';
import { PhareAlertScenario } from '../models/phare-alert-scenario.interface';
import { PhareAlertRouteEvaluator } from './phare-alert-route.evaluator';

describe('PhareAlertRouteEvaluator', () => {
  const rules: PhareAlertRule[] = [
    {
      priority: 1,
      name: 'Mute staging noise',
      condition: 'PUSH_MONITOR · monitor:staging-*:silent',
      actionLabel: 'Mute · Stop',
      actionTone: 'teal',
      sources: ['PUSH_MONITOR'],
      pattern: 'monitor:staging-*:silent',
      minSeverity: 'INFO',
      channels: [],
      continueMatching: false,
    },
    {
      priority: 2,
      name: 'Critical outages',
      condition: 'HEALTH_CHECK, PUSH_MONITOR · CRITICAL+',
      actionLabel: 'CRITICAL+',
      actionTone: 'red',
      sources: ['HEALTH_CHECK', 'PUSH_MONITOR'],
      pattern: '**',
      minSeverity: 'CRITICAL',
      channels: ['iOS Live Activity', 'Android 16 Live Update'],
      continueMatching: false,
    },
    {
      priority: 3,
      name: 'Catch-all',
      condition: 'All sources',
      actionLabel: 'All sources',
      actionTone: 'green',
      sources: [],
      pattern: '**',
      minSeverity: 'INFO',
      channels: ['Browser Push'],
      continueMatching: false,
    },
  ];

  it('should match single-segment * and multi-segment ** Ant-style patterns', () => {
    expect(PhareAlertRouteEvaluator.matchesPattern('monitor:staging-*:silent', 'monitor:staging-worker:silent')).toBeTrue();
    expect(PhareAlertRouteEvaluator.matchesPattern('monitor:staging-*:silent', 'monitor:staging:extra:silent')).toBeFalse();
    expect(PhareAlertRouteEvaluator.matchesPattern('monitor:**', 'monitor:prod:node-1:silent')).toBeTrue();
    expect(PhareAlertRouteEvaluator.matchesPattern('**', 'any:key')).toBeTrue();
  });

  it('should stop immediately when a Mute rule matches', () => {
    const scenario: PhareAlertScenario = {
      id: 'staging',
      label: 'Staging',
      source: 'PUSH_MONITOR',
      conditionKey: 'monitor:staging-db:silent',
      severity: 'CRITICAL',
      serviceLabel: 'staging-db',
      statusCode: 'SILENT',
      summary: '',
      recoverySummary: '',
    };

    const result = PhareAlertRouteEvaluator.evaluate(scenario, rules);
    expect(result.mutedByPriority).toBe(1);
    expect(result.matchedPriorities).toEqual([]);
    expect(result.deliveredChannels).toEqual([]);
  });

  it('should route CRITICAL health checks to Rule #2 and lower-severity API alerts to catch-all Rule #3', () => {
    const outage: PhareAlertScenario = {
      id: 'outage',
      label: 'Outage',
      source: 'HEALTH_CHECK',
      conditionKey: 'health:api:down',
      severity: 'CRITICAL',
      serviceLabel: 'api',
      statusCode: '503',
      summary: '',
      recoverySummary: '',
    };
    const outageResult = PhareAlertRouteEvaluator.evaluate(outage, rules);
    expect(outageResult.mutedByPriority).toBeNull();
    expect(outageResult.matchedPriorities).toEqual([2]);
    expect(outageResult.deliveredChannels).toEqual(['iOS Live Activity', 'Android 16 Live Update']);

    const warning: PhareAlertScenario = {
      ...outage,
      source: 'API',
      severity: 'WARNING',
    };
    const warningResult = PhareAlertRouteEvaluator.evaluate(warning, rules);
    expect(warningResult.mutedByPriority).toBeNull();
    expect(warningResult.matchedPriorities).toEqual([3]);
    expect(warningResult.deliveredChannels).toEqual(['Browser Push']);
  });
});
