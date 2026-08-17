"use client";

import { useState, useRef, useCallback } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Upload, Image, Clock, Users, ChevronDown, GripVertical, ArrowLeft, Check } from 'lucide-react';
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { CATEGORIES, DIETARY_TAGS } from "@/lib/data";

interface Ingredient {
  id: string;
  amount: string;
  unit: string;
  name: string;
}

interface Step {
  id: string;
  instruction: string;
}

const UNITS = [
  "", "cup", "cups", "tbsp", "tsp", "oz", "lb", "g", "kg", "ml", "l",
  "piece", "pieces", "clove", "cloves", "pinch", "to taste",
];

function generateId() {
  return Math.random().toString(36).slice(2, 9);
}

export default function CreateRecipePage() {
  const t = useTranslations();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [prepTime, setPrepTime] = useState("");
  const [cookTime, setCookTime] = useState("");
  const [servings, setServings] = useState("");
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    { id: generateId(), amount: "", unit: "", name: "" },
  ]);
  const [steps, setSteps] = useState<Step[]>([
    { id: generateId(), instruction: "" },
  ]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [published, setPublished] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Image upload handlers ---
  const handleFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  // --- Ingredient handlers ---
  const addIngredient = () => {
    setIngredients((prev) => [
      ...prev,
      { id: generateId(), amount: "", unit: "", name: "" },
    ]);
  };

  const removeIngredient = (id: string) => {
    setIngredients((prev) => prev.filter((ing) => ing.id !== id));
  };

  const updateIngredient = (
    id: string,
    field: keyof Ingredient,
    value: string
  ) => {
    setIngredients((prev) =>
      prev.map((ing) => (ing.id === id ? { ...ing, [field]: value } : ing))
    );
  };

  // --- Step handlers ---
  const addStep = () => {
    setSteps((prev) => [...prev, { id: generateId(), instruction: "" }]);
  };

  const removeStep = (id: string) => {
    setSteps((prev) => prev.filter((s) => s.id !== id));
  };

  const updateStep = (id: string, value: string) => {
    setSteps((prev) =>
      prev.map((s) => (s.id === id ? { ...s, instruction: value } : s))
    );
  };

  // --- Tag handlers ---
  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const tag = tagInput.trim().replace(/,$/, "");
      if (tag && !selectedTags.includes(tag)) {
        setSelectedTags((prev) => [...prev, tag]);
      }
      setTagInput("");
    }
  };

  const removeTag = (tag: string) => {
    setSelectedTags((prev) => prev.filter((t) => t !== tag));
  };

  const toggleDietaryTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handlePublish = () => {
    setPublished(true);
    setTimeout(() => setPublished(false), 3000);
  };

  const inputClass =
    "w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40 focus:border-[var(--accent)] transition-all duration-200";

  const labelClass =
    "block text-sm font-semibold text-[hsl(var(--foreground))] mb-1.5";

  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      {/* Page header */}
      <Reveal>
        <div className="border-b border-[hsl(var(--border))] bg-[hsl(var(--card))]/60 backdrop-blur-sm">
          <div className="mx-auto max-w-3xl px-4 py-5 sm:px-6">
            <div className="flex items-center gap-3">
              <Link
                href="/recipes"
                className="flex items-center gap-1.5 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                {t("createRecipe.back")}
              </Link>
            </div>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[hsl(var(--foreground))] sm:text-3xl">
              {t("createRecipe.heading")}
            </h1>
            <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
              {t("createRecipe.subheading")}
            </p>
          </div>
        </div>
      </Reveal>

      {/* Main form */}
      <div className="mx-auto max-w-3xl px-4 pb-40 pt-8 sm:px-6">
        <div className="space-y-8">

          {/* Section: Basic Info */}
          <Reveal>
            <section className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
              <h2 className="mb-5 text-base font-semibold text-[hsl(var(--foreground))]">
                {t("createRecipe.basicInfo")}
              </h2>
              <div className="space-y-5">
                <div>
                  <label className={labelClass} htmlFor="recipe-title">
                    {t("createRecipe.titleLabel")}
                  </label>
                  <input
                    id="recipe-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={t("createRecipe.titlePlaceholder")}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="recipe-description">
                    {t("createRecipe.descriptionLabel")}
                  </label>
                  <textarea
                    id="recipe-description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={t("createRecipe.descriptionPlaceholder")}
                    rows={4}
                    className={cn(inputClass, "resize-none leading-relaxed")}
                  />
                </div>
              </div>
            </section>
          </Reveal>

          {/* Section: Photo Upload */}
          <Reveal>
            <section className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
              <h2 className="mb-5 text-base font-semibold text-[hsl(var(--foreground))]">
                {t("createRecipe.photoSection")}
              </h2>
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  "relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all duration-200",
                  isDragging
                    ? "border-[var(--accent)] bg-[var(--accent)]/5 scale-[1.01]"
                    : "border-[hsl(var(--border))] hover:border-[var(--accent)]/60 hover:bg-[hsl(var(--muted))]/30",
                  imagePreview ? "h-64" : "h-48"
                )}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileInput}
                  className="sr-only"
                  aria-label={t("createRecipe.uploadAriaLabel")}
                />
                <AnimatePresence mode="wait">
                  {imagePreview ? (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 overflow-hidden rounded-xl"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imagePreview}
                        alt={t("createRecipe.previewAlt")}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 hover:opacity-100 transition-opacity rounded-xl">
                        <div className="flex flex-col items-center gap-2 text-white">
                          <Upload className="h-6 w-6" />
                          <span className="text-sm font-medium">{t("createRecipe.changePhoto")}</span>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center gap-3 px-6 text-center"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[hsl(var(--muted))]">
                        <Image className="h-6 w-6 text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[hsl(var(--foreground))]">
                          {t("createRecipe.uploadPrompt")}
                        </p>
                        <p className="mt-0.5 text-xs text-[hsl(var(--muted-foreground))]">
                          {t("createRecipe.uploadHint")}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {imagePreview && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setImagePreview(null);
                  }}
                  className="mt-3 flex items-center gap-1.5 text-xs text-[hsl(var(--muted-foreground))] hover:text-red-500 transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                  {t("createRecipe.removePhoto")}
                </button>
              )}
            </section>
          </Reveal>

          {/* Section: Time & Servings */}
          <Reveal>
            <section className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
              <h2 className="mb-5 text-base font-semibold text-[hsl(var(--foreground))]">
                {t("createRecipe.timingSection")}
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className={labelClass} htmlFor="prep-time">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      {t("createRecipe.prepTimeLabel")}
                    </span>
                  </label>
                  <div className="relative">
                    <input
                      id="prep-time"
                      type="number"
                      min="0"
                      value={prepTime}
                      onChange={(e) => setPrepTime(e.target.value)}
                      placeholder="15"
                      className={cn(inputClass, "pr-14")}
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[hsl(var(--muted-foreground))]">
                      {t("createRecipe.minutesUnit")}
                    </span>
                  </div>
                </div>
                <div>
                  <label className={labelClass} htmlFor="cook-time">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      {t("createRecipe.cookTimeLabel")}
                    </span>
                  </label>
                  <div className="relative">
                    <input
                      id="cook-time"
                      type="number"
                      min="0"
                      value={cookTime}
                      onChange={(e) => setCookTime(e.target.value)}
                      placeholder="30"
                      className={cn(inputClass, "pr-14")}
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[hsl(var(--muted-foreground))]">
                      {t("createRecipe.minutesUnit")}
                    </span>
                  </div>
                </div>
                <div>
                  <label className={labelClass} htmlFor="servings">
                    <span className="flex items-center gap-1.5">
                      <Users className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                      {t("createRecipe.servingsLabel")}
                    </span>
                  </label>
                  <div className="relative">
                    <input
                      id="servings"
                      type="number"
                      min="1"
                      value={servings}
                      onChange={(e) => setServings(e.target.value)}
                      placeholder="4"
                      className={cn(inputClass, "pr-20")}
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[hsl(var(--muted-foreground))]">
                      {t("createRecipe.servingsUnit")}
                    </span>
                  </div>
                </div>
              </div>
            </section>
          </Reveal>

          {/* Section: Category & Tags */}
          <Reveal>
            <section className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
              <h2 className="mb-5 text-base font-semibold text-[hsl(var(--foreground))]">
                {t("createRecipe.categorySection")}
              </h2>
              <div className="space-y-5">
                <div>
                  <label className={labelClass} htmlFor="category-select">
                    {t("createRecipe.categoryLabel")}
                  </label>
                  <div className="relative">
                    <select
                      id="category-select"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className={cn(inputClass, "appearance-none pr-10 cursor-pointer")}
                    >
                      <option value="">{t("createRecipe.categoryPlaceholder")}</option>
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div>
                  <label className={labelClass}>
                    {t("createRecipe.dietaryLabel")}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {DIETARY_TAGS.map((tag) => {
                      const active = selectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => toggleDietaryTag(tag)}
                          className={cn(
                            "flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200",
                            active
                              ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[hsl(var(--foreground))]"
                              : "border-[hsl(var(--border))] bg-transparent text-[hsl(var(--muted-foreground))] hover:border-[var(--accent)]/50"
                          )}
                        >
                          {active && <Check className="h-3 w-3 text-[var(--accent)]" aria-hidden="true" />}
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className={labelClass} htmlFor="tag-input">
                    {t("createRecipe.customTagsLabel")}
                  </label>
                  <div className="space-y-2">
                    <input
                      id="tag-input"
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={handleTagKeyDown}
                      placeholder={t("createRecipe.customTagsPlaceholder")}
                      className={inputClass}
                    />
                    {selectedTags.filter((t) => !DIETARY_TAGS.includes(t as typeof DIETARY_TAGS[number])).length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {selectedTags
                          .filter((tag) => !DIETARY_TAGS.includes(tag as typeof DIETARY_TAGS[number]))
                          .map((tag) => (
                            <span
                              key={tag}
                              className="flex items-center gap-1 rounded-full bg-[hsl(var(--muted))] px-2.5 py-1 text-xs text-[hsl(var(--foreground))]"
                            >
                              {tag}
                              <button
                                type="button"
                                onClick={() => removeTag(tag)}
                                aria-label={`Remove tag ${tag}`}
                                className="ml-0.5 rounded-full hover:text-red-500 transition-colors"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </span>
                          ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </Reveal>

          {/* Section: Ingredients */}
          <Reveal>
            <section className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
              <h2 className="mb-5 text-base font-semibold text-[hsl(var(--foreground))]">
                {t("createRecipe.ingredientsSection")}
              </h2>
              <div className="space-y-3">
                <AnimatePresence initial={false}>
                  {ingredients.map((ing, idx) => (
                    <motion.div
                      key={ing.id}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -16, transition: { duration: 0.2 } }}
                      className="flex items-center gap-2"
                    >
                      <div className="flex h-8 w-6 shrink-0 items-center justify-center text-[hsl(var(--muted-foreground))]">
                        <GripVertical className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="w-5 shrink-0 text-center text-xs font-medium text-[hsl(var(--muted-foreground))]">
                        {idx + 1}
                      </span>
                      <input
                        type="text"
                        value={ing.amount}
                        onChange={(e) => updateIngredient(ing.id, "amount", e.target.value)}
                        placeholder={t("createRecipe.ingredientAmount")}
                        aria-label={`Ingredient ${idx + 1} amount`}
                        className={cn(inputClass, "w-20 shrink-0 px-2 text-center")}
                      />
                      <div className="relative w-28 shrink-0">
                        <select
                          value={ing.unit}
                          onChange={(e) => updateIngredient(ing.id, "unit", e.target.value)}
                          aria-label={`Ingredient ${idx + 1} unit`}
                          className={cn(inputClass, "appearance-none pr-7 text-xs")}
                        >
                          {UNITS.map((u) => (
                            <option key={u} value={u}>
                              {u || t("createRecipe.unitPlaceholder")}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
                      </div>
                      <input
                        type="text"
                        value={ing.name}
                        onChange={(e) => updateIngredient(ing.id, "name", e.target.value)}
                        placeholder={t("createRecipe.ingredientName")}
                        aria-label={`Ingredient ${idx + 1} name`}
                        className={cn(inputClass, "flex-1")}
                      />
                      <button
                        type="button"
                        onClick={() => removeIngredient(ing.id)}
                        disabled={ingredients.length === 1}
                        aria-label={`Remove ingredient ${idx + 1}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[hsl(var(--muted-foreground))] hover:bg-red-50 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <button
                  type="button"
                  onClick={addIngredient}
                  className="mt-2 flex items-center gap-2 rounded-xl border border-dashed border-[hsl(var(--border))] px-4 py-2.5 text-sm text-[hsl(var(--muted-foreground))] hover:border-[var(--accent)]/60 hover:text-[hsl(var(--foreground))] transition-all duration-200 w-full justify-center"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  {t("createRecipe.addIngredient")}
                </button>
              </div>
            </section>
          </Reveal>

          {/* Section: Steps */}
          <Reveal>
            <section className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.08)]">
              <h2 className="mb-5 text-base font-semibold text-[hsl(var(--foreground))]">
                {t("createRecipe.stepsSection")}
              </h2>
              <div className="space-y-4">
                <AnimatePresence initial={false}>
                  {steps.map((step, idx) => (
                    <motion.div
                      key={step.id}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -16, transition: { duration: 0.2 } }}
                      className="flex gap-3"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/10 text-sm font-bold text-[hsl(var(--foreground))]">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <textarea
                          value={step.instruction}
                          onChange={(e) => updateStep(step.id, e.target.value)}
                          placeholder={t("createRecipe.stepPlaceholder", { step: idx + 1 })}
                          aria-label={`Step ${idx + 1} instruction`}
                          rows={3}
                          className={cn(inputClass, "resize-none leading-relaxed")}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => removeStep(step.id)}
                        disabled={steps.length === 1}
                        aria-label={`Remove step ${idx + 1}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[hsl(var(--muted-foreground))] hover:bg-red-50 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <button
                  type="button"
                  onClick={addStep}
                  className="flex items-center gap-2 rounded-xl border border-dashed border-[hsl(var(--border))] px-4 py-2.5 text-sm text-[hsl(var(--muted-foreground))] hover:border-[var(--accent)]/60 hover:text-[hsl(var(--foreground))] transition-all duration-200 w-full justify-center"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  {t("createRecipe.addStep")}
                </button>
              </div>
            </section>
          </Reveal>
        </div>
      </div>

      {/* Sticky bottom action bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[hsl(var(--border))] bg-[hsl(var(--card))]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="text-xs text-[hsl(var(--muted-foreground))]">
            {title
              ? t("createRecipe.draftLabel", { title })
              : t("createRecipe.draftEmpty")}
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/recipes"
              className="rounded-xl border border-[hsl(var(--border))] bg-transparent px-5 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))]/50 transition-all duration-200"
            >
              {t("createRecipe.cancelButton")}
            </Link>
            <motion.button
              type="button"
              onClick={handlePublish}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={cn(
                "flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all duration-300",
                published
                  ? "bg-green-500 text-white"
                  : "bg-[var(--accent)] text-black hover:opacity-90"
              )}
            >
              <AnimatePresence mode="wait">
                {published ? (
                  <motion.span
                    key="check"
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    <Check className="h-4 w-4" aria-hidden="true" />
                    {t("createRecipe.publishedButton")}
                  </motion.span>
                ) : (
                  <motion.span
                    key="publish"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {t("createRecipe.publishButton")}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}