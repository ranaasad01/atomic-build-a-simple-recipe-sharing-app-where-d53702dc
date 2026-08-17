"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Star, Heart, Clock, Users, BookOpen, Edit3, Trash2, Plus, Search, Filter, Camera, ChefHat, Award, TrendingUp } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { staggerContainer, fadeInUp } from "@/lib/motion";
import { CATEGORIES } from "@/lib/data";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const MOCK_USER = {
  id: "u1",
  displayName: "Sofia Marchetti",
  handle: "@sofia.cooks",
  avatarUrl: "/images/sofia-marchetti-chef-portrait.jpg",
  bio: "Home cook obsessed with Italian classics and weekend baking projects. Sharing recipes that actually work.",
  location: "Florence, Italy",
  joinedDate: "March 2023",
  recipeCount: 24,
  savedCount: 87,
  followerCount: 1240,
  followingCount: 318,
  totalReviews: 156,
  avgRating: 4.7,
};

interface MyRecipe {
  id: string;
  title: string;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  prepTime: number;
  cookTime: number;
  servings: number;
  tags: string[];
  published: boolean;
  createdAt: string;
}

interface SavedRecipe {
  id: string;
  title: string;
  author: string;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
  prepTime: number;
  cookTime: number;
  savedAt: string;
}

const MY_RECIPES: MyRecipe[] = [
  {
    id: "r1",
    title: "Classic Tiramisu",
    category: "Dessert",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/8f8b80d8fda846f99f95c3b119e86e7f.jpg",
    rating: 4.9,
    reviewCount: 42,
    prepTime: 30,
    cookTime: 0,
    servings: 8,
    tags: ["Vegetarian", "No-Bake"],
    published: true,
    createdAt: "2024-01-15",
  },
  {
    id: "r2",
    title: "Homemade Focaccia",
    category: "Baking",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/a92d0e1e9d1c46459f44842721ab6cf6.jpg",
    rating: 4.8,
    reviewCount: 31,
    prepTime: 20,
    cookTime: 25,
    servings: 12,
    tags: ["Vegan", "Vegetarian"],
    published: true,
    createdAt: "2024-02-03",
  },
  {
    id: "r3",
    title: "Lemon Ricotta Pancakes",
    category: "Breakfast",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/71d4c0ce6ac743a8adb509ae4f9b98dd.jpg",
    rating: 4.7,
    reviewCount: 28,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    tags: ["Vegetarian"],
    published: true,
    createdAt: "2024-02-20",
  },
  {
    id: "r4",
    title: "Pesto Pasta Primavera",
    category: "Dinner",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/e8bcbe2ccf23425187fbbb01f8a9ca61.jpg",
    rating: 4.6,
    reviewCount: 19,
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    tags: ["Vegetarian"],
    published: true,
    createdAt: "2024-03-05",
  },
  {
    id: "r5",
    title: "Espresso Granita",
    category: "Drinks",
    image: "https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/519b008c6c614705a801d600b4779135.jpg",
    rating: 4.5,
    reviewCount: 14,
    prepTime: 10,
    cookTime: 0,
    servings: 4,
    tags: ["Vegan", "Gluten-Free"],
    published: false,
    createdAt: "2024-03-18",
  },
  {
    id: "r6",
    title: "Ribollita Tuscan Soup",
    category: "Lunch",
    image: "/images/ribollita-tuscan-bread-soup.jpg",
    rating: 4.8,
    reviewCount: 22,
    prepTime: 20,
    cookTime: 60,
    servings: 6,
    tags: ["Vegan", "Vegetarian"],
    published: true,
    createdAt: "2024-03-25",
  },
];

