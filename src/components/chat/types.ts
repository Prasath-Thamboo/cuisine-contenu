import type { ChatAction } from "@/lib/schemas";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  /** ISO-8601 */
  timestamp: string;
  action?: ChatAction | null;
  /** Message d'erreur affiché par le widget (non envoyé dans l'historique). */
  error?: boolean;
}

export interface ChatState {
  sessionId: string;
  messages: ChatMessage[];
  suggestions: string[];
}
