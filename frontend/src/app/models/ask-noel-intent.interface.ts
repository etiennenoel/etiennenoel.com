import { AskNoelIntentId } from './ask-noel-intent-id.type';

export interface AskNoelIntent {
  id: AskNoelIntentId;
  label: string;
  input: string;
  chip: string;
  chipBg: string;
  chipFg: string;
  title: string;
  body: string;
}
