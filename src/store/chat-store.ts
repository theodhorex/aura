import { create } from "zustand"
import {
  INITIAL_CHAT_MESSAGES,
  MOCK_ASSISTANT_RESPONSES,
} from "@/lib/constants"
import type { ChatMessage, ChatRole } from "@/types"

interface ChatStoreState {
  messages: ChatMessage[]
  sendMessage: (content: string) => void
}

function createMessage(role: ChatRole, content: string): ChatMessage {
  return {
    id: `${role}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    role,
    content,
    createdAt: new Date().toISOString(),
  }
}

function pickAssistantResponse() {
  return MOCK_ASSISTANT_RESPONSES[
    Math.floor(Math.random() * MOCK_ASSISTANT_RESPONSES.length)
  ]
}

export const useChatStore = create<ChatStoreState>((set) => ({
  messages: INITIAL_CHAT_MESSAGES,
  sendMessage: (content) => {
    const trimmed = content.trim()
    if (!trimmed) return

    const userMessage = createMessage("user", trimmed)
    const assistantMessage = createMessage("assistant", pickAssistantResponse())

    set((state) => ({
      messages: [...state.messages, userMessage, assistantMessage],
    }))
  },
}))
