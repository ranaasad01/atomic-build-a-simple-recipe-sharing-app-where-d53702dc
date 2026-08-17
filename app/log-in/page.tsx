"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, ArrowRight, Chrome } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { APP_NAME } from "@/lib/data";

export default function LogInPage() {
  const t = useTranslations();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!email.trim() || !password.trim()) {
      setError(t("login.errorEmpty"));
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsLoading(false);
    // Mock success — in production, call your auth provider here
  };

  const handleGoogle = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsLoading(false);
  };

  return (
    <main className="min-h-screen flex">
      {/* Left panel — decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[var(--accent)] flex-col justify-between p-12">
        {/* Background texture */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)] via-[var(--accent)] to-[var(--accent-dark)] opacity-90" />

        {/* Content */}
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 text-white/90 font-semibold text-lg tracking-tight">
            <span className="text-2xl">🍳</span>
            {APP_NAME}
          </span>
        </div>

        <div className="relative z-10 space-y-6">
          <h2 className="text-4xl font-bold text-white leading-tight tracking-tight">
            {t("login.panel.heading")}
          </h2>
          <p className="text-white/80 text-lg leading-relaxed">
            {t("login.panel.subheading")}
          </p>

          {/* Testimonial card */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-5 mt-8">
            <p className="text-white/90 text-sm leading-relaxed italic">
              {t("login.panel.quote")}
            </p>
            <div className="mt-4 flex items-center gap-3">
              <img
                src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/58c2b16506ec49e78e3ddcabf8b6d8c7.jpg"
                alt="Sofia Reyes"
                className="h-9 w-9 rounded-full object-cover ring-2 ring-white/30"
              />
              <div>
                <p className="text-white text-sm font-semibold">Sofia Reyes</p>
                <p className="text-white/60 text-xs">{t("login.panel.quoteRole")}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex gap-6 text-white/60 text-sm">
          <span>{t("login.panel.stat1")}</span>
          <span>·</span>
          <span>{t("login.panel.stat2")}</span>
          <span>·</span>
          <span>{t("login.panel.stat3")}</span>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-6 py-16 bg-[hsl(var(--background))]">
        <div className="w-full max-w-md">
          <Reveal>
            <div className="mb-8">
              <h1 className="text-3xl font-bold tracking-tight text-[hsl(var(--foreground))]">
                {t("login.heading")}
              </h1>
              <p className="mt-2 text-[hsl(var(--muted-foreground))]">
                {t("login.subheading")}{" "}
                <Link
                  href="/auth/signup"
                  className="text-[var(--accent)] font-medium hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                >
                  {t("login.signupLink")}
                </Link>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            {/* Google OAuth */}
            <motion.button
              onClick={handleGoogle}
              disabled={isLoading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full flex items-center justify-center gap-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3 text-sm font-medium text-[hsl(var(--foreground))] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)] transition-all duration-200 hover:bg-[hsl(var(--muted))] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Chrome className="h-5 w-5 text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
              {t("login.googleButton")}
            </motion.button>

            {/* Divider */}
            <div className="my-6 flex items-center gap-4">
              <div className="flex-1 h-px bg-[hsl(var(--border))]" />
              <span className="text-xs text-[hsl(var(--muted-foreground))] uppercase tracking-widest">
                {t("login.divider")}
              </span>
              <div className="flex-1 h-px bg-[hsl(var(--border))]" />
            </div>

            {/* Email/password form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[hsl(var(--foreground))]"
                >
                  {t("login.emailLabel")}
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]"
                    aria-hidden="true"
                  />
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("login.emailPlaceholder")}
                    className={cn(
                      "w-full rounded-xl border bg-[hsl(var(--card))] pl-10 pr-4 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent",
                      error
                        ? "border-red-400 focus:ring-red-400"
                        : "border-[hsl(var(--border))]"
                    )}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-[hsl(var(--foreground))]"
                  >
                    {t("login.passwordLabel")}
                  </label>
                  <Link
                    href="/auth/forgot-password"
                    className="text-xs text-[var(--accent)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                  >
                    {t("login.forgotPassword")}
                  </Link>
                </div>
                <div className="relative">
                  <Lock
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]"
                    aria-hidden="true"
                  />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t("login.passwordPlaceholder")}
                    className={cn(
                      "w-full rounded-xl border bg-[hsl(var(--card))] pl-10 pr-11 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent",
                      error
                        ? "border-red-400 focus:ring-red-400"
                        : "border-[hsl(var(--border))]"
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? t("login.hidePassword") : t("login.showPassword")}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Error message */}
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-red-500 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg px-3 py-2"
                  role="alert"
                >
                  {error}
                </motion.p>
              )}

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.08),0_4px_16px_-4px_rgba(0,0,0,0.2)] transition-all duration-200 hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4 animate-spin"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      />
                    </svg>
                    {t("login.loadingButton")}
                  </span>
                ) : (
                  <>
                    {t("login.submitButton")}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </motion.button>
            </form>
          </Reveal>

          {/* Demo hint */}
          <Reveal delay={0.16}>
            <div className="mt-6 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--muted))]/50 px-4 py-3">
              <p className="text-xs text-[hsl(var(--muted-foreground))] text-center leading-relaxed">
                {t("login.demoHint")}
              </p>
            </div>
          </Reveal>

          {/* Terms */}
          <Reveal delay={0.2}>
            <p className="mt-6 text-center text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
              {t("login.terms.prefix")}{" "}
              <Link href="/terms" className="underline hover:text-[hsl(var(--foreground))] transition-colors">
                {t("login.terms.termsLink")}
              </Link>{" "}
              {t("login.terms.and")}{" "}
              <Link href="/privacy" className="underline hover:text-[hsl(var(--foreground))] transition-colors">
                {t("login.terms.privacyLink")}
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </div>
    </main>
  );
}