"use client"

import { ChatInterface } from "@/components/chat/chat-interface"
import { AppShell } from "@/components/layout/app-shell"

export default function ChatPage() {
  return (
    <AppShell
      title="AI Chat"
      description="Ask AURA for stablecoin routing ideas in natural language."
    >
      <ChatInterface />
    </AppShell>
  )
}
