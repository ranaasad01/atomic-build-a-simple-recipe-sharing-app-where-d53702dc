"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Lock, Eye, EyeOff, AlertCircle, Loader2, Chrome } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";

const GOOGLE_ICON = (
  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

export default function LoginPage() {
  const t = useTranslations();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError(t("login.errorRequired"));
      return;
    }

    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setIsLoading(false);

    // Mock: treat any non-matching credentials as invalid
    if (password.length < 6) {
      setError(t("login.errorInvalid"));
      return;
    }

    // Mock success — in a real app, redirect to /home
    setError(null);
  };

  const handleGoogle = async () => {
    setIsGoogleLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsGoogleLoading(false);
  };

  return (
    <main className="min-h-screen bg-[hsl(var(--background))] flex items-center justify-center px-4 py-16">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 h-[500px] w-[700px] rounded-full bg-[var(--accent)]/6 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[400px] rounded-full bg-[var(--accent)]/4 blur-[100px]" />
      </div>

      <div className="relative w-full max-w-md">
        <Reveal>
          {/* Card */}
          <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-[0_2px_4px_rgba(0,0,0,0.04),0_16px_48px_-12px_rgba(0,0,0,0.12)] p-8 sm:p-10">

            {/* Header */}
            <div className="mb-8 text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-2 mb-6 group"
                aria-label={t("login.backHome")}
              >
                <span className="text-2xl font-bold tracking-tight text-[hsl(var(--foreground))] group-hover:text-[var(--accent)] transition-colors duration-200">
                  Recipe<span className="text-[var(--accent)]">Share</span>
                </span>
              </Link>
              <h1 className="text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]">
                {t("login.heading")}
              </h1>
              <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
                {t("login.subheading")}
              </p>
            </div>

            {/* Error toast */}
            <AnimatePresence>
              {error && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  role="alert"
                  className="mb-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800/40 dark:bg-red-900/20 dark:text-red-400"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Google OAuth */}
            <motion.button
              type="button"
              onClick={handleGoogle}
              disabled={isGoogleLoading || isLoading}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className={cn(
                "w-full flex items-center justify-center gap-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3 text-sm font-medium text-[hsl(var(--foreground))] transition-all duration-200",
                "hover:bg-[hsl(var(--muted))] hover:border-[hsl(var(--border))]/80",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2",
                "disabled:opacity-60 disabled:cursor-not-allowed"
              )}
              aria-label={t("login.googleButton")}
            >
              {isGoogleLoading ? (
                <Loader2 className="h-5 w-5 animate-spin text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
              ) : (
                GOOGLE_ICON
              )}
              <span>{t("login.googleButton")}</span>
            </motion.button>

            {/* Divider */}
            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-[hsl(var(--border))]" />
              <span className="text-xs text-[hsl(var(--muted-foreground))] font-medium uppercase tracking-wider">
                {t("login.divider")}
              </span>
              <div className="h-px flex-1 bg-[hsl(var(--border))]" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5"
                >
                  {t("login.emailLabel")}
                </label>
                <div className="relative">
                  <Mail
                    className={cn(
                      "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-200",
                      focusedField === "email"
                        ? "text-[var(--accent)]"
                        : "text-[hsl(var(--muted-foreground))]"
                    )}
                    aria-hidden="true"
                  />
                  <motion.input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    placeholder={t("login.emailPlaceholder")}
                    animate={{
                      boxShadow:
                        focusedField === "email"
                          ? "0 0 0 2px var(--accent)"
                          : "0 0 0 0px transparent",
                    }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      "w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] pl-10 pr-4 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]",
                      "outline-none transition-colors duration-200",
                      "focus:border-[var(--accent)]",
                      "disabled:opacity-60"
                    )}
                    disabled={isLoading}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-[hsl(var(--foreground))]"
                  >
                    {t("login.passwordLabel")}
                  </label>
                  <Link
                    href="/auth/forgot-password"
                    className="text-xs text-[var(--accent)] hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] rounded"
                  >
                    {t("login.forgotPassword")}
                  </Link>
                </div>
                <div className="relative">
                  <Lock
                    className={cn(
                      "absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors duration-200",
                      focusedField === "password"
                        ? "text-[var(--accent)]"
                        : "text-[hsl(var(--muted-foreground))]"
                    )}
                    aria-hidden="true"
                  />
                  <motion.input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onFocus={() => setFocusedField("password")}
                    onBlur={() => setFocusedField(null)}
                    placeholder={t("login.passwordPlaceholder")}
                    animate={{
                      boxShadow:
                        focusedField === "password"
                          ? "0 0 0 2px var(--accent)"
                          : "0 0 0 0px transparent",
                    }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      "w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] pl-10 pr-12 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]",
                      "outline-none transition-colors duration-200",
                      "focus:border-[var(--accent)]",
                      "disabled:opacity-60"
                    )}
                    disabled={isLoading}
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] rounded"
                    aria-label={showPassword ? t("login.hidePassword") : t("login.showPassword")}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={isLoading || isGoogleLoading}
                whileHover={{ scale: isLoading ? 1 : 1.01 }}
                whileTap={{ scale: isLoading ? 1 : 0.99 }}
                className={cn(
                  "mt-2 w-full flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(0,0,0,0.15)] transition-all duration-200",
                  "hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2",
                  "disabled:opacity-60 disabled:cursor-not-allowed"
                )}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>{t("login.loadingButton")}</span>
                  </>
                ) : (
                  <span>{t("login.submitButton")}</span>
                )}
              </motion.button>
            </form>

            {/* Sign up link */}
            <p className="mt-6 text-center text-sm text-[hsl(var(--muted-foreground))]">
              {t("login.noAccount")}{" "}
              <Link
                href="/auth/signup"
                className="font-medium text-[var(--accent)] hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent)] rounded"
              >
                {t("login.signupLink")}
              </Link>
            </p>
          </div>
        </Reveal>

        {/* Terms note */}
        <Reveal delay={0.1}>
          <p className="mt-5 text-center text-xs text-[hsl(var(--muted-foreground))] leading-relaxed px-4">
            {t("login.terms")}{" "}
            <Link href="/terms" className="underline hover:text-[hsl(var(--foreground))] transition-colors">
              {t("login.termsLink")}
            </Link>{" "}
            {t("login.and")}{" "}
            <Link href="/privacy" className="underline hover:text-[hsl(var(--foreground))] transition-colors">
              {t("login.privacyLink")}
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </main>
  );
}