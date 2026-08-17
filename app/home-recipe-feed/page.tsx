"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Clock, Star, Heart, ChevronDown, Sparkles, TrendingUp, Users, BookOpen, ArrowRight } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/motion";
import { CATEGORIES, DIETARY_TAGS } from "@/lib/data";
type RecipePreview = any;
const RecipePreview: any = [];
import { cn } from "@/lib/utils";

// ─── Inline mock data ────────────────────────────────────────────────────────

const FEATURED_RECIPES: RecipePreview[] = [
  {
    id: "1",
    title: "Creamy Tuscan Garlic Salmon",
    author: "Sofia Marchetti",
    category: "Dinner",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/4b598383caf24f6da93b3b475a537a84.jpg",
    rating: 4.9,
    reviewCount: 214,
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    tags: ["Gluten-Free", "Dairy-Free"],
  },
  {
    id: "2",
    title: "Fluffy Japanese Soufflé Pancakes",
    author: "Kenji Tanaka",
    category: "Breakfast",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/726f51620a444789a14414276d5196f9.jpg",
    rating: 4.8,
    reviewCount: 187,
    prepTime: 15,
    cookTime: 12,
    servings: 2,
    tags: ["Vegetarian"],
  },
  {
    id: "3",
    title: "Smoky Black Bean Tacos",
    author: "Lucia Reyes",
    category: "Lunch",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/90b02b836f9b496cb9b831c56610609b.jpg",
    rating: 4.7,
    reviewCount: 132,
    prepTime: 10,
    cookTime: 15,
    servings: 3,
    tags: ["Vegan", "Gluten-Free"],
  },
];

const ALL_RECIPES: RecipePreview[] = [
  ...FEATURED_RECIPES,
  {
    id: "4",
    title: "Brown Butter Chocolate Chip Cookies",
    author: "Emma Clarke",
    category: "Baking",
    image: "https://www.barleyandsage.com/wp-content/uploads/2023/03/brown-butter-chocolate-chip-cookies-1200x1200-1.jpg",
    rating: 4.9,
    reviewCount: 301,
    prepTime: 20,
    cookTime: 14,
    servings: 24,
    tags: ["Vegetarian"],
  },
  {
    id: "5",
    title: "Mango Coconut Chia Pudding",
    author: "Priya Nair",
    category: "Dessert",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/99a942eb646747ea92caedd734acc791.jpg",
    rating: 4.6,
    reviewCount: 98,
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    tags: ["Vegan", "Gluten-Free", "Dairy-Free"],
  },
  {
    id: "6",
    title: "Classic French Onion Soup",
    author: "Pierre Dubois",
    category: "Dinner",
    image: "https://barleyandsage.com/wp-content/uploads/2022/01/french-onion-soup-6127.jpg",
    rating: 4.8,
    reviewCount: 156,
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    tags: ["Vegetarian"],
  },
  {
    id: "7",
    title: "Matcha Latte with Oat Milk",
    author: "Yuki Sato",
    category: "Drinks",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/e9e05e400b704d02954761034343623a.jpg",
    rating: 4.5,
    reviewCount: 74,
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    tags: ["Vegan", "Gluten-Free", "Dairy-Free"],
  },
  {
    id: "8",
    title: "Crispy Baked Falafel Bowl",
    author: "Amira Hassan",
    category: "Lunch",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/f8001380a7b34870b8a8300abf4553e6.jpg",
    rating: 4.7,
    reviewCount: 119,
    prepTime: 20,
    cookTime: 25,
    servings: 3,
    tags: ["Vegan", "Gluten-Free"],
  },
  {
    id: "9",
    title: "Avocado Toast with Poached Eggs",
    author: "Jake Morrison",
    category: "Breakfast",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/a3bc3e95c33a48c2b33e9c701153e4a3.jpg",
    rating: 4.6,
    reviewCount: 88,
    prepTime: 5,
    cookTime: 8,
    servings: 2,
    tags: ["Vegetarian", "Gluten-Free"],
  },
];

