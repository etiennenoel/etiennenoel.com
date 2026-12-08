export interface CwLedgerPoint {
  year: number;
  val: number;
  special: 'ghost' | 'today' | null;
}
