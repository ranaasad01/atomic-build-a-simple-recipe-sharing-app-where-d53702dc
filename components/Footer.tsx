"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { ChefHat, Heart, Camera as Instagram, MessageCircle as Twitter, Code2 as Github } from 'lucide-react';
import { APP_NAME, APP_TAGLINE } from "@/lib/data";

const footerSections = [
  {
    title: "Discover",
    links: [
      { label: "Browse Recipes", href: "/recipes", key: "browse" },
      { label: "Create Recipe", href: "/recipes/create", key: "create" },
      { label: "My Profile", href: "/profile", key: "profile" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign Up", href: "/auth/signup", key: "signup" },
      { label: "Log In", href: "/auth/login", key: "login" },
    ],
  },
  {
    title: "Categories",
    links: [
      { label: "Breakfast", href: "/recipes?category=Breakfast", key: "cat-breakfast" },
      { label: "Dinner", href: "/recipes?category=Dinner", key: "cat-dinner" },
      { label: "Dessert", href: "/recipes?category=Dessert", key: "cat-dessert" },
      { label: "Vegetarian", href: "/recipes?tag=Vegetarian", key: "cat-veg" },
    ],
  },
];

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();

  const footerT = (() => {
    try {
      return (t.raw("footer") as Record<string, string>) ?? {};
    } catch {
      return {} as Record<string, string>;
    }
  })();

  function handleLinkClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) {
    if (href.startsWith("#")) {
      if (pathname === "/") {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  }

  function getHref(href: string) {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : "/" + href;
    }
    return href;
  }

  return (
    <footer className="bg-[var(--foreground)] text-white/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg mb-4"
            >
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[var(--primary)] text-white transition-transform duration-200 group-hover:scale-110">
                <ChefHat className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                {APP_NAME}
              </span>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs mb-6">
              {footerT["tagline"] ?? APP_TAGLINE}. A community of passionate home cooks sharing what they love.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RecipeShare on Instagram"
                className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RecipeShare on Twitter"
                className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Twitter className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="RecipeShare on GitHub"
                className="p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.key}>
                    <Link
                      href={getHref(link.href)}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="text-sm text-white/60 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} {APP_NAME}. All rights reserved.
          </p>
          <p className="text-xs text-white/40 flex items-center gap-1">
            Made with{" "}
            <Heart className="w-3 h-3 text-[var(--primary)] fill-[var(--primary)]" aria-hidden="true" />{" "}
            for home cooks everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}