"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import { Star, Clock, Users, ChefHat, ArrowRight, Heart, BookOpen, Upload, MessageCircle } from 'lucide-react';
import Link from "next/link";
import { cn } from "@/lib/utils";

const FEATURED_RECIPES = [
  {
    id: "1",
    title: "Creamy Tuscan Garlic Pasta",
    author: "Sofia Marchetti",
    category: "Dinner",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/69c78a2f27df4d90b08949db62f2be57.jpg",
    rating: 4.9,
    reviewCount: 142,
    prepTime: 10,
    cookTime: 25,
    tags: ["Vegetarian", "Italian"],
  },
  {
    id: "2",
    title: "Fluffy Blueberry Pancakes",
    author: "James Okafor",
    category: "Breakfast",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/f35327cc89b84825ad4909ec2225c076.jpg",
    rating: 4.8,
    reviewCount: 98,
    prepTime: 5,
    cookTime: 15,
    tags: ["Vegetarian", "Quick"],
  },
  {
    id: "3",
    title: "Mango Coconut Chia Pudding",
    author: "Priya Nair",
    category: "Dessert",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/99a942eb646747ea92caedd734acc791.jpg",
    rating: 4.7,
    reviewCount: 76,
    prepTime: 10,
    cookTime: 0,
    tags: ["Vegan", "Gluten-Free"],
  },
];

const TESTIMONIALS = [
  {
    id: "t1",
    name: "Elena Vasquez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena%20Vasquez",
    role: "Home Cook",
    quote: "RecipeShare completely changed how I plan meals. I discovered so many incredible dishes from cooks around the world.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Marcus Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus%20Chen",
    role: "Food Blogger",
    quote: "The community here is so warm and encouraging. My recipes have reached thousands of people I never would have found otherwise.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Amara Diallo",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Amara%20Diallo",
    role: "Pastry Enthusiast",
    quote: "I love how easy it is to save favorites and come back to them. The ratings help me pick the best version every time.",
    rating: 5,
  },
];

const STATS = [
  { value: "48K+", label: "Recipes Shared" },
  { value: "120K+", label: "Home Cooks" },
  { value: "4.8", label: "Avg. Rating" },
  { value: "200+", label: "Countries" },
];

const VALUE_PROPS = [
  {
    icon: Upload,
    title: "Share Your Creations",
    description: "Upload photos, write step-by-step instructions, and share the recipes you love with a global community of food enthusiasts.",
  },
  {
    icon: Heart,
    title: "Save Your Favorites",
    description: "Bookmark any recipe with one tap. Build your personal collection and access it anytime, from any device.",
  },
  {
    icon: MessageCircle,
    title: "Ratings and Reviews",
    description: "Leave honest reviews, rate dishes you have tried, and help others discover the very best recipes in every category.",
  },
  {
    icon: BookOpen,
    title: "Discover New Flavors",
    description: "Browse thousands of recipes filtered by category, dietary preference, cook time, and more. Something new every day.",
  },
];

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={cn(
            "h-3.5 w-3.5",
            n <= Math.round(rating)
              ? "fill-[var(--accent)] text-[var(--accent)]"
              : "fill-transparent text-[hsl(var(--border))]"
          )}
        />
      ))}
    </div>
  );
}

