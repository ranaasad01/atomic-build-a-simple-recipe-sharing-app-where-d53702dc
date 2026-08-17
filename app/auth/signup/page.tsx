"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, EyeOff, Mail, Lock, User, CheckCircle, AlertCircle, Chrome } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer } from "@/lib/motion";

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
}

function GoogleIcon() {
  return (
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
}

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: "At least 8 characters", pass: password.length >= 8 },
    { label: "One uppercase letter", pass: /[A-Z]/.test(password) },
    { label: "One number", pass: /[0-9]/.test(password) },
    { label: "One special character", pass: /[^A-Za-z0-9]/.test(password) },
  ];
  const score = checks.filter((c) => c.pass).length;
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"][score];
  const strengthColor = ["", "bg-red-500", "bg-orange-400", "bg-yellow-400", "bg-green-500"][score];

  if (!password) return null;

  return (
    <div className="mt-2 space-y-2">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={cn(
              "h-1 flex-1 rounded-full transition-all duration-300",
              i <= score ? strengthColor : "bg-[hsl(var(--border))]"
            )}
          />
        ))}
      </div>
      <p className="text-xs text-[hsl(var(--muted-foreground))]">
        Strength: <span className="font-medium text-[hsl(var(--foreground))]">{strengthLabel}</span>
      </p>
      <ul className="space-y-1">
        {checks.map((c) => (
          <li key={c.label} className="flex items-center gap-1.5 text-xs">
            <CheckCircle
              className={cn("h-3.5 w-3.5 transition-colors", c.pass ? "text-green-500" : "text-[hsl(var(--border))]")}
            />
            <span className={cn(c.pass ? "text-[hsl(var(--foreground))]" : "text-[hsl(var(--muted-foreground))]")}>
              {c.label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="fixed top-6 left-1/2 z-50 -translate-x-1/2 flex items-center gap-3 rounded-2xl border border-green-500/20 bg-green-500/10 px-5 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.12)] backdrop-blur-sm"
    >
      <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
      <span className="text-sm font-medium text-[hsl(var(--foreground))]">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </motion.div>
  );
}

export default function SignUpPage() {
  const t = useTranslations();

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t("signup.errors.nameRequired");
    } else if (formData.name.trim().length < 2) {
      newErrors.name = t("signup.errors.nameTooShort");
    }

    if (!formData.email.trim()) {
      newErrors.email = t("signup.errors.emailRequired");
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = t("signup.errors.emailInvalid");
    }

    if (!formData.password) {
      newErrors.password = t("signup.errors.passwordRequired");
    } else if (formData.password.length < 8) {
      newErrors.password = t("signup.errors.passwordTooShort");
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = t("signup.errors.confirmRequired");
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = t("signup.errors.passwordMismatch");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsLoading(false);
    setToastMessage(t("signup.successToast"));
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const handleGoogleSignUp = async () => {
    setIsGoogleLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsGoogleLoading(false);
    setToastMessage(t("signup.googleSuccessToast"));
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  return (
    <>
      <AnimatePresence>
        {showToast && (
          <Toast message={toastMessage} onClose={() => setShowToast(false)} />
        )}
      </AnimatePresence>

      <main className="min-h-screen bg-[hsl(var(--background))]">
        <div className="grid min-h-screen lg:grid-cols-2">
          {/* Left — decorative food image */}
          <div className="relative hidden lg:block">
            <img
              src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/30361fea3e9f401ca485fa1b1da66f64.webp"
              alt="Fresh colorful ingredients arranged beautifully"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/60 via-black/30 to-black/60" />
            <div className="absolute inset-0 flex flex-col justify-end p-12">
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                <motion.div variants={fadeInUp}>
                  <span className="inline-block rounded-full border border-white/30 bg-[var(--foreground)]/20 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
                    {t("signup.decorative.badge")}
                  </span>
                </motion.div>
                <motion.h2
                  variants={fadeInUp}
                  className="text-4xl font-bold leading-tight tracking-tight text-white"
                >
                  {t("signup.decorative.headline")}
                </motion.h2>
                <motion.p variants={fadeInUp} className="max-w-sm text-base leading-relaxed text-white/80">
                  {t("signup.decorative.subtext")}
                </motion.p>
                <motion.div variants={fadeInUp} className="flex items-center gap-4 pt-2">
                  <div className="flex -space-x-2">
                    {[
                      "/images/chef-avatar-woman.jpg",
                      "/images/chef-avatar-man.jpg",
                      "/images/chef-avatar-person.jpg",
                    ].map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt="Community member"
                        className="h-9 w-9 rounded-full border-2 border-white object-cover"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-white/80">
                    <span className="font-semibold text-white">12,400+</span> {t("signup.decorative.communityLabel")}
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Right — sign-up form */}
          <div className="flex items-center justify-center px-6 py-16 sm:px-12 lg:px-16">
            <div className="w-full max-w-md">
              <Reveal>
                <div className="mb-8">
                  <Link
                    href="/"
                    className="mb-6 inline-flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))]"
                  >
                    <span aria-hidden="true">←</span>
                    {t("signup.backHome")}
                  </Link>
                  <h1 className="text-3xl font-bold tracking-tight text-[hsl(var(--foreground))]">
                    {t("signup.heading")}
                  </h1>
                  <p className="mt-2 text-[hsl(var(--muted-foreground))]">
                    {t("signup.subheading")}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                {/* Google OAuth button */}
                <motion.button
                  onClick={handleGoogleSignUp}
                  disabled={isGoogleLoading || isLoading}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="flex w-full items-center justify-center gap-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3 text-sm font-medium text-[hsl(var(--foreground))] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-all duration-200 hover:bg-[hsl(var(--muted))] hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  {isGoogleLoading ? (
                    <svg className="h-5 w-5 animate-spin text-[hsl(var(--muted-foreground))]" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                  ) : (
                    <GoogleIcon />
                  )}
                  {t("signup.googleButton")}
                </motion.button>

                <div className="my-6 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[hsl(var(--border))]" />
                  <span className="text-xs text-[hsl(var(--muted-foreground))]">{t("signup.orDivider")}</span>
                  <div className="h-px flex-1 bg-[hsl(var(--border))]" />
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  {/* Full name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium text-[hsl(var(--foreground))]"
                    >
                      {t("signup.form.nameLabel")}
                    </label>
                    <div className="relative">
                      <User
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
                        aria-hidden="true"
                      />
                      <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={formData.name}
                        onChange={handleChange("name")}
                        placeholder={t("signup.form.namePlaceholder")}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-error" : undefined}
                        className={cn(
                          "w-full rounded-xl border bg-[hsl(var(--card))] py-3 pl-10 pr-4 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]",
                          errors.name
                            ? "border-red-500 focus:ring-red-500/30"
                            : "border-[hsl(var(--border))] hover:border-[var(--accent)]/40"
                        )}
                      />
                    </div>
                    <AnimatePresence>
                      {errors.name && (
                        <motion.p
                          id="name-error"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2 }}
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.name}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium text-[hsl(var(--foreground))]"
                    >
                      {t("signup.form.emailLabel")}
                    </label>
                    <div className="relative">
                      <Mail
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
                        aria-hidden="true"
                      />
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={handleChange("email")}
                        placeholder={t("signup.form.emailPlaceholder")}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-error" : undefined}
                        className={cn(
                          "w-full rounded-xl border bg-[hsl(var(--card))] py-3 pl-10 pr-4 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]",
                          errors.email
                            ? "border-red-500 focus:ring-red-500/30"
                            : "border-[hsl(var(--border))] hover:border-[var(--accent)]/40"
                        )}
                      />
                    </div>
                    <AnimatePresence>
                      {errors.email && (
                        <motion.p
                          id="email-error"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2 }}
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Password */}
                  <div>
                    <label
                      htmlFor="password"
                      className="mb-1.5 block text-sm font-medium text-[hsl(var(--foreground))]"
                    >
                      {t("signup.form.passwordLabel")}
                    </label>
                    <div className="relative">
                      <Lock
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
                        aria-hidden="true"
                      />
                      <input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={formData.password}
                        onChange={handleChange("password")}
                        placeholder={t("signup.form.passwordPlaceholder")}
                        aria-invalid={!!errors.password}
                        aria-describedby={errors.password ? "password-error" : undefined}
                        className={cn(
                          "w-full rounded-xl border bg-[hsl(var(--card))] py-3 pl-10 pr-11 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]",
                          errors.password
                            ? "border-red-500 focus:ring-red-500/30"
                            : "border-[hsl(var(--border))] hover:border-[var(--accent)]/40"
                        )}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                        aria-label={showPassword ? t("signup.form.hidePassword") : t("signup.form.showPassword")}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    <AnimatePresence>
                      {errors.password && (
                        <motion.p
                          id="password-error"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2 }}
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.password}
                        </motion.p>
                      )}
                    </AnimatePresence>
                    <PasswordStrength password={formData.password} />
                  </div>

                  {/* Confirm password */}
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="mb-1.5 block text-sm font-medium text-[hsl(var(--foreground))]"
                    >
                      {t("signup.form.confirmLabel")}
                    </label>
                    <div className="relative">
                      <Lock
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
                        aria-hidden="true"
                      />
                      <input
                        id="confirmPassword"
                        type={showConfirm ? "text" : "password"}
                        autoComplete="new-password"
                        value={formData.confirmPassword}
                        onChange={handleChange("confirmPassword")}
                        placeholder={t("signup.form.confirmPlaceholder")}
                        aria-invalid={!!errors.confirmPassword}
                        aria-describedby={errors.confirmPassword ? "confirm-error" : undefined}
                        className={cn(
                          "w-full rounded-xl border bg-[hsl(var(--card))] py-3 pl-10 pr-11 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]",
                          errors.confirmPassword
                            ? "border-red-500 focus:ring-red-500/30"
                            : formData.confirmPassword && formData.password === formData.confirmPassword
                            ? "border-green-500 focus:ring-green-500/30"
                            : "border-[hsl(var(--border))] hover:border-[var(--accent)]/40"
                        )}
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm((v) => !v)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                        aria-label={showConfirm ? t("signup.form.hidePassword") : t("signup.form.showPassword")}
                      >
                        {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    <AnimatePresence>
                      {errors.confirmPassword && (
                        <motion.p
                          id="confirm-error"
                          role="alert"
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2 }}
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-500"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.confirmPassword}
                        </motion.p>
                      )}
                    </AnimatePresence>
                    {formData.confirmPassword && formData.password === formData.confirmPassword && !errors.confirmPassword && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-green-500"
                      >
                        <CheckCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {t("signup.form.passwordsMatch")}
                      </motion.p>
                    )}
                  </div>

                  {/* Terms */}
                  <p className="text-xs leading-relaxed text-[hsl(var(--muted-foreground))]">
                    {t("signup.form.termsPrefix")}{" "}
                    <Link href="/terms" className="text-[var(--accent)] underline-offset-2 hover:underline">
                      {t("signup.form.termsLink")}
                    </Link>{" "}
                    {t("signup.form.termsAnd")}{" "}
                    <Link href="/privacy" className="text-[var(--accent)] underline-offset-2 hover:underline">
                      {t("signup.form.privacyLink")}
                    </Link>
                    .
                  </p>

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={isLoading || isGoogleLoading}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3.5 text-sm font-semibold text-[hsl(var(--background))] shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-all duration-200 hover:brightness-105 hover:shadow-[0_6px_20px_rgba(0,0,0,0.16)] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
                  >
                    {isLoading ? (
                      <>
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                        </svg>
                        {t("signup.form.submitting")}
                      </>
                    ) : (
                      t("signup.form.submitButton")
                    )}
                  </motion.button>
                </form>
              </Reveal>

              <Reveal delay={0.15}>
                <p className="mt-6 text-center text-sm text-[hsl(var(--muted-foreground))]">
                  {t("signup.loginPrompt")}{" "}
                  <Link
                    href="/auth/login"
                    className="font-medium text-[var(--accent)] underline-offset-2 hover:underline"
                  >
                    {t("signup.loginLink")}
                  </Link>
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}