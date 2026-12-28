import { Link, useParams } from "react-router-dom";
import Footer from "./Footer";
import Navigation from "./Navigation";
import { Block, getPost } from "./posts";

const renderBlock = (block: Block, index: number) => {
  switch (block.type) {
    case "h2":
      return (
        <h2 key={index} className="text-2xl font-semibold mt-8 mb-3">
          {block.text}
        </h2>
      );
    case "ul":
      return (
        <ul key={index} className="list-disc pl-6 space-y-2 mb-4">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "note":
      return (
        <p
          key={index}
          className="bg-pink italic px-4 py-3 rounded mb-4"
        >
          {block.text}
        </p>
      );
    default:
      return (
        <p key={index} className="mb-4 leading-relaxed">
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
      <main className="max-w-2xl mx-auto px-6 py-12">
        <Link to="/blog" className="text-sm hover:underline">
          ← All posts
        </Link>
        {post ? (
          <article className="mt-6">
            <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
            {post.date && <p className="text-sm mb-6">{post.date}</p>}
            <div className="mt-6 text-lg">{post.body.map(renderBlock)}</div>
          </article>
        ) : (
          <p className="mt-6">Sorry, I couldn't find that post.</p>
        )}
      </main>
      <Footer />
    </>
  );
};

export default BlogPost;
