import { Link, useParams } from "react-router-dom";
import Footer from "./Footer";
import Navigation from "./Navigation";
import { Block, getPost } from "./posts";
import { Label, Photo } from "./ui";

const renderBlock = (block: Block, index: number) => {
  switch (block.type) {
    case "h2":
      return (
        <h2 key={index} className="font-display text-4xl leading-tight mt-12 mb-4">
          {block.text}
        </h2>
      );
    case "ul":
      return (
        <ul key={index} className="list-disc marker:text-terracotta pl-6 space-y-3 mb-6">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "note":
      // A reminder for Mary to fill in before publishing.
      return (
        <p key={index} className="bg-blush/60 italic px-5 py-4 rounded-2xl mb-6">
          {block.text}
        </p>
      );
    default:
      return (
        <p key={index} className="mb-6">
          {block.text}
        </p>
      );
  }
};

const BlogPost = () => {
  const { slug } = useParams();
  const post = getPost(slug);

  return (
    <>
      <Navigation />
      <main className="max-w-3xl mx-auto px-6 pt-12">
        <Link
          to="/blog"
          className="uppercase tracking-[0.2em] text-xs font-medium hover:underline underline-offset-4"
        >
          ← All posts
        </Link>
        {post ? (
          <article className="mt-10">
            <header className="text-center">
              <Label className="text-terracotta">{post.category}</Label>
              <h1 className="font-display uppercase text-5xl md:text-6xl leading-[1.05] mt-3">
                {post.title}
              </h1>
              {post.date && <p className="text-sm mt-4">{post.date}</p>}
            </header>
            <Photo tone={post.tone} className="aspect-[16/9] mt-10" />
            <div className="mt-12 text-lg leading-relaxed">
              {post.body.map(renderBlock)}
            </div>
            <p className="font-script text-3xl text-center mt-12">xo, Mary</p>
          </article>
        ) : (
          <p className="mt-10 text-lg">Sorry, I couldn't find that post.</p>
        )}
      </main>
      <Footer />
    </>
  );
};

export default BlogPost;
