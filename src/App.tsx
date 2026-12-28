import { Link } from "react-router-dom";
import Footer from "./Footer";
import Navigation from "./Navigation";
import { posts } from "./posts";
import { BigTitle, ButtonLink, FeatureCard, Kicker, Photo, PostRow } from "./ui";

// The homepage.
const App = () => {
  const [featured, ...rest] = posts;

  return (
    <>
      <Navigation />
      <main className="max-w-4xl mx-auto px-6">
        {/* Hero: one big playful headline */}
        <section className="text-center pt-10 pb-16">
          <Kicker className="text-xl md:text-2xl">Notes from a mom of two</Kicker>
          <BigTitle className="text-6xl sm:text-7xl md:text-8xl mt-2">
            AI agents for real mom life
          </BigTitle>
          <p className="text-lg md:text-xl mt-6 max-w-lg mx-auto">
            I test AI agents on the everyday stuff. Here's what I tried, and how it went.
          </p>
          <div className="mt-8">
            <ButtonLink to="/blog">Read the blog</ButtonLink>
          </div>
        </section>

        {/* Newest post, big */}
        {featured && (
          <section>
            <FeatureCard post={featured} />
          </section>
        )}

        {/* More posts, one per row */}
        {rest.length > 0 && (
          <section className="mt-20">
            <BigTitle as="h2" className="text-4xl md:text-5xl text-teal">More from the blog</BigTitle>
            <div className="mt-8 space-y-8">
              {rest.map((post) => (
                <PostRow key={post.slug} post={post} />
              ))}
            </div>
            <div className="mt-10">
              <Link to="/blog" className="font-display italic font-extrabold uppercase text-lg border-b-2 border-terracotta">
                See all posts →
              </Link>
            </div>
          </section>
        )}

        {/* Welcome */}
        <section className="mt-24 bg-white px-6 py-12 md:px-12 grid md:grid-cols-[12rem_1fr] gap-8 items-center">
          <Photo tone="blush" className="w-40 h-40 md:w-48 md:h-48 rounded-full mx-auto" />
          <div className="text-center md:text-left">
            <Kicker className="text-lg">Hi there</Kicker>
            <BigTitle as="h2" className="text-5xl mt-1">I'm Mary</BigTitle>
            <p className="text-lg mt-4">
              Mom of two. I'm figuring out where AI agents can take real work off my plate at home, and sharing what I learn along the way.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App;
