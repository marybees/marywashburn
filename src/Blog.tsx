import { Link } from "react-router-dom";
import Footer from "./Footer";
import Navigation from "./Navigation";
import { posts } from "./posts";

const Blog = () => {
  return (
    <>
      <Navigation />
      <main className="max-w-2xl mx-auto px-6 py-12">
        <h1 className="text-3xl font-bold mb-2">Blog</h1>
        <p className="text-lg mb-10">
          How I use AI agents in my personal life as a mom of two.
        </p>
        <ul className="space-y-8">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                to={`/blog/${post.slug}`}
                className="text-xl font-semibold hover:underline"
              >
                {post.title}
              </Link>
              {post.date && <p className="text-sm mt-1">{post.date}</p>}
              <p className="mt-2">{post.summary}</p>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
};

export default Blog;
