"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Star, Clock, Users, ChefHat, Heart, Share2, Bookmark, ArrowLeft, Check, MessageSquare, ThumbsUp } from 'lucide-react';
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import { cn } from "@/lib/utils";
import type { Review } from "@/lib/data";

const RECIPE = {
  id: "1",
  title: "Honey Garlic Butter Salmon",
  description:
    "A restaurant-quality salmon dish that comes together in under 30 minutes. The glaze is sticky, sweet, and savory with just the right amount of garlic. Perfect for weeknight dinners or impressing guests.",
  author: "Elena Marchetti",
  authorImage: "/images/chef-elena-marchetti-portrait.jpg",
  authorBio: "Home cook and food blogger based in Florence. Passionate about simple, flavorful Mediterranean-inspired dishes.",
  category: "Dinner",
  image: "/images/honey-garlic-butter-salmon-dish.jpg",
  rating: 4.8,
  reviewCount: 124,
  prepTime: 10,
  cookTime: 18,
  servings: 4,
  tags: ["Gluten-Free", "Dairy-Free"],
  savedCount: 892,
  publishedDate: "March 12, 2024",
  difficulty: "Easy",
  calories: 420,
  ingredients: [
    { amount: "4", unit: "fillets", name: "salmon (6 oz each), skin-on" },
    { amount: "3", unit: "tbsp", name: "unsalted butter" },
    { amount: "4", unit: "cloves", name: "garlic, minced" },
    { amount: "3", unit: "tbsp", name: "raw honey" },
    { amount: "2", unit: "tbsp", name: "soy sauce (or tamari for GF)" },
    { amount: "1", unit: "tbsp", name: "fresh lemon juice" },
    { amount: "1", unit: "tsp", name: "smoked paprika" },
    { amount: "½", unit: "tsp", name: "red pepper flakes (optional)" },
    { amount: "2", unit: "tbsp", name: "fresh parsley, chopped" },
    { amount: "", unit: "", name: "Salt and black pepper to taste" },
  ],
  steps: [
    {
      step: 1,
      title: "Prep the salmon",
      description:
        "Pat salmon fillets completely dry with paper towels. Season generously on both sides with salt, black pepper, and smoked paprika. Drying the fish ensures a beautiful sear rather than steaming.",
    },
    {
      step: 2,
      title: "Make the glaze",
      description:
        "In a small bowl, whisk together honey, soy sauce, and lemon juice until fully combined. Set aside. Mince the garlic finely so it melts into the sauce.",
    },
    {
      step: 3,
      title: "Sear the salmon",
      description:
        "Heat a large oven-safe skillet over medium-high heat. Add 1 tbsp butter. Once foaming, place salmon skin-side up. Sear for 4 minutes without moving until a golden crust forms. Flip carefully.",
    },
    {
      step: 4,
      title: "Build the sauce",
      description:
        "Reduce heat to medium. Add remaining butter and garlic to the pan. Cook 30 seconds until fragrant. Pour the honey-soy glaze over everything. Spoon the sauce over the salmon repeatedly for 2 minutes.",
    },
    {
      step: 5,
      title: "Finish and serve",
      description:
        "Transfer the pan to a 400°F oven for 4-5 minutes until salmon flakes easily with a fork. Garnish with fresh parsley and a squeeze of lemon. Serve immediately over rice or roasted vegetables.",
    },
  ],
};

const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Sophie Laurent",
    authorImage: "/images/reviewer-sophie-laurent.jpg",
    rating: 5,
    date: "April 2, 2024",
    comment:
      "Made this for a dinner party and everyone asked for the recipe. The glaze is absolutely incredible. I added a pinch of cayenne for extra heat and it was perfect.",
  },
  {
    id: "r2",
    author: "Marcus Chen",
    authorImage: "/images/reviewer-marcus-chen.jpg",
    rating: 5,
    date: "March 28, 2024",
    comment:
      "This has become my go-to weeknight salmon recipe. Quick, easy, and tastes like something from a fancy restaurant. The tip about drying the fish first makes a huge difference.",
  },
  {
    id: "r3",
    author: "Priya Nair",
    authorImage: "/images/reviewer-priya-nair.jpg",
    rating: 4,
    date: "March 19, 2024",
    comment:
      "Really delicious! I used tamari to keep it gluten-free and it worked perfectly. Only giving 4 stars because my oven runs hot so I had to adjust the time slightly.",
  },
];

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "lg" }) {
  const starSize = size === "lg" ? "h-6 w-6" : "h-4 w-4";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={cn(
            starSize,
            star <= Math.round(rating)
              ? "fill-[var(--accent)] text-[var(--accent)]"
              : "fill-transparent text-[hsl(var(--muted-foreground))]"
          )}
        />
      ))}
    </div>
  );
}

