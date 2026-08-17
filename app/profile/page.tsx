"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Heart, BookOpen, Clock, Users, Edit, Camera, ChevronRight, Award, Flame, Plus } from 'lucide-react';
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer } from "@/lib/motion";

// ── Inline mock data ──────────────────────────────────────────────────────────

interface MyRecipe {
  id: string;
  title: string;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  prepTime: number;
  cookTime: number;
  servings: number;
  tags: string[];
  saved: boolean;
}

interface SavedRecipe {
  id: string;
  title: string;
  image: string;
  author: string;
  category: string;
  rating: number;
  reviewCount: number;
  prepTime: number;
}

const MOCK_USER = {
  id: "u1",
  displayName: "Jordan Rivera",
  avatarUrl: "/images/user-jordan-rivera-avatar.jpg",
  bio: "Home cook obsessed with bold flavors and simple techniques. I believe the best meals are made with love, good olive oil, and a little improvisation.",
  recipeCount: 14,
  savedCount: 38,
  followerCount: 312,
  followingCount: 89,
  joinedYear: 2022,
};

const MY_RECIPES: MyRecipe[] = [
  {
    id: "r1",
    title: "Smoky Chipotle Black Bean Tacos",
    image: "/images/smoky-chipotle-black-bean-tacos.jpg",
    category: "Dinner",
    rating: 4.8,
    reviewCount: 47,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    tags: ["Vegan", "Gluten-Free"],
    saved: false,
  },
  {
    id: "r2",
    title: "Lemon Ricotta Pancakes",
    image: "/images/lemon-ricotta-pancakes.jpg",
    category: "Breakfast",
    rating: 4.9,
    reviewCount: 83,
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    tags: ["Vegetarian"],
    saved: false,
  },
  {
    id: "r3",
    title: "Miso Glazed Salmon Bowl",
    image: "/images/miso-glazed-salmon-bowl.jpg",
    category: "Lunch",
    rating: 4.7,
    reviewCount: 61,
    prepTime: 20,
    cookTime: 15,
    servings: 2,
    tags: ["Dairy-Free", "Gluten-Free"],
    saved: false,
  },
  {
    id: "r4",
    title: "Brown Butter Chocolate Chip Cookies",
    image: "https://www.barleyandsage.com/wp-content/uploads/2023/03/brown-butter-chocolate-chip-cookies-1200x1200-1.jpg",
    category: "Baking",
    rating: 5.0,
    reviewCount: 112,
    prepTime: 20,
    cookTime: 12,
    servings: 24,
    tags: ["Vegetarian"],
    saved: false,
  },
  {
    id: "r5",
    title: "Roasted Tomato Basil Soup",
    image: "/images/roasted-tomato-basil-soup.jpg",
    category: "Dinner",
    rating: 4.6,
    reviewCount: 39,
    prepTime: 10,
    cookTime: 40,
    servings: 6,
    tags: ["Vegan", "Gluten-Free"],
    saved: false,
  },
  {
    id: "r6",
    title: "Matcha Chia Pudding",
    image: "/images/matcha-chia-pudding.jpg",
    category: "Breakfast",
    rating: 4.5,
    reviewCount: 28,
    prepTime: 5,
    cookTime: 0,
    servings: 2,
    tags: ["Vegan", "Gluten-Free", "Dairy-Free"],
    saved: false,
  },
];

const SAVED_RECIPES: SavedRecipe[] = [
  {
    id: "s1",
    title: "Crispy Korean Fried Chicken",
    image: "/images/crispy-korean-fried-chicken.jpg",
    author: "Min-Ji Park",
    category: "Dinner",
    rating: 4.9,
    reviewCount: 204,
    prepTime: 30,
  },
  {
    id: "s2",
    title: "Tahini Swirl Brownies",
    image: "/images/tahini-swirl-brownies.jpg",
    author: "Aisha Okonkwo",
    category: "Dessert",
    rating: 4.8,
    reviewCount: 97,
    prepTime: 15,
  },
  {
    id: "s3",
    title: "Shakshuka with Feta",
    image: "/images/shakshuka-with-feta.jpg",
    author: "Leila Mansouri",
    category: "Breakfast",
    rating: 4.7,
    reviewCount: 156,
    prepTime: 10,
  },
  {
    id: "s4",
    title: "Spiced Lamb Flatbreads",
    image: "/images/spiced-lamb-flatbreads.jpg",
    author: "Omar Hassan",
    category: "Lunch",
    rating: 4.8,
    reviewCount: 73,
    prepTime: 25,
  },
];

const STATS = [
  { label: "Recipes Created", value: "14", icon: BookOpen, color: "text-[var(--accent)]" },
  { label: "Saved Recipes", value: "38", icon: Heart, color: "text-rose-500" },
  { label: "Total Reviews", value: "370", icon: Star, color: "text-amber-500" },
  { label: "Followers", value: "312", icon: Users, color: "text-sky-500" },
];

