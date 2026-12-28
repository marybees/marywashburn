import { Link } from "react-router-dom";
import Footer from "./Footer";
import Navigation from "./Navigation";
import { posts } from "./posts";
import { ButtonLink, Highlight, Label, Photo, PostCard, Rule, Wave } from "./ui";

// The homepage.
const App = () => {

  return (
    <>
      <Navigation />
      <main>
        {/* Hero: photo on one side, headline on the other */}
        <section className="max-w-6xl mx-auto px-6 pt-10 md:pt-16 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="relative">
            <div className="absolute -left-10 -bottom-10 w-40 h-40 md:w-56 md:h-56 rounded-full bg-blush" aria-hidden="true" />
            <div className="absolute -right-6 -top-6 w-24 h-24 rounded-[45%_55%_60%_40%] bg-mustard/70" aria-hidden="true" />
            <Photo tone="dusty" className="relative aspect-[4/5]" />
          </div>
          <div className="text-center md:text-left">
            <p className="font-script text-3xl md:text-4xl">Hi, I'm Mary.</p>
            <h1 className="font-display uppercase text-5xl md:text-7xl leading-[1.02] mt-2">
              AI agents for <Highlight tone="blush">real</Highlight> mom <Highlight tone="mustard">life</Highlight>
            </h1>
            <p className="text-lg md:text-xl mt-6 max-w-md mx-auto md:mx-0">
              I'm a mom of two, testing AI agents on the everyday stuff. Here's what I tried, and how it went.
            </p>
            <div className="mt-8">
              <ButtonLink to="/blog">Read the blog</ButtonLink>
            </div>
          </div>
        </section>

        {/* Short statement between thin rules */}
        <section className="px-6 py-20 md:py-28">
          <Rule />
          <div className="text-center max-w-2xl mx-auto py-14">
            <h2 className="font-display uppercase text-4xl md:text-6xl leading-[1.05]">
              What <Highlight tone="dusty">actually</Highlight> works
            </h2>
            <p className="text-lg mt-5">
              Simple notes on which agents got the job done, and which ones got stuck.
            </p>
          </div>
          <Rule />
        </section>

        {/* Latest posts */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="flex items-baseline justify-between mb-8">
            <Label>Latest from the blog</Label>
            <Link to="/blog" className="uppercase tracking-[0.2em] text-xs font-medium hover:underline underline-offset-4">
              View all →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-10">
            {posts.slice(0, 4).map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>

        {/* Welcome block */}
        <section className="mt-24">
          <Wave className="text-sage" />
          <div className="bg-sage">
            <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 md:gap-16 items-center">
              <div className="bg-cream p-3 rounded-[2rem] rotate-[-2deg] max-w-sm mx-auto w-full">
                <Photo tone="blush" label="Your photo here" className="aspect-square" />
              </div>
              <div>
                <p className="font-script text-3xl">Welcome</p>
                <h2 className="font-display text-5xl leading-[1.05] mt-1">Hi, I'm Mary</h2>
                <p className="text-lg mt-4 max-w-md">
                  Mom of two. I'm figuring out where AI agents can take real work off my plate at home, and sharing what I learn along the way.
                </p>
                <ul className="mt-8 max-w-md divide-y divide-ink/20 border-y border-ink/20">
                  {posts.map((post) => (
                    <li key={post.slug}>
                      <Link to={`/blog/${post.slug}`} className="flex justify-between gap-4 py-3 hover:underline underline-offset-4">
                        <span>{post.title}</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link to="/blog" className="flex justify-between gap-4 py-3 hover:underline underline-offset-4">
                      <span>All posts</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}

export default App;
