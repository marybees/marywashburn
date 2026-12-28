import { useEffect } from "react";
import Footer from "./Footer";
import Navigation from "./Navigation";
import { posts } from "./posts";
import { BigTitle, Kicker, PostRow } from "./ui";

const Blog = () => {
  const categories = Array.from(new Set(posts.map((post) => post.category)));

  useEffect(() => {
    document.title = "Blog: AI agents for everyday mom life | Mary Washburn";
  }, []);

  return (
    <>
      <Navigation />
      <main className="max-w-3xl mx-auto px-6">
        <section className="text-center pt-8 pb-12">
          <Kicker className="text-xl">What I tried, and how it went</Kicker>
          <BigTitle className="text-7xl md:text-9xl mt-2">The blog</BigTitle>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {categories.map((category) => (
              <span
                key={category}
                className="bg-white border-2 border-ink rounded-full px-4 py-0.5 font-display italic font-bold uppercase"
              >
                {category}
              </span>
            ))}
          </div>
        </section>
        <section className="divide-y-2 divide-dusty">
          {posts.map((post) => (
            <div key={post.slug} className="py-8">
              <PostRow post={post} />
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Blog;
