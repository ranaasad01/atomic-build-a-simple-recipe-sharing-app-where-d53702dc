"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Mail, Lock, User, Eye, EyeOff, ChefHat, ArrowRight, Check } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { APP_NAME } from "@/lib/data";

const perks = [
  "Save and organize your favorite recipes",
  "Share your own creations with the community",
  "Rate and review recipes from other cooks",
  "Upload photos to showcase your dishes",
];

export default function SignUpPage() {
  const t = useTranslations();

  const [form, setForm] = useState({
    displayName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate() {
    const next: Record<string, string> = {};
    if (!form.displayName.trim()) next.displayName = t("signup.error.nameRequired");
    if (!form.email.trim()) next.email = t("signup.error.emailRequired");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = t("signup.error.emailInvalid");
    if (!form.password) next.password = t("signup.error.passwordRequired");
    else if (form.password.length < 8) next.password = t("signup.error.passwordShort");
    if (!form.confirmPassword) next.confirmPassword = t("signup.error.confirmRequired");
    else if (form.password !== form.confirmPassword)
      next.confirmPassword = t("signup.error.passwordMismatch");
    return next;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  }

  const passwordStrength = (() => {
    const p = form.password;
    if (!p) return 0;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  })();

  const strengthLabel = ["", t("signup.strength.weak"), t("signup.strength.fair"), t("signup.strength.good"), t("signup.strength.strong")][passwordStrength] ?? "";
  const strengthColor = ["", "bg-red-400", "bg-amber-400", "bg-lime-400", "bg-emerald-500"][passwordStrength] ?? "";

  return (
    <main className="min-h-screen bg-[hsl(var(--background))] flex">
      {/* Left panel — branding */}
      <div className="hidden lg:flex lg:w-[46%] xl:w-[42%] flex-col justify-between bg-[var(--accent)] p-12 relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-white/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-black/10 blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm group-hover:bg-white/30 transition-colors">
              <ChefHat className="h-5 w-5 text-white" aria-hidden="true" />
            </span>
            <span className="text-xl font-bold text-white tracking-tight">{APP_NAME}</span>
          </Link>
        </div>

        <div className="relative z-10 space-y-8">
          <div>
            <h2 className="text-4xl font-bold text-white leading-tight tracking-tight text-balance">
              {t("signup.panel.headline")}
            </h2>
            <p className="mt-4 text-white/80 text-lg leading-relaxed">
              {t("signup.panel.subheadline")}
            </p>
          </div>

          <ul className="space-y-3">
            {perks.map((perk, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.4, ease: "easeOut" }}
                className="flex items-start gap-3"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/25">
                  <Check className="h-3 w-3 text-white" aria-hidden="true" />
                </span>
                <span className="text-white/90 text-sm leading-relaxed">{perk}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <p className="relative z-10 text-white/50 text-xs">
          {t("signup.panel.footer")}
        </p>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16 sm:px-10">
        <Reveal className="w-full max-w-md">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="text-center space-y-5"
            >
              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--accent)]/15 mx-auto">
                <Check className="h-8 w-8 text-[var(--accent)]" aria-hidden="true" />
              </span>
              <h1 className="text-2xl font-bold text-[hsl(var(--foreground))] tracking-tight">
                {t("signup.success.title")}
              </h1>
              <p className="text-[hsl(var(--muted-foreground))] leading-relaxed">
                {t("signup.success.body")}
              </p>
              <Link
                href="/auth/login"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
              >
                {t("signup.success.cta")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </motion.div>
          ) : (
            <>
              {/* Header */}
              <div className="mb-8">
                <Link href="/" className="lg:hidden flex items-center gap-2 mb-6 group w-fit">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)]/10 group-hover:bg-[var(--accent)]/20 transition-colors">
                    <ChefHat className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  </span>
                  <span className="text-base font-bold text-[hsl(var(--foreground))] tracking-tight">{APP_NAME}</span>
                </Link>
                <h1 className="text-3xl font-bold text-[hsl(var(--foreground))] tracking-tight">
                  {t("signup.form.title")}
                </h1>
                <p className="mt-2 text-[hsl(var(--muted-foreground))]">
                  {t("signup.form.subtitle")}{" "}
                  <Link
                    href="/auth/login"
                    className="font-medium text-[var(--accent)] hover:underline underline-offset-4"
                  >
                    {t("signup.form.loginLink")}
                  </Link>
                </p>
              </div>

              {/* Google OAuth button */}
              <button
                type="button"
                className="w-full flex items-center justify-center gap-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3 text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] transition-colors shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
              >
                {/* Google G icon */}
                <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                {t("signup.form.googleButton")}
              </button>

              {/* Divider */}
              <div className="my-6 flex items-center gap-3">
                <div className="h-px flex-1 bg-[hsl(var(--border))]" />
                <span className="text-xs text-[hsl(var(--muted-foreground))] font-medium">
                  {t("signup.form.divider")}
                </span>
                <div className="h-px flex-1 bg-[hsl(var(--border))]" />
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Display name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="displayName"
                    className="block text-sm font-medium text-[hsl(var(--foreground))]"
                  >
                    {t("signup.form.nameLabel")}
                  </label>
                  <div className="relative">
                    <User
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]"
                      aria-hidden="true"
                    />
                    <input
                      id="displayName"
                      name="displayName"
                      type="text"
                      autoComplete="name"
                      placeholder={t("signup.form.namePlaceholder")}
                      value={form.displayName}
                      onChange={handleChange}
                      className={cn(
                        "w-full rounded-xl border bg-[hsl(var(--card))] pl-10 pr-4 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] outline-none transition-colors focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)]",
                        errors.displayName
                          ? "border-red-400 focus:ring-red-400/30"
                          : "border-[hsl(var(--border))]"
                      )}
                    />
                  </div>
                  {errors.displayName && (
                    <p className="text-xs text-red-500">{errors.displayName}</p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-[hsl(var(--foreground))]"
                  >
                    {t("signup.form.emailLabel")}
                  </label>
                  <div className="relative">
                    <Mail
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]"
                      aria-hidden="true"
                    />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder={t("signup.form.emailPlaceholder")}
                      value={form.email}
                      onChange={handleChange}
                      className={cn(
                        "w-full rounded-xl border bg-[hsl(var(--card))] pl-10 pr-4 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] outline-none transition-colors focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)]",
                        errors.email
                          ? "border-red-400 focus:ring-red-400/30"
                          : "border-[hsl(var(--border))]"
                      )}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-xs text-red-500">{errors.email}</p>
                  )}
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-[hsl(var(--foreground))]"
                  >
                    {t("signup.form.passwordLabel")}
                  </label>
                  <div className="relative">
                    <Lock
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]"
                      aria-hidden="true"
                    />
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder={t("signup.form.passwordPlaceholder")}
                      value={form.password}
                      onChange={handleChange}
                      className={cn(
                        "w-full rounded-xl border bg-[hsl(var(--card))] pl-10 pr-11 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] outline-none transition-colors focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)]",
                        errors.password
                          ? "border-red-400 focus:ring-red-400/30"
                          : "border-[hsl(var(--border))]"
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? t("signup.form.hidePassword") : t("signup.form.showPassword")}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {/* Strength meter */}
                  {form.password && (
                    <div className="space-y-1">
                      <div className="flex gap-1">
                        {[1, 2, 3, 4].map((n) => (
                          <div
                            key={n}
                            className={cn(
                              "h-1 flex-1 rounded-full transition-colors duration-300",
                              n <= passwordStrength ? strengthColor : "bg-[hsl(var(--border))]"
                            )}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-[hsl(var(--muted-foreground))]">
                        {t("signup.form.strengthPrefix")} <span className="font-medium">{strengthLabel}</span>
                      </p>
                    </div>
                  )}
                  {errors.password && (
                    <p className="text-xs text-red-500">{errors.password}</p>
                  )}
                </div>

                {/* Confirm password */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="confirmPassword"
                    className="block text-sm font-medium text-[hsl(var(--foreground))]"
                  >
                    {t("signup.form.confirmLabel")}
                  </label>
                  <div className="relative">
                    <Lock
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]"
                      aria-hidden="true"
                    />
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      autoComplete="new-password"
                      placeholder={t("signup.form.confirmPlaceholder")}
                      value={form.confirmPassword}
                      onChange={handleChange}
                      className={cn(
                        "w-full rounded-xl border bg-[hsl(var(--card))] pl-10 pr-11 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] outline-none transition-colors focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)]",
                        errors.confirmPassword
                          ? "border-red-400 focus:ring-red-400/30"
                          : "border-[hsl(var(--border))]"
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((v) => !v)}
                      aria-label={showConfirm ? t("signup.form.hidePassword") : t("signup.form.showPassword")}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
                    >
                      {showConfirm ? (
                        <EyeOff className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-xs text-red-500">{errors.confirmPassword}</p>
                  )}
                </div>

                {/* Terms */}
                <p className="text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {t("signup.form.termsPrefix")}{" "}
                  <Link href="/terms" className="text-[var(--accent)] hover:underline underline-offset-4">
                    {t("signup.form.termsLink")}
                  </Link>{" "}
                  {t("signup.form.termsAnd")}{" "}
                  <Link href="/privacy" className="text-[var(--accent)] hover:underline underline-offset-4">
                    {t("signup.form.privacyLink")}
                  </Link>
                  .
                </p>

                {/* Submit */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: loading ? 1 : 1.015 }}
                  whileTap={{ scale: loading ? 1 : 0.98 }}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_2px_12px_rgba(0,0,0,0.12)] hover:opacity-90 disabled:opacity-60 transition-opacity"
                >
                  {loading ? (
                    <>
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
                      {t("signup.form.submitting")}
                    </>
                  ) : (
                    <>
                      {t("signup.form.submitButton")}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </motion.button>
              </form>
            </>
          )}
        </Reveal>
      </div>
    </main>
  );
}