const SAVED_RECIPES: SavedRecipe[] = [
  {
    id: "s1",
    title: "Miso Glazed Salmon",
    author: "Kenji Tanaka",
    category: "Dinner",
    image: "/images/miso-glazed-salmon-fillet.jpg",
    rating: 4.9,
    reviewCount: 88,
    prepTime: 10,
    cookTime: 15,
    savedAt: "2024-03-28",
  },
  {
    id: "s2",
    title: "Avocado Toast with Poached Egg",
    author: "Emma Clarke",
    category: "Breakfast",
    image: "/images/avocado-toast-poached-egg-breakfast.jpg",
    rating: 4.7,
    reviewCount: 64,
    prepTime: 10,
    cookTime: 5,
    savedAt: "2024-03-22",
  },
  {
    id: "s3",
    title: "Chocolate Lava Cake",
    author: "Pierre Dubois",
    category: "Dessert",
    image: "/images/chocolate-lava-cake-molten-center.jpg",
    rating: 4.8,
    reviewCount: 103,
    prepTime: 15,
    cookTime: 12,
    savedAt: "2024-03-15",
  },
  {
    id: "s4",
    title: "Thai Green Curry",
    author: "Nong Siriporn",
    category: "Dinner",
    image: "/images/thai-green-curry-coconut-milk.jpg",
    rating: 4.9,
    reviewCount: 77,
    prepTime: 20,
    cookTime: 25,
    savedAt: "2024-03-10",
  },
  {
    id: "s5",
    title: "Sourdough Waffles",
    author: "Lars Eriksson",
    category: "Breakfast",
    image: "/images/sourdough-waffles-crispy-golden.jpg",
    rating: 4.6,
    reviewCount: 45,
    prepTime: 10,
    cookTime: 20,
    savedAt: "2024-03-05",
  },
  {
    id: "s6",
    title: "Shakshuka with Feta",
    author: "Yael Ben-David",
    category: "Breakfast",
    image: "/images/shakshuka-feta-cheese-eggs.jpg",
    rating: 4.8,
    reviewCount: 91,
    prepTime: 10,
    cookTime: 20,
    savedAt: "2024-02-28",
  },
];

const CATEGORY_FILTERS = ["All", ...CATEGORIES] as const;
type CategoryFilter = (typeof CATEGORY_FILTERS)[number];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={cn(
            "h-3.5 w-3.5",
            n <= Math.round(rating)
              ? "fill-[var(--accent)] text-[var(--accent)]"
              : "fill-transparent text-[hsl(var(--muted-foreground))]"
          )}
        />
      ))}
    </span>
  );
}

function StatCard({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ElementType;
  value: string | number;
  label: string;
}) {
  return (
    <div className="flex flex-col items-center gap-1 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-5 py-4 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)]">
      <Icon className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
      <span className="text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]">
        {value}
      </span>
      <span className="text-xs text-[hsl(var(--muted-foreground))]">{label}</span>
    </div>
  );
}

