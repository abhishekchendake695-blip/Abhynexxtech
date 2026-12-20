/** Content for the Solapur landing pages and the blog. Edit the text here; the pages build themselves. */
export type Block = { h: string } | { p: string } | { ul: string[] };

export interface Place {
  slug: string;
  service: string;      // slug in services
  portfolio?: string;   // slug in portfolio
  title: string;
  h1: string;
  description: string;
  intro: string;
  points: string[];
  faq: { q: string; a: string }[];
}

const BASE = "Abhynex is a software studio based in Solapur, Maharashtra. We work with clients across Maharashtra and India, by WhatsApp and call, with weekly written updates.";

export const places: Place[] = [
  {
    slug: "website-development", service: "website-development",
    title: "Website Development in Solapur", h1: "Website development in Solapur, Maharashtra",
    description: "Abhynex builds fast business websites in Solapur, Maharashtra: mobile-first design, WhatsApp enquiries and Google-ready basics. Written quote first.",
    intro: `${BASE} We build business websites that load fast on phones, show your services clearly and bring enquiries straight to your WhatsApp and email.`,
    points: [
      "Mobile-first design, because most of your customers will open it on a phone",
      "WhatsApp and email enquiry buttons on every page",
      "Google-ready basics: page titles, sitemap and fast loading",
      "Your own domain, hosting set-up and the code handed over in your name",
      "Fixed scope and a written quote before we start",
    ],
    faq: [
      { q: "How much does a website cost in Solapur?", a: "A simple business website starts from ₹9,999 with Abhynex. Online shops, booking and login features cost more. The cost calculator gives an instant range for your idea." },
      { q: "Do I need to visit an office?", a: "No. We talk on WhatsApp or a call and share progress every week. If you prefer to meet in Solapur, tell us and we will arrange it." },
    ],
  },
  {
    slug: "android-app-development", service: "android-app-development", portfolio: "niki-ai-assistant",
    title: "Android App Development in Solapur", h1: "Android app development in Solapur, Maharashtra",
    description: "Native Kotlin Android apps built in Solapur, Maharashtra. From idea and design to a Play Store build, with a written scope and milestone billing.",
    intro: `${BASE} We build native Android apps in Kotlin. We also built Niki, our own Android AI assistant, so we know the full path from idea to a working app on a real phone.`,
    points: [
      "Native Kotlin apps that feel smooth on everyday phones",
      "Login, notifications, payments, maps, voice and phone features",
      "An admin panel so you can manage the app without writing code",
      "Play Store set-up and the first release handled with you",
      "Source code and accounts handed over in your name",
    ],
    faq: [
      { q: "How much does an Android app cost?", a: "Android apps start from ₹39,999 with Abhynex. The price depends on features such as login, payments and an admin panel. Use the cost calculator for a range." },
      { q: "How long does it take?", a: "A focused first version usually takes 6 to 10 weeks from the signed scope. We agree the milestones in writing before starting." },
    ],
  },
  {
    slug: "ai-app-development", service: "ai-machine-learning", portfolio: "niki-ai-assistant",
    title: "AI App and Chatbot Development in Solapur", h1: "AI app and chatbot development in Solapur, Maharashtra",
    description: "AI assistants, chatbots and voice features built by Abhynex in Solapur, Maharashtra. We built Niki, an Android AI assistant, and can build one for your business.",
    intro: `${BASE} We build AI features that do real work: chat assistants, voice, study tools and automation. Our own Android AI assistant, Niki, is the proof that we ship what we design.`,
    points: [
      "Chat assistants that answer customer or staff questions",
      "Voice features for hands-free use on Android",
      "Study and document tools for coaching classes and schools",
      "Automation that connects AI services to your existing work",
      "Clear monthly cost estimates, because AI services bill by usage",
    ],
    faq: [
      { q: "How much does an AI feature cost?", a: "AI projects start from ₹29,999 with Abhynex. Adding an AI feature to an existing website or app is cheaper than building a new product." },
      { q: "Can you build an assistant like Niki for my business?", a: "Yes. The same approach works for an assistant that answers customers, helps staff find records or reads documents aloud. Send us the idea and we will write the scope and price first." },
    ],
  },
  {
    slug: "business-software", service: "business-software", portfolio: "inventory-billing-four-outlets",
    title: "Billing and Business Software in Solapur", h1: "Billing and business software in Solapur, Maharashtra",
    description: "Custom billing, inventory and reporting software for shops and small businesses in Solapur, Maharashtra, built by Abhynex with a fixed scope and price band.",
    intro: `${BASE} We build billing, inventory and reporting software that fits how your shop or office really works, instead of forcing you into a ready-made tool.`,
    points: [
      "Billing and inventory for one shop or several outlets",
      "Staff roles, so each person sees only what they need",
      "Reports on sales, stock and dues that open on a phone",
      "Imports from your existing sheets so you do not start from zero",
      "Training for your team and support after launch",
    ],
    faq: [
      { q: "How much does business software cost?", a: "Business software starts from ₹1,00,000 with Abhynex. The final price depends on the number of modules, outlets and reports." },
      { q: "Will you replace our current software?", a: "Only if you want to. We can start with the one part that hurts most, such as billing, and add the rest in later milestones." },
    ],
  },
  {
    slug: "education-software", service: "education-software", portfolio: "coaching-admissions-portal",
    title: "Coaching Class and School Software in Solapur", h1: "Coaching class and school software in Solapur, Maharashtra",
    description: "Admissions, fees, attendance and parent updates for coaching classes and schools in Solapur, Maharashtra. Built by Abhynex with weekly written updates.",
    intro: `${BASE} We build education software for coaching classes and schools: admissions, fees, attendance and the messages that parents expect.`,
    points: [
      "Online admission forms that land in one clean list",
      "Fee tracking with receipts and pending-fee reminders",
      "Attendance and test results for students and parents",
      "Batch and timetable management for staff",
      "Marathi and English screens, if your parents prefer Marathi",
    ],
    faq: [
      { q: "How much does education software cost?", a: "Education software starts from ₹44,999 with Abhynex. A smaller start, such as admissions and fees only, costs less." },
      { q: "Can parents see their child's data?", a: "Yes, if you want that. Each parent logs in and sees only their own child's attendance, fees and results." },
    ],
  },
];

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;   // YYYY-MM-DD
  read: string;
  body: Block[];
}

