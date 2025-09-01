import type { Metadata } from "next"
import { AuthCard } from "@/components/auth/auth-card"

export const metadata: Metadata = {
  title: "Sign In • Speech to Text",
}

export default function SignInPage() {
  return (
    <main className="min-h-dvh bg-background text-foreground">
      <section className="mx-auto flex min-h-dvh max-w-2xl items-center justify-center">
        <div className="w-full">
          <header className="hidden px-4 sm:block">
            <h1 className="p-8 text-balance text-center text-3xl font-semibold">
              Welcome back<span className="text-cyan-400">!</span> <span className="text-yellow-500">Sign In</span>
            </h1>
            {/* <p className="mt-2 text-center text-sm text-muted-foreground">
              Tap the mic and capture clean, structured text instantly.
            </p> */}
          </header>
          <AuthCard mode="signin" />
        </div>
      </section>
    </main>
  )
}