const STATS = [
  { value: "12,400+", label: "Recipes shared", icon: BookOpen },
  { value: "48,000+", label: "Home cooks", icon: Users },
  { value: "4.8", label: "Avg. rating", icon: Star },
  { value: "320+", label: "New this week", icon: TrendingUp },
];

const SORT_OPTIONS = ["Most Popular", "Highest Rated", "Newest", "Quickest"] as const;
type SortOption = (typeof SORT_OPTIONS)[number];

// ─── Sub-components ──────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={cn(
            "h-3.5 w-3.5",
            s <= Math.round(rating)
              ? "fill-[var(--accent)] text-[var(--accent)]"
              : "fill-transparent text-[hsl(var(--muted-foreground))]"
          )}
        />
      ))}
    </span>
  );
}

function RecipeCard({ recipe, index }: { recipe: RecipePreview; index: number }) {
  const [saved, setSaved] = useState(false);
  const totalTime = (recipe.prepTime ?? 0) + (recipe.cookTime ?? 0);

  return (
    <Reveal delay={index * 0.06}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-[hsl(var(--card))] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] transition-shadow duration-300 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.16)]"
      >
        {/* Image */}
        <div className="relative h-48 overflow-hidden bg-[hsl(var(--muted))]">
          <img
            src={recipe.image}
            alt={recipe.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {/* Save button */}
          <button
            onClick={() => setSaved((v) => !v)}
            aria-label={saved ? "Unsave recipe" : "Save recipe"}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <Heart
              className={cn(
                "h-4 w-4 transition-colors duration-200",
                saved ? "fill-rose-500 text-rose-500" : "text-[hsl(var(--muted-foreground))]"
              )}
            />
          </button>
          {/* Category pill */}
          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium text-[hsl(var(--foreground))] backdrop-blur-sm">
            {recipe.category}
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col gap-2 p-4">
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[hsl(var(--foreground))] group-hover:text-[var(--accent)] transition-colors duration-200">
            {recipe.title}
          </h3>
          <p className="text-xs text-[hsl(var(--muted-foreground))]">by {recipe.author}</p>

          {/* Tags */}
          {recipe.tags && recipe.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {recipe.tags.slice(0, 2).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-[10px] font-medium text-[var(--accent)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <div className="mt-auto flex items-center justify-between pt-2">
            <div className="flex items-center gap-1.5">
              <StarRating rating={recipe.rating} />
              <span className="text-xs text-[hsl(var(--muted-foreground))]">
                {recipe.rating.toFixed(1)} ({recipe.reviewCount})
              </span>
            </div>
            {totalTime > 0 && (
              <span className="flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))]">
                <Clock className="h-3.5 w-3.5" />
                {totalTime} min
              </span>
            )}
          </div>
        </div>

        <Link
          href={`/recipes/${recipe.id}`}
          className="absolute inset-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
          aria-label={`View ${recipe.title}`}
        />
      </motion.div>
    </Reveal>
  );
}

function FeaturedCard({ recipe }: { recipe: RecipePreview }) {
  const [saved, setSaved] = useState(false);
  const totalTime = (recipe.prepTime ?? 0) + (recipe.cookTime ?? 0);

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-2xl border border-black/5 bg-[hsl(var(--card))] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.12)] transition-shadow duration-300 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06),0_20px_48px_-12px_rgba(0,0,0,0.18)]"
    >
      <div className="relative h-56 overflow-hidden bg-[hsl(var(--muted))]">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <button
          onClick={() => setSaved((v) => !v)}
          aria-label={saved ? "Unsave recipe" : "Save recipe"}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <Heart
            className={cn(
              "h-4 w-4 transition-colors duration-200",
              saved ? "fill-rose-500 text-rose-500" : "text-[hsl(var(--muted-foreground))]"
            )}
          />
        </button>
        <div className="absolute bottom-3 left-3 right-3">
          <span className="mb-1.5 inline-block rounded-full bg-[var(--accent)] px-2.5 py-0.5 text-xs font-semibold text-white">
            {recipe.category}
          </span>
          <h3 className="text-base font-bold leading-snug text-white">{recipe.title}</h3>
          <p className="mt-0.5 text-xs text-white/80">by {recipe.author}</p>
        </div>
      </div>
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-1.5">
          <StarRating rating={recipe.rating} />
          <span className="text-xs text-[hsl(var(--muted-foreground))]">
            {recipe.rating.toFixed(1)} ({recipe.reviewCount})
          </span>
        </div>
        {totalTime > 0 && (
          <span className="flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))]">
            <Clock className="h-3.5 w-3.5" />
            {totalTime} min
          </span>
        )}
      </div>
      <Link
        href={`/recipes/${recipe.id}`}
        className="absolute inset-0 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
        aria-label={`View ${recipe.title}`}
      />
    </motion.div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function HomeRecipeFeedPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeTag, setActiveTag] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("Most Popular");
  const [showSortMenu, setShowSortMenu] = useState(false);

  const allCategories = ["All", ...CATEGORIES] as const;
  const allTags = ["All", ...DIETARY_TAGS] as const;

  const filtered = useMemo(() => {
    let list = [...ALL_RECIPES];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.author.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q)
      );
    }

    if (activeCategory !== "All") {
      list = list.filter((r) => r.category === activeCategory);
    }

    if (activeTag !== "All") {
      list = list.filter((r) => r.tags?.includes(activeTag));
    }

    switch (sortBy) {
      case "Highest Rated":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "Newest":
        list.sort((a, b) => Number(b.id) - Number(a.id));
        break;
      case "Quickest":
        list.sort(
          (a, b) =>
            (a.prepTime ?? 0) + (a.cookTime ?? 0) - ((b.prepTime ?? 0) + (b.cookTime ?? 0))
        );
        break;
      default:
        list.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return list;
  }, [search, activeCategory, activeTag, sortBy]);

  return (
    <main className="min-h-screen bg-[hsl(var(--background))]">
      {/* ── Hero / Search ── */}
      <Reveal>
        <section className="relative overflow-hidden bg-gradient-to-br from-[var(--accent)]/8 via-[hsl(var(--background))] to-[hsl(var(--background))] px-4 pb-16 pt-20 text-center">
          {/* Decorative glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 -translate-y-1/4 rounded-full bg-[var(--accent)]/15 blur-3xl"
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="relative mx-auto max-w-2xl"
          >
            <motion.div variants={fadeInUp} className="mb-3 flex items-center justify-center gap-2">
              <Sparkles className="h-5 w-5 text-[var(--accent)]" />
              <span className="text-sm font-medium text-[var(--accent)]">
                Discover, cook, and share
              </span>
            </motion.div>
            <motion.h1
              variants={fadeInUp}
              className="text-balance text-4xl font-bold tracking-tight text-[hsl(var(--foreground))] sm:text-5xl"
            >
              Find your next favorite recipe
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              className="mt-4 text-pretty text-base leading-relaxed text-[hsl(var(--muted-foreground))] sm:text-lg"
            >
              Browse thousands of home-cooked recipes, save the ones you love, and share your own
              creations with a community of passionate cooks.
            </motion.p>

            {/* Search bar */}
            <motion.div variants={fadeInUp} className="mt-8">
              <div className="relative mx-auto max-w-lg">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search recipes, ingredients, or cooks..."
                  className="w-full rounded-full border border-black/8 bg-[hsl(var(--card))] py-3.5 pl-12 pr-5 text-sm text-[hsl(var(--foreground))] shadow-[0_2px_8px_rgba(0,0,0,0.06)] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 transition-shadow duration-200"
                />
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div variants={fadeInUp} className="mt-6 flex items-center justify-center gap-3">
              <Link
                href="/recipes/create"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_2px_8px_rgba(0,0,0,0.12)] transition-all duration-200 hover:brightness-110 hover:shadow-[0_4px_16px_rgba(0,0,0,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
              >
                Share a Recipe
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/auth/signup"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-[hsl(var(--card))] px-5 py-2.5 text-sm font-semibold text-[hsl(var(--foreground))] transition-all duration-200 hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
              >
                Join free
              </Link>
            </motion.div>
          </motion.div>
        </section>
      </Reveal>

      {/* ── Stats ── */}
      <Reveal>
        <section className="border-y border-black/5 bg-[hsl(var(--card))] px-4 py-8">
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.07}>
                <div className="flex flex-col items-center gap-1 text-center">
                  <stat.icon className="h-5 w-5 text-[var(--accent)]" />
                  <span className="text-2xl font-bold text-[hsl(var(--foreground))]">
                    {stat.value}
                  </span>
                  <span className="text-xs text-[hsl(var(--muted-foreground))]">{stat.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── Featured Recipes ── */}
      <Reveal>
        <section className="px-4 py-14">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                  Editor's picks
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]">
                  Featured this week
                </h2>
              </div>
              <Link
                href="/recipes"
                className="flex items-center gap-1 text-sm font-medium text-[var(--accent)] transition-opacity hover:opacity-70"
              >
                See all <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {FEATURED_RECIPES.map((recipe, i) => (
                <motion.div key={recipe.id} variants={scaleIn}>
                  <FeaturedCard recipe={recipe} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── Browse All ── */}
      <section className="bg-[hsl(var(--muted))]/40 px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="mb-8">
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
                All recipes
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]">
                Browse the collection
              </h2>
            </div>
          </Reveal>

          {/* Filters row */}
          <Reveal>
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              {/* Category pills */}
              <div className="flex flex-wrap gap-2">
                {allCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                      activeCategory === cat
                        ? "bg-[var(--accent)] text-white shadow-sm"
                        : "border border-black/8 bg-[hsl(var(--card))] text-[hsl(var(--foreground))] hover:border-[var(--accent)]/40 hover:bg-[var(--accent)]/5"
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Sort dropdown */}
              <div className="relative shrink-0">
                <button
                  onClick={() => setShowSortMenu((v) => !v)}
                  className="flex items-center gap-2 rounded-full border border-black/8 bg-[hsl(var(--card))] px-4 py-1.5 text-xs font-medium text-[hsl(var(--foreground))] transition-all duration-200 hover:border-[var(--accent)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  {sortBy}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      showSortMenu && "rotate-180"
                    )}
                  />
                </button>
                {showSortMenu && (
                  <div className="absolute right-0 top-full z-20 mt-1.5 w-40 overflow-hidden rounded-xl border border-black/8 bg-[hsl(var(--card))] shadow-[0_4px_16px_rgba(0,0,0,0.10)]">
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => {
                          setSortBy(opt);
                          setShowSortMenu(false);
                        }}
                        className={cn(
                          "w-full px-4 py-2.5 text-left text-xs font-medium transition-colors duration-150 hover:bg-[var(--accent)]/8",
                          sortBy === opt
                            ? "text-[var(--accent)]"
                            : "text-[hsl(var(--foreground))]"
                        )}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>

          {/* Dietary tag pills */}
          <Reveal>
            <div className="mb-8 flex flex-wrap gap-2">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className={cn(
                    "rounded-full px-3 py-1 text-[11px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                    activeTag === tag
                      ? "bg-[hsl(var(--foreground))] text-[hsl(var(--background))]"
                      : "border border-black/8 bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:border-[var(--accent)]/40 hover:text-[var(--accent)]"
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Recipe grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((recipe, i) => (
                <RecipeCard key={recipe.id} recipe={recipe} index={i} />
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="flex flex-col items-center gap-3 py-20 text-center">
                <Search className="h-10 w-10 text-[hsl(var(--muted-foreground))]/40" />
                <p className="text-base font-medium text-[hsl(var(--foreground))]">
                  No recipes found
                </p>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">
                  Try adjusting your search or filters.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                    setActiveTag("All");
                  }}
                  className="mt-2 rounded-full bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
                >
                  Clear filters
                </button>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <Reveal>
        <section className="px-4 py-16">
          <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent)]/80 px-8 py-14 text-center shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
            <h2 className="text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Ready to share your signature dish?
            </h2>
            <p className="mt-3 text-pretty text-base leading-relaxed text-white/85">
              Join over 48,000 home cooks who share their best recipes every day. Upload photos,
              collect reviews, and build your own cookbook.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/auth/signup"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[var(--accent)] shadow-sm transition-all duration-200 hover:shadow-md hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
              >
                Create a free account
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/recipes"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
              >
                Browse recipes first
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}