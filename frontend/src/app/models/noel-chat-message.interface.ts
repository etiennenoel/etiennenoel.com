export interface NoelChatMessage {
  sender: 'Agent' | 'You';
  status: string;
  text: string;
  fromUser: boolean;
}
