"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRightIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LANDING_FEATURES } from "@/lib/constants"

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-background via-background to-emerald-50/60 dark:to-emerald-950/10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.16),_transparent_45%)]" />

      <div className="mx-auto flex w-full max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-600 text-sm font-semibold text-white shadow-lg shadow-emerald-600/30">
              A
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide">AURA</p>
              <p className="text-xs text-muted-foreground">Autonomous Yield Agent</p>
            </div>
          </Link>
          <Button render={<Link href="/dashboard" />} className="rounded-xl">
            Launch App
          </Button>
        </header>

        <main className="flex flex-1 flex-col justify-center py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto flex w-full max-w-3xl flex-col items-center text-center"
          >
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Grow Your Stablecoins with AI
            </h1>
            <p className="mt-5 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
              Autonomous yield strategies powered by AURA.
            </p>

            <div className="mt-8 flex w-full flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Button
                size="lg"
                className="w-full rounded-xl sm:w-auto"
                render={<Link href="/dashboard" />}
              >
                Launch App
                <ArrowRightIcon className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full rounded-xl sm:w-auto"
                render={<Link href="#features" />}
              >
                Learn More
              </Button>
            </div>
          </motion.div>

          <section id="features" className="mt-16 grid gap-4 md:grid-cols-3">
            {LANDING_FEATURES.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.4 }}
              >
                <Card className="h-full rounded-2xl border-border/60 bg-card/95 shadow-sm">
                  <CardHeader className="space-y-4">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 text-primary">
                      <feature.icon className="size-5" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground">
                    {feature.description}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </section>
        </main>
      </div>
    </div>
  )
}
