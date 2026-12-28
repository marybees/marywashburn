import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import Footer from "./Footer";
import Navigation from "./Navigation";
import { Block, getPost, Post } from "./posts";
import { Kicker, PostImage } from "./ui";

// Sets the page title and search description for a post.
const setMeta = (post: Post | undefined) => {
  document.title = post ? `${post.title} | Mary Washburn` : "Post not found | Mary Washburn";
  if (!post) return;
  let tag = document.querySelector('meta[name="description"]');
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", "description");
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", post.description);
};

const renderBlock = (block: Block, index: number) => {
  switch (block.type) {
    case "summary":
      return (
        <div key={index} className="bg-white border-l-4 border-terracotta px-5 py-4 mb-8">
          <p className="font-display italic font-extrabold uppercase text-terracotta">The short answer</p>
          <p className="mt-1">{block.text}</p>
        </div>
      );
    case "h3":
      return (
        <h3 key={index} className="font-display font-extrabold text-2xl md:text-3xl leading-tight mt-10 mb-3">
          {block.text}
        </h3>
      );
    case "h2":
      return (
        <h2 key={index} className="font-display font-extrabold uppercase text-3xl md:text-4xl leading-none text-teal mt-12 mb-4">
          {block.text}
        </h2>
      );
    case "ul":
      return (
        <ul key={index} className="list-disc marker:text-terracotta pl-6 space-y-3 mb-6">
          {block.items.map((item) => {
            const cut = item.indexOf(": ");
            return (
              <li key={item}>
                {cut > 0 && cut < 40 ? (
                  <>
                    <strong>{item.slice(0, cut)}:</strong> {item.slice(cut + 2)}
                  </>
                ) : (
                  item
                )}
              </li>
            );
          })}
        </ul>
      );
    case "ol":
      return (
        <ol key={index} className="list-decimal marker:text-terracotta marker:font-bold pl-6 space-y-4 mb-6">
          {block.items.map((item) => {
            const cut = item.indexOf(": ");
            return (
              <li key={item}>
                {cut > 0 && cut < 40 ? (
                  <>
                    <strong>{item.slice(0, cut)}:</strong> {item.slice(cut + 2)}
                  </>
                ) : (
                  item
                )}
              </li>
            );
          })}
        </ol>
      );
    case "note":
      // A reminder for Mary to fill in before publishing.
      return (
        <p key={index} className="bg-blush/60 italic px-5 py-4 mb-6">
          {block.text}
        </p>
      );
    case "image":
      return (
        <figure key={index} className="my-8">
          <img src={block.src} alt={block.alt} className="w-full max-w-md mx-auto shadow-sm" />
          {block.caption && (
            <figcaption className="text-center text-base mt-3 italic">{block.caption}</figcaption>
          )}
        </figure>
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

  useEffect(() => {
    setMeta(post);
  }, [post]);

  return (
    <>
      <Navigation />
      <main>
        {post ? (
          <article>
            <div className="max-w-5xl mx-auto px-6">
              <PostImage post={post} className="aspect-[4/3] md:aspect-[16/9]" />
              <header className="relative -mt-20 mx-auto max-w-2xl bg-white px-6 py-6 md:px-10 text-center shadow-sm">
                <Kicker className="text-lg">{post.category}</Kicker>
                <h1 className="font-display font-extrabold uppercase text-4xl md:text-6xl leading-[0.95] mt-1">
                  {post.title}
                </h1>
                {post.date && <p className="text-sm mt-3">{post.date}</p>}
              </header>
            </div>
            <div className="max-w-2xl mx-auto px-6 mt-12 text-lg leading-relaxed">
              {post.body.map(renderBlock)}
              <Link to="/blog" className="inline-block mt-6 font-display italic font-extrabold uppercase text-lg border-b-2 border-terracotta">
                ← All posts
              </Link>
            </div>
          </article>
        ) : (
          <div className="max-w-2xl mx-auto px-6 pt-8">
            <p className="text-lg">Sorry, I couldn't find that post.</p>
            <Link to="/blog" className="inline-block mt-6 font-display italic font-extrabold uppercase">← All posts</Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default BlogPost;
