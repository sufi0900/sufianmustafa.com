// app/about/aboutBookData.js — Chapters, slides, and glossary data for AboutBookClient

export const ACCENT = "#E3B341";

export const CH1_SLIDES = [
  { label: "Portrait — Sufian Mustafa", tint: "#E3B341" },
  { label: "At work — building real systems", tint: "#C9952C" },
  { label: "Community & speaking", tint: "#F2CC6B" },
  { label: "AI SEO SaaS & Applied AI Systems", tint: "#B0893A" },
];

/* ── content-block helpers ── */
const eyebrow  = (text)              => ({ type: "eyebrow", text });
const h1       = (text)              => ({ type: "h1",      text });
const h3       = (text)              => ({ type: "h3",      text });
const p        = (text)              => ({ type: "p",       text });
const pull     = (text)              => ({ type: "pull",    text });
const callout  = (text, icon="insight") => ({ type: "callout", text, icon });
const olist    = (items)             => ({ type: "list", ordered: true,  items });
const ulist    = (items)             => ({ type: "list", ordered: false, items });
const image    = (label)             => ({ type: "image",  label });
const chips    = (items, label="")   => ({ type: "chips",  items, label });
const divider  = ()                  => ({ type: "divider" });
const statrow  = (items)             => ({ type: "statrow", items });
const linkcard = (label, url, desc)  => ({ type: "linkcard", label, url, desc });

/* ═══════════════════════════════════════════════════════════════════════
   CHAPTERS
   ═══════════════════════════════════════════════════════════════════════ */