const BADGES = [
  { label: "Top Chef", icon: Award, description: "Earned for 10+ recipes" },
  { label: "Trending", icon: Flame, description: "Recipe reached 100+ saves" },
  { label: "Community Fave", icon: Star, description: "Avg rating above 4.7" },
];

// ── Sub-components ────────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`h-3.5 w-3.5 ${
            s <= Math.round(rating)
              ? "fill-amber-400 text-amber-400"
              : "fill-transparent text-amber-300"
          }`}
        />
      ))}
      <span className="ml-1 text-xs text-[hsl(var(--muted-foreground))]">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

function MyRecipeCard({ recipe }: { recipe: MyRecipe }) {
  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: "0 12px 32px -8px rgba(0,0,0,0.12)" }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.08)]"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <span className="absolute top-3 left-3 rounded-full bg-black/50 px-2.5 py-0.5 text-xs font-medium text-white backdrop-blur-sm">
          {recipe.category}
        </span>
        <Link
          href={`/recipes/detail`}
          className="absolute top-3 right-3 rounded-full bg-white/90 p-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-white"
        >
          <Edit className="h-3.5 w-3.5 text-[hsl(var(--foreground))]" />
        </Link>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[hsl(var(--foreground))] leading-snug line-clamp-2 mb-2">
          {recipe.title}
        </h3>
        <StarRating rating={recipe.rating} />
        <div className="mt-3 flex items-center gap-3 text-xs text-[hsl(var(--muted-foreground))]">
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
          <div className="mt-3 flex flex-wrap gap-1.5">
            {recipe.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[var(--accent)]/10 px-2 py-0.5 text-xs font-medium text-[var(--accent)]"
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

function SavedRecipeCard({ recipe }: { recipe: SavedRecipe }) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="group flex gap-4 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
    >
      <div className="relative h-20 w-24 flex-shrink-0 overflow-hidden rounded-lg">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col justify-between py-0.5 min-w-0">
        <div>
          <span className="text-xs font-medium text-[var(--accent)]">{recipe.category}</span>
          <h4 className="mt-0.5 font-semibold text-sm text-[hsl(var(--foreground))] leading-snug line-clamp-2">
            {recipe.title}
          </h4>
          <p className="mt-0.5 text-xs text-[hsl(var(--muted-foreground))]">by {recipe.author}</p>
        </div>
        <div className="flex items-center gap-3">
          <StarRating rating={recipe.rating} />
          <span className="text-xs text-[hsl(var(--muted-foreground))]">
            <Clock className="inline h-3 w-3 mr-0.5" />
            {recipe.prepTime} min
          </span>
        </div>
      </div>
    </motion.div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

type Tab = "my-recipes" | "saved";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>("my-recipes");
  const [editingBio, setEditingBio] = useState(false);
  const [bio, setBio] = useState(MOCK_USER.bio);
  const [bioInput, setBioInput] = useState(MOCK_USER.bio);

  function saveBio() {
    setBio(bioInput);
    setEditingBio(false);
  }

  return (
    <main className="min-h-screen bg-[hsl(var(--background))]">
      {/* ── Hero / Profile Header ── */}
      <Reveal>
        <section className="relative overflow-hidden bg-gradient-to-br from-[var(--accent)]/8 via-[hsl(var(--background))] to-[hsl(var(--background))] border-b border-[hsl(var(--border))]">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[var(--accent)]/6 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-[var(--accent)]/4 blur-2xl" />
          </div>
          <div className="relative mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:gap-8">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="h-28 w-28 rounded-full overflow-hidden ring-4 ring-[var(--accent)]/20 shadow-[0_4px_24px_rgba(0,0,0,0.12)]">
                  <img
                    src={MOCK_USER.avatarUrl}
                    alt={MOCK_USER.displayName}
                    className="h-full w-full object-cover"
                  />
                </div>
                <button className="absolute bottom-0 right-0 rounded-full bg-[var(--accent)] p-2 shadow-md hover:opacity-90 transition-opacity">
                  <Camera className="h-3.5 w-3.5 text-white" />
                </button>
              </div>

              {/* Info */}
              <div className="flex-1 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <h1 className="text-2xl font-bold tracking-tight text-[hsl(var(--foreground))]">
                    {MOCK_USER.displayName}
                  </h1>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)]/10 px-3 py-0.5 text-xs font-semibold text-[var(--accent)]">
                    <Award className="h-3 w-3" /> Top Chef
                  </span>
                </div>
                <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                  Member since {MOCK_USER.joinedYear}
                </p>

                {/* Bio */}
                <div className="mt-3 max-w-xl">
                  {editingBio ? (
                    <div className="flex flex-col gap-2">
                      <textarea
                        value={bioInput}
                        onChange={(e) => setBioInput(e.target.value)}
                        rows={3}
                        className="w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-3 py-2 text-sm text-[hsl(var(--foreground))] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 resize-none"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={saveBio}
                          className="rounded-lg bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-white hover:opacity-90 transition-opacity"
                        >
                          Save
                        </button>
                        <button
                          onClick={() => { setBioInput(bio); setEditingBio(false); }}
                          className="rounded-lg border border-[hsl(var(--border))] px-4 py-1.5 text-xs font-medium text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--muted))] transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-start gap-2">
                      <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed">
                        {bio}
                      </p>
                      <button
                        onClick={() => setEditingBio(true)}
                        className="mt-0.5 flex-shrink-0 rounded-md p-1 hover:bg-[hsl(var(--muted))] transition-colors"
                        aria-label="Edit bio"
                      >
                        <Edit className="h-3.5 w-3.5 text-[hsl(var(--muted-foreground))]" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Follower row */}
                <div className="mt-4 flex items-center justify-center sm:justify-start gap-6 text-sm">
                  <span>
                    <strong className="font-bold text-[hsl(var(--foreground))]">{MOCK_USER.followerCount}</strong>{" "}
                    <span className="text-[hsl(var(--muted-foreground))]">followers</span>
                  </span>
                  <span>
                    <strong className="font-bold text-[hsl(var(--foreground))]">{MOCK_USER.followingCount}</strong>{" "}
                    <span className="text-[hsl(var(--muted-foreground))]">following</span>
                  </span>
                </div>
              </div>

              {/* CTA */}
              <div className="flex-shrink-0">
                <Link
                  href="/recipes/create"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_2px_12px_rgba(0,0,0,0.12)] hover:opacity-90 transition-all duration-200"
                >
                  <Plus className="h-4 w-4" />
                  New Recipe
                </Link>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
        {/* ── Stats ── */}
        <Reveal>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-4 sm:grid-cols-4"
          >
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeInUp}
                custom={i}
                className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04),0_4px_12px_-4px_rgba(0,0,0,0.06)]"
              >
                <stat.icon className={`mx-auto h-5 w-5 mb-2 ${stat.color}`} />
                <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="mt-0.5 text-xs text-[hsl(var(--muted-foreground))]">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </Reveal>

        {/* ── Badges ── */}
        <Reveal>
          <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <h2 className="text-base font-semibold text-[hsl(var(--foreground))] mb-4">Achievements</h2>
            <div className="flex flex-wrap gap-4">
              {BADGES.map((badge) => (
                <motion.div
                  key={badge.label}
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-3 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] px-4 py-3"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)]/10">
                    <badge.icon className="h-4.5 w-4.5 text-[var(--accent)]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[hsl(var(--foreground))]">{badge.label}</p>
                    <p className="text-xs text-[hsl(var(--muted-foreground))]">{badge.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* ── Tabs ── */}
        <Reveal>
          <div>
            <div className="flex gap-1 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--muted))] p-1 w-fit mb-6">
              {(["my-recipes", "saved"] as Tab[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`rounded-lg px-5 py-2 text-sm font-medium transition-all duration-200 ${
                    activeTab === tab
                      ? "bg-[hsl(var(--card))] text-[hsl(var(--foreground))] shadow-sm"
                      : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                  }`}
                >
                  {tab === "my-recipes" ? `My Recipes (${MY_RECIPES.length})` : `Saved (${SAVED_RECIPES.length})`}
                </button>
              ))}
            </div>

            {activeTab === "my-recipes" && (
              <motion.div
                key="my-recipes"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {MY_RECIPES.map((recipe, i) => (
                    <Reveal key={recipe.id} delay={i * 0.06}>
                      <MyRecipeCard recipe={recipe} />
                    </Reveal>
                  ))}
                  {/* Add new recipe card */}
                  <Reveal delay={MY_RECIPES.length * 0.06}>
                    <Link href="/recipes/create">
                      <motion.div
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[hsl(var(--border))] bg-[hsl(var(--card))]/50 text-[hsl(var(--muted-foreground))] hover:border-[var(--accent)]/50 hover:text-[var(--accent)] transition-colors duration-200 cursor-pointer"
                      >
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(var(--muted))]">
                          <Plus className="h-6 w-6" />
                        </div>
                        <span className="text-sm font-medium">Add New Recipe</span>
                      </motion.div>
                    </Link>
                  </Reveal>
                </div>
              </motion.div>
            )}

            {activeTab === "saved" && (
              <motion.div
                key="saved"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {SAVED_RECIPES.map((recipe, i) => (
                    <Reveal key={recipe.id} delay={i * 0.07}>
                      <SavedRecipeCard recipe={recipe} />
                    </Reveal>
                  ))}
                </div>
                <Reveal delay={0.3}>
                  <div className="mt-6 text-center">
                    <Link
                      href="/recipes"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:underline"
                    >
                      Browse more recipes
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </Reveal>
              </motion.div>
            )}
          </div>
        </Reveal>
      </div>
    </main>
  );
}