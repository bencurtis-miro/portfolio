/* ============================================================
   PORTFOLIO CONTENT
   ------------------------------------------------------------
   This is the only file you should need to edit day-to-day.
   Everything here feeds the site – nothing below this file
   needs to change unless you want to alter the design.

   STATUS values for KSBs: "not-started" | "in-progress" | "complete"
   ============================================================ */

const SITE = {
  name: "Ben Curtis",
  title: "Digital Marketing Executive",
  location: "United Kingdom", // consolidated from a specific county for a public-facing site
  client: "Digital Marketing Executive", // feeds the "Current Position" field in the hero
  org: "OutsideClinic", // employer, shown under your title in the hero's "Currently" card
  brief:
    "Digital Marketing Executive with experience leading multi-channel acquisition, CRM and lifecycle marketing strategy within a £40m business.", // feeds "Overview" – your personal statement
  currentFocus:
    "Scaling acquisition and lifecycle marketing at OutsideClinic, while building Mirõ MKT alongside it.", // feeds "Objective" – what you're actually doing right now
  headline:
    "Multi-channel acquisition, CRM and lifecycle marketing for a £40m business.", // one line under your name in the hero – keep it short
  secondaryTitle: "Co-Founder",
  secondaryOrg: "Mirõ MKT",
  email: "curtis_btc@hotmail.com",
  phone: "", // removed from the public site; leave empty to hide the Phone link
  linkedin: "https://www.linkedin.com/in/bentcurtismarketing",
  cvPdf: "cv/Ben-Curtis-CV.pdf", // web copy of your CV (phone number removed). Replace the file to update it; set to "" to hide the CV buttons
  // Get in touch form (contact.html). Leave empty and the form opens the
  // visitor's email app with their message filled in, addressed to `email`.
  // To receive submissions directly instead, create a free form at a service
  // such as formspree.io and paste its endpoint here, e.g.
  // "https://formspree.io/f/abcdwxyz".
  contactForm: "",

  // University KSB evidence section. Set to false to hide it everywhere
  // (its nav link, the section and the KSB pills on project cards).
  // The evidence itself lives in ksb-data.js.
  showKsbEvidence: true,
};

/* ------------------------------------------------------------
   HERO STATS
   ------------------------------------------------------------
   Four values shown in the hero stat strip, in this order. Each
   one should be a number you could back up if an assessor or
   interviewer asked about it – they're all drawn from the CV below.
   ------------------------------------------------------------ */

const HERO_STATS = [
  { value: "3+", label: "Years in industry" },
  { value: "£750k+", label: "Monthly revenue managed" }, // ~£400k Direct Mail + ~£350k PPC (Google & Bing) + ~£20k Paid Social (Meta) ≈ £770k (see CV)
  { value: "5", label: "Acquisition channels managed" }, // Direct Mail, Paid Social, PPC, SEO, CRM
  { value: "1", label: "Agency co\u2011founded" }, // Mirõ MKT. \u2011 = non-breaking hyphen, so "co-founded" never splits across lines
];

/* ------------------------------------------------------------
   ABOUT / INTRODUCTION
   ------------------------------------------------------------
   `statement`: the large opening line. Its words light up one by
   one as a visitor scrolls past it, so keep it to one sentence.
   It's your own line, so there's no attribution under it.

   `paragraphs`: short blocks shown side by side on desktop.
   Keep them specific and in your own voice – they should agree
   with the projects and evidence further down the page.

   `interests`: leave empty to hide the "Outside of work" tiles.
   ------------------------------------------------------------ */

const ABOUT = {
  statement:
    "Understand people first, then let the data show you what works.",
  paragraphs: [
    {
      heading: "Who I am",
      text: "I'm Ben, a Digital Marketing Executive at OutsideClinic, a home eye and hearing care provider. I run day-to-day acquisition across Direct Mail, PPC, Paid Social, email and partially addressed mail, and I've led projects from our HubSpot CRM rollout to our new website and brand launch. I'm in the final year of a BA (Hons) Digital Marketing degree apprenticeship, and I co‑founded Mirõ MKT, a brand and data marketing agency in its early days.",
    },
    {
      heading: "Why marketing",
      text: "I studied Business and Psychology at A‑Level and got hooked on where the two meet. Understanding how people think and make decisions is what makes the commercial side of marketing click for me – and it still shapes how I approach every campaign, from the message on a door drop to the friction in a webform.",
    },
    {
      heading: "How I work",
      text: "I like to test before I commit and to measure everything after. Most of my work starts with a question – why did Direct Mail drop off, why were customers leaving our webform – and ends with a change we can track. I'm at my best working between teams: agencies, directors, IT and our contact centre.",
    },
  ],
  interests: [],
};

