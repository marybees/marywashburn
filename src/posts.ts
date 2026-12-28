// Blog posts for marywashburn.com.
//
// Each post is plain data so a new one can be added by copying an entry.
// Blocks of type "note" are reminders for Mary to fill in before the post
// goes live. They show on the page in a highlighted box, so remove them
// (or replace them with real text) before publishing.
//
// Writing checklist for every post (search first, then easy to read):
// - One target search phrase per post, used in the title, slug, description,
//   the "short answer" and at least one heading.
// - A "summary" block near the top that answers the question in two lines.
// - Headings that match how people search, short paragraphs, pictures with
//   alt text that says what they show.

export type Block =
  | { type: "summary"; text: string } // "The short answer" box near the top
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] } // numbered steps; text before the first ": " shows in bold
  | { type: "note"; text: string }
  | { type: "image"; src: string; alt: string; caption?: string };

export type Tone = "blush" | "mustard" | "sage" | "dusty" | "terracotta";

export type Post = {
  slug: string;
  title: string;
  keyword: string; // the search phrase this post is written for
  description: string; // meta description for search results, about 150 characters
  category: string;
  tone: Tone; // color of the photo placeholder until a real photo is added
  image?: { src: string; alt: string }; // the post's main photo, when there is one
  summary: string; // one or two lines for the post's card on the blog pages
  date?: string; // e.g. "2026-12-28"; left out until Mary picks one
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "best-ai-agent-to-order-dunkin",
    title: "The best AI agent to order Dunkin' coffee",
    keyword: "AI agent to order Dunkin'",
    description:
      "I tried three AI agents to order Dunkin' coffee ahead: Muse, Claude Duet and Instinct. Two got stuck at a CAPTCHA. Here's the one that worked.",
    category: "Errands",
    tone: "mustard",
    image: {
      src: "/images/dunkin-cup.jpg",
      alt: "My Dunkin' coffee in the car, with a Mobile Walk In label for Mary W.",
    },
    summary:
      "I tried three AI agents to order my Dunkin' coffee ahead of time. Only one got me all the way through checkout.",
    body: [
      {
        type: "summary",
        text: "Instinct. It was the only AI agent of the three I tried that ordered my Dunkin' coffee ahead without getting stuck at a CAPTCHA.",
      },
      { type: "p", text: "I wanted an AI agent to order my Dunkin' coffee ahead of time. I tried three: Muse, Claude Duet and Instinct." },
      { type: "note", text: "[Add what you ordered and why ordering ahead matters to you, if you'd like.]" },
      { type: "h2", text: "The 3 AI agents I tried for ordering Dunkin'" },
      {
        type: "ul",
        items: [
          "Muse: it tried to log in through a browser and got stuck at a CAPTCHA.",
          "Claude Duet: same thing. It tried logging in with the browser and got stuck at a CAPTCHA.",
          "Instinct: it didn't get stuck. I was able to check out and order a coffee ahead of time.",
        ],
      },
      { type: "h2", text: "The winner: Instinct" },
      { type: "p", text: "Instinct was the only one that got me to a finished order. It was pretty seamless." },
      {
        type: "image",
        src: "/images/instinct-order-confirmation.png",
        alt: "Instinct's text saying my Dunkin' latte would be ready at 11:55, with Dunkin's pickup confirmation page.",
        caption: "Instinct's text confirming my Dunkin' order.",
      },
      { type: "note", text: "[Optional: add how long it took.]" },
    ],
  },
  {
    slug: "best-facebook-marketplace-agent",
    title: "The best Facebook Marketplace agent",
    keyword: "Facebook Marketplace AI agent",
    description:
      "How I sold two apartments of furniture on Facebook Marketplace in a week with AI agents. Muse posted listings, answered buyers and cut my work by about 75%.",
    category: "Around the house",
    tone: "sage",
    summary:
      "I sold two apartments full of furniture with a few AI agents working together. Muse did most of the work and cut my effort by about 75%.",
    body: [
      {
        type: "summary",
        text: "Muse. It's the best Facebook Marketplace AI agent I've used, because it connects directly to Marketplace. It posted my listings, answered buyers and closed out sales, and it cut my work by about 75%.",
      },
      { type: "p", text: "Muse is owned by Meta, so it connects directly to Facebook Marketplace." },
      { type: "p", text: "My husband and I were in San Francisco for three months for his work. We bought lots of inexpensive furniture, knowing we'd need to sell all of it at the end." },
      { type: "p", text: "I had to sell everything before our flight on a Friday, so I started a week ahead. In the end I sold two apartments full of furniture by piecing a few agents together." },
      { type: "note", text: "[Optional: add roughly how many items you sold.]" },
      { type: "h2", text: "How I used AI agents to sell on Facebook Marketplace" },
      { type: "h3", text: "1. Write the listing descriptions" },
      { type: "p", text: "I wrote all my descriptions mainly with Claude Duet, then pasted them into Muse." },
      { type: "p", text: "Claude Duet gave me one doc with every description ready to copy and paste, plus a checklist of photos I still needed to find. It was one place to check the status of everything." },
      { type: "p", text: "Muse could have written the descriptions itself. I was testing what works best, and I'd never used Muse for writing before. You could probably skip this step and do everything in Muse." },
      {
        type: "image",
        src: "/images/claude-duet-listing-draft.png",
        alt: "A Facebook Marketplace listing draft from Claude Duet for a kids' twin bed, with the price, a photo check and a description with the retailer link.",
        caption: "My one doc from Claude Duet: descriptions to copy and paste, and a checklist of missing photos.",
      },
      { type: "h3", text: "2. Post the listings with better photos" },
      { type: "p", text: "At first I used the Canva connector inside Claude to mock up images. Then I realized Muse does this pretty well itself. It made my photos look more professional." },
      { type: "p", text: "Once I gave Muse access, it posted and edited the listings on Facebook Marketplace for me." },
      { type: "h3", text: "3. Track sales in a Google Sheet" },
      { type: "p", text: "I connected Muse to a Google Sheet that tracked everything. I shared the sheet with my husband so he could see what had sold, and I could see how much I'd made to date." },
      { type: "h3", text: "4. Check in every morning" },
      { type: "p", text: "Every morning I'd chat with Muse, or talk to it by voice, to see who was picking up that day and what was left." },
      { type: "p", text: "I'd ask it to quantify any interest and recommend items to lower in price, describe differently, or give more detail or better pictures. Some of my first posts didn't have great pictures, so I iterated every day to build interest." },
      { type: "h3", text: "5. Split the pickups" },
      { type: "p", text: "I copied the pickup details from my Facebook Marketplace chats and used Muse to help split the work with my husband." },
      { type: "p", text: "Then I used Instinct to add the pickups to his calendar and mine, so we could work around overlaps and our work calendars, since we both work from home." },
      {
        type: "image",
        src: "/images/instinct-pickup-rundown.png",
        alt: "Instinct listing one day's Facebook Marketplace pickups with times, items and prices, then sending the pickup rundown to my husband. Names are blurred.",
        caption: "Instinct coordinating pickups with my husband's calendar.",
      },
      { type: "h3", text: "6. Give away what's left" },
      { type: "p", text: "In the last two days, anything with no interest, I made free and cross-posted to Buy Nothing groups. Muse found the groups for me, and most of the time it could join them and post for me." },
      { type: "p", text: "We gave away a few items for free, and it handled all of that." },
      {
        type: "image",
        src: "/images/marketplace-closing-the-loop.png",
        alt: "A Facebook Marketplace chat where someone asks to pick up a free standing desk, and my reply says it has been taken and thanks them for their interest.",
        caption: "Closing the loop after a free desk was taken.",
      },
      { type: "h2", text: "How Muse helped me reply to buyers" },
      { type: "p", text: "When you're bombarded with messages, it's hard to find time to respond. With Muse I could reply to people in bulk with the same update." },
      { type: "p", text: "For example: \u201cSomeone is tentatively scheduled to pick this up at noon, but if it falls through, I'll let you know.\u201d Updates like that also closed off the conversation, so I didn't have to follow up afterward." },
      { type: "p", text: "After an item sold, I'd ask Muse to let everyone who had been interested know it was no longer available, then take the listing down. It did the same in the Buy Nothing groups." },
      {
        type: "image",
        src: "/images/marketplace-falls-through.png",
        alt: "A Facebook Marketplace chat about a rug: a buyer offers $100, I reply that someone else offered full price and I'll let them know if it falls through, then I tell them it sold, and they thank me.",
        caption: "Coordinating with a buyer through Muse, from the first offer to letting them know the rug sold.",
      },
      { type: "p", text: "It tied up loose ends I wouldn't have bothered with if I were doing everything by hand. I think I became a better seller because of it." },
      { type: "h2", text: "The hardest part: retailer links and pricing" },
      { type: "p", text: "Most of our furniture was less than three months old, so I had links to the items on the retailer sites and knew what we'd paid. I priced everything pretty competitively, since we needed to get rid of things fast." },
      { type: "p", text: "Getting the links was the clunky part. Every agent I tried got stuck when it had to log in to sites like Wayfair, Amazon and Walmart.com." },
      { type: "p", text: "So I logged in to my accounts by hand, downloaded the images, copied any specs I wanted, grabbed the links and pasted it all into my agent. I came up with the pricing mostly on my own, which was not ideal." },
      { type: "h2", text: "Is Muse worth it for Facebook Marketplace?" },
      { type: "p", text: "Yes. It still took quite a bit of work, and I still paid attention to how I replied to people so I could keep my options open." },
      { type: "p", text: "But using these agents together saved me so much time and cut my effort by about 75%. Muse is the one I'd use again." },
      { type: "note", text: "[Optional: add a before-and-after listing photo.]" },
    ],
  },
  {
    slug: "ai-agent-christmas-shopping",
    title: "How we did all our Christmas shopping with an AI agent",
    keyword: "AI agent for Christmas shopping",
    description:
      "My husband and I used Instinct, an AI agent, to plan, compare and buy every Christmas gift for our two kids, with even gifts and a budget. Here's how.",
    category: "Family",
    tone: "blush",
    summary:
      "My husband and I used Instinct to plan and buy every Christmas gift for our two kids, and we barely had to talk about any of it.",
    body: [
      {
        type: "summary",
        text: "Instinct. My husband and I used this AI agent for our Christmas shopping: a shared list, even gifts for both kids, a budget, and every purchase made and shipped for us.",
      },
      { type: "p", text: "This year my husband and I used Instinct to coordinate a shared Christmas list for our two kids. We never really talked to each other about any of it, which was kind of cool." },
      { type: "note", text: "[Photo: the shared Christmas list in Instinct.]" },
      { type: "h2", text: "How we used an AI agent for Christmas shopping" },
      { type: "h3", text: "1. Make a shared Christmas list" },
      { type: "p", text: "Instinct created a shared Christmas list that both of us could work from." },
      { type: "h3", text: "2. Track prices and keep the kids even" },
      { type: "p", text: "I prompted it to track prices and divide the gifts between our two kids in a side-by-side." },
      { type: "p", text: "That way each kid got the same number of gifts, valued roughly the same, and we didn't go over budget." },
      { type: "note", text: "[Photo: the side-by-side of both kids' gifts.]" },
      { type: "h3", text: "3. Let it buy and ship everything" },
      { type: "p", text: "Instinct made all of the purchases end to end and had them shipped to two different addresses." },
      { type: "note", text: "[Photo: an order confirmation, with personal details covered.]" },
      { type: "h2", text: "Why an AI agent is worth it for holiday shopping" },
      { type: "p", text: "My husband and I have limited time to talk to each other. Our agent handled the monotonous, logistical things." },
      { type: "p", text: "That gave us back the time we did have to talk about stuff we really wanted to talk about, not which Christmas gifts to buy." },
      { type: "p", text: "It was all reliable and amazing. It's totally a life hack, and I highly recommend it." },
      { type: "h2", text: "Can other AI agents shop for you?" },
      { type: "p", text: "Yes. I've also used Muse and Claude to make retail purchases, and it worked pretty seamlessly." },
      { type: "p", text: "Most of my other experiences were pretty seamless too. Instinct only has the edge for shopping because it removes the coordination between my husband and me. My Instinct talked to my husband's Instinct, and his Instinct talked to me." },
      { type: "h2", text: "How to pay safely when an AI agent shops for you" },
      { type: "p", text: "I used Link for all of my agent purchases. Link is Stripe's app for saving and paying with your cards." },
      {
        type: "ul",
        items: [
          "You approve every purchase: the agent asks first, and you OK the total.",
          "One-time card: after you approve, the agent gets a card that works for that one purchase.",
          "Your real card stays private: the agent and the store never see your card or bank details.",
        ],
      },
      { type: "p", text: "I felt really protected using Link, and I'd highly recommend it." },
      { type: "h2", text: "What's next" },
      { type: "p", text: "I just invited my husband to talk to my Muse too, so we'll see how that goes in the future." },
    ],
  },
  {
    slug: "ai-agent-grocery-list",
    title: "How an AI agent made our grocery list without us talking",
    keyword: "AI agent for grocery lists",
    description:
      "How my husband and I use Instinct, an AI agent, to build one shared grocery list during the workday without texting back and forth.",
    category: "Family",
    tone: "dusty",
    summary:
      "I asked my Instinct to check with my husband's Instinct at 9 AM, and by noon I had one grocery list. We never had to talk about it.",
    body: [
      {
        type: "summary",
        text: "Instinct. My agent checks with my husband's agent for anything he wants to add, so I get one consolidated grocery list without interrupting his workday.",
      },
      { type: "p", text: "Grocery lists are one of those monotonous things that Instinct handles really well." },
      { type: "p", text: "I don't want to coordinate with my husband during the workday. Getting him to add to a grocery list really quickly can be distracting." },
      { type: "h2", text: "How I use an AI agent for our grocery list" },
      { type: "ol", items: [
        "Ask in the morning: at 9 AM, I asked my Instinct to check with my husband's Instinct if he wanted to add anything.",
        "Give a deadline: it let him know I was going to the store at noon.",
        "Shop from one list: by noon, I had a consolidated grocery list.",
      ] },
      { type: "note", text: "[Photo: the consolidated grocery list in Instinct.]" },
      { type: "h2", text: "Why it works" },
      { type: "p", text: "My husband and I never had to talk to each other about it. It's pretty seamless with coordinated tasks like that." },
    ],
  },
  {
    slug: "best-ai-agent-for-icloud-email",
    title: "The best AI agent for iCloud email",
    keyword: "AI agent for iCloud email",
    description:
      "I tried several AI agents with my custom-domain iCloud email. Instinct was the only one that could get in. Here's what I found, and what I'd use for Gmail.",
    category: "Email",
    tone: "terracotta",
    summary:
      "Instinct was the only AI agent I tried that could access my iCloud email, because it was the only one that got past the CAPTCHA.",
    body: [
      {
        type: "summary",
        text: "Instinct. It was the only AI agent I tried that could access my iCloud email. If you use Gmail, Claude's Google connectors are really great.",
      },
      { type: "p", text: "I have my own email address with my own domain, and it's hosted in iCloud. I wanted an AI agent that could help with it." },
      { type: "note", text: "[Photo: Instinct connected to your iCloud email, with your address covered.]" },
      { type: "h2", text: "Which AI agents can access iCloud email?" },
      { type: "p", text: "No other agent I've tried was able to access my iCloud email. With those, I could only use my Gmail." },
      { type: "p", text: "Instinct was the only one that was able to get past the CAPTCHA and into my iCloud email." },
      { type: "h2", text: "The best AI agent for Gmail" },
      { type: "p", text: "If you use Gmail, I'd say Claude's Google connectors are really great." },
      { type: "h2", text: "My pick for iCloud email" },
      { type: "p", text: "I want to use my own iCloud email, and Instinct is the clear winner there. I highly recommend it." },
    ],
  },
  {
    slug: "send-holiday-cards-with-ai-agent",
    title: "How I sent holiday cards in 30 minutes with AI agents",
    keyword: "send holiday cards with an AI agent",
    description:
      "Behind on holiday cards? I used Claude Duet and Instinct to send 54 photo cards, drop shipped before Christmas, in about 30 minutes. Here's how.",
    category: "Family",
    tone: "mustard",
    summary:
      "A week before Christmas, I sent 54 photo holiday cards with a thoughtful message in about 30 minutes, using Claude Duet, Instinct and Postable.",
    body: [
      {
        type: "summary",
        text: "Use AI agents for the research, the message and the address list, then drop ship with a card company. I sent 54 holiday cards in about 30 minutes for $241.80.",
      },
      { type: "p", text: "I was super behind on holiday cards, which I think a lot of people are. About a week before Christmas, I needed to send them out very quickly." },
      { type: "note", text: "[Photo: your finished holiday card.]" },
      { type: "h2", text: "How to send holiday cards with an AI agent" },
      { type: "h3", text: "1. Find a card company that drop ships" },
      { type: "p", text: "I asked Claude Duet to look into holiday card companies that drop ship, and it gave me a list. I found Postable, which could drop ship with arrival before Christmas Eve." },
      { type: "h3", text: "2. Pick a design and add photos" },
      { type: "p", text: "This part got a little clunky. I tried both Instinct and Claude for finding a design I liked and uploading pictures." },
      { type: "p", text: "I still had to go through my iPhone, pick the pictures I wanted, add them to an album and share them. I wanted an agent that could search through my photos for me, and I didn't find that anywhere. Maybe I'm missing something, but that part was slow." },
      { type: "p", text: "The agent was able to use the browser to mock up a design. In the end I used Instinct for the design and uploaded the pictures I wanted into Instinct." },
      { type: "note", text: "[Photo: the card design mock-up.]" },
      { type: "h3", text: "3. Write the holiday message" },
      { type: "p", text: "I used Claude Duet to draft a holiday message. I went back and forth on it a little, then pasted it into Instinct." },
      { type: "h3", text: "4. Clean up your address list by voice" },
      { type: "p", text: "My address list was an old Google Sheet. Claude is really great with the Google connector, so I had it connect to my Google Sheet and update it." },
      { type: "p", text: "I had it read me 5 names at a time while I was working. I said whether to keep or remove each one, and it moved on. I got through the whole list just by talking, without really looking at anything, and ended up with about 50 names." },
      { type: "note", text: "[Photo: the cleaned-up address list, with names and addresses covered.]" },
      { type: "h3", text: "5. Check pricing and drop ship" },
      { type: "p", text: "Instinct took my spreadsheet very seamlessly. I went back and forth on pricing to see if it was much more expensive above or below 50 cards." },
      { type: "p", text: "Then the cards were drop shipped through Postable. It cost me $241.80 for 54 cards." },
      { type: "h2", text: "Is it worth using an AI agent for holiday cards?" },
      { type: "p", text: "Yes. It was a holiday card hack. In past years I would never have sent cards, because it would have been too late and I wouldn't have had the time." },
      { type: "p", text: "This year I sent a thoughtful holiday message with photos, drop shipped, in about 30 minutes end to end." },
    ],
  },
  {
    slug: "ai-agent-find-kids-activities",
    title: "How I used an AI agent to find activities for my daughter",
    keyword: "AI agent to find kids activities",
    description:
      "I used Instinct, an AI agent, to research local arts and sports activities for my daughter, then shared the list with my husband's agent to pick one together.",
    category: "Family",
    tone: "sage",
    summary:
      "I talked to Instinct, and it researched arts and sports activities nearby for my daughter, then sent the list to my husband to review.",
    body: [
      {
        type: "summary",
        text: "Instinct. I just talked to it, and it found arts and sports activities in our area for my daughter, then shared the list with my husband's Instinct so we could sign up together.",
      },
      { type: "p", text: "I wanted to find activities in our area to get my daughter some socialization. That meant a bunch of research on different arts and sports programs she could get involved in." },
      { type: "note", text: "[Photo: the activity list in Instinct, with program names and places covered.]" },
      { type: "h2", text: "How I used an AI agent to find kids activities" },
      { type: "ol", items: [
        "Talk instead of type: I hit record and just talked to my Instinct about what I was looking for.",
        "Let it do the research: it researched arts and sports activities in our area and came back with a good list.",
        "Share it with your partner: it sent the ideas to my husband's Instinct so he could review them.",
        "Sign up together: then we could pick a program and sign up together.",
      ] },
      { type: "h2", text: "Why it's worth it" },
      { type: "p", text: "This would have taken me a ton of time Googling and going back and forth. With Instinct, it was really easy." },
    ],
  },
  {
    slug: "ai-agent-care-coordination-medically-complex-child",
    title: "How I use AI agents to manage care paperwork for my medically complex son",
    keyword: "AI agent for care coordination",
    description:
      "How I use Claude Duet and Instinct to keep my medically complex son's paperwork, deadlines and messages in one coordinated care plan.",
    category: "Family",
    tone: "blush",
    summary:
      "Claude Duet pulled my son's care paperwork into one coordinated care plan with a checklist and reminders, and Instinct sent my messages from my iCloud email.",
    body: [
      {
        type: "summary",
        text: "Claude Duet for the coordinated care plan, checklist and drafts, and Instinct for sending from my iCloud email and setting iPhone reminders.",
      },
      { type: "p", text: "My son is considered medically complex. There are a lot of programs he can use, but I just don't have the time to do all the paperwork." },
      { type: "p", text: "With the new year coming, I didn't want to miss any deadlines, so I used AI agents to catch up on paperwork I'd been putting off." },
      { type: "h2", text: "How I use AI agents for care coordination" },
      { type: "h3", text: "1. Pull everything into one care plan" },
      { type: "p", text: "It was still pretty piecemeal, but I forwarded a lot of my emails. Claude does a great job of pulling documents together, and it created a coordinated care plan." },
      { type: "p", text: "Now I go back to it every time I have a question about anything related to my son's medical care." },
      { type: "image", src: "/images/care-plan-channel.png", alt: "My Claude Duet channel for my son's care support: people, forms and next steps in one place, with his name blurred", caption: "My son's care channel in Claude Duet, with his name blurred." },
      { type: "h3", text: "2. Keep a checklist and deadline reminders" },
      { type: "p", text: "It helped me keep the checklist, kept me on task, and sent me reminders of when to look into things based on the different deadlines." },
      { type: "h3", text: "3. Draft messages to the care team" },
      { type: "p", text: "The tricky part was that I needed to log in to his patient portal myself to get some findings from recent doctor's appointments to share with his service coordinator." },
      { type: "p", text: "But drafting the messages was really easy." },
      { type: "h3", text: "4. Send from iCloud email with Instinct" },
      { type: "p", text: "I couldn't connect Claude to my iCloud email, so it definitely would have been better to use Instinct for this part." },
      { type: "p", text: "Once the emails were drafted, I copied them and pasted them into Instinct, since Instinct has access to my iCloud email. It sent them to his service coordinator to keep her up to date." },
      { type: "h3", text: "5. Get reminders on your iPhone lock screen" },
      { type: "p", text: "Instinct was also great at creating reminders in my iPhone Reminders app. Instead of a badge from an app, they show up as lock screen reminders of the things I said I wanted to follow up on." },
      { type: "note", text: "[Photo: an iPhone lock screen reminder, with details covered.]" },
      { type: "h2", text: "Is an AI agent worth it for managing a child's care?" },
      { type: "p", text: "I'm still discovering what's available to me, but I've been pleased to have one coordinated place to manage my son's medical care." },
    ],
  },
];

export const getPost = (slug: string | undefined) =>
  posts.find((post) => post.slug === slug);
