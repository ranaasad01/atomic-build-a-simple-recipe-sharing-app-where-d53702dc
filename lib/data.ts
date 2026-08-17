export interface NavLink {
  label: string;
  href: string;
  key: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/", key: "home" },
  { label: "Browse", href: "/recipes", key: "browse" },
  { label: "Create Recipe", href: "/recipes/create", key: "create" },
  { label: "My Profile", href: "/profile", key: "profile" },
];

export const authLinks: NavLink[] = [
  { label: "Log In", href: "/auth/login", key: "login" },
  { label: "Sign Up", href: "/auth/signup", key: "signup" },
];

export const APP_NAME = "RecipeShare";
export const APP_TAGLINE = "Discover & Share Home-Cooked Recipes";
export const APP_DESCRIPTION =
  "Discover thousands of home-cooked recipes shared by real food lovers. Save your favorites, share your creations, and find tonight's dinner in seconds.";

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image_url: string;
  category: string;
  tags: string[];
  prep_time_minutes: number;
  cook_time_minutes: number;
  servings: number;
  rating: number;
  review_count: number;
  author: {
    id: string;
    display_name: string;
    avatar_url: string;
  };
  ingredients: { amount: string; unit: string; name: string }[];
  steps: { order: number; instruction: string }[];
  is_published: boolean;
  created_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  recipe_id: string;
  body: string;
  stars: number;
  created_at: string;
  author: {
    display_name: string;
    avatar_url: string;
  };
}

export interface UserProfile {
  id: string;
  display_name: string;
  avatar_url: string;
  bio: string;
  recipe_count: number;
  created_at: string;
}

export const CATEGORIES = [
  "Breakfast",
  "Lunch",
  "Dinner",
  "Dessert",
  "Snacks",
  "Drinks",
  "Baking",
];

export const DIETARY_TAGS = [
  "Vegetarian",
  "Vegan",
  "Gluten-Free",
  "Dairy-Free",
  "Keto",
];

export const COOK_TIME_FILTERS = [
  { label: "Under 15 min", max: 15 },
  { label: "Under 30 min", max: 30 },
  { label: "Under 1 hour", max: 60 },
  { label: "1 hour+", max: 999 },
];