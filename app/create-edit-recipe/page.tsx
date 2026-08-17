"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslations } from "next-intl";
import { Plus, Minus, X, Upload, Image, Clock, Users, ChefHat, Star, AlertCircle, Check, ArrowRight, Trash2 } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { CATEGORIES, DIETARY_TAGS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

interface Ingredient {
  id: string;
  amount: string;
  unit: string;
  name: string;
}

interface Step {
  id: string;
  order: number;
  description: string;
}

interface FormErrors {
  title?: string;
  description?: string;
  category?: string;
  ingredients?: string;
  steps?: string;
  image?: string;
}

const UNITS = [
  "", "cup", "cups", "tbsp", "tsp", "oz", "lb", "g", "kg", "ml", "l",
  "piece", "pieces", "clove", "cloves", "slice", "slices", "pinch",
];

const DIFFICULTY_LEVELS = ["Easy", "Medium", "Hard"] as const;
type Difficulty = (typeof DIFFICULTY_LEVELS)[number];

function generateId() {
  return Math.random().toString(36).slice(2, 9);
}

export default function CreateEditRecipePage() {
  const t = useTranslations();

  // Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<string>("");
  const [difficulty, setDifficulty] = useState<Difficulty>("Medium");
  const [prepTime, setPrepTime] = useState("");
  const [cookTime, setCookTime] = useState("");
  const [servings, setServings] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    { id: generateId(), amount: "", unit: "", name: "" },
  ]);
  const [steps, setSteps] = useState<Step[]>([
    { id: generateId(), order: 1, description: "" },
  ]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageName, setImageName] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Image handling
  const handleImageFile = useCallback((file: File) => {
    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({ ...prev, image: t("createRecipe.errors.imageType") }));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: t("createRecipe.errors.imageSize") }));
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target?.result as string);
      setImageName(file.name);
      setErrors((prev) => ({ ...prev, image: undefined }));
    };
    reader.readAsDataURL(file);
  }, [t]);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleImageFile(file);
    },
    [handleImageFile]
  );

  // Ingredient helpers
  const addIngredient = () =>
    setIngredients((prev) => [
      ...prev,
      { id: generateId(), amount: "", unit: "", name: "" },
    ]);

  const removeIngredient = (id: string) =>
    setIngredients((prev) => prev.filter((i) => i.id !== id));

  const updateIngredient = (id: string, field: keyof Ingredient, value: string) =>
    setIngredients((prev) =>
      prev.map((i) => (i.id === id ? { ...i, [field]: value } : i))
    );

  // Step helpers
  const addStep = () =>
    setSteps((prev) => [
      ...prev,
      { id: generateId(), order: prev.length + 1, description: "" },
    ]);

  const removeStep = (id: string) =>
    setSteps((prev) =>
      prev
        .filter((s) => s.id !== id)
        .map((s, idx) => ({ ...s, order: idx + 1 }))
    );

  const updateStep = (id: string, value: string) =>
    setSteps((prev) =>
      prev.map((s) => (s.id === id ? { ...s, description: value } : s))
    );

  // Tag toggle
  const toggleTag = (tag: string) =>
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );

  // Validation
  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!title.trim()) newErrors.title = t("createRecipe.errors.titleRequired");
    if (!description.trim()) newErrors.description = t("createRecipe.errors.descriptionRequired");
    if (!category) newErrors.category = t("createRecipe.errors.categoryRequired");
    const validIngredients = ingredients.filter((i) => i.name.trim());
    if (validIngredients.length === 0)
      newErrors.ingredients = t("createRecipe.errors.ingredientsRequired");
    const validSteps = steps.filter((s) => s.description.trim());
    if (validSteps.length === 0)
      newErrors.steps = t("createRecipe.errors.stepsRequired");
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-[hsl(var(--background))] flex items-center justify-center px-4">
        <Reveal>
          <motion.div
            variants={scaleIn}
            className="max-w-md w-full text-center rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-12 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.12)]"
          >
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent)]/10">
              <Check className="h-10 w-10 text-[var(--accent)]" />
            </div>
            <h2 className="text-2xl font-bold text-[hsl(var(--foreground))]">
              {t("createRecipe.success.title")}
            </h2>
            <p className="mt-3 text-[hsl(var(--muted-foreground))]">
              {t("createRecipe.success.body")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                onClick={() => setSubmitted(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-5 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] transition-all duration-200 hover:bg-[hsl(var(--muted))]"
              >
                {t("createRecipe.success.createAnother")}
              </button>
              <a
                href="/recipes"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:opacity-90"
              >
                {t("createRecipe.success.browse")}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </Reveal>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[hsl(var(--background))]">
      {/* Page header */}
      <Reveal>
        <section className="border-b border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-10 md:py-14">
          <div className="mx-auto max-w-3xl">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)]/10 px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                <ChefHat className="h-3.5 w-3.5" />
                {t("createRecipe.badge")}
              </span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-[hsl(var(--foreground))] md:text-4xl">
              {t("createRecipe.heading")}
            </h1>
            <p className="mt-2 text-[hsl(var(--muted-foreground))] leading-relaxed">
              {t("createRecipe.subheading")}
            </p>
          </div>
        </section>
      </Reveal>

      <form onSubmit={handleSubmit} noValidate>
        <div className="mx-auto max-w-3xl px-4 py-10 space-y-10">

          {/* Section: Cover Photo */}
          <Reveal>
            <section aria-labelledby="photo-heading">
              <h2 id="photo-heading" className="text-lg font-semibold text-[hsl(var(--foreground))] mb-4">
                {t("createRecipe.photo.heading")}
              </h2>
              <div
                role="button"
                tabIndex={0}
                aria-label={t("createRecipe.photo.dropzoneLabel")}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => e.key === "Enter" && fileInputRef.current?.click()}
                className={cn(
                  "relative flex min-h-[220px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed transition-all duration-200",
                  isDragging
                    ? "border-[var(--accent)] bg-[var(--accent)]/5"
                    : "border-[hsl(var(--border))] bg-[hsl(var(--muted))]/40 hover:border-[var(--accent)]/60 hover:bg-[var(--accent)]/5",
                  errors.image && "border-red-400"
                )}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImageFile(file);
                  }}
                />
                <AnimatePresence mode="wait">
                  {imagePreview ? (
                    <motion.div
                      key="preview"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="relative w-full h-full min-h-[220px] rounded-xl overflow-hidden"
                    >
                      <img
                        src={imagePreview}
                        alt={t("createRecipe.photo.previewAlt")}
                        className="w-full h-full object-cover rounded-xl"
                        style={{ maxHeight: 320 }}
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setImagePreview(null);
                          setImageName(null);
                        }}
                        aria-label={t("createRecipe.photo.removeLabel")}
                        className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                      {imageName && (
                        <span className="absolute bottom-3 left-3 rounded-lg bg-black/50 px-2 py-1 text-xs text-white">
                          {imageName}
                        </span>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="placeholder"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center gap-3 p-8 text-center"
                    >
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent)]/10">
                        <Upload className="h-6 w-6 text-[var(--accent)]" />
                      </div>
                      <div>
                        <p className="font-medium text-[hsl(var(--foreground))]">
                          {t("createRecipe.photo.dropzoneTitle")}
                        </p>
                        <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">
                          {t("createRecipe.photo.dropzoneHint")}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              {errors.image && (
                <p className="mt-2 flex items-center gap-1.5 text-sm text-red-500">
                  <AlertCircle className="h-4 w-4" /> {errors.image}
                </p>
              )}
            </section>
          </Reveal>

          {/* Section: Basic Info */}
          <Reveal>
            <section aria-labelledby="basics-heading">
              <h2 id="basics-heading" className="text-lg font-semibold text-[hsl(var(--foreground))] mb-4">
                {t("createRecipe.basics.heading")}
              </h2>
              <div className="space-y-5">
                {/* Title */}
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">
                    {t("createRecipe.basics.titleLabel")} <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="title"
                    type="text"
                    value={title}
                    onChange={(e) => { setTitle(e.target.value); setErrors((p) => ({ ...p, title: undefined })); }}
                    placeholder={t("createRecipe.basics.titlePlaceholder")}
                    className={cn(
                      "w-full rounded-xl border bg-[hsl(var(--card))] px-4 py-3 text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]/40",
                      errors.title ? "border-red-400" : "border-[hsl(var(--border))]"
                    )}
                  />
                  {errors.title && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-500">
                      <AlertCircle className="h-4 w-4" /> {errors.title}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">
                    {t("createRecipe.basics.descriptionLabel")} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="description"
                    value={description}
                    onChange={(e) => { setDescription(e.target.value); setErrors((p) => ({ ...p, description: undefined })); }}
                    placeholder={t("createRecipe.basics.descriptionPlaceholder")}
                    rows={4}
                    className={cn(
                      "w-full resize-none rounded-xl border bg-[hsl(var(--card))] px-4 py-3 text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]/40",
                      errors.description ? "border-red-400" : "border-[hsl(var(--border))]"
                    )}
                  />
                  {errors.description && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-500">
                      <AlertCircle className="h-4 w-4" /> {errors.description}
                    </p>
                  )}
                </div>

                {/* Category + Difficulty */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">
                      {t("createRecipe.basics.categoryLabel")} <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => { setCategory(e.target.value); setErrors((p) => ({ ...p, category: undefined })); }}
                      className={cn(
                        "w-full rounded-xl border bg-[hsl(var(--card))] px-4 py-3 text-[hsl(var(--foreground))] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]/40",
                        errors.category ? "border-red-400" : "border-[hsl(var(--border))]"
                      )}
                    >
                      <option value="">{t("createRecipe.basics.categoryPlaceholder")}</option>
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-sm text-red-500">
                        <AlertCircle className="h-4 w-4" /> {errors.category}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">
                      {t("createRecipe.basics.difficultyLabel")}
                    </label>
                    <div className="flex gap-2">
                      {DIFFICULTY_LEVELS.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDifficulty(d)}
                          className={cn(
                            "flex-1 rounded-xl border py-3 text-sm font-medium transition-all duration-200",
                            difficulty === d
                              ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                              : "border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:border-[var(--accent)]/40"
                          )}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Times + Servings */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {[
                    { id: "prepTime", label: t("createRecipe.basics.prepTimeLabel"), value: prepTime, setter: setPrepTime, icon: Clock, placeholder: "15" },
                    { id: "cookTime", label: t("createRecipe.basics.cookTimeLabel"), value: cookTime, setter: setCookTime, icon: Clock, placeholder: "30" },
                    { id: "servings", label: t("createRecipe.basics.servingsLabel"), value: servings, setter: setServings, icon: Users, placeholder: "4" },
                  ].map(({ id, label, value, setter, icon: Icon, placeholder }) => (
                    <div key={id}>
                      <label htmlFor={id} className="block text-sm font-medium text-[hsl(var(--foreground))] mb-1.5">
                        {label}
                      </label>
                      <div className="relative">
                        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[hsl(var(--muted-foreground))]" aria-hidden="true" />
                        <input
                          id={id}
                          type="number"
                          min="1"
                          value={value}
                          onChange={(e) => setter(e.target.value)}
                          placeholder={placeholder}
                          className="w-full rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] pl-9 pr-4 py-3 text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]/40"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </Reveal>

          {/* Section: Dietary Tags */}
          <Reveal>
            <section aria-labelledby="tags-heading">
              <h2 id="tags-heading" className="text-lg font-semibold text-[hsl(var(--foreground))] mb-4">
                {t("createRecipe.tags.heading")}
              </h2>
              <div className="flex flex-wrap gap-2">
                {DIETARY_TAGS.map((tag) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      aria-pressed={active}
                      className={cn(
                        "rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200",
                        active
                          ? "border-[var(--accent)] bg-[var(--accent)] text-white"
                          : "border-[hsl(var(--border))] bg-[hsl(var(--card))] text-[hsl(var(--muted-foreground))] hover:border-[var(--accent)]/50 hover:text-[var(--accent)]"
                      )}
                    >
                      {active && <Check className="inline h-3.5 w-3.5 mr-1" />}
                      {tag}
                    </button>
                  );
                })}
              </div>
            </section>
          </Reveal>

          {/* Section: Ingredients */}
          <Reveal>
            <section aria-labelledby="ingredients-heading">
              <div className="flex items-center justify-between mb-4">
                <h2 id="ingredients-heading" className="text-lg font-semibold text-[hsl(var(--foreground))]">
                  {t("createRecipe.ingredients.heading")} <span className="text-red-500">*</span>
                </h2>
                <button
                  type="button"
                  onClick={addIngredient}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)]/10 px-3 py-1.5 text-sm font-medium text-[var(--accent)] hover:bg-[var(--accent)]/20 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  {t("createRecipe.ingredients.addButton")}
                </button>
              </div>

              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                <AnimatePresence>
                  {ingredients.map((ing, idx) => (
                    <motion.li
                      key={ing.id}
                      variants={fadeInUp}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex items-center gap-2"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[hsl(var(--muted))] text-xs font-semibold text-[hsl(var(--muted-foreground))]">
                        {idx + 1}
                      </span>
                      <input
                        type="text"
                        value={ing.amount}
                        onChange={(e) => updateIngredient(ing.id, "amount", e.target.value)}
                        placeholder={t("createRecipe.ingredients.amountPlaceholder")}
                        aria-label={t("createRecipe.ingredients.amountLabel")}
                        className="w-20 shrink-0 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2.5 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                      />
                      <select
                        value={ing.unit}
                        onChange={(e) => updateIngredient(ing.id, "unit", e.target.value)}
                        aria-label={t("createRecipe.ingredients.unitLabel")}
                        className="w-24 shrink-0 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-2 py-2.5 text-sm text-[hsl(var(--foreground))] outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                      >
                        {UNITS.map((u) => (
                          <option key={u} value={u}>{u || "—"}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={ing.name}
                        onChange={(e) => updateIngredient(ing.id, "name", e.target.value)}
                        placeholder={t("createRecipe.ingredients.namePlaceholder")}
                        aria-label={t("createRecipe.ingredients.nameLabel")}
                        className="flex-1 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-3 py-2.5 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
                      />
                      {ingredients.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeIngredient(ing.id)}
                          aria-label={t("createRecipe.ingredients.removeLabel")}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[hsl(var(--muted-foreground))] hover:bg-red-50 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>

              {errors.ingredients && (
                <p className="mt-3 flex items-center gap-1.5 text-sm text-red-500">
                  <AlertCircle className="h-4 w-4" /> {errors.ingredients}
                </p>
              )}
            </section>
          </Reveal>

          {/* Section: Instructions */}
          <Reveal>
            <section aria-labelledby="steps-heading">
              <div className="flex items-center justify-between mb-4">
                <h2 id="steps-heading" className="text-lg font-semibold text-[hsl(var(--foreground))]">
                  {t("createRecipe.steps.heading")} <span className="text-red-500">*</span>
                </h2>
                <button
                  type="button"
                  onClick={addStep}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)]/10 px-3 py-1.5 text-sm font-medium text-[var(--accent)] hover:bg-[var(--accent)]/20 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  {t("createRecipe.steps.addButton")}
                </button>
              </div>

              <motion.ol
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                <AnimatePresence>
                  {steps.map((step) => (
                    <motion.li
                      key={step.id}
                      variants={fadeInUp}
                      exit={{ opacity: 0, x: -20 }}
                      className="flex gap-3"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-white mt-2.5">
                        {step.order}
                      </div>
                      <div className="flex-1">
                        <textarea
                          value={step.description}
                          onChange={(e) => updateStep(step.id, e.target.value)}
                          placeholder={t("createRecipe.steps.placeholder")}
                          aria-label={`${t("createRecipe.steps.stepLabel")} ${step.order}`}
                          rows={3}
                          className="w-full resize-none rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-4 py-3 text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))] outline-none transition-all duration-200 focus:ring-2 focus:ring-[var(--accent)]/40"
                        />
                      </div>
                      {steps.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeStep(step.id)}
                          aria-label={t("createRecipe.steps.removeLabel")}
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[hsl(var(--muted-foreground))] hover:bg-red-50 hover:text-red-500 transition-colors mt-2.5"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ol>

              {errors.steps && (
                <p className="mt-3 flex items-center gap-1.5 text-sm text-red-500">
                  <AlertCircle className="h-4 w-4" /> {errors.steps}
                </p>
              )}
            </section>
          </Reveal>

          {/* Submit */}
          <Reveal>
            <div className="flex flex-col gap-3 border-t border-[hsl(var(--border))] pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[hsl(var(--muted-foreground))]">
                {t("createRecipe.submit.requiredNote")}
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  className="rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] px-5 py-2.5 text-sm font-medium text-[hsl(var(--foreground))] transition-all duration-200 hover:bg-[hsl(var(--muted))]"
                >
                  {t("createRecipe.submit.saveDraft")}
                </button>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_4px_14px_0_rgba(0,0,0,0.15)] transition-all duration-200 hover:opacity-90"
                >
                  <ChefHat className="h-4 w-4" />
                  {t("createRecipe.submit.publish")}
                </motion.button>
              </div>
            </div>
          </Reveal>

        </div>
      </form>
    </main>
  );
}