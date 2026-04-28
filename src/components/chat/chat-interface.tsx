"use client"

import { FormEvent, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { BotIcon, SendIcon, SparklesIcon } from "lucide-react"
import {
  CHAT_PANEL_SUBTITLE,
  CHAT_PANEL_TITLE,
  EXAMPLE_PROMPTS,
  MOCK_CHAT_SIDEBAR_CARD,
} from "@/lib/constants"
import { useChatStore } from "@/store/chat-store"
import { cn } from "@/lib/utils"
import { EmptyState } from "@/components/ui/empty-state"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"

function formatTime(value: string) {
  return new Date(value).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })
}

export function ChatInterface() {
  const [input, setInput] = useState("")
  const messages = useChatStore((state) => state.messages)
  const sendMessage = useChatStore((state) => state.sendMessage)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!input.trim()) return
    sendMessage(input)
    setInput("")
  }

  const runPrompt = (prompt: string) => {
    sendMessage(prompt)
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
      <Card className="rounded-2xl border-border/60 bg-card/95 shadow-sm">
        <CardHeader>
          <CardTitle>{CHAT_PANEL_TITLE}</CardTitle>
          <CardDescription>{CHAT_PANEL_SUBTITLE}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="h-[420px] space-y-3 overflow-y-auto rounded-2xl border border-border/70 bg-muted/20 p-4">
            {!messages.length && (
              <EmptyState
                title="No messages yet"
                description="Start with a prompt to generate your first strategy idea."
              />
            )}

            <AnimatePresence initial={false}>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "flex",
                    message.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  <div
                    className={cn(
                      "max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-sm",
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-card text-card-foreground ring-1 ring-border/60"
                    )}
                  >
                    <div className="mb-1 flex items-center gap-2 text-xs opacity-80">
                      {message.role === "assistant" ? (
                        <BotIcon className="size-3.5" />
                      ) : (
                        <SparklesIcon className="size-3.5" />
                      )}
                      {message.role === "assistant" ? "AURA" : "You"} ·{" "}
                      {formatTime(message.createdAt)}
                    </div>
                    <p className="leading-relaxed">{message.content}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap gap-2">
            {EXAMPLE_PROMPTS.map((prompt) => (
              <Button
                key={prompt.id}
                variant="outline"
                size="sm"
                className="rounded-xl"
                onClick={() => runPrompt(prompt.text)}
              >
                {prompt.text}
              </Button>
            ))}
          </div>

          <form onSubmit={submit} className="flex gap-2">
            <Input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask AURA to route your stablecoins..."
              className="rounded-xl"
            />
            <Button type="submit" className="rounded-xl">
              <SendIcon className="size-4" />
              Send
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card className="h-fit rounded-2xl border-border/60 bg-card/95 shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <MOCK_CHAT_SIDEBAR_CARD.icon className="size-4 text-primary" />
            {MOCK_CHAT_SIDEBAR_CARD.title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <p>{MOCK_CHAT_SIDEBAR_CARD.body}</p>
          <div className="rounded-xl bg-muted/50 p-3">
            <p className="font-medium text-foreground">Next integration hooks</p>
            <p className="mt-1">
              LI.FI execution + AI policy engine can plug into this response block.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
