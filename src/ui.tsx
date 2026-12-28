import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Post, Tone } from "./posts";

// Full class names, so Tailwind keeps them in the build.
export const toneBg: Record<Tone, string> = {
  blush: "bg-blush",
  mustard: "bg-mustard",
  sage: "bg-sage",
  dusty: "bg-dusty",
  terracotta: "bg-terracotta",
};

// Stands in for one of Mary's photos until she adds her own.
export const Photo = ({
  tone,
  label = "Your photo here",
  className = "",
}: {
  tone: Tone;
  label?: string;
  className?: string;
}) => (
  <div
    className={`${toneBg[tone]} rounded-lg flex items-center justify-center text-sm ${className}`}
  >
    <span className="bg-cream/80 rounded px-3 py-1">{label}</span>
  </div>
);

// Small spaced capitals used for labels and categories.
export const Label = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <p className={`uppercase tracking-[0.25em] text-xs font-medium ${className}`}>
    {children}
  </p>
);

// Filled button with an offset mustard edge.
export const ButtonLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link
    to={to}
    className="inline-block bg-terracotta text-cream px-7 py-3 uppercase tracking-[0.25em] text-xs font-medium shadow-[5px_5px_0_#d9a73e] hover:shadow-[2px_2px_0_#d9a73e] hover:translate-x-[3px] hover:translate-y-[3px] transition"
  >
    {children}
  </Link>
);

// A soft scalloped edge at the top of a colored band.
export const Wave = ({ className = "" }: { className?: string }) => (
  <svg
    viewBox="0 0 1200 40"
    preserveAspectRatio="none"
    className={`block w-full h-6 md:h-10 ${className}`}
    aria-hidden="true"
  >
    <path
      fill="currentColor"
      d="M0 40 V20 Q 50 0 100 20 T 200 20 T 300 20 T 400 20 T 500 20 T 600 20 T 700 20 T 800 20 T 900 20 T 1000 20 T 1100 20 T 1200 20 V40 Z"
    />
  </svg>
);

// An organic shape for decoration.
export const Blob = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M44 -60C57 -50 67 -36 72 -20C77 -4 77 13 70 28C63 43 49 56 33 63C17 70 -1 71 -19 67C-37 63 -55 54 -65 39C-75 24 -77 3 -71 -15C-65 -33 -51 -48 -35 -58C-19 -68 -1 -73 15 -72C31 -71 31 -70 44 -60Z"
      transform="translate(100 100)"
    />
  </svg>
);

// One post in a grid: photo, category, title and summary.
export const PostCard = ({ post }: { post: Post }) => (
  <Link to={`/blog/${post.slug}`} className="group block text-center">
    <Photo tone={post.tone} className="aspect-[4/5]" />
    <Label className="text-terracotta mt-5">{post.category}</Label>
    <h3 className="font-display text-2xl leading-snug mt-2 group-hover:italic">
      {post.title}
    </h3>
  </Link>
);

// One post as a row: photo on the left, words on the right.
export const PostRow = ({ post }: { post: Post }) => (
  <Link to={`/blog/${post.slug}`} className="group grid sm:grid-cols-[2fr_3fr] gap-6 sm:gap-10 items-center">
    <Photo tone={post.tone} className="aspect-[4/3]" />
    <div>
      <Label className="text-terracotta">{post.category}</Label>
      <h2 className="font-display text-3xl md:text-4xl leading-tight mt-2 group-hover:italic">
        {post.title}
      </h2>
      <p className="mt-3 text-lg text-ink/80">{post.summary}</p>
      <p className="mt-4 uppercase tracking-[0.25em] text-xs font-medium">Read the post →</p>
    </div>
  </Link>
);
