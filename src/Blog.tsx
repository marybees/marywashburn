import Footer from "./Footer";
import Navigation from "./Navigation";
import { posts } from "./posts";
import { Label, PostRow } from "./ui";

const Blog = () => {
  const categories = Array.from(new Set(posts.map((post) => post.category)));

  return (
    <>
      <Navigation />
      <main>
        <section className="bg-blush">
          <div className="max-w-6xl mx-auto px-6 py-14 md:py-20">
            <Label>The blog</Label>
            <h1 className="font-display font-light text-5xl md:text-7xl leading-none mt-3">
              What I tried, <em>and how it went</em>
            </h1>
            <div className="flex flex-wrap gap-3 mt-8">
              {categories.map((category) => (
                <span
                  key={category}
                  className="bg-cream rounded-full px-4 py-1 uppercase tracking-[0.25em] text-xs font-medium"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        </section>
        <section className="max-w-5xl mx-auto px-6 pt-16 space-y-16">
          {posts.map((post) => (
            <PostRow key={post.slug} post={post} />
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Blog;