export const CHAPTERS = [
  /* ── 01 ──────────────────────────────────────────────────────────── */
  {
    num: "01", title: "The Builder", color: "#E3B341",
    readTime: 3,
    leaves: [
      { kind: "ch1-content", blocks: [
        eyebrow("Chapter 01 · The Builder"),
        h1("Sufian Mustafa"),
        { type: "role", text: "Founder & AI SEO Builder · DoItWithAI.tools · Applied AI Systems" },
        p("Sufian Mustafa learns deeply and builds real systems with AI — combining technical SEO, full-stack web engineering, applied AI agents, and structured content workflows to ship products engineered for long-term authority and real-world utility."),
        callout("This is not a portfolio of tasks completed. It is the record of a builder learning from first principles and shipping real systems — layer by layer.", "insight"),
        h3("At a glance"),
        chips(["Founder, DoItWithAI.tools","AI SEO & Content Studio","PC Voice Agent (v5.13.0)","MSc Computer Science","LIONXE™ Creator","Remote-first Builder"]),
        h3("What this book is"),
        p("The chapters ahead trace the real journey — from a single line of HTML in a university classroom to enterprise audits, local desktop AI agents, and a commercial AI SEO Studio. Read it cover to cover, or jump to any chapter from the contents page."),
      ]},
      { kind: "ch1-slider" },
    ],
  },

  /* ── 02 ──────────────────────────────────────────────────────────── */
  {
    num: "02", title: "The Spark", color: "#E3B341",
    readTime: 4,
    leaves: [
      { kind: "content", blocks: [
        eyebrow("Chapter 02 · The Spark"),
        h1("One tag changed everything"),
        pull("I didn't know it yet, but <html> was the first line of a life I hadn't planned."),
        h3("The classroom"),
        p("It started at Abdul Wali Khan University, Mardan — inside a Master's in Computer Science, not in a server room or a startup garage, but in an ordinary web-fundamentals lecture. The instructor opened a blank file and typed a single tag: <html>. Most of the room saw an assignment. I saw a door."),
        callout("The foundation of my entire digital world wasn't a tool or a trend. It was a tag — and the realisation that everything online is built, deliberately, by someone. I wanted to be that someone.", "insight"),
      ]},
      { kind: "content", blocks: [
        h3("The Notepad years"),
        p("I went home and started building — in plain Notepad, no frameworks, no shortcuts. This was 2023, before AI coding assistants had penetrated the developer workflow and before the ecosystem of AI-first tools had matured. Every layout was hand-coded. Every component was studied, then rebuilt from scratch."),
        olist([
          "Structure before style — markup is architecture, not decoration.",
          "Cloning is learning — rebuilding great interfaces by hand wires the fundamentals in deep.",
          "Patience compounds — the slow, manual foundation is exactly what made everything after it fast.",
        ]),
        image("Early Notepad code & first hand-built interfaces"),
        h3("The first deployment"),
        p("Then came the moment every builder remembers — my first site live on the open web: awkum-mcs-2024.site.net. It was modest. It was mine. And it proved I could take an idea from a blank file to a working URL entirely on my own."),
        pull("Shipping something broken is still shipping. Waiting for perfect ships nothing."),
      ]},
    ],
  },

  /* ── 03 ──────────────────────────────────────────────────────────── */
  {
    num: "03", title: "The Foundation", color: "#E3B341",
    readTime: 6,
    leaves: [
      { kind: "content", blocks: [
        eyebrow("Chapter 03 · The Foundation"),
        h1("Building the muscle before the machine"),
        pull("Before AI could write a line for me, I had already written ten thousand by hand."),
        h3("Learning in the open"),
        p("After that first deployment, getting better became an obsession. There was no shortcut available — and honestly, I didn't want one. I watched long-form web development tutorials from start to finish, the kind most people skip through, and I rebuilt everything I learned with my own hands. Every concept had to survive the test of me typing it out, breaking it, and fixing it again."),
        callout("Learning slowly, before AI existed to speed me up, is the single reason everything afterward felt effortless. I wasn't memorising tools. I was understanding systems.", "insight"),
      ]},
      { kind: "content", blocks: [
        h3("The MERN years"),
        p("I went deep into full-stack development, cloning complete MERN-stack applications piece by piece — MongoDB, Express, React, Node. I wasn't copying to ship; I was copying to understand. Rebuilding someone else's architecture by hand is the fastest way to see why they made each decision."),
        olist([
          "Cloning reveals intent — you learn why a structure exists, not just that it does.",
          "Full-stack thinking — seeing data flow from database to interface changed how I designed everything.",
          "React fundamentals — components, state, and props became second nature through repetition.",
        ]),
        image("MERN-stack clones & early React practice projects"),
      ]},
      { kind: "content", blocks: [
        h3("Then I met Next.js"),
        p("Somewhere in that learning marathon, I started experimenting with Next.js — and it stopped me cold. It wasn't just another framework. It solved the exact problems I cared about most: speed, structure, and search visibility. I committed to it completely, and to this day almost everything I build starts with it."),
        ulist([
          "Performance — server-side rendering and edge delivery made sites genuinely fast.",
          "SEO power — search engines could read and rank my work the way I intended.",
          "Structure — the framework encouraged the clean architecture I already valued.",
        ]),
        callout("When I paired Next.js with Sanity CMS, it was the cherry on top — structured content management feeding a high-performance, SEO-ready front end. That combination became my signature stack.", "insight"),
        chips(["Next.js", "React", "Sanity CMS", "Node.js", "MongoDB", "Tailwind CSS"], "Signature stack emerging"),
      ]},
      { kind: "content", blocks: [
        h3("The first sufianmustafa.com"),
        p("In 2024, I built the first version of this very site — my original portfolio. It was the proof that I could design, code, and ship a personal brand from nothing."),
        p("Then reality intervened. In early 2025, on a tight budget, I couldn't cover the annual domain fee and had to take it offline. It stung. But it taught me something the LIONXE™ framework would later formalize: a foundation built on something fragile will eventually fall, no matter how good it looks."),
        p("The work continued anyway — because the skills don't expire when the domain does."),
        pull("Losing the site didn't lose the builder. Foundations live in you, not in a renewal invoice."),
        divider(),
        statrow([
          { label: "Months building",  value: "12+" },
          { label: "Sites shipped",    value: "10+"  },
          { label: "Stack layers",     value: "5"   },
        ]),
      ]},
    ],
  },

  /* ── 04 ──────────────────────────────────────────────────────────── */
  {
    num: "04", title: "The Catalyst", color: "#E3B341",
    readTime: 5,
    leaves: [
      { kind: "content", blocks: [
        eyebrow("Chapter 04 · The Catalyst"),
        h1("The golden ticket"),
        pull("The tool was new to everyone. The strategic mind to wield it was not."),
        h3("When ChatGPT arrived"),
        p("Then the world shifted. ChatGPT became publicly available and I started using it immediately. For many people it was a novelty — a party trick. For me, it was a key that fit a lock I had been standing in front of for years."),
        callout("Everything changed. Not because the AI was magic, but because I finally had an instrument worthy of how I already thought.", "insight"),
      ]},
      { kind: "content", blocks: [
        h3("Prompt engineering as leverage"),
        p("This is where my deep, strategic way of thinking turned into a genuine competitive advantage. Prompting well is not about typing requests — it is about decomposing a problem, sequencing instructions, and engineering an outcome. That is exactly how my mind already worked, so prompt architecture came naturally and became enormously powerful."),
        olist([
          "I stopped asking the AI for answers and started architecting how it should think.",
          "I built layered, reusable prompt systems instead of one-off requests.",
          "I treated every output as a draft to refine — never a final product to accept blindly.",
        ]),
        image("Prompt architecture system — layered input design"),
      ]},
      { kind: "content", blocks: [
        h3("The compounding effect"),
        p("The result was not a small improvement. It was a multiplication. A content research task that previously consumed a full afternoon could be fully scoped, structured, and outlined in under an hour — and the quality went up, not down, because I was directing the work with intent, not outsourcing the thinking."),
        divider(),
        chips(["Web development", "Content workflows", "SEO research", "Prompt systems", "Design & assets", "Technical analysis"], "Every workflow accelerated"),
        h3("The before / after"),
        statrow([
          { label: "2023 stack",  value: "HTML + CSS" },
          { label: "2025 stack",  value: "Next.js + AI"  },
          { label: "Multiplier",  value: "100×"   },
        ]),
      ]},
      { kind: "content", blocks: [
        h3("Learning at machine speed"),
        p("Beyond the speed, AI became the greatest learning partner I'd ever had. I could interrogate a concept from ten angles in minutes, test my understanding instantly, and move into new territory without waiting for a course or a mentor."),
        callout("AI never replaced my thinking — it amplified it. The strategy, the judgment, the standards stayed human. That distinction is the whole reason my output never reads as robotic.", "insight"),
        pull("A powerful tool in an ordinary hand is a convenience. In a prepared mind, it's a catapult."),
        divider(),
        chips(["2023: HTML, CSS, Notepad, basic React"], "Where the journey started"),
        chips(["2025: Next.js, Sanity, Redis, AI SEO, LIONXE™, Prompt Architecture, Technical SEO, Long-Form Content Systems"], "Where it arrived"),
      ]},
    ],
  },

  /* ── 05 ──────────────────────────────────────────────────────────── */
  {
    num: "05", title: "The Craft", color: "#E3B341",
    readTime: 5,
    leaves: [
      { kind: "content", blocks: [
        eyebrow("Chapter 05 · The Craft"),
        h1("From code to words"),
        pull("I could build the stage. Now I had to learn to fill it."),
        h3("Why content?"),
        p("As I spent more time inside the digital world — reading posts, studying blogs, watching how ideas travelled — a question started forming. If all of this is built on words, why couldn't I write them too? I had the technical foundation. What I didn't yet have was a voice."),
      ]},
      { kind: "content", blocks: [
        h3("Teaching myself to write"),
        p("So I did what I'd done with code: I started from zero and worked relentlessly. I studied content writing through videos, real examples, and deep reading of the industry leaders who were already doing it well. Then I practiced, revised, and practiced again."),
        olist([
          "Study the best — I read and dissected content that actually ranked and performed.",
          "Practice in volume — quantity in the early phase creates quality later.",
          "Revise without ego — every draft was raw material, never a finished product.",
        ]),
      ]},
      { kind: "content", blocks: [
        h3("The missing half: SEO"),
        p("Then came a realisation that reshaped everything: content without SEO is a voice in an empty room. You can write the most valuable article in the world, but if no one can find it, it may as well not exist. So I committed to learning, practising, and implementing SEO with the same intensity I'd given to writing and code."),
        callout("Writing earns the reader's attention. SEO earns the reader. I needed both, working as one system — or neither would matter.", "insight"),
      ]},
      { kind: "content", blocks: [
        h3("The compounding loop"),
        p("Through all of it, AI was right beside me — improving every step, sharpening every draft, and accelerating every cycle of learning. And as I used it more deliberately, my prompt engineering grew alongside my craft."),
        image("The compounding loop: writing × SEO × AI × prompt engineering"),
        ulist([
          "Content skill made my prompts more precise and contextually rich.",
          "Sharper prompts produced better research, outlines, and drafts.",
          "Better drafts taught me more about structure, intent, and SEO signals.",
          "And the whole loop compounded — each skill multiplying the next.",
        ]),
        pull("Every skill I built made every other skill stronger. That's the only kind of growth worth engineering toward."),
      ]},
    ],
  },

  /* ── 06 ──────────────────────────────────────────────────────────── */
  {
    num: "06", title: "The Awakening", color: "#E3B341",
    readTime: 5,
    leaves: [
      { kind: "content", blocks: [
        eyebrow("Chapter 06 · The Awakening"),
        h1("The likes that meant nothing"),
        pull("A featured post with no soul taught me more than any failure could."),
        h3("Into the communities"),
        p("To grow, I knew I had to be where the builders and marketers gathered. I joined the professional communities that mattered — LinkedIn, Dev.to, Medium, and Twitter — to stay connected, to learn in public, and to find my footing in the wider conversation."),
      ]},
      { kind: "content", blocks: [
        h3("The hollow wins"),
        p("In those early days, I posted generic, AI-generated articles on Medium and Dev.to. And they worked — on the surface. I collected likes, sometimes a lot of them. One post even got featured on Google Discover, the kind of reach most writers chase for months or years."),
        callout("But none of it carried my voice. It was assembled, not authored — echoes of other people's thinking rephrased into my account. Deep down I knew it had no real foundation and no long-term value.", "insight"),
      ]},
      { kind: "content", blocks: [
        h3("The mirror moment"),
        p("The turning point came quietly, while I was reading the blogs of established industry leaders — studying their traffic, their revenue, their portfolios, their authority. Something in me woke up. I kept thinking: why can't I be that person? Why am I borrowing voices when I could build my own?"),
        pull("That single question — why not me? — rearranged everything I thought I was working toward."),
      ]},
      { kind: "content", blocks: [
        h3("The decision"),
        p("So I made the decision that would define the next chapter of my life: I would stop chasing hollow reach and build my own brand from the ground up. Not a profile. Not a feed. A real, owned platform with my thinking at its centre."),
        olist([
          "What should the niche be — where could I build genuine, lasting authority?",
          "What should the brand be called — a name that would make sense in a decade?",
          "What should the domain be — the permanent home that everything points back to?",
          "What would I write, how would I build it, entirely alone?",
        ]),
        callout("These questions wouldn't leave me. They followed me into every hour of the day — and, soon, into the sleepless nights of the most important build of my life.", "insight"),
      ]},
    ],
  },

  /* ── 07 ──────────────────────────────────────────────────────────── */
  {
    num: "07", title: "The Isolation", color: "#E3B341",
    readTime: 8,
    leaves: [
      { kind: "content", blocks: [
        eyebrow("Chapter 07 · The Isolation"),
        h1("Eighteen months in the dark"),
        pull("I disappeared from every platform so I could come back with something real."),
        h3("The vanishing"),
        p("I made a choice almost no one understood at the time: I went silent. From mid-2023 through late 2024, roughly eighteen months, I stepped away from every social platform and poured everything into a single mission — building DoItWithAI.tools into something that deserved to exist. No posting, no performing, no chasing likes. Just the work."),
      ]},
      { kind: "content", blocks: [
        h3("A company of one"),
        p("And I did it as a company of one. There was no team, no co-founder, no budget for help. There was only me, my mind, and the AI tools I had learned to wield. Every responsibility that a whole agency would normally split between specialists landed on a single desk — mine."),
        ulist([
          "Strategist and founder — deciding what this thing even was.",
          "Developer — building every page, component, and system.",
          "Writer and editor — producing all the content from scratch.",
          "Designer, marketer, and operator — everything else, too.",
        ]),
        callout("Solo building is not romantic. It is relentless. But it forces a depth of ownership over every layer that you can never get any other way.", "insight"),
      ]},
      { kind: "content", blocks: [
        h3("The questions that stole my sleep"),
        p("Before a single line was written, I had to answer the hardest questions of all — the strategic foundation everything else would stand on. I thought about them constantly, around the clock. There were nights my sleep broke apart because my mind refused to stop turning them over."),
        olist([
          "The niche — where could I build genuine, lasting authority in the AI SEO space?",
          "The brand — a name that would outlive every trend in the market.",
          "The domain — the permanent home that everything in the ecosystem would point back to.",
          "The content and the build — what to say, how to ship it, entirely alone.",
        ]),
        pull("I didn't lose sleep from anxiety. I lost it because I was designing a foundation I refused to get wrong."),
      ]},
      { kind: "content", blocks: [
        h3("Building DoItWithAI.tools"),
        p("Then I built it. Using my signature stack — Next.js for the framework and Sanity for content management — along with AI tools and my own coding knowledge, I assembled the entire platform piece by piece. It was a long, complex, deeply demanding build, and I felt every hour of it."),
        ulist([
          "Next.js 14 (App Router) — performance and SEO as a default, not an afterthought.",
          "Sanity Studio CMS — structured content built to scale without entropy.",
          "Redis + React Query — multi-layer caching for sub-second response times.",
          "7+ Schema types — JSON-LD structured data for every content format.",
          "AI-native workflows — used to accelerate production, never to replace judgment.",
        ]),
        image("DoItWithAI.tools — architecture diagram & site structure"),
      ]},
      { kind: "content", blocks: [
        h3("The first article"),
        p("Then came the milestone that made it real — I published my very first article on the platform: a deep, comprehensive review of Merlin AI. Hitting publish on something fully mine, on a site I had built with my own hands, was a different feeling entirely from any borrowed post."),
        linkcard("DoItWithAI.tools · First Article", "https://doitwithai.tools/ai-tools/merlin-ai-review", "Merlin AI Review — the first piece published on a platform built entirely solo"),
        callout("Consistency was the whole strategy. One genuine, deeply-built article at a time, compounding into authority no shortcut could buy.", "insight"),
      ]},
      { kind: "content", blocks: [
        h3("Wearing every hat"),
        p("And I managed every single aspect of it myself — not a slice of it, all of it. The entire operation ran through one person, simultaneously."),
        chips(["Development", "Technical SEO", "On-page SEO", "Outreach", "UI design", "Blog imagery", "Video editing", "Social media", "Schema markup", "Performance optimisation", "Content strategy"], "Every role. One person."),
        pull("When you build every layer yourself, you stop guessing how the system works. You become the system."),
      ]},
    ],
  },

  /* ── 08 ──────────────────────────────────────────────────────────── */
  {
    num: "08", title: "The Forge", color: "#E3B341",
    readTime: 7,
    leaves: [
      { kind: "content", blocks: [
        eyebrow("Chapter 08 · The Forge"),
        h1("Coal, pressure, diamond"),
        pull("Pressure doesn't break the right material. It reveals it."),
        h3("The return"),
        p("After eighteen months in the dark, I came back into the light — and this time I had something to show for the silence. I returned to the social platforms and announced DoItWithAI.tools with full confidence, creating the brand's presence across every channel. The quiet builder walked back in as a founder."),
      ]},
      { kind: "content", blocks: [
        h3("The first job"),
        p("That platform became my proof of skill — and it opened a real door. I landed my first professional role as a content writer at Think Higher Consultant, hired on the strength of the website I'd built as my portfolio."),
        p("For the first time, I was inside a corporate environment, watching how the machine really ran from the inside — observing how digital marketing strategy translates into daily execution, how real client expectations differ from personal projects, and how to deliver consistently under external pressure."),
        olist([
          "How a corporate structure actually operates day to day.",
          "How digital marketing strategy gets executed in live, real-world conditions.",
          "How to deliver under real deadlines, client expectations, and changing briefs.",
        ]),
      ]},
      { kind: "content", blocks: [
        h3("The diamond"),
        p("It was my first job, and the pressure was immense. But I've come to believe pressure is not the enemy — it's the process. Coal becomes a diamond only under extreme heat and force, deep beneath the surface. Think Higher Consultant was that pressure for me, and in just three months it forged something far harder and more valuable than what walked in."),
        callout("Three months of intense professional pressure did what years of self-directed comfort never could. It compressed capability into clarity.", "insight"),
        pull("Knowing your worth isn't arrogance. It's the first audit you ever run on yourself."),
      ]},
      { kind: "content", blocks: [
        h3("Waywegaming — where the hidden skills surfaced"),
        p("When I moved to Waywegaming, the work demanded something different. The problems weren't single articles or individual pages — they were entire digital ecosystems, networks of connected sites, architectures that spanned dozens of properties. Faced with complexity at that scale, capabilities I didn't know I had began to surface."),
        ulist([
          "Deep organizational research — multi-factor diagnostic investigation before any recommendation.",
          "System-level auditing — evaluating an entire digital operation, not isolated symptoms.",
          "Root-cause thinking — tracing every surface problem back to its structural origin.",
          "Digital transformation strategy — designing the path from broken to permanently sound.",
          "Competitive intelligence — understanding market positioning at the ecosystem level.",
        ]),
        image("Waywegaming audit scope — from symptoms to structural root causes"),
      ]},
      { kind: "content", blocks: [
        h3("The scale of the problem"),
        p("The most defining project was a diagnostic audit of a multi-site digital network — 87 separate sites operating in close proximity, together generating over 226,000 indexed pages. Most people looked at the traffic numbers. I looked at the crawl budget implications."),
        callout("Everyone was treating the symptoms — individual rankings, traffic dips, content gaps. I went after the cause: the architecture itself was the problem. Fix the system, and the symptoms dissolve on their own.", "insight"),
        statrow([
          { label: "Sites audited",     value: "87"     },
          { label: "Indexed pages",     value: "226K+"  },
          { label: "Root causes found", value: "14"     },
        ]),
      ]},
      { kind: "content", blocks: [
        h3("What the diagnosis revealed"),
        p("The full diagnostic uncovered a cascade of structural failures operating simultaneously: URL architecture fragmentation generating mass duplicate content, thin content across the majority of indexed pages, keyword stuffing patterns triggering algorithmic penalties, crawl budget consumed entirely by low-value pages, and zero semantic content clustering — each problem compounding the others."),
        p("I built a complete transformation roadmap: a 12-month phased strategy covering site consolidation, content architecture redesign, technical SEO remediation, and a long-form authority-first content system to rebuild topical credibility from the ground up."),
        pull("A system designed to fail will fail, regardless of how hard each individual component works. The architecture is the strategy."),
      ]},
    ],
  },

  /* ── 09 ──────────────────────────────────────────────────────────── */
  {
    num: "09", title: "The Framework", color: "#E3B341",
    readTime: 7,
    leaves: [
      { kind: "content", blocks: [
        eyebrow("Chapter 09 · The Framework"),
        h1("The standard I had to invent"),
        pull("I kept auditing everything against a standard no one had written down. So I wrote it."),
        h3("The pattern behind every failure"),
        p("The Waywegaming diagnostic crystallised a question I couldn't stop asking: why do high-performing digital assets eventually collapse under algorithm shifts? I traced the pattern through example after example, and it was always the same — short-sighted foundations, dependence on loopholes, generic execution, and a tolerance for fractional quality that erodes the whole."),
        p("Once I could see the pattern of failure clearly, I could reverse-engineer its opposite: a permanent architecture, built so that the things that destroy ordinary assets simply can't take root."),
      ]},
      { kind: "content", blocks: [
        h3("LIONXE™ is born"),
        p("That reverse-engineered architecture became LIONXE™ — pronounced lee-ohn-zay — a proprietary four-pillar auditing standard. Each letter encodes a non-negotiable law. Every asset must satisfy every pillar. There are no partial passes."),
        olist([
          "L — Logic & Longevity: built to compound over a lifetime, not spike and fade.",
          "IO — Internal Optimization: complete across every layer; 95% optimised is a failure.",
          "N — Non-Negotiable Integrity: absolute ethical clarity, even when honesty costs revenue.",
          "XE — eXceptional Distinction: irreplaceable execution that no generic alternative can replicate.",
        ]),
        callout("The cascade logic is strict: if any pillar fails, the audit stops. A perfect XE score cannot override a failed L. The whole system is only as strong as its weakest foundation.", "insight"),
      ]},
      { kind: "content", blocks: [
        h3("A doctrine, not a checklist"),
        p("LIONXE™ was never meant to be a quick scorecard. It is an institutional doctrine — a vertical, multi-layered way of evaluating whether something is built to survive decades, not quarters. It governs how everything is built now, from a single article to an entire platform."),
        ulist([
          "Cascade failure logic — a failure at any pillar stops the audit; lower pillars don't compensate for upstream failures.",
          "Non-negotiable minimums — no partial credit; each pillar is binary: it passes or the system fails.",
          "Permanent architecture focus — every evaluation asks whether the asset compounds or decays over time.",
        ]),
        pull("Temporary wins and shallow shortcuts are recipes for structural collapse."),
      ]},
      { kind: "content", blocks: [
        h3("Tested in live conditions"),
        p("LIONXE™ wasn't theoretical. The Waywegaming diagnostic audit — a full organizational investigation spanning 87 sites, 226,000+ indexed pages, and a 12-month transformation roadmap — was the proof of concept. The framework didn't emerge from a whiteboard; it emerged from applying systematic thinking to a live, failing system and identifying exactly where the foundation had cracked."),
        callout("LIONXE™ is the standard I had always been measuring against in my head. Writing it down turned an instinct into a framework others could use.", "insight"),
        linkcard("LIONXE™ Framework Documentation", "https://lionxe.com", "The full four-pillar doctrine, governing laws, and audit methodology"),
        p("The full doctrine lives at lionxe.com — and the discipline behind it is what continues to shape every layer of the work today."),
      ]},
    ],
  },

  /* ── 10 ──────────────────────────────────────────────────────────── */
  {
    num: "10", title: "The Pivot", color: "#38BDF8",
    readTime: 4,
    leaves: [
      { kind: "content", blocks: [
        eyebrow("Chapter 10 · The Pivot"),
        h1("Stepping off the script"),
        pull("Leaving a predictable track isn't a setback when it clears the runway to build."),
        h3("Choosing the builder path"),
        p("After finishing the enterprise research audit and documenting LIONXE™, my corporate chapter ended. For a moment, I considered relocating abroad and following a conventional international career path — then made a deliberate call to pause that plan and go all-in on building real AI systems from first principles."),
        callout("Instead of waiting for permission or a job title, I treated the transition as a full-time engineering lab.", "insight"),
      ]},
      { kind: "content", blocks: [
        h3("First standalone AI builds"),
        p("That decision kicked off a rapid sequence of hands-on AI software projects — moving from search architecture into voice interfaces, multi-app platforms, and agent tooling."),
        ulist([
          "Voxfolio — my first standalone AI build: a voice-directed 3D portfolio builder created for the AssemblyAI Voice Agent Hackathon.",
          "Bizoveya & Custom AI Chatbots — a dual-app pnpm monorepo business builder, AI agent governance platform, and MCP server built with Next.js 15, Vercel AI SDK, and Supabase, alongside custom AI chatbots.",
        ]),
        chips(["Voxfolio 3D", "AssemblyAI", "Bizoveya", "MCP Server", "Vercel AI SDK", "Custom Chatbots"], "Early AI builds"),
      ]},
    ],
  },

  /* ── 11 ──────────────────────────────────────────────────────────── */
  {
    num: "11", title: "PC Control System", color: "#34D399",
    readTime: 3,
    leaves: [
      { kind: "content", blocks: [
        eyebrow("Chapter 11 · Personal PC Control System"),
        h1("Controlling a PC from mobile"),
        pull("Real engineering starts when you bridge two devices you actually use every day."),
        h3("Not an agent — a control system"),
        p("One of my clearest lessons during this phase was naming systems for what they truly are. I built a dedicated mobile-to-PC remote control system that lets me operate and command my desktop directly from my phone — engineered through hands-on AI learning and systems programming rather than hyped as an autonomous agent."),
        callout("Precision matters: this is a Personal PC Control System — a practical mobile-to-desktop bridge built with AI-assisted engineering, completely distinct from my desktop Voice Agent.", "insight"),
        chips(["Mobile-to-PC Control", "Remote Execution", "AI Engineering", "Systems Learning"], "Core focus"),
      ]},
    ],
  },

  /* ── 12 ──────────────────────────────────────────────────────────── */
  {
    num: "12", title: "PC Voice Agent", color: "#A78BFA",
    readTime: 5,
    leaves: [
      { kind: "content", blocks: [
        eyebrow("Chapter 12 · The Core Mega-Project"),
        h1("PC Voice Agent (v5.13.0)"),
        pull("The hardest projects are the ones that force you to understand every layer under the hood."),
        h3("Built through real struggle"),
        p("PC Voice Agent is my core AI engineering mega-project. Unlike quick weekend demos, building a local-first Windows desktop AI Agent OS meant wrestling with real architectural constraints — voice pipelines, local model orchestration, Electron-to-Python IPC, state reliability, and safe OS-level execution across dozens of iterations."),
        callout("Every version up to v5.13.0 came from genuine trial, error, and deep learning — turning a voice experiment into a capable local desktop assistant.", "insight"),
      ]},
      { kind: "content", blocks: [
        h3("What it brings together"),
        p("Designed as a unified local-first desktop Agent OS, it combines natural voice interaction with a full chat interface, autonomous web research, and direct Windows task execution — proving that a solo builder can engineer complex, multi-layer AI systems from the ground up."),
        statrow([
          { label: "Current release", value: "v5.13.0" },
          { label: "Runtime stack",   value: "Electron + Py" },
          { label: "Execution model", value: "Local-First" },
        ]),
        chips(["Windows Agent OS", "Voice + Chat UI", "Local LLM", "Autonomous Research", "Electron", "Python"], "System architecture"),
      ]},
    ],
  },

  /* ── 13 ──────────────────────────────────────────────────────────── */
  {
    num: "13", title: "The Studio", color: "#F59E0B",
    readTime: 4,
    leaves: [
      { kind: "content", blocks: [
        eyebrow("Chapter 13 · The Commercial Leap"),
        h1("DoItWithAI.tools Studio"),
        pull("Content builds trust. Product turns that trust into a business."),
        h3("From hub to commercial SaaS"),
        p("With deep AI engineering now paired with years of SEO strategy, I returned to DoItWithAI.tools for a mega upgrade — transforming it from an informational AI SEO hub into a full commercial SaaS platform built for creators, marketers, and search-driven teams."),
        ulist([
          "100+ free browser-based SEO & content utilities designed for immediate daily utility.",
          "950+ curated, structured AI prompts across SEO, writing, and digital workflows.",
          "AI Content Writer & SEO Studio — a full-stack commercial backend with authentication, AI credit/token metering, and live billing.",
        ]),
      ]},
      { kind: "content", blocks: [
        h3("Shipping for real users"),
        p("Building the Studio forced every skill to converge: Next.js, TypeScript, Supabase, Cloudflare Workers, AI orchestration, payment infrastructure, and conversion-focused SEO. It is no longer just a theory of how content should rank — it is the engine that produces it."),
        statrow([
          { label: "Free SEO tools",   value: "100+" },
          { label: "Curated prompts",  value: "950+" },
          { label: "Commercial engine", value: "Live SaaS" },
        ]),
        linkcard("Explore DoItWithAI.tools", "https://doitwithai.tools", "100+ free SEO tools, 950+ prompts, and the AI Content Writer & SEO Studio"),
      ]},
    ],
  },

  /* ── 14 ──────────────────────────────────────────────────────────── */
  {
    num: "14", title: "The Vision", color: "#E3B341",
    readTime: 4,
    leaves: [
      { kind: "content", blocks: [
        eyebrow("Chapter 14 · The Vision"),
        h1("Scaling real systems with AI"),
        pull("Learn deeply from first principles. Build systems that compound."),
        h3("From Studio to ContentGrit"),
        p("The active focus right now is clear: promote and scale the DoItWithAI.tools Studio, onboard real users, and evolve the commercial engine into ContentGrit — a unified Content OS designed for teams who care about durable search visibility rather than disposable AI noise."),
        callout("Every product decision is still measured by the same discipline: build for longevity, own the architecture, and let real utility compound.", "insight"),
      ]},
      { kind: "content", blocks: [
        h3("The ecosystem today"),
        ulist([
          "DoItWithAI.tools → ContentGrit — the flagship commercial AI SEO SaaS, free tool suite, and Content Writer Studio.",
          "Applied AI Systems — PC Voice Agent (v5.13.0), Personal PC Control System, Bizoveya, and Voxfolio.",
          "sufianmustafa.com — the founder hub, public build lab, and home of the documented LIONXE™ blueprint.",
        ]),
        callout("SEO drives distribution. Engineering builds the product. AI systems expand what one builder can create. Together, they reinforce one another.", "insight"),
      ]},
      { kind: "content", blocks: [
        h3("Looking ahead"),
        p("The thesis is permanent, even as the stack evolves: keep learning deeply from first principles and shipping real systems with AI — across SaaS, autonomous desktop agents, and future hardware frontiers."),
        statrow([
          { label: "Chapters built", value: "14" },
          { label: "Free SEO tools", value: "100+" },
          { label: "Flagship agent", value: "v5.13.0" },
        ]),
        chips(["Founder & AI SEO Builder", "DoItWithAI.tools", "ContentGrit", "PC Voice Agent", "First-Principles Building"], "The active direction"),
        divider(),
        { type: "finalcta" },
      ]},
    ],
  },
];

