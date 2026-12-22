export interface PhareAlertRouteEvaluation {
  matchedPriorities: number[];
  mutedByPriority: number | null;
  deliveredChannels: string[];
}
