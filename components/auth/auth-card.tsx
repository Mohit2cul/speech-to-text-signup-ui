"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, Eye, EyeOff, User2 } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { SocialButtons } from "./social-buttons"

type Props = {
  mode: "signin" | "signup"
  onSubmit?: (data: Record<string, string>) => void
}

export function AuthCard({ mode, onSubmit }: Props) {
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const title = mode === "signin" ? "Sign In" : "Sign Up"
  const submitLabel = mode === "signin" ? "Sign In" : "Create Account"

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    onSubmit?.(Object.fromEntries(fd) as Record<string, string>)
  }

  return (
    <div className="mx-auto w-full max-w-sm px-4 py-8 sm:px-0">
      <div className="mb-6 flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm">Back</span>
        </Link>
        <ThemeToggle />
      </div>

      <Card className="border-border/60 bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/50">
        <CardHeader className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full border border-border/60">
              <User2 className="h-5 w-5 text-cyan-400" />
            </div>
            <CardTitle className="text-pretty text-2xl font-semibold">{title}</CardTitle>
          </div>
          <p className="text-sm text-muted-foreground">
            {mode === "signin"
              ? "Welcome back. Continue where you left off."
              : "Create your account to save transcriptions."}
          </p>
        </CardHeader>

        <CardContent className="space-y-5">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                inputMode="email"
                placeholder="you@example.com"
                required
                className="h-11 rounded-xl"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  required
                  className="h-11 rounded-xl pr-10"
                />
                <button
                  type="button"
                  aria-label={showPass ? "Hide password" : "Show password"}
                  onClick={() => setShowPass((s) => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPass ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              {mode === "signin" && (
                <div className="mt-1">
                  <Link href="/forgot-password" className="text-sm text-muted-foreground hover:text-cyan-500">
                    Forgot password?
                  </Link>
                </div>
              )}
            </div>

            {mode === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="confirm">Confirm password</Label>
                <div className="relative">
                  <Input
                    id="confirm"
                    name="confirm"
                    type={showConfirm ? "text" : "password"}
                    placeholder="••••••••"
                    required
                    className="h-11 rounded-xl pr-10"
                  />
                  <button
                    type="button"
                    aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                    onClick={() => setShowConfirm((s) => !s)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showConfirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>
            )}

            <Button
              type="submit"
              className="h-11 w-full rounded-xl bg-cyan-500 text-white hover:bg-cyan-600 focus-visible:ring-cyan-500"
            >
              {submitLabel}
            </Button>
          </form>

          <div className="flex items-center gap-3">
            <Separator className="flex-1" />
            <span className="text-xs text-muted-foreground">or</span>
            <Separator className="flex-1" />
          </div>

          <SocialButtons
            onGoogle={() => console.log("[v0] Google auth")}
            onGithub={() => console.log("[v0] GitHub auth")}
          />

          <p className="text-center text-sm text-muted-foreground">
            {mode === "signin" ? (
              <>
                New here?{" "}
                <Link href="/sign-up" className="font-medium text-cyan-500 hover:text-cyan-400">
                  Create an account
                </Link>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link href="/sign-in" className="font-medium text-cyan-500 hover:text-cyan-400">
                  Sign in
                </Link>
              </>
            )}
          </p>
        </CardContent>
      </Card>
{/* 
      <div className="mt-6 text-center text-xs text-muted-foreground">
        Tip: Your voice, neatly structured. <span className="text-yellow-500">Low‑latency</span> •{" "}
        <span className="text-cyan-400">Real‑time</span>
      </div> */}
    </div>
  )
}
