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
  | { type: "ol"; items: string[] } // numbered steps; text before the first ": " shows in bold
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
    slug: "best-facebook-marketplace-agent",
    title: "The best Facebook Marketplace agent",
    category: "Around the house",
    tone: "sage",
    summary:
      "I sold two apartments full of furniture with a few AI agents working together. Muse did most of the work and cut my effort by about 75%.",
    body: [
      { type: "p", text: "The best agent I've found for selling things in your home, or just getting rid of them, is Muse. Muse is owned by Meta, so it connects directly to Facebook Marketplace." },
      { type: "p", text: "My husband and I were in San Francisco for three months for his work. We bought lots of inexpensive furniture, knowing we'd need to sell all of it at the end. I had to sell everything before our flight on a Friday, so I started a week ahead. In the end I sold two apartments full of furniture, using a few different agents and piecing them together." },
      { type: "note", text: "[Optional: add roughly how many items you sold.]" },
      { type: "h2", text: "How I pieced the agents together" },
      {
        type: "ol",
        items: [
          "Descriptions: I wrote all my descriptions mainly with Claude Duet, then pasted them into Muse. Muse could have written them itself. I was testing what works best, and I'd never used Muse for writing before. You could probably skip that step and do everything in Muse.",
          "Photos and listings: At first I used the Canva connector inside Claude to mock up images. Then I realized Muse does this pretty well itself. It made my photos look more professional, and once I gave it access, it posted and edited the listings for me.",
          "Tracking: I connected Muse to a Google Sheet that tracked everything. I shared the sheet with my husband so he could see what had sold, and I could see how much I'd made to date.",
          "Morning check-ins: Every morning I'd chat with Muse, or talk to it by voice, to see who was picking up that day and what was left. I'd ask it to quantify any interest and recommend items to lower in price, describe differently, or give more detail or better pictures. Some of my first posts didn't have great pictures, so I iterated every day to build interest.",
          "Pickups: I copied the pickup details from my Facebook Marketplace chats and used Muse to help split the work with my husband. Then I used Instinct to add the pickups to his calendar and mine, so we could work around overlaps and our work calendars, since we both work from home.",
          "The last two days: Anything with no interest, I made free and cross-posted to Buy Nothing groups. Muse found the groups for me, and most of the time it could join them and post for me. We gave away a few items for free, and it handled all of that.",
        ],
      },
      {
        type: "image",
        src: "/images/claude-duet-listing-draft.png",
        alt: "A listing draft I wrote with Claude Duet for a kids' twin bed, with the price, a photo check and the description with the retailer link.",
        caption: "A listing I drafted in Claude Duet before pasting it into Muse.",
      },
      {
        type: "image",
        src: "/images/instinct-pickup-rundown.png",
        alt: "Instinct listing one day's pickups with times, items and prices, then confirming it sent the full pickup rundown to my husband. Names are blurred.",
        caption: "Instinct lining up a day's pickups and sending the rundown to my husband.",
      },
      { type: "h2", text: "The slowest part: retailer links and pricing" },
      { type: "p", text: "Most of our furniture was less than three months old, so I had links to the items on the retailer sites and knew what we'd paid. I priced everything pretty competitively, since we needed to get rid of things fast." },
      { type: "p", text: "Getting the links was the clunky part. Every agent I tried got stuck when it had to log in to sites like Wayfair, Amazon and Walmart.com. So I logged in to my accounts by hand, downloaded the images, copied any specs I wanted, grabbed the links and pasted it all into my agent. I came up with the pricing mostly on my own, which was not ideal. That part took the most work." },
      { type: "h2", text: "How it made me a better seller" },
      { type: "p", text: "When you're bombarded with messages, it's hard to find time to respond. With Muse I could reply to people in bulk with the same update, like: \u201cSomeone is tentatively scheduled to pick this up at noon, but if it falls through, I'll let you know.\u201d Updates like that also closed off the conversation, so I didn't have to follow up afterward." },
      { type: "p", text: "After an item sold, I'd ask Muse to let everyone who had been interested know it was no longer available, then take the listing down. It did the same in the Buy Nothing groups. It tied up loose ends I wouldn't have bothered with if I were doing everything by hand." },
      {
        type: "image",
        src: "/images/marketplace-closing-the-loop.png",
        alt: "A Facebook Marketplace chat where someone asks to pick up a free standing desk, and my reply says it has been taken and thanks them for their interest.",
        caption: "Closing the loop with someone after the desk was taken.",
      },
      {
        type: "image",
        src: "/images/marketplace-falls-through.png",
        alt: "A Facebook Marketplace chat about a rug: a buyer offers $100, I reply that someone else offered full price and I'll let them know if it falls through, then I tell them it sold, and they thank me.",
        caption: "Letting a buyer know someone was ahead of them, then closing the loop once the rug sold.",
      },
      { type: "h2", text: "Bottom line" },
      { type: "p", text: "It still took quite a bit of work, and I still paid attention to how I replied to people so I could keep my options open. But using these agents together saved me so much time and cut my effort by about 75%. Muse is the one I'd use again." },
      { type: "note", text: "[Optional: add a before-and-after listing photo.]" },
    ],
  },
];

export const getPost = (slug: string | undefined) =>
  posts.find((post) => post.slug === slug);