/* ═══════════════════════════════════════════════════════════════════════
   GLOSSARY
   ═══════════════════════════════════════════════════════════════════════ */

export const GLOSSARY = [
  { term: "LIONXE™",           def: "A proprietary four-gate quality standard (Logic & Longevity, Internal Optimization, Non-Negotiable Integrity, Exceptional Execution) for evaluating whether a digital asset is built to survive. Pronounced lee-ohn-zay. Created by Sufian Mustafa. Trademark pending." },
  { term: "Deep Research",     def: "A multi-factor investigative process that diagnoses digital asset problems at the structural root rather than the symptomatic surface. Distinguishes cause from symptom in order to redesign the foundation rather than patch the output." },
  { term: "AI SEO",            def: "Search optimisation adapted for the AI-search era — designing content so it ranks in traditional engines and is cited by AI answer systems (ChatGPT, Perplexity, Gemini)." },
  { term: "GEO",               def: "Generative Engine Optimisation — optimising content to be surfaced and quoted inside AI-generated answers, not just traditional search results." },
  { term: "AEO",               def: "Answer Engine Optimisation — structuring content to directly satisfy answer-style queries and featured result placements." },
  { term: "E-E-A-T",           def: "Experience, Expertise, Authoritativeness, Trust — Google's quality evaluation signals, maximised through deep author authority and demonstrable expertise." },
  { term: "Pillar-Cluster",    def: "A content architecture where comprehensive pillar pages are supported by interlinked cluster articles to build topical authority across a subject domain." },
  { term: "Schema Markup",     def: "Structured data (JSON-LD) that helps search engines and AI systems understand content context, enabling rich results and citation eligibility." },
  { term: "Next.js",           def: "A React framework optimised for performance and SEO — the technical foundation of the entire sufianmustafa.com ecosystem." },
  { term: "Sanity CMS",        def: "A headless content management platform paired with Next.js to manage structured content at scale without content-architecture entropy." },
  { term: "Prompt Architecture", def: "The disciplined design of reusable, layered prompt systems that produce consistent, humanised AI output across an entire workflow. A system design discipline, not a reactive skill — most people prompt; prompt architects build infrastructure." },
  { term: "Crawl Budget",      def: "The number of pages a search engine will crawl on a site within a given period. Wasted on low-value pages, it prevents high-value content from being discovered and indexed." },
  { term: "PC Voice Agent",    def: "Sufian's core local-first Windows Electron + Python desktop AI Agent OS (v5.13.0) combining voice control, a full chat UI, local LLM routing, autonomous research, and OS execution." },
  { term: "ContentGrit",       def: "The planned next-stage evolution of DoItWithAI.tools Studio into a unified Content OS engineered for durable, high-trust search visibility." },
];
