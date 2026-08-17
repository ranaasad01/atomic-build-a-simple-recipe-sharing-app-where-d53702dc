"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, Users, ChefHat, Star, Check, ArrowLeft, Heart, Bookmark, Share2 } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { cn } from "@/lib/utils";

// ── Mock data ────────────────────────────────────────────────────────────────

const RECIPE = {
  id: "r1",
  title: "Brown Butter Chocolate Chip Cookies",
  description:
    "Crispy edges, chewy centers, and a deep nutty flavor from browned butter. These cookies take 10 extra minutes but taste completely different from the standard version.",
  image: "https://www.barleyandsage.com/wp-content/uploads/2023/03/brown-butter-chocolate-chip-cookies-1200x1200-1.jpg",
  category: "Baking",
  tags: ["Vegetarian", "Dessert"],
  prepTime: 20,
  cookTime: 14,
  servings: 24,
  rating: 4.7,
  reviewCount: 138,
  author: {
    id: "u1",
    name: "Mara Okonkwo",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mara%20Okonkwo",
    bio: "Pastry cook turned home baker. I write recipes that explain the why, not just the how.",
    recipeCount: 42,
  },
  ingredients: [
    "2¼ cups (285 g) all-purpose flour",
    "1 tsp baking soda",
    "1 tsp fine sea salt",
    "1 cup (225 g) unsalted butter",
    "1 cup (200 g) granulated sugar",
    "¾ cup (165 g) packed dark brown sugar",
    "2 large eggs, room temperature",
    "2 tsp pure vanilla extract",
    "2 cups (340 g) semi-sweet chocolate chips",
    "Flaky sea salt, for finishing",
  ],
  steps: [
    "Brown the butter: melt butter in a light-colored saucepan over medium heat, swirling often, until it smells nutty and the milk solids turn amber, about 6 minutes. Pour into a large bowl and let cool 10 minutes.",
    "Whisk both sugars into the browned butter until combined. Add eggs one at a time, whisking vigorously after each. Add vanilla and whisk 30 seconds more — the mixture should look glossy and slightly thickened.",
    "Fold in flour, baking soda, and salt with a rubber spatula until just combined. Do not overmix.",
    "Fold in chocolate chips. Cover the bowl and refrigerate the dough for at least 30 minutes (up to 72 hours for deeper flavor).",
    "Preheat oven to 375 °F (190 °C). Line two baking sheets with parchment paper.",
    "Scoop dough into 2-tablespoon balls and place 2 inches apart. Bake 12 to 14 minutes, until edges are set and centers look slightly underdone.",
    "Immediately sprinkle with flaky salt. Let cool on the pan for 5 minutes before transferring — they firm up as they cool.",
  ],
};

const MOCK_REVIEWS = [
  {
    id: "rv1",
    author: "Theo Bassett",
    authorImage: "/images/reviewer-theo-bassett.jpg",
    rating: 5,
    date: "June 12, 2025",
    comment:
      "Made these twice in one week. The browned butter step is not optional — it genuinely changes the flavor. Chilling overnight gave the best results.",
  },
  {
    id: "rv2",
    author: "Priya Nair",
    authorImage: "/images/reviewer-priya-nair.jpg",
    rating: 4,
    date: "May 28, 2025",
    comment:
      "Excellent recipe. I swapped half the chips for chopped dark chocolate and added a pinch of espresso powder. Highly recommend both tweaks.",
  },
  {
    id: "rv3",
    author: "Sam Delacroix",
    authorImage: "/images/reviewer-sam-delacroix.jpg",
    rating: 5,
    date: "May 3, 2025",
    comment:
      "Clear instructions and the cookies came out perfectly on the first try. The flaky salt on top is a must.",
  },
];

// ── Sub-components ────────────────────────────────────────────────────────────

function StarDisplay({
  rating,
  size = 16,
  interactive = false,
  onRate,
}: {
  rating: number;
  size?: number;
  interactive?: boolean;
  onRate?: (r: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => {
        const filled = interactive
          ? n <= (hovered || rating)
          : n <= Math.round(rating);
        return (
          <Star
            key={n}
            size={size}
            className={cn(
              "transition-colors",
              filled
                ? "fill-[var(--accent)] text-[var(--accent)]"
                : "fill-transparent text-neutral-300"
            )}
            style={{ cursor: interactive ? "pointer" : "default" }}
            onMouseEnter={() => interactive && setHovered(n)}
            onMouseLeave={() => interactive && setHovered(0)}
            onClick={() => interactive && onRate?.(n)}
          />
        );
      })}
    </div>
  );
}

function MetaBadge({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-5 py-4 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)]">
      <span className="text-[var(--accent)]">{icon}</span>
      <span className="text-xs font-medium uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
        {label}
      </span>
      <span className="text-base font-semibold text-[hsl(var(--foreground))]">
        {value}
      </span>
    </div>
  );
}

