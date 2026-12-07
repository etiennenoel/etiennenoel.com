export interface CareerRole {
  id: string;
  chapter: string;
  company: string;
  companyMark: 'google' | 'appdirect' | 'boostmi' | 'eaton';
  title: string;
  period: string;
  location: string;
  scopeBadge: string;
  summary: string;
  highlights: { label: string; detail: string }[];
  hasAiBlueprint?: boolean;
}
