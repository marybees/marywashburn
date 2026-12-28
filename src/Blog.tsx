import Footer from "./Footer";
import Navigation from "./Navigation";
import { posts } from "./posts";
import { Highlight, PostCard, Rule } from "./ui";

const Blog = () => {
  const categories = Array.from(new Set(posts.map((post) => post.category)));

  return (
    <>
      <Navigation />
      <main className="max-w-6xl mx-auto px-6">
        <section className="relative text-center pt-16 pb-14">
          <div className="absolute right-0 top-6 w-28 h-28 rounded-full bg-blush/70 hidden md:block" aria-hidden="true" />
          <p className="font-script text-3xl md:text-4xl">Notes from a mom of two</p>
          <h1 className="font-display uppercase text-6xl md:text-8xl leading-none mt-2">
            The <Highlight tone="mustard">blog</Highlight>
          </h1>
          <p className="text-lg mt-6 max-w-xl mx-auto">
            How I use AI agents in my personal life: what I tried, and what the outcome was.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {categories.map((category) => (
              <span
                key={category}
                className="border border-terracotta text-terracotta rounded-full px-4 py-1 uppercase tracking-[0.2em] text-xs font-medium"
              >
                {category}
              </span>
            ))}
          </div>
        </section>
        <Rule />
        <section className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 pt-14">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Blog;