function InteractiveStarRating({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          aria-label={`Rate ${star} star${star !== 1 ? "s" : ""}`}
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(star)}
          className="transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
        >
          <Star
            className={cn(
              "h-7 w-7 transition-colors",
              star <= (hovered || value)
                ? "fill-[var(--accent)] text-[var(--accent)]"
                : "fill-transparent text-[hsl(var(--muted-foreground))]"
            )}
          />
        </button>
      ))}
    </div>
  );
}

export default function RecipeDetailPage() {
  const t = useTranslations();
  const [saved, setSaved] = useState(false);
  const [liked, setLiked] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);
  const [checkedIngredients, setCheckedIngredients] = useState<number[]>([]);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState<"ingredients" | "steps">("ingredients");

  const toggleStep = (step: number) => {
    setCheckedSteps((prev) =>
      prev.includes(step) ? prev.filter((s) => s !== step) : [...prev, step]
    );
  };

  const toggleIngredient = (idx: number) => {
    setCheckedIngredients((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewRating === 0 || reviewText.trim().length < 10) return;
    setReviewSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[hsl(var(--background))]">
      {/* Back nav */}
      <div className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
        <Link
          href="/recipes"
          className="inline-flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("recipeDetail.backToRecipes")}
        </Link>
      </div>

      {/* Hero image + title */}
      <Reveal className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl shadow-[0_4px_6px_rgba(0,0,0,0.04),0_20px_48px_-12px_rgba(0,0,0,0.14)]">
          <img
            src={RECIPE.image}
            alt={RECIPE.title}
            className="h-72 w-full object-cover sm:h-96 lg:h-[480px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-[hsl(var(--background))]">
              {RECIPE.category}
            </span>
          </div>

          {/* Action buttons */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setSaved((s) => !s)}
              aria-label={saved ? t("recipeDetail.unsave") : t("recipeDetail.save")}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-sm transition-colors",
                saved
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[hsl(var(--background))]"
                  : "border-white/30 bg-black/30 text-white hover:bg-black/50"
              )}
            >
              <Bookmark className="h-4 w-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              aria-label={t("recipeDetail.share")}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-sm hover:bg-black/50 transition-colors"
            >
              <Share2 className="h-4 w-4" />
            </motion.button>
          </div>

          {/* Title overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h1 className="text-2xl font-bold text-white sm:text-3xl lg:text-4xl leading-tight tracking-tight text-balance">
              {RECIPE.title}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5">
                <StarRating rating={RECIPE.rating} />
                <span className="text-sm font-semibold text-white">{RECIPE.rating}</span>
                <span className="text-sm text-white/70">({RECIPE.reviewCount} {t("recipeDetail.reviews")})</span>
              </div>
              <span className="text-white/50">·</span>
              <span className="text-sm text-white/80">{RECIPE.savedCount} {t("recipeDetail.saves")}</span>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Main content grid */}
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          {/* Left column: description + tabs */}
          <div className="lg:col-span-2 space-y-8">

            {/* Description + author */}
            <Reveal>
              <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
                <p className="text-[hsl(var(--muted-foreground))] leading-relaxed text-pretty">
                  {RECIPE.description}
                </p>

                <div className="mt-5 flex items-center gap-3 border-t border-[hsl(var(--border))] pt-5">
                  <img
                    src={RECIPE.authorImage}
                    alt={RECIPE.author}
                    className="h-11 w-11 rounded-full object-cover ring-2 ring-[var(--accent)]/30"
                  />
                  <div>
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">{t("recipeDetail.by")}</p>
                    <p className="text-sm font-semibold text-[hsl(var(--foreground))]">{RECIPE.author}</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))]">
                    <span>{RECIPE.publishedDate}</span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Tabs: Ingredients / Steps */}
            <Reveal>
              <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] overflow-hidden">
                {/* Tab bar */}
                <div className="flex border-b border-[hsl(var(--border))]">
                  {(["ingredients", "steps"] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={cn(
                        "flex-1 py-3.5 text-sm font-semibold transition-colors",
                        activeTab === tab
                          ? "border-b-2 border-[var(--accent)] text-[var(--accent)]"
                          : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                      )}
                    >
                      {tab === "ingredients" ? t("recipeDetail.ingredients") : t("recipeDetail.steps")}
                    </button>
                  ))}
                </div>

                <div className="p-6">
                  {activeTab === "ingredients" && (
                    <motion.ul
                      variants={staggerContainer}
                      initial="hidden"
                      animate="visible"
                      className="space-y-2"
                    >
                      {RECIPE.ingredients.map((ing, i) => (
                        <motion.li
                          key={i}
                          variants={fadeInUp}
                          onClick={() => toggleIngredient(i)}
                          className={cn(
                            "flex items-center gap-3 rounded-xl px-3 py-2.5 cursor-pointer transition-colors select-none",
                            checkedIngredients.includes(i)
                              ? "bg-[var(--accent)]/8 text-[hsl(var(--muted-foreground))] line-through"
                              : "hover:bg-[hsl(var(--muted))]/50 text-[hsl(var(--foreground))]"
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
                              checkedIngredients.includes(i)
                                ? "border-[var(--accent)] bg-[var(--accent)]"
                                : "border-[hsl(var(--border))]"
                            )}
                          >
                            {checkedIngredients.includes(i) && (
                              <Check className="h-3 w-3 text-white" />
                            )}
                          </span>
                          <span className="text-sm">
                            {ing.amount && (
                              <span className="font-semibold">{ing.amount} {ing.unit} </span>
                            )}
                            {ing.name}
                          </span>
                        </motion.li>
                      ))}
                    </motion.ul>
                  )}

                  {activeTab === "steps" && (
                    <motion.ol
                      variants={staggerContainer}
                      initial="hidden"
                      animate="visible"
                      className="space-y-5"
                    >
                      {RECIPE.steps.map((step) => (
                        <motion.li
                          key={step.step}
                          variants={fadeInUp}
                          onClick={() => toggleStep(step.step)}
                          className={cn(
                            "flex gap-4 cursor-pointer rounded-xl p-4 transition-colors select-none",
                            checkedSteps.includes(step.step)
                              ? "bg-[var(--accent)]/8 opacity-60"
                              : "hover:bg-[hsl(var(--muted))]/50"
                          )}
                        >
                          <span
                            className={cn(
                              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors",
                              checkedSteps.includes(step.step)
                                ? "bg-[var(--accent)] text-white"
                                : "bg-[var(--accent)]/15 text-[var(--accent)]"
                            )}
                          >
                            {checkedSteps.includes(step.step) ? (
                              <Check className="h-4 w-4" />
                            ) : (
                              step.step
                            )}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-[hsl(var(--foreground))]">
                              {step.title}
                            </p>
                            <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                        </motion.li>
                      ))}
                    </motion.ol>
                  )}
                </div>
              </div>
            </Reveal>

            {/* Reviews section */}
            <Reveal>
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-[hsl(var(--foreground))] tracking-tight">
                    {t("recipeDetail.reviewsTitle")}
                  </h2>
                  <div className="flex items-center gap-2">
                    <StarRating rating={RECIPE.rating} size="sm" />
                    <span className="text-sm font-semibold text-[hsl(var(--foreground))]">
                      {RECIPE.rating} / 5
                    </span>
                  </div>
                </div>

                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-60px" }}
                  className="space-y-4"
                >
                  {MOCK_REVIEWS.map((review) => (
                    <motion.div
                      key={review.id}
                      variants={scaleIn}
                      className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]"
                    >
                      <div className="flex items-start gap-3">
                        <img
                          src={review.authorImage}
                          alt={review.author}
                          className="h-10 w-10 rounded-full object-cover ring-1 ring-[hsl(var(--border))]"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <p className="text-sm font-semibold text-[hsl(var(--foreground))]">
                              {review.author}
                            </p>
                            <span className="text-xs text-[hsl(var(--muted-foreground))]">
                              {review.date}
                            </span>
                          </div>
                          <StarRating rating={review.rating} />
                          <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                            {review.comment}
                          </p>
                          <button className="mt-2 flex items-center gap-1.5 text-xs text-[hsl(var(--muted-foreground))] hover:text-[var(--accent)] transition-colors">
                            <ThumbsUp className="h-3.5 w-3.5" />
                            {t("recipeDetail.helpful")}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Write a review */}
                <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
                  <h3 className="text-base font-semibold text-[hsl(var(--foreground))] flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-[var(--accent)]" />
                    {t("recipeDetail.writeReview")}
                  </h3>

                  {reviewSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="mt-4 flex items-center gap-3 rounded-xl bg-[var(--accent)]/10 px-4 py-3"
                    >
                      <Check className="h-5 w-5 text-[var(--accent)]" />
                      <p className="text-sm font-medium text-[hsl(var(--foreground))]">
                        {t("recipeDetail.reviewThanks")}
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleReviewSubmit} className="mt-4 space-y-4">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-[hsl(var(--muted-foreground))]">
                          {t("recipeDetail.yourRating")}
                        </label>
                        <InteractiveStarRating value={reviewRating} onChange={setReviewRating} />
                      </div>
                      <div>
                        <label
                          htmlFor="review-text"
                          className="mb-1.5 block text-xs font-medium text-[hsl(var(--muted-foreground))]"
                        >
                          {t("recipeDetail.yourReview")}
                        </label>
                        <textarea
                          id="review-text"
                          value={reviewText}
                          onChange={(e) => setReviewText(e.target.value)}
                          rows={4}
                          placeholder={t("recipeDetail.reviewPlaceholder")}
                          className="w-full resize-none rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20 transition-colors"
                        />
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        type="submit"
                        disabled={reviewRating === 0 || reviewText.trim().length < 10}
                        className="rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[hsl(var(--background))] transition-opacity disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90"
                      >
                        {t("recipeDetail.submitReview")}
                      </motion.button>
                    </form>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right sidebar */}
          <div className="space-y-6">
            {/* Quick stats */}
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
                <h3 className="mb-4 text-sm font-semibold text-[hsl(var(--foreground))]">
                  {t("recipeDetail.quickInfo")}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { icon: Clock, label: t("recipeDetail.prep"), value: `${RECIPE.prepTime} min` },
                    { icon: Clock, label: t("recipeDetail.cook"), value: `${RECIPE.cookTime} min` },
                    { icon: Users, label: t("recipeDetail.servings"), value: `${RECIPE.servings}` },
                    { icon: ChefHat, label: t("recipeDetail.difficulty"), value: RECIPE.difficulty },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="flex flex-col items-center rounded-xl bg-[hsl(var(--muted))]/40 p-3 text-center"
                    >
                      <stat.icon className="h-4 w-4 text-[var(--accent)] mb-1" aria-hidden="true" />
                      <span className="text-xs text-[hsl(var(--muted-foreground))]">{stat.label}</span>
                      <span className="text-sm font-semibold text-[hsl(var(--foreground))]">{stat.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xl bg-[hsl(var(--muted))]/40 px-4 py-2.5">
                  <span className="text-xs text-[hsl(var(--muted-foreground))]">{t("recipeDetail.calories")}</span>
                  <span className="text-sm font-bold text-[var(--accent)]">{RECIPE.calories} kcal</span>
                </div>
              </div>
            </Reveal>

            {/* Tags */}
            <Reveal delay={0.15}>
              <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
                <h3 className="mb-3 text-sm font-semibold text-[hsl(var(--foreground))]">
                  {t("recipeDetail.dietaryTags")}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {RECIPE.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/8 px-3 py-1 text-xs font-medium text-[var(--accent)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* Like + Save CTA */}
            <Reveal delay={0.2}>
              <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)] space-y-3">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setLiked((l) => !l)}
                  className={cn(
                    "flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-colors",
                    liked
                      ? "bg-rose-500 text-white"
                      : "border border-[hsl(var(--border))] text-[hsl(var(--foreground))] hover:border-rose-400 hover:text-rose-500"
                  )}
                >
                  <Heart className={cn("h-4 w-4", liked && "fill-white")} />
                  {liked ? t("recipeDetail.liked") : t("recipeDetail.like")}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setSaved((s) => !s)}
                  className={cn(
                    "flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-colors",
                    saved
                      ? "bg-[var(--accent)] text-[hsl(var(--background))]"
                      : "border border-[hsl(var(--border))] text-[hsl(var(--foreground))] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  )}
                >
                  <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
                  {saved ? t("recipeDetail.saved") : t("recipeDetail.saveRecipe")}
                </motion.button>
              </div>
            </Reveal>

            {/* Author card */}
            <Reveal delay={0.25}>
              <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
                <h3 className="mb-3 text-sm font-semibold text-[hsl(var(--foreground))]">
                  {t("recipeDetail.aboutAuthor")}
                </h3>
                <div className="flex items-center gap-3">
                  <img
                    src={RECIPE.authorImage}
                    alt={RECIPE.author}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-[var(--accent)]/30"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[hsl(var(--foreground))]">{RECIPE.author}</p>
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">{t("recipeDetail.recipeCreator")}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-[hsl(var(--muted-foreground))] leading-relaxed">
                  {RECIPE.authorBio}
                </p>
                <Link
                  href="/profile"
                  className="mt-3 block text-center rounded-xl border border-[hsl(var(--border))] py-2 text-xs font-semibold text-[hsl(var(--foreground))] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  {t("recipeDetail.viewProfile")}
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </main>
  );
}