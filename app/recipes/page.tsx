"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, Star, Clock, ChevronDown, Filter, Heart, ArrowRight } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { staggerContainer, fadeInUp } from "@/lib/motion";
import { CATEGORIES, DIETARY_TAGS } from "@/lib/data";
type RecipePreview = any;
const RecipePreview: any = [];

const MOCK_RECIPES: RecipePreview[] = [
  {
    id: "1",
    title: "Creamy Tuscan Garlic Pasta",
    author: "Sofia Marchetti",
    category: "Dinner",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/69c78a2f27df4d90b08949db62f2be57.jpg",
    rating: 4.8,
    reviewCount: 142,
    prepTime: 10,
    cookTime: 25,
    servings: 4,
    tags: ["Vegetarian"],
  },
  {
    id: "2",
    title: "Fluffy Blueberry Pancakes",
    author: "James Okafor",
    category: "Breakfast",
    image: "/images/fluffy-blueberry-pancakes.jpg",
    rating: 4.6,
    reviewCount: 98,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    tags: ["Vegetarian"],
  },
  {
    id: "3",
    title: "Spiced Lentil Soup",
    author: "Priya Nair",
    category: "Lunch",
    image: "/images/spiced-lentil-soup-bowl.jpg",
    rating: 4.7,
    reviewCount: 76,
    prepTime: 15,
    cookTime: 35,
    servings: 6,
    tags: ["Vegan", "Gluten-Free"],
  },
  {
    id: "4",
    title: "Dark Chocolate Lava Cake",
    author: "Camille Dubois",
    category: "Dessert",
    image: "/images/dark-chocolate-lava-cake.jpg",
    rating: 4.9,
    reviewCount: 211,
    prepTime: 20,
    cookTime: 12,
    servings: 4,
    tags: ["Vegetarian"],
  },
  {
    id: "5",
    title: "Avocado Toast with Poached Egg",
    author: "Lena Hoffmann",
    category: "Breakfast",
    image: "/images/avocado-toast-poached-egg.jpg",
    rating: 4.5,
    reviewCount: 63,
    prepTime: 5,
    cookTime: 10,
    servings: 1,
    tags: ["Vegetarian", "Dairy-Free"],
  },
  {
    id: "6",
    title: "Honey Garlic Glazed Salmon",
    author: "Marcus Chen",
    category: "Dinner",
    image: "/images/honey-garlic-glazed-salmon.jpg",
    rating: 4.8,
    reviewCount: 189,
    prepTime: 10,
    cookTime: 20,
    servings: 2,
    tags: ["Gluten-Free", "Dairy-Free"],
  },
  {
    id: "7",
    title: "Mango Coconut Smoothie",
    author: "Aisha Kamara",
    category: "Drinks",
    image: "/images/mango-coconut-smoothie.jpg",
    rating: 4.4,
    reviewCount: 44,
    prepTime: 5,
    cookTime: 0,
    servings: 2,
    tags: ["Vegan", "Gluten-Free", "Dairy-Free"],
  },
  {
    id: "8",
    title: "Classic Sourdough Loaf",
    author: "Tom Eriksen",
    category: "Baking",
    image: "/images/classic-sourdough-bread-loaf.jpg",
    rating: 4.7,
    reviewCount: 132,
    prepTime: 30,
    cookTime: 45,
    servings: 8,
    tags: ["Vegan", "Dairy-Free"],
  },
  {
    id: "9",
    title: "Crispy Baked Falafel",
    author: "Yara Hassan",
    category: "Snacks",
    image: "/images/crispy-baked-falafel.jpg",
    rating: 4.6,
    reviewCount: 57,
    prepTime: 20,
    cookTime: 25,
    servings: 4,
    tags: ["Vegan", "Gluten-Free"],
  },
  {
    id: "10",
    title: "Keto Cauliflower Fried Rice",
    author: "Nina Patel",
    category: "Dinner",
    image: "/images/keto-cauliflower-fried-rice.jpg",
    rating: 4.3,
    reviewCount: 88,
    prepTime: 15,
    cookTime: 20,
    servings: 3,
    tags: ["Keto", "Gluten-Free", "Dairy-Free"],
  },
  {
    id: "11",
    title: "Strawberry Cheesecake Bars",
    author: "Camille Dubois",
    category: "Dessert",
    image: "/images/strawberry-cheesecake-bars.jpg",
    rating: 4.8,
    reviewCount: 104,
    prepTime: 25,
    cookTime: 30,
    servings: 12,
    tags: ["Vegetarian"],
  },
  {
    id: "12",
    title: "Thai Basil Chicken",
    author: "Marcus Chen",
    category: "Dinner",
    image: "/images/thai-basil-chicken-stir-fry.jpg",
    rating: 4.7,
    reviewCount: 167,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    tags: ["Gluten-Free", "Dairy-Free"],
  },
];