function MyRecipeCard({
  recipe,
  onDelete,
}: {
  recipe: MyRecipe;
  onDelete: (id: string) => void;
}) {
  return (
    <motion.div
      whileHover={{ y: -3, boxShadow: "0 8px 32px -8px rgba(0,0,0,0.16)" }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)]"
    >
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-[hsl(var(--muted))]">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "/images/recipe-placeholder-food.jpg";
          }}
        />
        {/* Draft badge */}
        {!recipe.published && (
          <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-0.5 text-xs font-medium text-white">
            Draft
          </span>
        )}
        {/* Actions overlay */}
        <div className="absolute right-2 top-2 flex gap-1.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <Link
            href={`/recipes/create?edit=${recipe.id}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[hsl(var(--foreground))] shadow transition-colors hover:bg-[var(--accent)] hover:text-white"
            aria-label={`Edit ${recipe.title}`}
          >
            <Edit3 className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={() => onDelete(recipe.id)}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-red-500 shadow transition-colors hover:bg-red-500 hover:text-white"
            aria-label={`Delete ${recipe.title}`}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/recipes/detail`}
            className="line-clamp-2 text-sm font-semibold leading-snug text-[hsl(var(--foreground))] hover:text-[var(--accent)] transition-colors"
          >
            {recipe.title}
          </Link>
          <span className="shrink-0 rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-xs font-medium text-[var(--accent)]">
            {recipe.category}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <StarRating rating={recipe.rating} />
          <span className="text-xs text-[hsl(var(--muted-foreground))]">
            {recipe.rating.toFixed(1)} ({recipe.reviewCount})
          </span>
        </div>

        <div className="mt-auto flex items-center gap-3 text-xs text-[hsl(var(--muted-foreground))]">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {recipe.prepTime + recipe.cookTime} min
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {recipe.servings} servings
          </span>
        </div>

        {recipe.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {recipe.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[hsl(var(--border))] px-2 py-0.5 text-xs text-[hsl(var(--muted-foreground))]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

function SavedRecipeCard({
  recipe,
  onUnsave,
}: {
  recipe: SavedRecipe;
  onUnsave: (id: string) => void;
}) {
  return (
    <motion.div
      whileHover={{ y: -3, boxShadow: "0 8px 32px -8px rgba(0,0,0,0.16)" }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)]"
    >
      <div className="relative h-44 overflow-hidden bg-[hsl(var(--muted))]">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "/images/recipe-placeholder-food.jpg";
          }}
        />
        <button
          onClick={() => onUnsave(recipe.id)}
          className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-red-400 shadow opacity-0 transition-all duration-200 group-hover:opacity-100 hover:bg-red-500 hover:text-white"
          aria-label={`Remove ${recipe.title} from saved`}
        >
          <Heart className="h-3.5 w-3.5 fill-current" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/recipes/detail`}
            className="line-clamp-2 text-sm font-semibold leading-snug text-[hsl(var(--foreground))] hover:text-[var(--accent)] transition-colors"
          >
            {recipe.title}
          </Link>
          <span className="shrink-0 rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-xs font-medium text-[var(--accent)]">
            {recipe.category}
          </span>
        </div>

        <p className="text-xs text-[hsl(var(--muted-foreground))]">
          by {recipe.author}
        </p>

        <div className="flex items-center gap-2">
          <StarRating rating={recipe.rating} />
          <span className="text-xs text-[hsl(var(--muted-foreground))]">
            {recipe.rating.toFixed(1)} ({recipe.reviewCount})
          </span>
        </div>

        <div className="mt-auto flex items-center gap-3 text-xs text-[hsl(var(--muted-foreground))]">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {recipe.prepTime + recipe.cookTime} min
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function MyProfileSavedRecipesPage() {
  const t = useTranslations();

  const [activeTab, setActiveTab] = useState<"my" | "saved">("my");
  const [mySearch, setMySearch] = useState("");
  const [savedSearch, setSavedSearch] = useState("");
  const [myCategory, setMyCategory] = useState<CategoryFilter>("All");
  const [savedCategory, setSavedCategory] = useState<CategoryFilter>("All");
  const [myRecipes, setMyRecipes] = useState<MyRecipe[]>(MY_RECIPES);
  const [savedRecipes, setSavedRecipes] = useState<SavedRecipe[]>(SAVED_RECIPES);
  const [editingBio, setEditingBio] = useState(false);
  const [bio, setBio] = useState(MOCK_USER.bio);

  const filteredMyRecipes = myRecipes.filter((r) => {
    const matchesSearch = r.title
      .toLowerCase()
      .includes(mySearch.toLowerCase());
    const matchesCategory =
      myCategory === "All" || r.category === myCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredSavedRecipes = savedRecipes.filter((r) => {
    const matchesSearch = r.title
      .toLowerCase()
      .includes(savedSearch.toLowerCase());
    const matchesCategory =
      savedCategory === "All" || r.category === savedCategory;
    return matchesSearch && matchesCategory;
  });

  function handleDeleteRecipe(id: string) {
    setMyRecipes((prev) => prev.filter((r) => r.id !== id));
  }

  function handleUnsaveRecipe(id: string) {
    setSavedRecipes((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <main className="min-h-screen bg-[hsl(var(--background))] pb-24">
      {/* ── Profile Header ── */}
      <Reveal>
        <section className="border-b border-[hsl(var(--border))] bg-[hsl(var(--card))]">
          <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
              {/* Avatar */}
              <div className="relative shrink-0">
                <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-[var(--accent)]/30 shadow-lg sm:h-28 sm:w-28">
                  <img
                    src={MOCK_USER.avatarUrl}
                    alt={MOCK_USER.displayName}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/images/default-user-avatar.jpg";
                    }}
                  />
                </div>
                <button
                  className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-md transition-transform hover:scale-110"
                  aria-label="Change profile photo"
                >
                  <Camera className="h-4 w-4" />
                </button>
              </div>

              {/* Info */}
              <div className="flex flex-1 flex-col gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl font-bold tracking-tight text-[hsl(var(--foreground))] sm:text-3xl">
                    {MOCK_USER.displayName}
                  </h1>
                  <span className="text-sm text-[hsl(var(--muted-foreground))]">
                    {MOCK_USER.handle}
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-[var(--accent)]/10 px-2.5 py-0.5 text-xs font-medium text-[var(--accent)]">
                    <Award className="h-3.5 w-3.5" />
                    Top Chef
                  </span>
                </div>

                <p className="text-sm text-[hsl(var(--muted-foreground))]">
                  {MOCK_USER.location} · Joined {MOCK_USER.joinedDate}
                </p>

                {/* Bio */}
                {editingBio ? (
                  <div className="flex flex-col gap-2">
                    <textarea
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows={2}
                      className="w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2 text-sm text-[hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 resize-none"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingBio(false)}
                        className="rounded-lg bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => {
                          setBio(MOCK_USER.bio);
                          setEditingBio(false);
                        }}
                        className="rounded-lg border border-[hsl(var(--border))] px-4 py-1.5 text-xs font-medium text-[hsl(var(--muted-foreground))] transition-colors hover:text-[hsl(var(--foreground))]"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start gap-2">
                    <p className="text-sm leading-relaxed text-[hsl(var(--foreground))]">
                      {bio}
                    </p>
                    <button
                      onClick={() => setEditingBio(true)}
                      className="mt-0.5 shrink-0 text-[hsl(var(--muted-foreground))] transition-colors hover:text-[var(--accent)]"
                      aria-label="Edit bio"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* CTA */}
              <div className="shrink-0">
                <Link
                  href="/recipes/create"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all hover:opacity-90 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/50"
                >
                  <Plus className="h-4 w-4" />
                  New Recipe
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Stats Row ── */}
      <Reveal delay={0.05}>
        <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            <StatCard
              icon={ChefHat}
              value={MOCK_USER.recipeCount}
              label="Recipes"
            />
            <StatCard
              icon={Heart}
              value={MOCK_USER.savedCount}
              label="Saved"
            />
            <StatCard
              icon={Users}
              value={MOCK_USER.followerCount.toLocaleString("en-US")}
              label="Followers"
            />
            <StatCard
              icon={BookOpen}
              value={MOCK_USER.followingCount}
              label="Following"
            />
            <StatCard
              icon={Star}
              value={MOCK_USER.avgRating.toFixed(1)}
              label="Avg Rating"
            />
            <StatCard
              icon={TrendingUp}
              value={MOCK_USER.totalReviews}
              label="Reviews"
            />
          </div>
        </section>
      </Reveal>

      {/* ── Tabs ── */}
      <Reveal delay={0.08}>
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-1 w-fit">
            <button
              onClick={() => setActiveTab("my")}
              className={cn(
                "rounded-lg px-5 py-2 text-sm font-medium transition-all duration-200",
                activeTab === "my"
                  ? "bg-[var(--accent)] text-white shadow-sm"
                  : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
              )}
            >
              My Recipes ({myRecipes.length})
            </button>
            <button
              onClick={() => setActiveTab("saved")}
              className={cn(
                "rounded-lg px-5 py-2 text-sm font-medium transition-all duration-200",
                activeTab === "saved"
                  ? "bg-[var(--accent)] text-white shadow-sm"
                  : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
              )}
            >
              Saved ({savedRecipes.length})
            </button>
          </div>
        </section>
      </Reveal>

      {/* ── My Recipes Tab ── */}
      {activeTab === "my" && (
        <>
          {/* Filters */}
          <Reveal delay={0.1}>
            <section className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
                  <input
                    type="text"
                    placeholder="Search your recipes..."
                    value={mySearch}
                    onChange={(e) => setMySearch(e.target.value)}
                    className="w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] py-2.5 pl-9 pr-4 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                  />
                </div>

                {/* Category filter */}
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 shrink-0 text-[hsl(var(--muted-foreground))]" />
                  <div className="flex flex-wrap gap-1.5">
                    {(["All", "Breakfast", "Lunch", "Dinner", "Dessert", "Baking", "Drinks"] as CategoryFilter[]).map(
                      (cat) => (
                        <button
                          key={cat}
                          onClick={() => setMyCategory(cat)}
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-medium transition-all duration-150",
                            myCategory === cat
                              ? "bg-[var(--accent)] text-white"
                              : "border border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          )}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            </section>
          </Reveal>

          {/* Grid */}
          <section className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
            {filteredMyRecipes.length === 0 ? (
              <Reveal>
                <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-[hsl(var(--border))] py-20 text-center">
                  <ChefHat className="h-12 w-12 text-[hsl(var(--muted-foreground))]" />
                  <p className="text-[hsl(var(--muted-foreground))]">
                    No recipes found. Try a different filter.
                  </p>
                  <Link
                    href="/recipes/create"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    <Plus className="h-4 w-4" />
                    Create your first recipe
                  </Link>
                </div>
              </Reveal>
            ) : (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredMyRecipes.map((recipe, i) => (
                  <motion.div key={recipe.id} variants={fadeInUp}>
                    <MyRecipeCard
                      recipe={recipe}
                      onDelete={handleDeleteRecipe}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </section>
        </>
      )}

      {/* ── Saved Recipes Tab ── */}
      {activeTab === "saved" && (
        <>
          {/* Filters */}
          <Reveal delay={0.1}>
            <section className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
                  <input
                    type="text"
                    placeholder="Search saved recipes..."
                    value={savedSearch}
                    onChange={(e) => setSavedSearch(e.target.value)}
                    className="w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] py-2.5 pl-9 pr-4 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 shrink-0 text-[hsl(var(--muted-foreground))]" />
                  <div className="flex flex-wrap gap-1.5">
                    {(["All", "Breakfast", "Lunch", "Dinner", "Dessert", "Baking", "Drinks"] as CategoryFilter[]).map(
                      (cat) => (
                        <button
                          key={cat}
                          onClick={() => setSavedCategory(cat)}
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-medium transition-all duration-150",
                            savedCategory === cat
                              ? "bg-[var(--accent)] text-white"
                              : "border border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          )}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            </section>
          </Reveal>

          {/* Grid */}
          <section className="mx-auto max-w-5xl px-4 pt-6 sm:px-6 lg:px-8">
            {filteredSavedRecipes.length === 0 ? (
              <Reveal>
                <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-[hsl(var(--border))] py-20 text-center">
                  <Heart className="h-12 w-12 text-[hsl(var(--muted-foreground))]" />
                  <p className="text-[hsl(var(--muted-foreground))]">
                    No saved recipes yet. Browse and save ones you love.
                  </p>
                  <Link
                    href="/recipes"
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                  >
                    Browse Recipes
                  </Link>
                </div>
              </Reveal>
            ) : (
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredSavedRecipes.map((recipe) => (
                  <motion.div key={recipe.id} variants={fadeInUp}>
                    <SavedRecipeCard
                      recipe={recipe}
                      onUnsave={handleUnsaveRecipe}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </section>
        </>
      )}
    </main>
  );
}