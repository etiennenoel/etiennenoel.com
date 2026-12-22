import { PhareAlertRouteEvaluation } from '../models/phare-alert-route-evaluation.interface';
import { PhareAlertRule } from '../models/phare-alert-rule.interface';
import { PhareAlertScenario } from '../models/phare-alert-scenario.interface';

const SEVERITY_RANK: Record<string, number> = {
  DEBUG: 0,
  INFO: 1,
  WARNING: 2,
  ERROR: 3,
  CRITICAL: 4,
};

export class PhareAlertRouteEvaluator {
  public static matchesPattern(pattern: string, conditionKey: string): boolean {
    if (pattern === '**') {
      return true;
    }

    const escaped = pattern.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regexBody = escaped.replace(/\\\*\\\*/g, '.+').replace(/\\\*/g, '[^:]+');
    return new RegExp(`^${regexBody}$`).test(conditionKey);
  }

  public static meetsSeverity(actual: string, minimum: string): boolean {
    return (SEVERITY_RANK[actual] ?? 0) >= (SEVERITY_RANK[minimum] ?? 0);
  }

  public static evaluate(
    scenario: PhareAlertScenario,
    rules: readonly PhareAlertRule[],
  ): PhareAlertRouteEvaluation {
    const matchedPriorities: number[] = [];
    const deliveredSet = new Set<string>();
    let mutedByPriority: number | null = null;

    for (const rule of rules) {
      const sourceMatch = rule.sources.length === 0 || rule.sources.includes(scenario.source);
      if (!sourceMatch) {
        continue;
      }
      if (!PhareAlertRouteEvaluator.meetsSeverity(scenario.severity, rule.minSeverity)) {
        continue;
      }
      if (!PhareAlertRouteEvaluator.matchesPattern(rule.pattern, scenario.conditionKey)) {
        continue;
      }

      if (rule.channels.length === 0) {
        mutedByPriority = rule.priority;
        break;
      }

      matchedPriorities.push(rule.priority);
      for (const channel of rule.channels) {
        deliveredSet.add(channel);
      }

      if (!rule.continueMatching) {
        break;
      }
    }

    return {
      matchedPriorities,
      mutedByPriority,
      deliveredChannels: Array.from(deliveredSet),
    };
  }
}
