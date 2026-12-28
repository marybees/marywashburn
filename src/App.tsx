import { Link } from "react-router-dom";
import Footer from "./Footer";
import Navigation from "./Navigation";
import { posts } from "./posts";
import { Blob, ButtonLink, Label, Photo, PostCard, Wave } from "./ui";

// The homepage.
const App = () => {

  return (
    <>
      <Navigation />
      <main>
        {/* Hero: a peach band with words on the left and a photo collage on the right */}
        <section className="bg-blush overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Label>A blog by Mary Washburn</Label>
              <h1 className="font-display font-light text-5xl md:text-6xl leading-[1.05] mt-4">
                Testing AI agents on <em>everyday</em> mom life
              </h1>
              <p className="text-lg mt-6 max-w-md">
                I'm a mom of two. Here's what I tried, and how it went.
              </p>
              <div className="mt-9">
                <ButtonLink to="/blog">Read the blog</ButtonLink>
              </div>
            </div>
            <div className="relative h-80 md:h-[26rem]">
              <Blob className="absolute -right-10 -bottom-16 w-72 text-mustard" />
              <Photo tone="dusty" className="absolute left-0 top-6 w-[46%] aspect-[3/4] -rotate-6 shadow-lg" />
              <Photo tone="terracotta" label="Photo" className="absolute right-4 top-0 w-[42%] aspect-[3/4] rotate-3 shadow-lg" />
              <Photo tone="sage" label="Photo" className="absolute left-[28%] bottom-0 w-[40%] aspect-square rotate-2 shadow-lg" />
            </div>
          </div>
        </section>

        {/* Latest posts */}
        <section className="max-w-6xl mx-auto px-6 pt-20">
          <div className="text-center">
            <p className="font-script text-3xl text-terracotta">fresh on the blog</p>
            <h2 className="font-display font-light text-4xl md:text-5xl mt-1">What actually works</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-12">
            {posts.slice(0, 3).map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/blog" className="uppercase tracking-[0.25em] text-xs font-medium border-b border-ink pb-1">
              View all posts
            </Link>
          </div>
        </section>

        {/* Welcome block: two color panels side by side */}
        <section className="mt-24">
          <div className="grid md:grid-cols-2">
            <div className="bg-dusty">
              <Wave className="text-cream rotate-180" />
              <div className="px-6 py-14 flex justify-center">
                <div className="border-4 border-mustard rounded-xl p-2 w-full max-w-xs">
                  <Photo tone="blush" className="aspect-[4/5]" />
                </div>
              </div>
            </div>
            <div className="bg-sage text-cream">
              <Wave className="text-cream rotate-180" />
              <div className="px-6 md:px-14 py-14 max-w-lg">
                <p className="font-script text-4xl">Welcome</p>
                <h2 className="font-display font-light text-4xl md:text-5xl leading-tight mt-1">Hi, I'm Mary</h2>
                <p className="text-lg mt-4">
                  Mom of two. I'm figuring out where AI agents can take real work off my plate at home, and sharing what I learn along the way.
                </p>
                <ul className="mt-8 border-t border-cream/40">
                  {[...posts.map((post) => ({ to: `/blog/${post.slug}`, label: post.title })), { to: "/blog", label: "All posts" }].map((link) => (
                    <li key={link.to} className="border-b border-cream/40">
                      <Link to={link.to} className="flex justify-between gap-4 py-3 hover:italic">
                        <span>{link.label}</span>
                        <span aria-hidden="true">▸</span>
                      </Link>
                    </li>
                  ))}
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