const SORT_OPTIONS = [
  { label: "Most Popular", value: "popular" },
  { label: "Highest Rated", value: "rating" },
  { label: "Quickest to Make", value: "time" },
  { label: "Newest", value: "newest" },
];

const ALL_CATEGORIES = ["All", ...CATEGORIES] as const;
const ALL_DIETARY = ["All Diets", ...DIETARY_TAGS] as const;

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-3.5 w-3.5 ${
            star <= Math.round(rating)
              ? "fill-[var(--accent)] text-[var(--accent)]"
              : "fill-none text-[hsl(var(--muted-foreground))]"
          }`}
        />
      ))}
    </div>
  );
}

function RecipeCard({ recipe, index }: { recipe: RecipePreview; index: number }) {
  const totalTime = (recipe.prepTime ?? 0) + (recipe.cookTime ?? 0);

  return (
    <Reveal delay={index * 0.06}>
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="group relative flex flex-col overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.10)] transition-shadow duration-300 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06),0_16px_40px_-12px_rgba(0,0,0,0.16)]"
      >
        <Link href={`/recipes/detail`} className="block">
          <div className="relative h-48 overflow-hidden bg-[hsl(var(--muted))]">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            <span className="absolute left-3 top-3 rounded-full bg-black/50 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
              {recipe.category}
            </span>
            <button
              aria-label="Save recipe"
              className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-sm transition-colors hover:bg-[var(--accent)] hover:text-[hsl(var(--background))]"
            >
              <Heart className="h-4 w-4" />
            </button>
          </div>
        </Link>

        <div className="flex flex-1 flex-col gap-3 p-4">
          <div>
            <Link href={`/recipes/detail`}>
              <h3 className="line-clamp-2 text-base font-semibold leading-snug text-[hsl(var(--foreground))] transition-colors group-hover:text-[var(--accent)]">
                {recipe.title}
              </h3>
            </Link>
            <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
              by {recipe.author}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <StarRating rating={recipe.rating} />
            <span className="text-xs font-medium text-[hsl(var(--foreground))]">
              {recipe.rating.toFixed(1)}
            </span>
            <span className="text-xs text-[hsl(var(--muted-foreground))]">
              ({recipe.reviewCount})
            </span>
          </div>

          <div className="mt-auto flex items-center justify-between border-t border-[hsl(var(--border))] pt-3">
            <div className="flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))]">
              <Clock className="h-3.5 w-3.5" />
              <span>{totalTime > 0 ? `${totalTime} min` : "Quick"}</span>
            </div>
            {recipe.tags && recipe.tags.length > 0 && (
              <div className="flex gap-1">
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
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

export default function RecipesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeDiet, setActiveDiet] = useState<string>("All Diets");
  const [sortBy, setSortBy] = useState("popular");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = [...MOCK_RECIPES];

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

    if (activeDiet !== "All Diets") {
      list = list.filter((r) => r.tags?.includes(activeDiet));
    }

    switch (sortBy) {
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "time":
        list.sort(
          (a, b) =>
            (a.prepTime ?? 0) +
            (a.cookTime ?? 0) -
            ((b.prepTime ?? 0) + (b.cookTime ?? 0))
        );
        break;
      case "popular":
        list.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "newest":
        list.sort((a, b) => parseInt(b.id) - parseInt(a.id));
        break;
    }

    return list;
  }, [search, activeCategory, activeDiet, sortBy]);

  return (
    <main className="min-h-screen bg-[hsl(var(--background))]">
      {/* Page Header */}
      <Reveal>
        <section className="border-b border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-12 md:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-[hsl(var(--foreground))] md:text-4xl">
                  Browse Recipes
                </h1>
                <p className="mt-2 text-[hsl(var(--muted-foreground))]">
                  Discover {MOCK_RECIPES.length}+ community recipes, from quick weeknight dinners to weekend baking projects.
                </p>
              </div>
              <Link
                href="/recipes/create"
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[hsl(var(--background))] transition-all duration-200 hover:opacity-90 hover:shadow-md"
              >
                Share a Recipe
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Search bar */}
            <div className="relative mt-8">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
              <input
                type="text"
                placeholder="Search recipes, ingredients, or chefs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] py-3 pl-11 pr-4 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20 transition-all"
              />
            </div>
          </div>
        </section>
      </Reveal>

      {/* Filters & Sort */}
      <Reveal>
        <section className="sticky top-0 z-20 border-b border-[hsl(var(--border))] bg-[hsl(var(--background))]/95 backdrop-blur-md px-4 py-3">
          <div className="mx-auto max-w-6xl">
            {/* Category pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              {ALL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-[var(--accent)] text-[hsl(var(--background))]"
                      : "border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--foreground))] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  }`}
                >
                  {cat}
                </button>
              ))}

              <div className="ml-auto flex shrink-0 items-center gap-2">
                <button
                  onClick={() => setShowFilters((v) => !v)}
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-all ${
                    showFilters
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[hsl(var(--border))] text-[hsl(var(--foreground))] hover:border-[var(--accent)]"
                  }`}
                >
                  <Filter className="h-3.5 w-3.5" />
                  Filters
                </button>
              </div>
            </div>

            {/* Expanded filters */}
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="mt-3 flex flex-wrap items-center gap-3 border-t border-[hsl(var(--border))] pt-3"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-[hsl(var(--muted-foreground))]">
                    Diet:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {ALL_DIETARY.map((diet) => (
                      <button
                        key={diet}
                        onClick={() => setActiveDiet(diet)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                          activeDiet === diet
                            ? "bg-[var(--accent)] text-[hsl(var(--background))]"
                            : "border border-[hsl(var(--border))] text-[hsl(var(--foreground))] hover:border-[var(--accent)]"
                        }`}
                      >
                        {diet}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ml-auto flex items-center gap-2">
                  <span className="text-xs font-medium text-[hsl(var(--muted-foreground))]">
                    Sort:
                  </span>
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="appearance-none rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--card))] py-1.5 pl-3 pr-8 text-xs font-medium text-[hsl(var(--foreground))] focus:border-[var(--accent)] focus:outline-none"
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </section>
      </Reveal>

      {/* Results */}
      <section className="px-4 py-10">
        <div className="mx-auto max-w-6xl">
          {/* Result count */}
          <Reveal>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                {filtered.length === 0
                  ? "No recipes found"
                  : `${filtered.length} recipe${filtered.length !== 1 ? "s" : ""} found`}
                {activeCategory !== "All" && (
                  <span className="ml-1">
                    in <span className="font-medium text-[hsl(var(--foreground))]">{activeCategory}</span>
                  </span>
                )}
              </p>
              {(activeCategory !== "All" || activeDiet !== "All Diets" || search) && (
                <button
                  onClick={() => {
                    setActiveCategory("All");
                    setActiveDiet("All Diets");
                    setSearch("");
                  }}
                  className="text-xs font-medium text-[var(--accent)] hover:underline"
                >
                  Clear filters
                </button>
              )}
            </div>
          </Reveal>

          {filtered.length === 0 ? (
            <Reveal>
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[hsl(var(--muted))]">
                  <Search className="h-7 w-7 text-[hsl(var(--muted-foreground))]" />
                </div>
                <h3 className="text-lg font-semibold text-[hsl(var(--foreground))]">
                  No recipes match your search
                </h3>
                <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                  Try adjusting your filters or search for something else.
                </p>
                <button
                  onClick={() => {
                    setActiveCategory("All");
                    setActiveDiet("All Diets");
                    setSearch("");
                  }}
                  className="mt-4 rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-semibold text-[hsl(var(--background))] hover:opacity-90"
                >
                  Reset filters
                </button>
              </div>
            </Reveal>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {filtered.map((recipe, i) => (
                <RecipeCard key={recipe.id} recipe={recipe} index={i} />
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Community CTA */}
      <Reveal>
        <section className="px-4 pb-16">
          <div className="mx-auto max-w-6xl">
            <div className="relative overflow-hidden rounded-2xl bg-[var(--accent)] px-8 py-12 text-center">
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />
              <div className="relative">
                <h2 className="text-2xl font-bold text-[hsl(var(--background))] md:text-3xl">
                  Have a recipe worth sharing?
                </h2>
                <p className="mt-2 text-[hsl(var(--background))]/80">
                  Join thousands of home cooks sharing their best dishes with the community.
                </p>
                <Link
                  href="/recipes/create"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[hsl(var(--background))] px-6 py-3 text-sm font-semibold text-[var(--accent)] transition-all hover:shadow-lg hover:scale-105"
                >
                  Share Your Recipe
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}