/* ------------------------------------------------------------
   PROJECTS / DAY-TO-DAY WORK
   Add one entry per project or ongoing piece of work. `ksbs`
   should list codes from KSBS above – this is what links your
   evidence together across the site.
   ------------------------------------------------------------ */

const PROJECTS = [
  {
    id: "hubspot-implementation",
    status: "complete", // "complete" or "in-progress" – shown with a status circle on the card
    title: "HubSpot CRM Implementation",
    period: "Oct 2024 – Apr 2025",
    role: "Project Manager",
    summary:
      "Led the end-to-end implementation of HubSpot CRM at OutsideClinic – starting by mapping our customer journey and the emails at each stage of retention, then building live assets, dynamic customer journeys and sales pipelines from scratch. Rigorously tested every integration and journey before go-live on 28 April 2025, kept stakeholders from employee level through to SLT and suppliers informed throughout, and built in staff training for a smooth handover.",
    tags: ["CRM Implementation", "Lifecycle Automation", "Stakeholder Management"],
    // Headline outcomes, shown on the card. Anything in [square brackets] is a
    // placeholder and stays hidden – swap it for a real figure (rough is fine,
    // e.g. "~30% more webform conversions") and the Results box appears.
    results: ["15.2% of audiology paid web leads converted in the first month, against ~15% on the previous system", "Conversion rose to 25.9% once uncontactable leads were excluded"],
    link: "",
  },
  {
    id: "rebook-journey",
    status: "complete", // "complete" or "in-progress" – shown with a status circle on the card
    title: "Optics Rebook Journey",
    period: "May 2025",
    role: "Co-Lead",
    summary:
      "With our Process Improvement Manager, designed, built and launched an automated rebook journey in Intilery for optics customers who had already had an appointment – reminders, information and guides, researched to understand what encourages customers back to our service – to raise rebook rates, bookings and customer lifetime value.",
    tags: ["Retention", "Lifecycle Automation", "Process Improvement"],
    // Headline outcomes, shown on the card. Anything in [square brackets] is a
    // placeholder and stays hidden – swap it for a real figure (rough is fine,
    // e.g. "~30% more webform conversions") and the Results box appears.
    results: ["Rebooks up 50% month-on-month"],
    link: "",
  },
  {
    id: "brand-refresh",
    status: "complete", // "complete" or "in-progress" – shown with a status circle on the card
    title: "Brand Refresh",
    period: "Aug 2025 – Nov 2026",
    role: "Client-Side Lead",
    summary:
      "Took part in the agency pitches to reposition OutsideClinic's brand – its image, story and design – then became the main point of contact with the chosen creative agency, identifying areas for improvement in light of the market and customer preferences. Managed sign-off across internal stakeholders on assets and copy, held the line on deadlines, and launched the new brand alongside our new website on 11 November 2026.",
    tags: ["Brand Identity", "Agency Management", "Stakeholder Alignment"],
    // Headline outcomes, shown on the card. Anything in [square brackets] is a
    // placeholder and stays hidden – swap it for a real figure (rough is fine,
    // e.g. "~30% more webform conversions") and the Results box appears.
    results: ["Direct Mail creative in the new brand style achieved our highest response rate of H2 FY26", "Website acquisition up 4.7% year on year with the new brand and website"],
    link: "",
  },
  {
    id: "webform-relaunch",
    status: "complete", // "complete" or "in-progress" – shown with a status circle on the card
    title: "Webform Relaunch",
    period: "Nov 2025 – Feb 2026",
    role: "Project Lead",
    summary:
      "Our webform sat between a booking form and an enquiry form, so the journey wasn't clearly defined – causing funnel leakage and customer drop-outs. Led its redesign and relaunch with our web development agency and our internal IT team, streamlining the form to one clear purpose and removing friction, using market-relevant insight and data to shape the new design before it went live.",
    tags: ["UX & Conversion", "Landing Pages", "Agency Management"],
    // Headline outcomes, shown on the card. Anything in [square brackets] is a
    // placeholder and stays hidden – swap it for a real figure (rough is fine,
    // e.g. "~30% more webform conversions") and the Results box appears.
    results: ["First-step completion rate almost doubled", "Overall form completion up 5%", "Completion from paid search traffic up 17%", "Completion on mobile up 8%"],
    link: "",
  },
  {
    id: "website-revamp",
    status: "complete", // "complete" or "in-progress" – shown with a status circle on the card
    title: "Website Revamp",
    period: "Apr – Nov 2026",
    role: "Project Lead",
    summary:
      "Project owner for OutsideClinic's new website and CRO project. Ran the agency pitches, agreed the roadmap and sitemap with the winning agency at a discovery day, then worked through UX, e-commerce and CMS workshops and design and copy reviews – aligning internal stakeholders and holding the timeline. Launched on 11 November 2026 alongside the new brand: ran final checks, released the launch comms, fixed teething issues on the day, and reported on the new site's performance to our agency partners.",
    tags: ["Website Design", "Agency Management", "Stakeholder Alignment"],
    // Headline outcomes, shown on the card. Anything in [square brackets] is a
    // placeholder and stays hidden – swap it for a real figure (rough is fine,
    // e.g. "~30% more webform conversions") and the Results box appears.
    results: ["Form completion rate up 44% month on month after launch", "Sessions ending in a web completion up 38%", "Bounce rate down 15%", "Active users up 7.6% year on year"],
    link: "",
  },
  {
    id: "print-supplier-transition",
    status: "complete", // "complete" or "in-progress" – shown with a status circle on the card
    title: "Print Supplier Transition",
    period: "Aug – Nov 2026",
    role: "Client-Side Transition Lead",
    summary:
      "As part of a business-wide drive for supplier savings, OutsideClinic moved to a new print supplier for our acquisition mailings. I was part of the conversations to choose the supplier and helped prepare key documents and payment plans. Once they were chosen, I led the transition client-side – documenting the process and transition plan with their team, and setting up secure SFTP data transfer, data proofing and mapping – through to the first mailing with the new supplier in November 2026.",
    tags: ["Supplier Negotiation", "Direct Mail", "Data Security"],
    // Headline outcomes, shown on the card. Anything in [square brackets] is a
    // placeholder and stays hidden – swap it for a real figure (rough is fine,
    // e.g. "~30% more webform conversions") and the Results box appears.
    results: ["[Place result here]"],
    link: "",
  },
];

