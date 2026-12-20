import { WEBSITE_PLANS, formatAed } from "../../site";
import { s, type Article } from "../types";

/** Plan lines for the cost guide, read from the live plan data so prices never drift. */
const planLines = WEBSITE_PLANS.map(
  (p) => `${p.name} (${p.kind.toLowerCase()}): ${p.from ? "from " : ""}AED ${formatAed(p.price)}, one-time.`,
);
const cheapest = formatAed(Math.min(...WEBSITE_PLANS.map((p) => p.price)));

export const websiteDesignDevelopment: Article[] = [
  {
    slug: "website-design-cost-in-dubai",
    category: "website-design-development",
    title: "Website Design Cost in Dubai (2026): Real Prices and What Changes Them",
    description:
      "How much a website costs in Dubai and the UAE in 2026: A1 Rank's fixed prices from AED " + cheapest + ", what pushes a quote up, hidden costs to ask about and how to compare agencies.",
    image: "/images/works/rogersdenim.jpg",
    imageAlt: "Rogers Denim website designed and built by A1 Rank",
    date: "2026-12-09",
    intro:
      "Ask five Dubai agencies what a website costs and you will hear five very different numbers. This guide explains where the money goes, shows our own fixed prices in full and gives you a checklist for comparing quotes, so you can budget with confidence.",
    sections: [
      s(
        "The short answer",
        [
          "A website in Dubai can cost from under a thousand dirhams to well over fifty thousand. The spread is real, because a one-page site for a new business and a custom online store with thousands of products are very different projects.",
          "Published 2026 guides from other Dubai agencies quote around AED 3,500 and up for a basic website, and much higher figures for custom builds and online stores. We publish fixed one-time prices instead, so you know the cost before the first call:",
        ],
        planLines,
      ),
      s(
        "What makes a website cost more",
        ["Most of the price difference between quotes comes from a handful of decisions. Knowing them helps you ask for exactly what you need and nothing more."],
        [
          "Number of pages: every page needs layout, content and testing. A landing page and a 20-page site are different jobs.",
          "Custom design or template: a design built around your brand takes longer than a ready-made theme with your logo on top.",
          "Languages: a proper Arabic version with right-to-left layout is real work, not a plugin toggle.",
          "Online selling: products, payment gateway, delivery zones and 5% UAE VAT add setup time.",
          "Animations and interactive sections: premium motion looks great but has to be built carefully so the site stays fast.",
          "Integrations: booking systems, CRMs, accounting or courier software are usually quoted separately.",
          "Content: if the agency writes your text or shoots your photos, expect that to be part of the price.",
        ],
      ),
      s(
        "One-time cost versus yearly costs",
        [
          "The design and build is a one-time cost. After launch there are smaller running costs that are often billed separately, so ask about them before you sign.",
        ],
        [
          "Domain name renewal, billed every year.",
          "Hosting, billed monthly or yearly depending on the provider.",
          "Paid plugins, themes or app subscriptions, if the site uses any.",
          "Payment gateway fees on each online sale.",
          "Maintenance and updates after the free support period ends.",
        ],
      ),
      s(
        "Hidden costs to ask about before you sign",
        ["A low headline price can grow quickly. These are the questions that prevent surprises:"],
        [
          "How many rounds of design changes are included?",
          "Is SEO setup included: titles, descriptions, schema, sitemap and Search Console?",
          "Is the Arabic version included or extra?",
          "Who owns the website, the domain and the content after launch?",
          "How long is free support, and what does it cover?",
          "Is the quote inclusive of 5% VAT?",
        ],
      ),
      s(
        "How to compare website quotes in Dubai",
        [
          "Put every quote side by side and check the same things: number of pages, custom design or template, languages, SEO setup, speed target, support period and delivery time. Then open two or three websites each agency has built on your phone. Slow, broken or dated examples tell you more than any sales call.",
          "Run your shortlisted agencies' own websites through our [free website audit](/website-audit). An agency that cannot make its own site fast and well optimised will struggle to do it for yours.",
        ],
      ),
      s(
        "Which A1 Rank plan fits your business",
        ["Use this as a starting point. If none fits, we build a custom plan around your needs."],
        [
          "New business, one service or a campaign: Launch.",
          "Established company that needs service pages, gallery and a blog: Business.",
          "Many services or several emirates to rank for on Google: SEO Pro.",
          "A brand that wants a fully custom, animated website: Signature.",
          "Selling products online: Store Starter, Store Professional or Store Elite, depending on catalogue size and features.",
          "All plans and inclusions are on the [website plans page](/website-plans). If budget is the main concern, see [affordable website design in Dubai](/affordable-website-design-dubai).",
        ],
      ),
    ],
    faqs: [
      { q: "How much does a basic website cost in Dubai?", a: `With A1 Rank a one-page Launch website costs AED ${cheapest}, one-time, with mobile-first design, WhatsApp and enquiry buttons and SEO setup. Other agencies' published guides start at around AED 3,500 for a basic website.` },
      { q: "How much does an ecommerce website cost in the UAE?", a: "Our online store plans run from AED 2,499 for Store Starter to AED 8,999 for Store Elite, a custom multi-feature store for electronics or large catalogues. Special integrations are quoted once we understand your needs." },
      { q: "Why are some Dubai website quotes so expensive?", a: "Large agencies include discovery workshops, custom illustration, copywriting, photography, complex integrations and big team overheads. If you do not need those, a fixed-price plan is usually the better value." },
      { q: "Are domain and hosting included in the price?", a: "Domain and hosting are yearly running costs and are usually billed separately. Ask any agency to list them in writing before you start." },
      { q: "How long does it take to build a website in Dubai?", a: "A one-page Launch site is delivered in 5 days. Larger sites depend on the number of pages and how quickly content and feedback are ready." },
    ],
    takeaway: "Compare quotes on pages, custom design, languages, SEO, support and ownership, not on the headline price alone. Fixed published prices remove the guesswork.",
    next: { label: "See website plans and prices", href: "/website-plans" },
  },
  {
    slug: "what-makes-a-website-convert-visitors-into-enquiries",
    category: "website-design-development",
    title: "What Makes a Website Convert Visitors Into Enquiries?",
    description: "Seven things high-converting business websites have in common, and how to check your own site against them.",
    image: "/images/stock/code-laptop.jpg",
    imageAlt: "Laptop on a desk showing website code",
    date: "2026-11-16",
    intro:
      "A website can look beautiful and still bring in nothing. Conversion comes from clarity: a visitor understands what you offer, believes you and knows what to do next.",
    sections: [
      s("Say what you do in the first screen", [
        "Within a few seconds a visitor should know what you sell, who it is for and where you operate. A clear headline such as 'Family dental clinic in Jumeirah' does more than a clever slogan.",
      ]),
      s("Give one main action", [
        "Decide the single action you want, such as a booking, a call or a quote request, and repeat it through the page. Too many competing buttons lead to no click at all.",
      ]),
      s("Show proof", ["Visitors look for reasons to trust you. Add what you genuinely have:"], [
        "Reviews with names and, where possible, a link to the source.",
        "Photos of real work, premises and people.",
        "Client logos, certificates and licences.",
        "Clear numbers, only if you can back them up.",
      ]),
      s("Make contact effortless", [
        "Put a WhatsApp button and a tap-to-call number where thumbs can reach them on mobile. Keep forms short. Every extra field loses some people, so ask only for what you need to reply.",
      ]),
      s("Be fast and mobile first", [
        "Most visitors arrive on a phone, often on mobile data. A slow page loses them before they read a word. You can check your own site with our [free website audit](/website-audit) and read more about [Core Web Vitals](/blog/website-speed-and-core-web-vitals-explained).",
      ]),
      s("Answer questions before they are asked", [
        "Price ranges, service areas, process and timelines are the things people want to know. A short FAQ on each page removes doubt and reduces repetitive enquiries.",
      ]),
      s("A simple way to find what is stopping enquiries", [
        "Open your website on your own phone and try to do what a customer wants to do: find your price range, find your location and contact you. Count the taps and the seconds. Every hesitation you feel is one a real visitor feels too, only they will not tell you, they will simply leave.",
        "Then look at your numbers. In Google Analytics, check which pages visitors leave from most and how many people tap your WhatsApp or call button. A page with many visitors and no taps usually has a message problem, a trust problem or a speed problem, and the first screen is the best place to start.",
      ]),
      s("Fix in this order", [
        "Work from the top of the page down. First the headline and the main button, then proof, then contact options, then speed. Changing everything at once makes it impossible to know what helped.",
        "Keep a short log of each change and the date. After two to four weeks, compare enquiries before and after. Small, steady improvements beat a full redesign when the foundations are sound, and our [redesign checklist](/blog/signs-your-website-needs-a-redesign) shows when a bigger change is justified.",
      ]),
    ],
    updated: "2026-12-11",
    faqs: [
      { q: "What is a good conversion rate for a business website?", a: "It varies widely by industry, traffic source and offer, so compare your site with its own past results rather than a general benchmark. Track enquiries per month and improve one thing at a time." },
      { q: "Should I use a contact form or WhatsApp?", a: "Use both. In the UAE many people prefer a quick WhatsApp message, while others want to send details by form. Offer both where visitors decide, and keep the form short." },
      { q: "How quickly can I improve conversions?", a: "Small changes such as a clearer headline, a visible WhatsApp button and real reviews can be made in days. Measure for a few weeks before and after so you know what worked." },
    ],
    takeaway: "Clear message, one action, real proof, easy contact and speed. Fix those five before you spend more on traffic.",
    next: { label: "Run a free website audit", href: "/website-audit" },
  },
  {
    slug: "website-speed-and-core-web-vitals-explained",
    category: "website-design-development",
    title: "Website Speed and Core Web Vitals Explained in Plain English",
    description: "What LCP, INP and CLS mean, the scores Google considers good and the usual causes of a slow website.",
    image: "/images/stock/dashboard-dark.jpg",
    imageAlt: "Performance metrics on a dark dashboard",
    date: "2026-11-02",
    intro:
      "Core Web Vitals are three measurements Google uses to describe how a page feels to a real visitor: how fast it appears, how quickly it responds and how stable it is while loading.",
    sections: [
      s("The three measurements", [], [
        "Largest Contentful Paint (LCP): how long the main content takes to appear. Good is 2.5 seconds or less.",
        "Interaction to Next Paint (INP): how quickly the page reacts when someone taps or clicks. Good is 200 milliseconds or less.",
        "Cumulative Layout Shift (CLS): how much the layout jumps around while loading. Good is 0.1 or less.",
      ]),
      s("Why they matter", [
        "People leave slow pages, especially on mobile. Page experience is also one of the signals Google takes into account for ranking. Speed will not rescue weak content, but between two similar pages the faster one has the advantage.",
      ]),
      s("Common causes of a slow site", [], [
        "Large images uploaded straight from a camera or phone.",
        "Too many plugins, trackers and chat widgets loading at once.",
        "Heavy themes and page builders that ship code you do not use.",
        "Cheap or distant hosting with slow server response.",
        "Web fonts and videos that block the first view.",
      ]),
      s("Fixes that usually help most", [
        "Compress and resize images and serve modern formats such as WebP or AVIF. Lazy-load anything below the first screen. Remove scripts you no longer use. Set width and height on images so the layout does not shift. Use caching and a content delivery network.",
      ]),
      s("How to check your site", [
        "Google PageSpeed Insights reports both lab tests and, where available, data from real visitors. Our [free website audit](/website-audit) uses the same source and explains the results. If the fixes are beyond your current setup, a [rebuild](/services#website-design-development) is sometimes the faster route.",
      ]),
      s("Lab data and real-visitor data are different", [
        "Lab data comes from a test run on a simulated phone and connection. It is useful for finding problems and comparing before and after, but it varies from run to run, so a single score is not a verdict.",
        "Real-visitor data, sometimes called field data, shows how your page behaved for actual visitors over recent weeks. Google uses this type when it assesses page experience, and it only appears once a page has enough traffic. For a new or small site, rely on repeated lab tests and look at the trend.",
      ]),
      s("A practical order of work", [
        "Start with the largest image or heading at the top of the page, because that is usually what LCP measures. Compress and resize it, and make sure it loads without waiting for scripts. Then remove third-party scripts you do not need, then fix layout shifts by reserving space for images and banners.",
        "Re-test after each change on a phone-sized profile. Stop when the three measurements are in the good range and the site feels quick on a real phone, rather than chasing a perfect score. Speed also supports your [SEO](/seo-company-dubai), because faster pages are easier for visitors to use and for search engines to crawl.",
      ]),
    ],
    updated: "2026-12-11",
    faqs: [
      { q: "How do I check my website's Core Web Vitals?", a: "Run the page through Google PageSpeed Insights or our free website audit at a1rank.com/website-audit. Search Console also shows Core Web Vitals for your real visitors once you have enough traffic." },
      { q: "Does website speed affect Google rankings?", a: "Page experience, including Core Web Vitals, is one of the signals Google uses. Content and relevance matter more, but between similar pages the faster one has an edge, and visitors stay longer on fast pages." },
      { q: "What is the quickest way to speed up a slow website?", a: "Compress and resize images, remove plugins and scripts you do not need, and use good hosting with caching. Those three steps fix most slow sites." },
    ],
    takeaway: "Aim for LCP under 2.5 seconds, INP under 200 milliseconds and CLS under 0.1. Images and unused scripts are the first places to look.",
    next: { label: "Check your site speed", href: "/website-audit" },
  },
  {
    slug: "wordpress-or-nextjs-which-is-right-for-your-website",
    category: "website-design-development",
    title: "WordPress or Next.js: Which Is Right for Your Business Website?",
    description: "An honest comparison of the two most common ways we build websites, and how to choose between them.",
    image: "/images/stock/team-meeting.jpg",
    imageAlt: "Team reviewing website options in a meeting",
    date: "2026-10-19",
    intro:
      "Clients often ask which technology is best. There is no single answer. The right choice depends on who will update the site, how much it needs to do and how important speed is to you.",
    sections: [
      s("WordPress in short", [
        "WordPress is a content management system with a visual editor and a huge library of themes and plugins. Your team can add pages and blog posts without a developer, and WooCommerce adds a full online store.",
        "The trade-offs are maintenance and speed. Plugins need regular updates, and a site loaded with them can become slow or insecure if it is neglected.",
      ]),
      s("Next.js in short", [
        "Next.js is a framework for building custom websites with React. Pages are generated ahead of time, so they load very quickly and score well on Core Web Vitals. The design is not limited by a theme.",
        "The trade-off is that changes to layout need a developer, unless the site is connected to a content system for the parts you want to edit yourself.",
      ]),
      s("How to choose", [], [
        "Choose WordPress if your team wants to edit everything, you need a store quickly or the budget is tight.",
        "Choose Next.js if speed, a distinctive design and long-term performance matter most.",
        "Consider a headless setup, with WordPress for content and Next.js for the front end, if you want both.",
      ]),
      s("What matters more than the platform", [
        "Clear content, good photography, fast hosting and regular updates decide whether a site performs. A well-built WordPress site beats a careless custom build, and the reverse is also true.",
        "We build on both and recommend based on your goals. See our [website design and development](/services#website-design-development) service.",
      ]),
      s("Costs and ownership to think about", [
        "WordPress sites usually cost less to build, but they carry running costs: hosting, premium plugins, updates and security. Neglected updates are the most common reason WordPress sites get hacked or slow down. Budget for maintenance, not just the build.",
        "A custom Next.js site costs more to design and develop, but it has fewer moving parts to maintain and no plugin updates to keep up with. Changes to layout or new features are developer work, so plan how often you expect to make them. In both cases, make sure you own the domain, the hosting account and the code or content.",
      ]),
      s("Questions to ask before you decide", [], [
        "Who will update the website each month, and how technical are they?",
        "Do I need an online store now, or only later?",
        "How important are speed and Google rankings to my business?",
        "Do I need Arabic and English versions, and who will translate and maintain them?",
        "What is my budget for the build and for yearly running costs?",
      ]),
    ],
    updated: "2026-12-11",
    faqs: [
      { q: "Is WordPress good for SEO?", a: "Yes, when it is built well. Speed, clean structure and correct SEO settings matter more than the platform. A slow, plugin-heavy WordPress site will struggle; a lean one can rank very well." },
      { q: "Is Next.js harder to update than WordPress?", a: "Content editing depends on how the site is set up. With a content system connected, your team can edit text and images easily. Without one, changes go through the developer." },
      { q: "Which platform does A1 Rank use?", a: "Both. We choose the platform per project based on your goals, budget and who will update the site." },
    ],
    takeaway: "Pick WordPress for easy editing and Next.js for speed and custom design. The quality of the build matters more than the name of the platform.",
    next: { label: "Discuss your website", href: "/contact" },
  },
  {
    slug: "landing-page-checklist-for-ad-campaigns",
    category: "website-design-development",
    title: "A Landing Page Checklist for Ad Campaigns",
    description: "Sending ad traffic to your homepage wastes budget. Use this checklist to build a landing page that turns clicks into leads.",
    image: "/images/stock/dashboard-laptop.jpg",
    imageAlt: "Laptop with campaign results on screen",
    date: "2026-10-02",
    intro:
      "An ad makes a specific promise. The page behind it should continue that exact conversation. A homepage talks about everything, which is why dedicated landing pages usually convert better.",
    sections: [
      s("Message match", [
        "The headline on the page should repeat the offer in the ad, in the same words. If the ad says 'Free site visit for villa renovations', the page should open with that and nothing else.",
      ]),
      s("The checklist", [], [
        "One offer and one call to action, repeated.",
        "A headline that matches the ad.",
        "A short explanation of what the customer gets.",
        "Three to five benefits in plain language.",
        "Proof: reviews, photos or client logos.",
        "A short form or WhatsApp button visible without scrolling.",
        "No main navigation menu to wander off into.",
        "A fast load time on mobile.",
        "Conversion tracking tested before launch.",
        "A thank-you page or message that confirms the next step.",
      ]),
      s("Keep the form short", [
        "Name, phone or email and one qualifying question are usually enough. You can ask the rest when you call back. Tell people what happens after they submit and how soon they will hear from you.",
      ]),
      s("Test one thing at a time", [
        "Once the page is live, test the headline first, then the offer, then the form. Change one element at a time so you know what made the difference.",
        "We review or build the landing page when we manage [Meta and Google Ads](/services#meta-google-ads), because the page decides what each click is worth.",
      ]),
      s("What to track on a landing page", [
        "Decide in advance what counts as a conversion: a form sent, a WhatsApp tap, a phone call or a booking. Set up each one in your ad platform and in Google Analytics, then test every one yourself before you spend any budget. An untested tracking setup is one of the most common reasons campaigns cannot be judged.",
        "Look at conversion rate and cost per lead together. A page that converts well but costs too much per lead may have an audience problem. A page that converts badly even with a good audience usually has a message or trust problem.",
      ]),
      s("Common mistakes to avoid", [], [
        "Sending every ad to the homepage.",
        "Promising one thing in the ad and something different on the page.",
        "Slow pages on mobile, where most clicks arrive.",
        "A long form for a first enquiry.",
        "Launching without a thank-you message or a quick reply plan.",
      ]),
    ],
    updated: "2026-12-11",
    faqs: [
      { q: "Should I send ad traffic to my homepage or a landing page?", a: "A focused landing page usually works better, because it matches the ad's message and has one clear action. A homepage tries to serve everyone." },
      { q: "How many landing pages do I need?", a: "One per offer or audience is a good rule. If you advertise two different services, give each its own page and message." },
      { q: "How do I know if my landing page works?", a: "Track the conversions that matter, such as WhatsApp clicks, calls and form sends, in Google Analytics or your ad platform, and compare versions over a few weeks." },
    ],
    takeaway: "Match the page to the ad, remove distractions and make one action obvious. Then test and improve.",
    next: { label: "Get campaigns that convert", href: "/services#meta-google-ads" },
  },
  {
    slug: "signs-your-website-needs-a-redesign",
    category: "website-design-development",
    title: "Seven Signs Your Website Needs a Redesign (and How to Do It Safely)",
    description: "How to tell whether your website is holding the business back, and the steps that protect your rankings during a rebuild.",
    image: "/images/stock/brand-swatches.jpg",
    imageAlt: "Colour swatches and design sketches",
    date: "2026-09-08",
    intro:
      "Websites age. Phones change, your services change and customer expectations move on. A redesign is worth it when the site is costing you enquiries, not simply because you are tired of the look.",
    sections: [
      s("Seven signs", [], [
        "It is awkward to use on a phone.",
        "It loads slowly.",
        "Traffic arrives but enquiries do not.",
        "The content no longer describes what you sell.",
        "You cannot update it without calling someone.",
        "It looks dated next to competitors.",
        "It still carries template text, stock reviews or broken links.",
      ]),
      s("Start with goals, not colours", [
        "Write down what the new site must achieve: more bookings, better leads, fewer support calls. Those goals decide the structure, and the design follows from the structure.",
      ]),
      s("Protect your search rankings", ["A redesign can lose traffic if the old pages simply disappear. Before launch:"], [
        "List every existing URL and its traffic.",
        "Keep the same addresses where you can.",
        "Redirect each changed address to its new page.",
        "Carry over titles, descriptions and content that already rank.",
        "Submit the new sitemap in Google Search Console.",
      ]),
      s("Launch, then keep improving", [
        "Check forms, tracking, speed and mobile layouts on launch day. Watch Search Console for errors in the following weeks. Treat the launch as the starting point for testing and improvement.",
        "To see where your current site stands, run a [free audit](/website-audit) or read [what makes a website convert](/blog/what-makes-a-website-convert-visitors-into-enquiries).",
      ]),
      s("Redesign or fix the current site?", [
        "Not every problem needs a full redesign. If the structure and content still work, a speed clean-up, new photography, clearer headlines and a better contact section can improve results at a fraction of the cost. A redesign makes sense when the site is hard to edit, cannot work well on mobile, or no longer reflects the business.",
        "A useful test: list the three biggest problems with the current site. If each one can be fixed on the existing site, fix them first and measure. If they are all caused by the way the site is built, a rebuild is likely the cheaper choice over time.",
      ]),
      s("What to prepare before a redesign starts", [], [
        "A list of the pages that bring the most visitors and enquiries.",
        "Your logo, brand colours and original photos.",
        "Access to your domain, hosting and Google accounts.",
        "Three websites you like and what you like about each.",
        "A budget and a date by which you want to launch.",
      ]),
    ],
    updated: "2026-12-11",
    faqs: [
      { q: "Will a redesign hurt my Google rankings?", a: "It can if old pages disappear. Keep the content that ranks, and redirect every old URL to its new address. Done that way, a redesign usually helps." },
      { q: "How long does a website redesign take?", a: "It depends on the number of pages and how quickly content is ready. A small business site can be redesigned in a few weeks." },
      { q: "Should I redesign or start from scratch?", a: "If the content and structure still work, a redesign on the same domain is usually enough. If the business has changed a lot, plan a new structure but still redirect the old pages." },
    ],
    takeaway: "Redesign when the site is losing you business, plan it around goals and redirect every old address so your rankings survive.",
    next: { label: "Plan your redesign", href: "/services#website-design-development" },
  },
  {
    slug: "shopify-or-custom-website-for-uae-store",
    category: "website-design-development",
    title: "Shopify or a Custom Store: Which Is Right for Your UAE Business?",
    description: "How to choose between a hosted platform like Shopify and a custom-built online store, with the questions that decide it.",
    image: "/images/stock/dashboard-laptop.jpg",
    imageAlt: "Laptop showing an online store dashboard",
    date: "2026-12-20",
    intro:
      "Both Shopify and a custom-built store can sell well. The better choice depends on how many products you have, how unusual your needs are and how much control you want over costs and features. Here is a plain way to decide.",
    sections: [
      s("What Shopify does well", [
        "Shopify is a hosted platform: the store software, hosting and security are looked after for a monthly fee. It is quick to launch, has a large library of apps, and your team can manage products and orders without a developer. For many small and medium shops with a standard catalogue, that is the fastest route to selling.",
      ]),
      s("Where a custom store makes sense", [
        "A custom-built store suits businesses with unusual requirements: complex pricing, special product options, integration with an in-house system, or a very large catalogue. You control every feature and are not tied to a platform's rules or monthly app fees, but it takes longer to build and needs someone to maintain it.",
      ]),
      s("Questions that decide it", [
      ], [
        "How many products do you sell now, and how many in a year?",
        "Do you need anything beyond a standard checkout, such as quote requests or special product options?",
        "Who will manage products and orders every day?",
        "Do you need Arabic and English versions?",
        "Which UAE payment methods and delivery partners must connect?",
      ]),
      s("Think about total cost", [
        "Compare more than the build price. A hosted platform has monthly fees, transaction costs and paid apps. A custom store has a higher build cost and a maintenance cost. Add them up over two or three years and compare with your expected sales. Check each platform's current pricing yourself, as it changes.",
      ]),
      s("Do not forget search and speed", [
        "Either route can be fast and search-friendly if it is built carefully. Heavy themes and many apps can slow a hosted store, and a poorly built custom store can be slower still. Ask to see real stores on a phone before you decide. Our [store plans](/website-plans) and [Shopify development](/shopify-developer-dubai) page explain how we build both.",
      ]),
    ],
    faqs: [
      { q: "Is Shopify good for a business in the UAE?", a: "Yes, for many businesses. It is quick to launch and easy to manage, and it can be set up in English and Arabic. Check that your payment and delivery needs are supported before you commit." },
      { q: "Is a custom online store more expensive?", a: "The build usually costs more, but you may avoid some monthly fees. Compare the total cost over a few years, not just the first invoice." },
      { q: "Can I move from Shopify to a custom store later?", a: "Yes. Products, customers and orders can usually be exported and imported, though the move needs planning to protect your search rankings." },
    ],
    takeaway: "Choose a hosted platform for speed and simplicity with a standard catalogue, and a custom build when your needs are unusual. Compare the total cost over a few years.",
    next: { label: "See our store plans", href: "/website-plans" },
  },
  {
    slug: "how-long-does-it-take-to-build-a-website",
    category: "website-design-development",
    title: "How Long Does It Take to Build a Website in the UAE?",
    description: "Typical timelines for landing pages, business websites and online stores, and what usually causes delays.",
    image: "/images/stock/team-desk.jpg",
    imageAlt: "Team planning a website project at a desk",
    date: "2026-12-20",
    intro:
      "The honest answer is that it depends on the size of the site and how quickly content and feedback arrive. A one-page site can be live in days; a store with many products takes weeks. Here is what drives the timeline.",
    sections: [
      s("Rough timelines by type of site", [
        "These are general ranges, not promises, since each project differs. A single landing page can often be built in about a week or less. A business website with several pages usually takes a few weeks. An online store or custom system takes longer, depending on the number of products and features. Our Launch plan, for example, is planned for delivery in about five working days once we have your content.",
      ]),
      s("What takes the time", [
      ], [
        "Agreeing the design direction.",
        "Collecting text, photos and logos from you.",
        "Building and connecting forms, tracking and payments.",
        "Rounds of feedback and changes.",
        "Testing on real phones and browsers.",
      ]),
      s("The biggest cause of delay", [
        "Content. Websites wait most often for text, photos and approvals, not for development. If you prepare your logo, service descriptions, prices and photos before the project starts, the build moves much faster.",
      ]),
      s("How to speed things up", [
        "Name one person who can approve decisions. Send content in one go, in an organised folder. Give feedback in a single list per round instead of piece by piece. Decide early whether you need Arabic as well as English, because translation adds time.",
      ]),
      s("After launch", [
        "The site goes live, but the work continues: connect Google Search Console, set up your Google Business Profile and track enquiries. See our [launch checklist](/blog/website-launch-checklist-for-uae-business) for the full list.",
      ]),
    ],
    faqs: [
      { q: "How long does a simple business website take?", a: "A simple site with a few pages is usually completed in a few weeks, depending on how quickly you provide content and feedback." },
      { q: "Can a website be built in a week?", a: "A one-page site often can, if the content is ready and decisions are quick. Larger sites need more time." },
      { q: "Why do website projects get delayed?", a: "Most delays come from waiting for content, photos or approvals, rather than from the development itself." },
    ],
    takeaway: "Plan for days for a landing page, weeks for a business site and longer for stores. Prepare your content early to avoid the most common delay.",
    next: { label: "See website plans", href: "/website-plans" },
  },
  {
    slug: "website-launch-checklist-for-uae-business",
    category: "website-design-development",
    title: "Website Launch Checklist for a UAE Business",
    description: "Everything to check before and right after your new website goes live, from forms and speed to Google setup.",
    image: "/images/stock/strategy-desk.jpg",
    imageAlt: "Checklist and notes on a desk before a website launch",
    date: "2026-12-20",
    intro:
      "A website is not finished when it looks good. Before you announce it, check the details that affect enquiries and search. Use this list on launch day.",
    sections: [
      s("Content and details", [
      ], [
        "Business name, phone, WhatsApp and email are correct everywhere.",
        "Prices, services and opening hours are current.",
        "Every page has a clear heading and a next step.",
        "Images are your own, sized for the web and described in alt text.",
        "Privacy policy and terms pages are present.",
      ]),
      s("Forms and tracking", [
      ], [
        "Send a test enquiry through every form and confirm it arrives.",
        "Tap the WhatsApp and call buttons on a real phone.",
        "Set up analytics and track form submissions and button taps.",
        "Check that thank-you messages appear.",
      ]),
      s("Speed and mobile", [
        "Open the site on a phone using mobile data, not just on your office wifi. Run it through [PageSpeed Insights](/website-audit) and fix the biggest problems. Check that text is readable and buttons are easy to tap.",
      ]),
      s("Search setup", [
      ], [
        "A title and description on every main page.",
        "A sitemap submitted to Google Search Console.",
        "Your Google Business Profile verified and linked to the site.",
        "Old page addresses redirected if you replaced an earlier site.",
        "No leftover setting that blocks search engines.",
      ]),
      s("After launch", [
        "Check Search Console after a week for errors. Ask for your first reviews. Share the site on your social profiles and update links everywhere. Review your enquiries after a month and fix the page that loses most visitors.",
      ]),
    ],
    faqs: [
      { q: "What should I check before launching a website?", a: "Contact details, forms, mobile speed, search settings and your Google Business Profile. Test every form and button on a real phone." },
      { q: "How do I make sure Google can find my new site?", a: "Submit the sitemap in Google Search Console, make sure nothing blocks search engines, and link the site from your Google Business Profile and social profiles." },
      { q: "Should I redirect my old website pages?", a: "Yes, if page addresses change. Redirects send visitors and search engines to the new pages instead of error pages." },
    ],
    takeaway: "Test every form and button on a real phone, check speed and search settings, then set up Search Console and your Google profile on launch day.",
    next: { label: "Audit your website for free", href: "/website-audit" },
  },
];
