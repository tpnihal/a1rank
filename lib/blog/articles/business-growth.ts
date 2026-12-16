import { s, type Article } from "../types";

export const businessGrowth: Article[] = [
  {
    slug: "build-a-lead-generation-system-not-a-campaign",
    category: "business-growth",
    title: "Build a Lead Generation System, Not Just a Campaign",
    description: "Campaigns end. Systems keep working. The five parts of a lead generation system that brings enquiries every month.",
    image: "/images/stock/team-meeting.jpg",
    imageAlt: "Team planning together in a meeting",
    date: "2026-11-10",
    intro:
      "Many businesses run a campaign, enjoy a busy fortnight and then go quiet until the next one. A system is different. It attracts, captures and follows up leads continuously, whether or not a promotion is running.",
    sections: [
      s("The five parts", [], [
        "Traffic: steady sources of visitors, such as search, social and ads.",
        "Offer: a clear reason to get in touch now.",
        "Capture: a page, form or WhatsApp button that collects the lead.",
        "Follow-up: fast replies and reminders until there is a clear yes or no.",
        "Measurement: knowing which source produced which customer.",
      ]),
      s("Create an offer worth responding to", [
        "'Contact us' is not an offer. A free site visit, a sample, a price guide, an audit or a limited package gives people a reason to act. Our own example is the [free website audit](/website-audit).",
      ]),
      s("Capture every enquiry in one place", [
        "Leads arrive from forms, calls, Instagram and WhatsApp. If they live in different inboxes, some will be lost. Send them all into one sheet or CRM with the source recorded.",
      ]),
      s("Follow up more than once", [
        "Most businesses reply once and stop. A lot of sales happen after the second or third contact. A simple sequence over a week, some of it automated, recovers leads that would otherwise drift away. See [why response time wins](/blog/speed-to-lead-why-response-time-wins).",
      ]),
      s("Improve one part each month", [
        "Find the weakest stage and work on that alone. If traffic is healthy but few people enquire, improve the offer or the page. If enquiries are healthy but sales are low, look at follow-up. Our [analytics and lead generation](/services#analytics-reporting-lead-generation) service is built around this routine.",
      ]),
      s("A simple tracking sheet", [
        "Create one sheet with a row per enquiry: date, source, name, what they asked for, first reply time, status and outcome. It takes a minute per lead and shows you which source brings real customers, not just messages. Review it weekly.",
      ]),
      s("Where businesses usually leak leads", [], [
        "Enquiries sitting in several inboxes and chats with nobody owning them.",
        "Slow or no reply outside office hours.",
        "No follow-up after the first message.",
        "No record of where each lead came from.",
      ]),
    ],
    updated: "2026-12-16",
    faqs: [
      { q: "What is a lead generation system?", a: "A repeatable routine that brings in interested people, captures their details in one place, follows up with them and measures the results." },
      { q: "How is a system different from a campaign?", a: "A campaign has an end date. A system keeps running and improves each month, so results do not stop when a budget does." },
      { q: "How many times should I follow up with a lead?", a: "More than once. Many people reply on the second or third message, so plan a short, polite sequence over a few days." },
    ],
    takeaway: "Connect traffic, offer, capture, follow-up and measurement into one routine, then improve the weakest part every month.",
    next: { label: "Build your lead system", href: "/services#analytics-reporting-lead-generation" },
  },
  {
    slug: "speed-to-lead-why-response-time-wins",
    category: "business-growth",
    title: "Speed to Lead: Why Response Time Wins Customers",
    description: "The business that replies first often wins the customer. How to measure your response time and bring it down.",
    image: "/images/stock/team-highfive.jpg",
    imageAlt: "Team members celebrating a win",
    date: "2026-10-26",
    intro:
      "When someone sends an enquiry, they are usually contacting two or three businesses at the same moment. Interest is at its highest in the first few minutes and falls quickly after that.",
    sections: [
      s("Why minutes matter", [
        "A quick reply reaches the customer while they are still thinking about the problem and still holding their phone. Wait until tomorrow and they have often spoken to someone else, or lost the urgency altogether.",
      ]),
      s("Measure where you are now", [
        "For one week, note the time each enquiry arrived and the time of the first real reply. Include evenings and weekends. Most owners are surprised by the result, particularly for messages that arrive outside office hours.",
      ]),
      s("Five ways to respond faster", [], [
        "Send all enquiries to one shared inbox or group with instant notifications.",
        "Name one person responsible for first replies on each shift.",
        "Prepare saved replies for the most common questions.",
        "Add an instant automated acknowledgement that says when a person will reply.",
        "Use an AI agent to answer and qualify out of hours.",
      ]),
      s("Fast and helpful, not just fast", [
        "A quick 'we will get back to you' helps, but a quick useful answer helps more. Answer the question, then ask one of your own to keep the conversation moving toward a booking or quote.",
      ]),
      s("Keep following up", [
        "If the customer goes quiet, send a short message the next day and another a few days later. Stay polite and make it easy to say no. [AI agents](/blog/ai-chatbots-for-whatsapp-lead-response) can handle this without anyone needing to remember.",
      ]),
      s("Set a standard", [
        "Agree an internal target for first reply, such as a few minutes in working hours and first thing in the morning outside them. Write it down, and tell the team. A target you can actually meet is better than an ambitious one that is ignored.",
      ]),
      s("Out-of-hours enquiries", [
        "Many enquiries arrive in the evening. An automatic acknowledgement that says when you will reply, with a couple of useful details, keeps the person engaged until morning. Make sure someone really does reply at the time you promised.",
      ]),
    ],
    updated: "2026-12-16",
    faqs: [
      { q: "What is speed to lead?", a: "How quickly a business responds after someone sends an enquiry. Faster, helpful replies usually win more customers." },
      { q: "How fast should I reply to a WhatsApp enquiry?", a: "As fast as you can, ideally within minutes during working hours. Set a target your team can keep." },
      { q: "Does an automatic reply count?", a: "It helps as an acknowledgement, but it does not replace a helpful human answer. Use it to bridge the gap, not to avoid replying." },
    ],
    takeaway: "Measure your first-reply time, give someone clear ownership and automate the acknowledgement. Being first is often the whole advantage.",
    next: { label: "Reply to every lead instantly", href: "/services#ai-agents-automation" },
  },
  {
    slug: "pricing-your-services-packages-and-retainers",
    category: "business-growth",
    title: "Pricing Your Services: Packages, Retainers and What to Include",
    description: "How service businesses can structure prices so customers understand them and the business stays profitable.",
    image: "/images/stock/house-keys.jpg",
    imageAlt: "Keys being handed over after an agreement",
    date: "2026-10-11",
    intro:
      "Unclear pricing slows every sale. Customers hesitate, your team writes custom quotes for hours and jobs grow beyond what was agreed. A clear structure fixes all three.",
    sections: [
      s("Three common models", [], [
        "Project price: a fixed fee for a defined result, such as a website.",
        "Retainer: a monthly fee for ongoing work, such as marketing or maintenance.",
        "Packages: fixed bundles at set prices that customers can compare.",
      ]),
      s("Why packages work", [
        "Packages make the decision easier. The customer chooses between options, not between you and doing nothing. Three or four tiers are enough. Name them simply and make the difference between each obvious.",
      ]),
      s("Decide what is included", [
        "List exactly what the customer receives: quantities, timelines, number of revisions and what counts as extra. Clear limits protect your margin and prevent disagreements later.",
      ]),
      s("Price from value and cost", [
        "Start with what the work costs you in time and tools, add the profit you need, then check it against the value to the customer and what the market charges. If the price cannot cover good work, change the scope before you cut the price.",
      ]),
      s("Show prices or not?", [
        "Publishing prices, or at least a starting price, filters out poor-fit enquiries and builds trust. Businesses with very variable projects can show a 'from' price and explain what affects the total. We publish ours on the [packages section](/services#packages) with a three-month minimum, because marketing needs time to show results.",
      ]),
      s("A worked example of the logic", [
        "Suppose a package takes 20 hours of work at a cost to you of AED 100 an hour, plus AED 300 of tools and fees. Your cost is AED 2,300. If you want a healthy margin and the result is worth far more to the client, a price well above cost is reasonable. These numbers are only an illustration; use your own.",
      ]),
      s("Review your prices yearly", [
        "Costs, demand and your own skills change. Check each package against your real time and costs every year, and raise prices for new customers before you raise them for existing ones. Explain changes plainly and give notice.",
      ]),
    ],
    updated: "2026-12-16",
    faqs: [
      { q: "Should I publish my prices?", a: "Publishing at least a starting price saves time for both sides and attracts serious enquiries. If work varies widely, show ranges and explain what changes the price." },
      { q: "How many packages should I offer?", a: "Three or four clear ones are usually enough. More choices make decisions harder." },
      { q: "What is the difference between a package and a retainer?", a: "A package is a defined set of work for a fixed price. A retainer is a recurring monthly arrangement for ongoing work." },
    ],
    takeaway: "Offer a small number of clearly defined packages, state what is included and price them to cover good work.",
    next: { label: "See how we package our work", href: "/services#packages" },
  },
  {
    slug: "customer-retention-turning-buyers-into-repeat-customers",
    category: "business-growth",
    title: "Customer Retention: Turning One-Time Buyers Into Repeat Customers",
    description: "It costs less to keep a customer than to find a new one. Practical retention ideas for small and medium businesses.",
    image: "/images/stock/beauty-hair.jpg",
    imageAlt: "Stylist working with a returning client",
    date: "2026-09-26",
    intro:
      "Growth is usually discussed in terms of new customers. For many businesses the quicker gain is in customers they already have, who need only a reason and a reminder to return.",
    sections: [
      s("Stay in touch after the sale", [
        "Send a thank-you message, check that everything went well and ask for feedback. A small gesture after the purchase is remembered, mostly because so few businesses do it.",
      ]),
      s("Build a customer list you own", [
        "Collect a name and phone or email with permission at every sale. Social followers belong to the platform. A customer list is yours and can be reached whenever you have something worth saying.",
      ]),
      s("Give reasons to return", [], [
        "Reminders when a service is due again.",
        "A loyalty reward after a set number of visits.",
        "Early access to new products or seasonal offers.",
        "A referral reward for both the customer and their friend.",
        "Useful tips related to what they bought.",
      ]),
      s("Fix problems quickly", [
        "A complaint handled well can produce a more loyal customer than a sale with no problems at all. Respond quickly, take responsibility and make it right.",
      ]),
      s("Track repeat business", [
        "Count how many customers buy again within a set period and watch the trend. Reminders and review requests can run automatically. Salons, clinics and restaurants gain the most from this; see our pages for [beauty and salons](/industries/beauty-salons) and [healthcare and clinics](/industries/healthcare-clinics).",
      ]),
      s("Messages worth sending", [], [
        "A thank-you and a request for feedback soon after the purchase.",
        "A helpful tip on using what they bought.",
        "A reminder when a service or product is due again.",
        "An occasional offer for existing customers only.",
      ]),
      s("Respect permission", [
        "Only message people who agreed to hear from you, make it easy to opt out, and do not overdo it. A short, useful message once or twice a month keeps goodwill. Follow the rules for messaging and data in the markets where you operate.",
      ]),
    ],
    updated: "2026-12-16",
    faqs: [
      { q: "Why is customer retention important?", a: "Winning a new customer usually costs more than keeping an existing one, and repeat customers often refer others." },
      { q: "How do I build a customer list?", a: "Ask for contact details with permission at the point of sale, on bookings and in enquiry forms, and store them securely." },
      { q: "How often should I message past customers?", a: "Often enough to stay familiar, rarely enough to stay welcome. Once or twice a month with something useful is a sensible start." },
    ],
    takeaway: "Collect customer details with permission, stay in touch, and give people a timely reason to come back.",
    next: { label: "Set up retention automation", href: "/services#ai-agents-automation" },
  },
  {
    slug: "from-referrals-to-predictable-growth",
    category: "business-growth",
    title: "From Referrals to Predictable Growth: Scaling a Small Business",
    description: "Word of mouth builds a business but cannot be scaled on demand. How to add channels you control without losing what works.",
    image: "/images/stock/construction-site.jpg",
    imageAlt: "Construction site with a building in progress",
    date: "2026-09-05",
    intro:
      "Referrals are the best leads you will ever get. They are also unpredictable. One month the phone rings constantly and the next it is silent. Predictable growth comes from adding channels you can turn up or down.",
    sections: [
      s("Know your numbers first", [
        "Before adding channels, be clear about your average job value, profit margin, how many enquiries become customers and how much work your team can take on. These set the limits for what you can spend to win a customer.",
      ]),
      s("Make referrals more reliable", [
        "Ask for them directly at the end of every good job, make it easy with a link or card, and thank the people who send you business. A simple referral reward can turn occasional luck into a steady source.",
      ]),
      s("Add one controllable channel", [
        "Choose the channel closest to buying intent for your business. For most local services that means search: Google Ads and local SEO. For visual and lifestyle businesses it may be Instagram. Run it properly for three months before judging it.",
      ]),
      s("Make sure the business can deliver", [
        "More leads only help if you can respond and serve them well. Check your response time, your booking process and your team's capacity. Growth that damages quality costs you the referrals you started with.",
      ]),
      s("Build the base that supports everything", [
        "A credible website, a complete Google profile, reviews and consistent branding make every channel work better, because people check you out before they call. Contractors and trades can read more on our [construction and contracting](/industries/construction-contracting) page, or start with a [growth strategy](/services#digital-marketing-strategy).",
      ]),
      s("Ask for referrals at the right moment", [
        "The best time is right after a customer says thank you or praises the result. Ask simply: 'Do you know anyone else who could use this?' Make it easy by giving them a short message they can forward. Thank every person who refers someone, whether or not it leads to a sale.",
      ]),
      s("Review every quarter", [
        "Every three months, look at where new customers came from, what they cost, and what you could not handle. Decide one thing to start, one to stop and one to improve. Small, regular reviews keep growth steady without losing quality.",
      ]),
    ],
    updated: "2026-12-16",
    faqs: [
      { q: "How can a small business grow beyond referrals?", a: "Keep referrals, then add one channel you control, such as Google Business Profile, a website with local pages or a modest ad budget, and give it a few months." },
      { q: "How do I know if my business can handle more customers?", a: "Check your delivery time, quality and team capacity at the current volume. Fix bottlenecks before adding more demand." },
      { q: "What numbers should I track?", a: "Enquiries, conversion to customers, average sale, repeat purchases and where each customer came from." },
    ],
    takeaway: "Keep referrals, make them systematic, then add one channel you control and give it three months of steady effort.",
    next: { label: "Plan your next stage", href: "/services#digital-marketing-strategy" },
  },
];