/* ------------------------------------------------------------
   CV
   Entries with `overview: true` show in the short CV. Everything
   else stays behind the "Show full CV" button.
   ------------------------------------------------------------ */

const CV = {
  // Shown as two columns side by side. Each string is one column, so
  // split it where a sentence ends.
  summary: [
    "Digital Marketing Executive with experience leading multi-channel acquisition, CRM and lifecycle marketing strategy within a £40m business, with accountability for a six-figure monthly media budget. Led the end-to-end implementation of HubSpot, developing automated customer journeys across email, SMS and print to improve engagement, retention and customer lifetime value.",
    "Experienced in managing high-performing acquisition channels including Direct Mail campaigns generating circa £400k in monthly revenue, alongside PPC campaigns (Google Ads and Microsoft Ads) generating circa £350k and Paid Social (Meta) generating circa £20k in monthly revenue, focused on data-driven optimisation to improve ROI, CVR and overall campaign performance.",
  ],

  skills: {
    technical: [
      "CRM & Lifecycle Automation (HubSpot, MBA Pulse, DotDigital)",
      "Multi-channel Acquisition (PPC, Paid Social, Direct Mail, SEO)",
      "Analytics & Reporting (GA4, Power BI, Excel, Infinity)",
      "Paid Media (Google Ads, Microsoft Ads/Bing)",
      "Technical SEO & Organic Growth Strategy",
      "Landing Page Development & CMS (Craft CMS, Unbounce)",
      "Project Management (ClickUp, Monday.com)",
      "Content Production & Video Editing (Adobe Express, Premiere Pro)",
    ],
    soft: [
      "Communication & Collaboration",
      "Initiative & Autonomy",
      "Organisation & Time Management",
      "Creativity & Adaptability",
      "Customer-Centric Mindset",
    ],
  },

  experience: [
    {
      role: "Digital Marketing Executive",
      overview: true,
      org: "OutsideClinic",
      period: "Sep 2024 – Current",
      points: [
        "Oversaw multi-channel acquisition strategy and a six-figure monthly media budget across Direct Mail, Paid Social, PPC, SEO and CRM, leading Direct Mail campaigns generating ~£400k in monthly revenue using CPA, CVR and ROI analysis.",
        "Led the end-to-end implementation of HubSpot, designing bespoke pipelines, funnels and automated workflows across email, SMS and print to improve repeat purchase rate and customer lifetime value.",
        "Managed Google Ads and Microsoft (Bing) campaigns generating ~£350k in monthly revenue, optimising targeting, spend and bidding to reduce CPA and maximise ROI.",
        "Managed Paid Social campaigns on Meta generating ~£20k in monthly revenue.",
        "Used GA4, Power BI, SEMrush, Google Search Console and Infinity to analyse cross-channel performance and report on key business KPIs.",
        "Managed supplier and partner relationships (Sagacity, StudioCertain, MBA Group, Paragon), aligning delivery with commercial objectives.",
        "Delivered segmented, A/B-tested email campaigns across acquisition and retention audiences via HubSpot, DotDigital and MBA Pulse.",
        "Managed technical SEO and keyword-led content strategy, delivering sustained month-on-month and year-on-year organic growth.",
        "Built and optimised high-converting landing pages using Unbounce and Craft CMS through structured testing and UX optimisation.",
        "Managed multi-channel social presence across Facebook, Instagram, LinkedIn, TikTok and YouTube to support brand awareness.",
      ],
    },
    {
      role: "Data Administrator / Scheduling Assistant",
      org: "OutsideClinic",
      period: "Sep 2021 – Sep 2024",
      points: [
        "Managed UK-wide clinician schedules, balancing geography, availability and patient needs.",
        "Handled 100+ inbound calls per day, delivering clinical support and updating customer records.",
        "Logged and processed inbound mail, ensuring data was entered correctly and GDPR-compliant.",
        "Created performance reports and dashboards in Excel to track call volumes, customer trends and team output.",
        "Worked with management to launch employee engagement initiatives, including a reward-based point system.",
      ],
    },
    {
      role: "Football Coaching",
      org: "Volunteering",
      period: "Oct 2018 – Sep 2024",
      points: [
        "Planned and delivered tailored training for young players, including 1-to-1 sessions.",
        "Led mixed-age teams, promoting teamwork and aligning different personalities toward shared goals.",
      ],
    },
  ],

  education: [
    {
      qualification: "BA (Hons) Digital Marketing – Degree Apprenticeship, Level 6",
      overview: true,
      org: "University of Portsmouth",
      period: "Expected completion 2027/28",
      points: [
        "Modules including Marketing Essentials, Digital Content Creation, Consumer Insights, Business Management, User Experience and Search Marketing.",
      ],
    },
    {
      qualification: "3 A-Levels",
      org: "Royal Wootton Bassett Sixth Form",
      period: "",
      points: [
        "AQA Business A-Level – B",
        "BTEC Level 4 in Travel and Tourism – B",
        "AQA Psychology – D",
      ],
    },
    {
      qualification: "GCSEs – all subjects passed (Grade 5 or above)",
      org: "Royal Wootton Bassett Academy",
      period: "",
      points: [
        "Pearson BTEC Level 2 in Engineering – Distinction 2* (A*)",
        "Business – 7 · Combined Science – 6/6 · Geography – 6",
        "Mathematics – 6 · English Language – 6 · English Literature – 5 · History – 5",
      ],
    },
  ],
};