export const posts: Post[] = [
  {
    slug: "website-cost-in-india",
    title: "How much does a website cost in India?",
    description: "Typical website prices in India, what changes the cost, and the questions to ask before you pay, from a software studio in Solapur.",
    date: "2026-12-19", read: "4 min read",
    body: [
      { p: "Ask five agencies and you will get five prices. The gap is not random. It comes from what is being built, who builds it and how much support follows. Here is how to read the numbers." },
      { h: "Typical price ranges" },
      { ul: [
        "Simple business website, up to 5 pages: ₹10,000 to ₹40,000",
        "Website with a blog, forms and basic SEO: ₹15,000 to ₹50,000",
        "Online shop with payments and orders: ₹25,000 to ₹2,00,000",
        "Custom web application with login and admin panel: ₹50,000 and above",
      ] },
      { p: "These are indicative ranges, not quotes. Abhynex websites start from ₹9,999." },
      { h: "What changes the price" },
      { ul: [
        "The number of pages and how custom the design is",
        "Features such as login, payments, booking or an admin panel",
        "Content: who writes the text and prepares the photos",
        "Languages: English only, or English with Marathi or Hindi",
        "Hosting, domain and support after launch",
      ] },
      { h: "Questions to ask before you pay" },
      { ul: [
        "Is the price fixed, and what exactly is included?",
        "Will the code and the domain be in my name?",
        "How is payment split? Milestone billing protects both sides.",
        "Who fixes bugs after launch, and for how long?",
      ] },
      { h: "Costs people forget" },
      { p: "A domain name costs roughly ₹600 to ₹1,200 a year. Hosting for a simple site can be free or low cost, and paid plans grow with traffic. Ask for these to be listed in the quote so nothing surprises you later." },
    ],
  },
  {
    slug: "android-app-development-cost-india",
    title: "Android app development cost in India",
    description: "What drives the cost of an Android app in India, typical price ranges, timelines and the fees people forget.",
    date: "2026-12-19", read: "5 min read",
    body: [
      { p: "An Android app can cost ₹50,000 or ₹5,00,000. What you pay depends on features, not only on the number of screens." },
      { h: "Typical ranges" },
      { ul: [
        "Simple app, a few screens, no login: ₹50,000 to ₹1,50,000",
        "App with login, a database and notifications: ₹1,00,000 to ₹3,00,000",
        "App with payments, an admin panel and live data: ₹2,00,000 to ₹6,00,000",
        "AI features such as chat or voice: add ₹25,000 to ₹1,00,000 depending on depth",
      ] },
      { p: "These are indicative ranges, not quotes. Abhynex Android apps start from ₹39,999." },
      { h: "What drives the cost" },
      { ul: [
        "The number of screens and how polished the design is",
        "Login, user accounts and a database behind the app",
        "Payments, maps, camera, voice or phone control",
        "An admin panel, so you can manage the app without code",
        "Testing on different phones and Android versions",
      ] },
      { h: "How long it takes" },
      { p: "A focused first version usually takes 6 to 10 weeks from the signed scope to a Play Store build. Larger apps take longer, and the milestones are agreed in writing before work starts." },
      { h: "Fees people forget" },
      { ul: [
        "A Google Play developer account, which is a one-time fee of 25 US dollars",
        "Server and database costs once real users arrive",
        "Third party services such as maps, SMS and AI, which bill by usage",
        "Updates when new Android versions are released",
      ] },
      { h: "Start with a smaller first version" },
      { p: "Launch with the three features your users need most. Real feedback tells you what to build next, and it costs far less than guessing everything up front." },
    ],
  },
  {
    slug: "how-we-built-niki-ai-assistant",
    title: "How we built Niki, an AI assistant for Android",
    description: "The ideas behind Niki, our native Android AI assistant: a chat home, live voice, a study mode and phone controls, and what we learned.",
    date: "2026-12-19", read: "4 min read",
    body: [
      { p: "Niki is an AI assistant we built for Android. It started with one question: can an assistant feel like part of the phone instead of one more chat window?" },
      { h: "What Niki does" },
      { ul: [
        "A clean chat home where you can ask anything",
        "A live voice mode for hands-free talking",
        "A study mode with board and university set-up",
        "Controls for the phone and its connections",
        "Dark and light themes, and a Hindi greeting",
      ] },
      { h: "Why a native Android app" },
      { p: "Niki is written in Kotlin as a native app. Phone features such as voice and notifications work most smoothly when the app talks to Android directly." },
      { h: "What we learned" },
      { ul: [
        "Start with one screen that works perfectly, then add features",
        "Voice needs more design care than chat, because people notice every pause",
        "Let users pick their level, such as board and university in study mode, so answers fit them",
        "AI services bill by usage, so plan the monthly cost early",
      ] },
      { h: "Want something like it?" },
      { p: "The same approach works for a business: an assistant that answers customer questions, helps staff find records or reads a document aloud. If you have an idea, send it to Abhynex and we will write the scope and price before any work starts." },
    ],
  },
];