function ReviewItem({
  review,
}: {
  review: (typeof MOCK_REVIEWS)[number];
}) {
  return (
    <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)]">
      <div className="flex items-start gap-3">
        <img
          src={review.authorImage}
          alt={review.author}
          className="h-10 w-10 rounded-full object-cover ring-1 ring-[hsl(var(--border))]"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              `https://ui-avatars.com/api/?name=${encodeURIComponent(review.author)}&background=random`;
          }}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="font-semibold text-[hsl(var(--foreground))]">
              {review.author}
            </span>
            <span className="text-xs text-[hsl(var(--muted-foreground))]">
              {review.date}
            </span>
          </div>
          <StarDisplay rating={review.rating} size={13} />
        </div>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
        {review.comment}
      </p>
    </div>
  );
}

function ReviewForm() {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (rating === 0 || comment.trim().length === 0) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex items-center gap-3 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)]/15">
          <Check size={18} className="text-[var(--accent)]" />
        </div>
        <div>
          <p className="font-semibold text-[hsl(var(--foreground))]">
            Review submitted
          </p>
          <p className="text-sm text-[hsl(var(--muted-foreground))]">
            Thanks for sharing your experience.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)]"
    >
      <h3 className="mb-4 text-base font-semibold text-[hsl(var(--foreground))]">
        Leave a review
      </h3>
      <div className="mb-4">
        <p className="mb-1.5 text-sm text-[hsl(var(--muted-foreground))]">
          Your rating
        </p>
        <StarDisplay
          rating={rating}
          size={22}
          interactive
          onRate={setRating}
        />
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="What worked well? Any substitutions you tried?"
        rows={4}
        className="w-full resize-none rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 transition"
      />
      <button
        type="submit"
        disabled={rating === 0 || comment.trim().length === 0}
        className="mt-4 rounded-xl bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-black transition-all duration-200 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/60"
      >
        Submit review
      </button>
    </form>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function RecipeDetailPage() {
  const [saved, setSaved] = useState(false);
  const [liked, setLiked] = useState(false);
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(
    new Set()
  );

  function toggleIngredient(i: number) {
    setCheckedIngredients((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  }

  return (
    <main className="min-h-screen bg-[hsl(var(--background))]">
      {/* ── Hero ── */}
      <Reveal>
        <section className="relative h-[60vh] min-h-[400px] w-full overflow-hidden">
          <img
            src={RECIPE.image}
            alt={RECIPE.title}
            className="absolute inset-0 h-full w-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                "/images/chocolate-chip-cookies-baked.jpg";
            }}
          />
          {/* gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* back link */}
          <div className="absolute left-0 top-0 p-6">
            <Link
              href="/recipes"
              className="inline-flex items-center gap-2 rounded-full bg-black/40 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-black/60"
            >
              <ArrowLeft size={15} />
              All Recipes
            </Link>
          </div>

          {/* action buttons */}
          <div className="absolute right-0 top-0 flex gap-2 p-6">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setLiked((v) => !v)}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-sm transition",
                liked
                  ? "bg-red-500 text-white"
                  : "bg-black/40 text-white hover:bg-black/60"
              )}
              aria-label="Like recipe"
            >
              <Heart size={18} className={liked ? "fill-white" : ""} />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setSaved((v) => !v)}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-sm transition",
                saved
                  ? "bg-[var(--accent)] text-black"
                  : "bg-black/40 text-white hover:bg-black/60"
              )}
              aria-label="Save recipe"
            >
              <Bookmark size={18} className={saved ? "fill-black" : ""} />
            </motion.button>
            <button
              className="flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition hover:bg-black/60"
              aria-label="Share recipe"
            >
              <Share2 size={18} />
            </button>
          </div>

          {/* title block */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
            <div className="mx-auto max-w-5xl">
              <div className="mb-3 flex flex-wrap gap-2">
                <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-black">
                  {RECIPE.category}
                </span>
                {RECIPE.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl text-balance">
                {RECIPE.title}
              </h1>
              <div className="mt-3 flex items-center gap-3">
                <StarDisplay rating={RECIPE.rating} size={16} />
                <span className="text-sm font-semibold text-white">
                  {RECIPE.rating.toFixed(1)}
                </span>
                <span className="text-sm text-white/70">
                  ({RECIPE.reviewCount} reviews)
                </span>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Metadata strip ── */}
      <Reveal>
        <section className="border-b border-[hsl(var(--border))] bg-[hsl(var(--background))] py-8">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <MetaBadge
                icon={<Clock size={20} />}
                label="Prep"
                value={`${RECIPE.prepTime} min`}
              />
              <MetaBadge
                icon={<Clock size={20} />}
                label="Cook"
                value={`${RECIPE.cookTime} min`}
              />
              <MetaBadge
                icon={<Users size={20} />}
                label="Servings"
                value={`${RECIPE.servings} cookies`}
              />
              <MetaBadge
                icon={<ChefHat size={20} />}
                label="Difficulty"
                value="Easy"
              />
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Description + Author ── */}
      <Reveal>
        <section className="py-10">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="grid gap-8 md:grid-cols-[1fr_280px]">
              <p className="text-base leading-relaxed text-[hsl(var(--muted-foreground))]">
                {RECIPE.description}
              </p>

              {/* Author card */}
              <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)]">
                <div className="flex items-center gap-3">
                  <img
                    src={RECIPE.author.avatar}
                    alt={RECIPE.author.name}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-[var(--accent)]/30"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(RECIPE.author.name)}&background=random`;
                    }}
                  />
                  <div>
                    <p className="font-semibold text-[hsl(var(--foreground))]">
                      {RECIPE.author.name}
                    </p>
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">
                      {RECIPE.author.recipeCount} recipes
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[hsl(var(--muted-foreground))]">
                  {RECIPE.author.bio}
                </p>
                <Link
                  href="/profile"
                  className="mt-4 inline-block rounded-xl border border-[hsl(var(--border))] px-4 py-2 text-xs font-medium text-[hsl(var(--foreground))] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  View profile
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Ingredients + Steps ── */}
      <Reveal>
        <section className="bg-[hsl(var(--card))] py-12 border-y border-[hsl(var(--border))]">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="grid gap-10 md:grid-cols-[340px_1fr]">
              {/* Ingredients */}
              <div>
                <h2 className="mb-5 text-xl font-bold tracking-tight text-[hsl(var(--foreground))]">
                  Ingredients
                </h2>
                <p className="mb-4 text-xs text-[hsl(var(--muted-foreground))]">
                  Makes {RECIPE.servings} cookies. Tap to check off as you go.
                </p>
                <ul className="space-y-2.5">
                  {RECIPE.ingredients.map((ing, i) => (
                    <li key={i}>
                      <button
                        onClick={() => toggleIngredient(i)}
                        className={cn(
                          "flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors",
                          checkedIngredients.has(i)
                            ? "bg-[var(--accent)]/10 text-[hsl(var(--muted-foreground))] line-through"
                            : "hover:bg-[hsl(var(--background))] text-[hsl(var(--foreground))]"
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                            checkedIngredients.has(i)
                              ? "border-[var(--accent)] bg-[var(--accent)]"
                              : "border-[hsl(var(--border))]"
                          )}
                        >
                          {checkedIngredients.has(i) && (
                            <Check size={10} className="text-black" />
                          )}
                        </span>
                        {ing}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Steps */}
              <div>
                <h2 className="mb-5 text-xl font-bold tracking-tight text-[hsl(var(--foreground))]">
                  Instructions
                </h2>
                <ol className="space-y-6">
                  {RECIPE.steps.map((step, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.4, delay: i * 0.05 }}
                      className="flex gap-4"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-black">
                        {i + 1}
                      </span>
                      <p className="pt-0.5 text-sm leading-relaxed text-[hsl(var(--foreground))]">
                        {step}
                      </p>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Ratings summary ── */}
      <Reveal>
        <section className="py-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-tight text-[hsl(var(--foreground))]">
                  Reviews
                </h2>
                <div className="mt-2 flex items-center gap-3">
                  <span className="text-4xl font-bold text-[hsl(var(--foreground))]">
                    {RECIPE.rating.toFixed(1)}
                  </span>
                  <div>
                    <StarDisplay rating={RECIPE.rating} size={18} />
                    <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                      Based on {RECIPE.reviewCount} reviews
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Review cards */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {MOCK_REVIEWS.map((review, i) => (
                <motion.div key={review.id} variants={fadeInUp}>
                  <ReviewItem review={review} />
                </motion.div>
              ))}
            </motion.div>

            {/* Review form */}
            <div className="mt-8">
              <ReviewForm />
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── CTA strip ── */}
      <Reveal>
        <section className="border-t border-[hsl(var(--border))] bg-[hsl(var(--card))] py-12">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
            <h2 className="text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]">
              Have a recipe worth sharing?
            </h2>
            <p className="mt-2 text-sm text-[hsl(var(--muted-foreground))]">
              Post your own recipes and get feedback from the community.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/recipes/create"
                className="rounded-xl bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-black transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/60"
              >
                Create a recipe
              </Link>
              <Link
                href="/recipes"
                className="rounded-xl border border-[hsl(var(--border))] px-6 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                Browse more recipes
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}