export default function HomePage() {
  const t = useTranslations();

  return (
    <main className="overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <Reveal>
        <section className="relative min-h-[92vh] flex items-center">
          {/* Background mesh */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 60% 40%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 70%), radial-gradient(ellipse 50% 40% at 20% 80%, color-mix(in srgb, var(--accent) 6%, transparent), transparent 60%)",
            }}
          />

          <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-6"
            >
              <motion.div variants={fadeInUp}>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  <ChefHat className="h-3.5 w-3.5" aria-hidden="true" />
                  {t("hero.badge")}
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-5xl font-extrabold tracking-tight text-[hsl(var(--foreground))] leading-[1.08] text-balance lg:text-6xl"
              >
                {t("hero.headline")}
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="max-w-lg text-lg leading-relaxed text-[hsl(var(--muted-foreground))]"
              >
                {t("hero.subhead")}
              </motion.p>

              <motion.div variants={fadeInUp} className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-semibold text-[var(--accent-foreground)] shadow-[0_2px_12px_rgba(0,0,0,0.12)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_4px_20px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
                >
                  {t("hero.cta_primary")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/recipes"
                  className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-7 py-3 text-sm font-semibold text-[hsl(var(--foreground))] transition-all duration-300 hover:border-[var(--accent)]/50 hover:bg-[var(--accent)]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
                >
                  {t("hero.cta_secondary")}
                </Link>
              </motion.div>

              {/* Mini social proof */}
              <motion.div variants={fadeInUp} className="flex items-center gap-3 pt-2">
                <div className="flex -space-x-2">
                  {[
                    "/images/avatar-mini-1.jpg",
                    "/images/avatar-mini-2.jpg",
                    "/images/avatar-mini-3.jpg",
                    "/images/avatar-mini-4.jpg",
                  ].map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      className="h-8 w-8 rounded-full border-2 border-[hsl(var(--background))] object-cover"
                    />
                  ))}
                </div>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">
                  <span className="font-semibold text-[hsl(var(--foreground))]">120,000+</span>{" "}
                  {t("hero.social_proof")}
                </p>
              </motion.div>
            </motion.div>

            {/* Right: hero image collage */}
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="relative hidden lg:block"
            >
              <div className="relative h-[520px]">
                {/* Main image */}
                <div className="absolute left-0 top-0 h-[340px] w-[300px] overflow-hidden rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.14)] border border-[hsl(var(--border))]">
                  <img
                    src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/cce94507da724279bff307063c1e7e3b.png"
                    alt="A beautifully plated recipe"
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* Secondary image */}
                <div className="absolute bottom-0 right-0 h-[280px] w-[260px] overflow-hidden rounded-3xl shadow-[0_8px_40px_rgba(0,0,0,0.14)] border border-[hsl(var(--border))]">
                  <img
                    src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/3d0c263cf5aa4400a606549b0f7e97bd.png"
                    alt="Cooking preparation"
                    className="h-full w-full object-cover"
                  />
                </div>
                {/* Floating rating card */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.5, ease: "easeOut" }}
                  className="absolute bottom-24 left-[220px] z-10 flex items-center gap-3 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3 shadow-[0_4px_24px_rgba(0,0,0,0.12)]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)]/15">
                    <Star className="h-4 w-4 fill-[var(--accent)] text-[var(--accent)]" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[hsl(var(--foreground))]">4.9 / 5.0</p>
                    <p className="text-[10px] text-[hsl(var(--muted-foreground))]">142 reviews</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── STATS BAR ────────────────────────────────────────────────── */}
      <Reveal>
        <section className="border-y border-[hsl(var(--border))] bg-[hsl(var(--card))]">
          <div className="mx-auto max-w-7xl px-6 py-10">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.07}>
                  <div className="flex flex-col items-center gap-1 text-center">
                    <span className="text-3xl font-extrabold tracking-tight text-[var(--accent)]">
                      {s.value}
                    </span>
                    <span className="text-sm text-[hsl(var(--muted-foreground))]">{s.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── FEATURED RECIPES ─────────────────────────────────────────── */}
      <Reveal>
        <section id="featured" className="py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  {t("featured.eyebrow")}
                </p>
                <h2 className="text-4xl font-extrabold tracking-tight text-[hsl(var(--foreground))] text-balance">
                  {t("featured.heading")}
                </h2>
              </div>
              <Link
                href="/recipes"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent)] transition-all hover:gap-2.5"
              >
                {t("featured.view_all")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURED_RECIPES.map((recipe, i) => (
                <Reveal key={recipe.id} delay={i * 0.09}>
                  <Link
                    href={`/recipes/detail`}
                    className="group block overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_4px_32px_-8px_rgba(0,0,0,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
                  >
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={recipe.image}
                        alt={recipe.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-[hsl(var(--background))]/90 px-3 py-1 text-xs font-semibold text-[hsl(var(--foreground))] backdrop-blur-sm">
                        {recipe.category}
                      </span>
                    </div>
                    <div className="p-5">
                      <h3 className="mb-1 text-base font-bold leading-snug text-[hsl(var(--foreground))] group-hover:text-[var(--accent)] transition-colors">
                        {recipe.title}
                      </h3>
                      <p className="mb-3 text-xs text-[hsl(var(--muted-foreground))]">
                        {t("recipe_card.by")} {recipe.author}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <StarRow rating={recipe.rating} />
                          <span className="text-xs font-semibold text-[hsl(var(--foreground))]">
                            {recipe.rating}
                          </span>
                          <span className="text-xs text-[hsl(var(--muted-foreground))]">
                            ({recipe.reviewCount})
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))]">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {(recipe.prepTime ?? 0) + (recipe.cookTime ?? 0)} {t("recipe_card.min")}
                        </div>
                      </div>
                      {recipe.tags && recipe.tags.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {recipe.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-[var(--accent)]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[var(--accent)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── HOW IT WORKS / VALUE PROPS ───────────────────────────────── */}
      <Reveal>
        <section
          id="features"
          className="py-24 md:py-32"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in srgb, var(--accent) 5%, hsl(var(--background))), hsl(var(--background)) 60%)",
          }}
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16 max-w-2xl">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {t("features.eyebrow")}
              </p>
              <h2 className="text-4xl font-extrabold tracking-tight text-[hsl(var(--foreground))] text-balance">
                {t("features.heading")}
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-[hsl(var(--muted-foreground))]">
                {t("features.subhead")}
              </p>
            </div>

            {/* Asymmetric bento layout */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {VALUE_PROPS.map((vp, i) => (
                <Reveal
                  key={vp.title}
                  delay={i * 0.08}
                  className={cn(i === 0 ? "sm:col-span-2" : "")}
                >
                  <div
                    className={cn(
                      "flex h-full flex-col gap-4 rounded-2xl border border-[hsl(var(--border))] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_4px_24px_-8px_rgba(0,0,0,0.14)]",
                      i === 0
                        ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
                        : "bg-[hsl(var(--card))]"
                    )}
                  >
                    <div
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-xl",
                        i === 0
                          ? "bg-white/20"
                          : "bg-[var(--accent)]/10"
                      )}
                    >
                      <vp.icon
                        className={cn(
                          "h-5 w-5",
                          i === 0 ? "text-white" : "text-[var(--accent)]"
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <h3
                        className={cn(
                          "mb-1.5 text-base font-bold",
                          i === 0
                            ? "text-white"
                            : "text-[hsl(var(--foreground))]"
                        )}
                      >
                        {vp.title}
                      </h3>
                      <p
                        className={cn(
                          "text-sm leading-relaxed",
                          i === 0
                            ? "text-white/80"
                            : "text-[hsl(var(--muted-foreground))]"
                        )}
                      >
                        {vp.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────── */}
      <Reveal>
        <section id="community" className="py-24 md:py-32 bg-[hsl(var(--card))] border-y border-[hsl(var(--border))]">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-14 text-center">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                {t("testimonials.eyebrow")}
              </p>
              <h2 className="text-4xl font-extrabold tracking-tight text-[hsl(var(--foreground))] text-balance">
                {t("testimonials.heading")}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((tm, i) => (
                <Reveal key={tm.id} delay={i * 0.1}>
                  <figure className="flex h-full flex-col gap-5 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          className="h-4 w-4 fill-[var(--accent)] text-[var(--accent)]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="flex-1 text-sm leading-relaxed text-[hsl(var(--foreground))]">
                      {tm.quote}
                    </blockquote>
                    <figcaption className="flex items-center gap-3">
                      <img
                        src={tm.avatar}
                        alt={tm.name}
                        className="h-10 w-10 rounded-full object-cover border border-[hsl(var(--border))]"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[hsl(var(--foreground))]">{tm.name}</p>
                        <p className="text-xs text-[hsl(var(--muted-foreground))]">{tm.role}</p>
                      </div>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── CTA BANNER ───────────────────────────────────────────────── */}
      <Reveal>
        <section id="join" className="py-24 md:py-32">
          <div className="mx-auto max-w-4xl px-6 text-center">
            <div className="relative overflow-hidden rounded-3xl bg-[var(--accent)] px-8 py-16 shadow-[0_8px_48px_rgba(0,0,0,0.14)]">
              {/* Decorative blobs */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-white/10 blur-3xl"
              />

              <div className="relative z-10 flex flex-col items-center gap-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
                  <ChefHat className="h-7 w-7 text-white" aria-hidden="true" />
                </div>
                <h2 className="text-4xl font-extrabold tracking-tight text-white text-balance">
                  {t("cta.heading")}
                </h2>
                <p className="max-w-lg text-base leading-relaxed text-white/80">
                  {t("cta.subhead")}
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  <Link
                    href="/auth/signup"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-bold text-[var(--accent)] shadow-[0_2px_12px_rgba(0,0,0,0.12)] transition-all duration-300 hover:shadow-[0_4px_24px_rgba(0,0,0,0.2)] hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
                  >
                    {t("cta.button_primary")}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/recipes"
                    className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-[var(--foreground)]/20 px-8 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-[var(--foreground)]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
                  >
                    {t("cta.button_secondary")}
                  </Link>
                </div>
                <div className="flex items-center gap-6 pt-2">
                  {[
                    { icon: Users, label: t("cta.trust_1") },
                    { icon: BookOpen, label: t("cta.trust_2") },
                    { icon: Star, label: t("cta.trust_3") },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-1.5 text-xs font-medium text-white/80">
                      <item.icon className="h-3.5 w-3.5 text-white" aria-hidden="true" />
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}