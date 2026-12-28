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

// Big chunky headline with a soft offset shadow behind the letters.
export const BigTitle = ({
  children,
  className = "",
  as: Tag = "h1",
}: {
  children: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) => (
  <Tag
    className={`font-display font-extrabold uppercase leading-[0.92] [text-shadow:5px_5px_0_#bcdade] ${className}`}
  >
    {children}
  </Tag>
);

// Small slanted label that sits above a title.
export const Kicker = ({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) => (
  <p className={`font-display italic font-bold uppercase tracking-wide text-terracotta ${className}`}>
    {children}
  </p>
);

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
  <div className={`${toneBg[tone]} flex items-center justify-center text-sm ${className}`}>
    <span className="bg-white/80 px-3 py-1">{label}</span>
  </div>
);

// A post's own photo, or a placeholder until it has one.
export const PostImage = ({
  post,
  label,
  className = "",
}: {
  post: Post;
  label?: string;
  className?: string;
}) =>
  post.image ? (
    <img
      src={post.image.src}
      alt={post.image.alt}
      className={`object-cover object-[center_60%] w-full ${className}`}
    />
  ) : (
    <Photo tone={post.tone} label={label} className={className} />
  );

// Rounded outline button.
export const ButtonLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link
    to={to}
    className="inline-block border-2 border-ink rounded-full px-7 py-2 font-display italic font-extrabold uppercase text-lg hover:bg-ink hover:text-cream transition-colors"
  >
    {children}
  </Link>
);

// Big photo with the title in a white box overlapping its lower edge.
export const FeatureCard = ({ post }: { post: Post }) => (
  <Link to={`/blog/${post.slug}`} className="group block">
    <PostImage post={post} className="aspect-[16/9] md:aspect-[21/9]" />
    <div className="relative -mt-16 mx-4 md:ml-10 md:mr-auto md:max-w-xl bg-white px-6 py-5 shadow-sm">
      <Kicker>{post.category}</Kicker>
      <h3 className="font-display font-extrabold text-3xl md:text-4xl leading-none mt-1 group-hover:text-teal">
        {post.title}
      </h3>
      <p className="mt-3">{post.summary}</p>
    </div>
  </Link>
);

// One post as a row: square photo, then kicker, title and summary.
export const PostRow = ({ post }: { post: Post }) => (
  <Link to={`/blog/${post.slug}`} className="group grid grid-cols-[7rem_1fr] sm:grid-cols-[12rem_1fr] gap-5 sm:gap-8 items-center">
    <PostImage post={post} label="Photo" className="aspect-square" />
    <div>
      <Kicker className="text-sm">{post.category}</Kicker>
      <h3 className="font-display font-bold text-2xl sm:text-3xl leading-none mt-1 text-teal group-hover:underline decoration-2 underline-offset-4">
        {post.title}
      </h3>
      <p className="mt-2 hidden sm:block">{post.summary}</p>
    </div>
  </Link>
);
