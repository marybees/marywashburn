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

// A word or two set on a soft color block inside a headline.
export const Highlight = ({
  tone,
  children,
}: {
  tone: Tone;
  children: ReactNode;
}) => <span className={`${toneBg[tone]} px-2`}>{children}</span>;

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
    className={`${toneBg[tone]} rounded-3xl flex items-center justify-center text-ink/60 text-sm ${className}`}
  >
    <span className="border border-ink/30 rounded-full px-4 py-1 bg-cream/60">
      {label}
    </span>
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
  <p
    className={`uppercase tracking-[0.2em] text-xs font-medium ${className}`}
  >
    {children}
  </p>
);

// Outlined button-style link.
export const ButtonLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link
    to={to}
    className="inline-block border border-ink px-6 py-3 uppercase tracking-[0.2em] text-xs font-medium hover:bg-ink hover:text-cream transition-colors"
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

export const Rule = () => (
  <hr className="border-0 border-t border-terracotta/40 max-w-xl mx-auto" />
);

// One post in a grid: photo, category, title and summary.
export const PostCard = ({ post }: { post: Post }) => (
  <Link to={`/blog/${post.slug}`} className="group block">
    <Photo tone={post.tone} className="aspect-[4/3]" />
    <Label className="text-terracotta mt-5">{post.category}</Label>
    <h3 className="font-display text-3xl leading-tight mt-2 group-hover:underline decoration-1 underline-offset-4">
      {post.title}
    </h3>
    <p className="mt-2 text-ink/80">{post.summary}</p>
  </Link>
);
