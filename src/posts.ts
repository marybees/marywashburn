// Blog posts for marywashburn.com.
//
// Each post is plain data so a new one can be added by copying an entry.
// Blocks of type "note" are reminders for Mary to fill in before the post
// goes live. They show on the page in a highlighted box, so remove them
// (or replace them with real text) before publishing.

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "note"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export type Tone = "blush" | "mustard" | "sage" | "dusty" | "terracotta";

export type Post = {
  slug: string;
  title: string;
  category: string;
  tone: Tone; // color of the photo placeholder until a real photo is added
  image?: { src: string; alt: string }; // the post's main photo, when there is one
  summary: string;
  date?: string; // e.g. "2026-12-28"; left out until Mary picks one
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "best-agent-to-order-dunkin",
    title: "The best agent to order Dunkin' coffee",
    category: "Errands",
    tone: "mustard",
    image: {
      src: "/images/dunkin-cup.jpg",
      alt: "My Dunkin' coffee in the car, with a Mobile Walk In label for Mary W.",
    },
    summary:
      "I tried three agents to order my Dunkin' coffee ahead of time. Only one got me all the way through checkout.",
    body: [
      {
        type: "p",
        text: "I wanted an agent to order my Dunkin' coffee ahead of time. I tried three: Muse, Claude Duet and Instinct.",
      },
      {
        type: "note",
        text: "[Add what you ordered and why ordering ahead matters to you, if you'd like.]",
      },
      { type: "h2", text: "What I tried" },
      {
        type: "ul",
        items: [
          "Muse: it tried to log in through a browser and got stuck at a CAPTCHA.",
          "Claude Duet: same thing. It tried logging in with the browser and got stuck at a CAPTCHA.",
          "Instinct: it didn't get stuck. I was able to check out and order a coffee ahead of time.",
        ],
      },
      { type: "h2", text: "The winner: Instinct" },
      {
        type: "p",
        text: "Instinct was the only one that got me to a finished order. It was pretty seamless.",
      },
      {
        type: "image",
        src: "/images/instinct-order-confirmation.png",
        alt: "Instinct's text saying my latte would be ready at 11:55, with Dunkin's pickup confirmation page.",
        caption: "Instinct's text confirming my coffee order.",
      },
      {
        type: "note",
        text: "[Optional: add how long it took.]",
      },
    ],
  },
  {
    slug: "best-agent-to-sell-things-in-your-home",
    title: "The best agent to sell things in your home",
    category: "Around the house",
    tone: "sage",
    summary:
      "I sold two apartments full of furniture with help from agents. Muse made it about 75% less work.",
    body: [
      {
        type: "p",
        text: "The best agent I've found for selling things in your home, or just getting rid of them, is Muse. Muse is owned by Meta, so it connects directly to Facebook Marketplace.",
      },
      {
        type: "p",
        text: "I used it to sell two apartments full of furniture. It still took work, but it was by far the best experience I had.",
      },
      {
        type: "note",
        text: "[Optional: add a line on why you were selling, and roughly how many items.]",
      },
      { type: "h2", text: "How I made the listings" },
      {
        type: "p",
        text: "I used a blend of Claude Duet and Muse to create the postings. At first I used the Canva connector inside Claude to mock up images. Then I realized Muse actually does this pretty well itself. It made my photos look more professional.",
      },
      {
        type: "p",
        text: "Once I gave Muse access, it posted the listings on my behalf and edited them when I needed changes.",
      },
      { type: "h2", text: "Handling messages" },
      {
        type: "p",
        text: "Muse managed communications really easily. I still had to pay attention, because I wanted to be thoughtful about how I responded to people and keep my options open.",
      },
      {
        type: "p",
        text: "It also helped me close the loop with everybody who had reached out about an item.",
      },
      { type: "h2", text: "The slowest part: retailer links and pricing" },
      {
        type: "p",
        text: "Most of what I was selling was relatively new, so I wanted to include links to the actual items on the retailer's site, like Wayfair, Amazon and Walmart.com.",
      },
      {
        type: "p",
        text: "Every agent I tried got stuck when it had to log in to those sites. So I did that part by hand: downloading the images from the retailer, copying any specs I wanted in the description, grabbing the links, and pasting it all into my agent. Coming up with prices based on those links was probably the slowest part of the whole process.",
      },
      { type: "h2", text: "Bottom line" },
      {
        type: "p",
        text: "Selling still took quite a bit of work. But Muse cut my effort by about 75%, and it's the agent I'd use again.",
      },
      {
        type: "note",
        text: "[Optional: add a before-and-after listing photo.]",
      },
    ],
  },
];

export const getPost = (slug: string | undefined) =>
  posts.find((post) => post.slug === slug);
