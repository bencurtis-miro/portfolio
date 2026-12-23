/* ============================================================
   KSB EVIDENCE DATA (University – ST0481 apprenticeship)
   Kept apart from data.js so the whole KSB section can be removed
   without touching the rest of the site. Evidence entries can link
   to a project in data.js with `project: "<project id>"`.
   ============================================================ */

/* ------------------------------------------------------------
   KSBs – the official ST0481 standard, paraphrased. Each KSB has
   a `status` and up to FOUR evidence entries, which the KSB popup
   shows as a swipeable carousel.

   PICKING EVIDENCE: list entries strongest first. Only the first
   four are shown, so if you have more than four, keep your best
   four at the top.

   EACH EVIDENCE ENTRY:
     {
       project: "webform-relaunch",   // a PROJECTS id below – links the two
                                      // and adds this KSB to that project card
       // …or, for day-to-day work rather than a project:
       source: "Digital Marketing Executive, OutsideClinic",
       date: "Dec 2025 – Feb 2026",
       text: "One or two sentences on what you did and how it meets the KSB.",
       images: [                      // optional – as many as you need
         { src: "evidence/webform-new-design.jpg", caption: "The relaunched form" },
         { src: "evidence/webform-thanks-email.jpg", caption: "Manager sign-off email" },
       ],
     }
   Save images into the `evidence/` folder and compress them first
   so the site stays fast. (Older entries using a single `image` +
   `imageCaption` still work.)

   DRAFTED EVIDENCE: entries on "in-progress" KSBs are first drafts
   based on the project write-ups and CV. Before your EPA:
     1. rewrite each one in your own words and check it's accurate,
     2. add supporting images (the work itself, plus proof it was you),
     3. then change status to "complete".
   ------------------------------------------------------------ */

const KSBS = [
  // SKILLS – listed first: this is where the real evidence sits
  { code: "S1", category: "skill", title: "Apply marketing theory", description: "Develop and critically apply the concepts, principles and theories of marketing relevant to the interdisciplinary topics of digital marketing.", status: "complete", evidence: [
    {
      source: "Customer journey mapping, OutsideClinic",
      date: "Oct 2026",
      text: "When our new Head of Marketing joined, I was asked to map OutsideClinic's full customer journey, from acquisition through to retention and churn. Using FigJam, I built the journey step by step around the customer lifecycle, breaking each stage down by channel, performance and context, and tagging every touchpoint by its purpose – awareness, conversion, loyalty or retention. I also created flowcharts and decision logic to show exactly how customers move through each path.",
      images: [
        { src: "evidence/s1-customer-journey-map.jpg", caption: "Customer journey map built in FigJam: stages, channels, purpose and decision logic" },
      ],
    },
    { source: "Audiology commercial journey project, OutsideClinic", date: "May – Jun 2026", text: "On the Audiology commercial journey project, I worked with our Process Improvement Officer to apply Lean and Kaizen principles to the project plan and workflows, then delivered my own actions: email templates for the Audio Sales team and automated journeys triggered when customers miss our calls." },
    { source: "MyCarePlus aftercare service, OutsideClinic", date: "Feb 2025", text: "Applying relationship marketing and loyalty theory from my Marketing Essentials module, I helped revamp our aftercare service, MyCarePlus, and created the emails that communicate its benefits to customers." },
    { source: "Stakeholder mapping, OutsideClinic", date: "Oct 2024", text: "I researched OutsideClinic's key stakeholders and how each one is currently satisfied, then used Mitchell's stakeholder salience model – power, legitimacy and urgency – to judge how much attention each group needs." },
  ] },
  { code: "S2", category: "skill", title: "Apply the 4 Ps", description: "Apply the 4 marketing principles (product, price, place, promotion) and considerations of the business / marketing campaign.", status: "complete", evidence: [
    {
      source: "Hearing centre promotion, OutsideClinic",
      date: "Jan 2026",
      text: "After OutsideClinic – a domiciliary healthcare company – acquired a rival business, we inherited several hearing centres across the UK, which brought a new challenge: driving footfall into physical locations. Using our Bury St Edmunds centre as a pilot, I created a postal and digital promotion built around the 4 Ps.\nProduct: our in-store hearing assessments, alongside our new hearing aid range – from behind-the-ear to invisible-in-canal styles, including rechargeable and Bluetooth models from brands such as Widex and Signia.\nPrice: the service was offered at its standard price, so the messaging focused on value – expert, compassionate care and the latest technology – rather than discounting.\nPlace: the centre itself, with booking made easy by QR code, online or phone, and a door drop targeted at around 50,000 households within a 20-minute drive, filtered to over-70s with relevant retail habits.\nPromotion: a personal letter from the centre's hearing aid dispenser, emotion-led messaging about not letting hearing loss hold you back, and our 4.8-star Trustpilot rating as social proof.",
      images: [
        { src: "evidence/s2-door-drop-letter-front.jpg", caption: "Final door-drop letter (front): in-store hearing service and easy booking" },
        { src: "evidence/s2-door-drop-letter-back.jpg", caption: "Final door-drop letter (back): the centre, hearing aid styles and brands" },
        { src: "evidence/s2-bury-hearing-centre-email.jpg", caption: "Campaign update to stakeholders: targeting, creative sign-off and delivery (names redacted)" },
      ],
    },
    {
      source: "Online shop strategy project, OutsideClinic",
      date: "Apr – May 2025",
      text: "In my online shop proposal, I assessed the shop against each of the 4 Ps.\nProduct: expanding a range of only 10 live products into new categories backed by UK demand data.\nPrice: benchmarking against competitors and retailers, which showed our prices were among the highest, and recommending a pricing review with finance alongside a subscription model.\nPlace: fixing the systems and logistics behind the shop so the Audio and Optics teams could fulfil orders efficiently.\nPromotion: tackling low visibility with business cards in every order, automated emails, paid search and story-led social campaigns.",
      images: [
        { src: "evidence/shop-products.jpg", caption: "Slide: product range – short- and long-term plans" },
        { src: "evidence/shop-pricing.jpg", caption: "Slide: pricing review and subscription opportunity" },
        { src: "evidence/shop-visibility.jpg", caption: "Slide: plan to improve the shop's visibility" },
      ],
    },
    { source: "Frame range launch, OutsideClinic", date: "Jul – Aug 2025", text: "When OutsideClinic refreshed its whole range of frames and lenses, I helped take the new range to market. Product: the refreshed range itself, featured across our retention journey. Place: new pages on our website ahead of the 18 August 2025 launch. Promotion: a scheduled email series in the build-up, updated social content and PR outreach to local editorials." },
    { source: "Frimley store promotion, OutsideClinic", date: "Jun 2025", text: "To grow footfall at our Frimley audiology store, our team defined the store's target customer and built a MOSAIC profile of them, which we used to plan a door-drop campaign around the store's location." },
  ] },
  { code: "S3", category: "skill", title: "Write for audience & channel", description: "Write and create content for the different audiences, online channels and create clear “Call to Actions” and user journeys.", status: "complete", evidence: [
    {
      project: "hubspot-implementation",
      date: "Oct 2024 – Apr 2025",
      text: "As part of the HubSpot implementation, I built automated customer journeys across email, SMS and print, including a cold-lead automation with tailored emails for each reason a customer declined – too expensive, not convenient, too busy – to win back lost leads.",
      images: [
        { src: "evidence/s3-hubspot-golive-update.jpg", caption: "My one-month HubSpot update to directors: conversion rates, cold-lead automation, staff trained and next steps (names and volumes redacted)" },
      ],
    },
    { source: "Careers website relaunch, OutsideClinic", date: "Feb 2026", text: "Our careers website had fallen out of date after changes to our tone of voice, colours and staff, so I revamped it and set the new platform live – rewriting the content, updating our staff case studies and making the calls to action clear: apply for a job, or call to enquire." },
    {
      source: "Seasonal email campaign, OutsideClinic",
      date: "Nov 2026",
      text: "With December acquisition spend reduced for seasonality, I wrote and built six retargeting emails, each with follow-ups and its own journey, tailored to where customers had dropped out – for example, those who had a hearing test but didn't buy, and those whose booked visit didn't go ahead – each with a clear call to arrange a home visit.",
      images: [
        { src: "evidence/s3-email-quote-not-purchased.jpg", caption: "Email I created for customers who had a hearing test but didn't buy" },
        { src: "evidence/s3-email-booked-not-tested.jpg", caption: "Email I created for customers who booked a hearing visit that didn't go ahead" },
      ],
    },
    { project: "webform-relaunch", date: "Nov 2025 – Feb 2026", text: "Our webform sat somewhere between a booking form and an enquiry form, so customers weren't clear on the next step and dropped out. I led its redesign with our web development agency, giving it one clear purpose and call to action and removing friction from the journey." },
  ] },
  { code: "S4", category: "skill", title: "Apply content marketing", description: "Demonstrate how to promote and apply content marketing effectively through the appropriate media channels, relationship management systems and communication platforms to ensure brand and cultural awareness are maintained throughout marketing strategies.", status: "complete", evidence: [
    { source: "Digital Marketing Executive, OutsideClinic", date: "Sep 2024 – present", text: "I use photography taken by our field staff to tell patients' stories on social media – emotion-led content that shows the value of the service rather than claiming it." },
    {
      source: "Halloween social campaign, OutsideClinic",
      date: "Oct 2025",
      text: "I proposed a Halloween fancy-dress competition across our offices to strengthen relationships after an office move, gained director approval and coordinated it with HR. We turned the photos and a lab-team video into social posts – our best-performing campaign of the year for impressions and interactions on LinkedIn and Instagram.",
      images: [
        { src: "evidence/s4-halloween-proposal-email.jpg", caption: "My proposal for the Halloween competition, including the prize approach (names redacted)" },
        { src: "evidence/s4-halloween-approval-email.jpg", caption: "Director approval for my Halloween competition proposal (names redacted)" },
        { src: "evidence/b3-halloween-glasgow-reply.jpg", caption: "Our Glasgow site joining in and sending photos for social (names redacted)" },
      ],
    },
    { source: "Social media, OutsideClinic", date: "Jun 2025", text: "When I took on our social media, I built a content calendar in ClickUp and created posts in Adobe Express, planning content for each platform around our brand and the messages we wanted to test." },
    {
      project: "brand-refresh",
      date: "Aug 2025 – Nov 2026",
      text: "During the brand refresh, I managed sign-off on new assets and copy so that content across our channels reflects the new brand identity.",
      images: [
        { src: "evidence/k3-new-website-instagram-post.jpg", caption: "Instagram post announcing our new website and brand" },
      ],
    },
  ] },
  { code: "S5", category: "skill", title: "Select research methods", description: "Select a variety of appropriate research methodologies, platforms and technologies to synthesise information and apply to the organisation's digital marketing strategies, drivers and customer behaviours.", status: "complete", evidence: [
    {
      source: "Competitor research, OutsideClinic",
      date: "Aug – Oct 2026",
      text: "For our competitor analysis, I combined desk research across public sources with AI-assisted research, then organised the findings into a competitor landscape, comparison matrix, messaging comparison, SWOT and PESTLE to inform our positioning.",
      images: [
        { src: "evidence/k1-competitor-research.jpg", caption: "Competitor research board: landscape, comparison matrix, messaging, SWOT and PESTLE" },
      ],
    },
    { source: "Field research, OutsideClinic", date: "Apr 2026", text: "To understand our customers first-hand, I spent a day in field appointments with one of our optometrists, observing who our customers are, their interests and their home surroundings." },
    { source: "Frimley store promotion, OutsideClinic", date: "Jun 2025", text: "For our Frimley store promotion, we used MOSAIC geodemographic profiling to define the store's target audience and build the targeting for a door-drop campaign." },
    { source: "Online shop strategy project, OutsideClinic", date: "Apr – May 2025", text: "On the online shop project, I drew on market and competitor analysis, website UX reviews and Google Analytics data to inform recommendations for the shop's future." },
  ] },
  { code: "S6", category: "skill", title: "Manage & report on projects", description: "Manage, plan, specify, lead and report on digital marketing projects.", status: "complete", evidence: [
    {
      project: "hubspot-implementation",
      date: "Oct 2024 – Apr 2025",
      text: "I project-managed the end-to-end HubSpot CRM implementation at OutsideClinic: planning the build of live assets, customer journeys and sales pipelines, reporting progress to stakeholders from employee level through to SLT and suppliers, and delivering on time with staff training built in for a smooth handover.",
      images: [
        { src: "evidence/s3-hubspot-golive-update.jpg", caption: "My one-month HubSpot update to directors: conversion rates, cold-lead automation, staff trained and next steps (names and volumes redacted)" },
      ],
    },
    { project: "website-revamp", date: "Apr – Nov 2026", text: "As project owner for our new website, I ran the agency pitches, agreed the roadmap and sitemap at the discovery day (tracked in Trello), held regular check-ins and reviews with the agency, and led the project through to launch on 11 November 2026 – then reported on the new site's performance to our agency partners." },
    {
      project: "print-supplier-transition",
      date: "Aug – Nov 2026",
      text: "I was part of the conversations to choose a new print supplier, then led the transition client-side – from the implementation plan and account set-up in August 2026 through to the first mailing with them in November 2026.",
      images: [
        { src: "evidence/s6-print-sftp-email-aug.jpg", caption: "Implementation plan and SFTP account questions from the print supplier (names and supplier redacted)" },
      ],
    },
    { project: "webform-relaunch", date: "Nov 2025 – Feb 2026", text: "I led the webform relaunch, coordinating an external agency and our internal IT team through the redesign, build and live launch." },
  ] },
  { code: "S7", category: "skill", title: "Optimise channels & content", description: "Manage and optimise key channels and content within a digital marketing plan.", status: "complete", evidence: [
    { project: "rebook-journey", date: "May 2025", text: "With our Process Improvement Manager, I designed and launched an automated rebook journey in Intilery for optics customers. Within a few months, rebooks were up 50% month-on-month." },
    {
      source: "Careers website SEO, OutsideClinic",
      date: "Nov 2024",
      text: "After a lecture on SEO, I audited our Careers sub-domain, rewrote its meta titles and descriptions and logged every change – raising its SEO optimisation score from around 75% to 90%.",
      images: [
        { src: "evidence/k2-careers-site-meeting-invite.jpg", caption: "My meeting invite setting the careers site goals, challenges and a technical SEO audit (names redacted)" },
      ],
    },
    { source: "Google Ads, OutsideClinic", date: "Nov 2024", text: "I reviewed the keywords we were bidding on in Google Ads and removed those that consistently delivered poor click-through and conversion rates, so we stopped paying for low-quality leads." },
    {
      source: "Direct Mail creative refresh, OutsideClinic",
      date: "Mar 2026",
      text: "When Direct Mail performance dropped, I identified creative fatigue as a likely cause and proposed a quarterly creative calendar, then worked with an external agency on new creative for our May 2026 mailing.",
      images: [
        { src: "evidence/s10-creative-test-results.jpg", caption: "Direct Mail creative test from my tracker: new 'Y' creative against our control (figures blurred)" },
      ],
    },
  ] },
  { code: "S8", category: "skill", title: "Apply e-commerce strategy", description: "Manage interfaces and the supply network of the organisation and customer by applying the appropriate E-commerce strategies and models available and whenever appropriate taking global engagements into account.", status: "complete", evidence: [
    {
      project: "print-supplier-transition",
      date: "Aug – Nov 2026",
      text: "When OutsideClinic changed print supplier as part of a business-wide drive for savings, I was part of the selection conversations, then led the client-side transition – aligning the SFTP data transfer, data proofing and mapping so the new supply chain worked from the first mailing in November 2026.",
      images: [

      ],
    },
    {
      source: "Online shop strategy project, OutsideClinic",
      date: "Apr – May 2025",
      text: "I contributed to a strategic project on the future of OutsideClinic's online shop – preparing the initial deck on price ranges and products, mapping customer journeys, reviewing site UX and analytics, and assessing replatforming options with our agency partners.",
      images: [
        { src: "evidence/shop-whats-going-wrong.jpg", caption: "Slide from my deck: diagnosing the shop's issues – products, pricing, system and visibility" },
      ],
    },
    { project: "website-revamp", date: "Apr – Nov 2026", text: "On our new website, I worked through the e-commerce sub-section with our agency in workshops, then checked the e-commerce journey was working end to end before launch – the main online interface between OutsideClinic and its customers." },
    { source: "Hearing aid manufacturer partnership, OutsideClinic", date: "May – Aug 2026", text: "I chaired meetings with one of our hearing aid manufacturers, agreeing a calendar of upcoming projects and the marketing activity we'd run to support their goals, and later took their introduction call on a new hearing aid range as OutsideClinic's marketing lead." },
  ] },
  { code: "S9", category: "skill", title: "Apply the marketing mix", description: "Apply a marketing mix / digital marketing mix to meet customer expectations.", status: "complete", evidence: [
    {
      source: "2026 acquisition planning, OutsideClinic",
      date: "Dec 2025",
      text: "After a weak December, I worked with our data and print suppliers to plan our 2026 acquisition mix – testing new channels like door drops and national programmatic alongside proven ones like email and Direct Mail.",
      images: [
        { src: "evidence/s9-channel-plan-may.jpg", caption: "Monthly channel plan from my tracker: campaign type, objective and target per channel (figures blurred)" },
      ],
    },
    { source: "Frame range launch, OutsideClinic", date: "Jul – Aug 2025", text: "For our new frame range launch, I helped deliver a joined-up mix: a scheduled email series, new website pages, updated social content and retention journey, and PR outreach to local editorials." },
    {
      source: "Hearing centre promotion, OutsideClinic",
      date: "Jan 2026",
      text: "For the Bury St Edmunds hearing centre promotion, I combined postal and digital activity, choosing a channel mix suited to an older, local audience to drive footfall into the centre.",
      images: [
        { src: "evidence/s2-bury-hearing-centre-email.jpg", caption: "Campaign update to stakeholders: targeting, creative sign-off and delivery (names redacted)" },
      ],
    },
    { source: "Digital Marketing Executive, OutsideClinic", date: "Sep 2024 – present", text: "I oversee a multi-channel acquisition mix across Direct Mail, Paid Social, PPC, SEO and CRM, balancing the channels to reach customers in the right place." },
  ] },
  { code: "S10", category: "skill", title: "Analyse campaign performance", description: "Accurately observe, record and draw conclusions from all types statistical analysis of campaign performance, recognising inherent uncertainties and limitations with financial and budgetary requirements to demonstrate Return on Investment (ROI).", status: "complete", evidence: [
    {
      source: "Direct Mail creative refresh, OutsideClinic",
      date: "Mar 2026",
      text: "From November 2025, Direct Mail – our main source of leads – dropped noticeably in performance. The exact cause was hard to pin down from the data, so I weighed up the likely explanations, identified creative fatigue as the most probable, and proposed a quarterly creative calendar to test it. Our February test supported this: a new creative delivered a weighted average order value 46% higher than our long-running control, and outperformed it in every audience variant.",
      images: [
        { src: "evidence/s10-creative-test-results.jpg", caption: "Direct Mail creative test from my tracker: new 'Y' creative against our control (figures blurred)" },
      ],
    },
    {
      source: "Acquisition tracker, OutsideClinic",
      date: "Jan 2026 – present",
      text: "At the start of 2026, I built an acquisition tracker that records leads and spend for every channel by week and month, each month's channel plan and objectives, and the results of our creative tests. I keep it updated daily, weekly and monthly, so internal teams and our agencies can review performance at any time.",
      images: [
        { src: "evidence/s10-acquisition-tracker.jpg", caption: "My acquisition tracker: leads and spend by channel, week and month (figures blurred)" },
        { src: "evidence/s9-channel-plan-may.jpg", caption: "Monthly channel plan from my tracker: campaign type, objective and target per channel (figures blurred)" },
        { src: "evidence/s10-creative-test-results.jpg", caption: "Direct Mail creative test from my tracker: new 'Y' creative against our control (figures blurred)" },
      ],
    },
    {
      source: "Marketing governance, OutsideClinic",
      date: "Jul 2026",
      text: "Using campaign performance data, I placed our August Direct Mail and niche-list order on the two strongest variants only, moving part of variant B's spend into PAM with refined targeting. The change was reported to SLT in the monthly governance deck, which justifies marketing spend using metrics such as booking-to-test % and ROAS.",
      images: [
        { src: "evidence/s10-governance-email.jpg", caption: "Governance email confirming my August Direct Mail order and the move of spend into PAM (names redacted)" },
      ],
    },
    {
      project: "webform-relaunch",
      date: "Nov 2025 – Feb 2026",
      text: "After our webform relaunch, I gathered the early results with our paid media agency. First-step completion almost doubled and overall completion rose, with the biggest gains from paid search and mobile users – but completion fell for some warmer, non-paid traffic and on desktop. Because email, referral and offline traffic were still small samples, we treated those dips with caution and agreed to keep monitoring before drawing conclusions.",
      images: [
        { src: "evidence/s10-webform-results-email.jpg", caption: "Paid media agency's early results for the relaunched webform, by traffic source and device (names and agency redacted)" },
      ],
    },
  ] },
  { code: "S11", category: "skill", title: "Engage via email & social", description: "Engage communities through Email Marketing and Social Media to stimulate and encourage communication through positive discussion and engagement.", status: "complete", evidence: [
    {
      date: "25 Jul 2025",
      text: "This way of working with field-staff photography has developed over several years, but this specific piece of evidence was logged on 25/07/2025. Used social media and photography taken by OutsideClinic field staff to depict the emotion of seeing clearly again for the first time – using storytelling to create an emotion-led post that highlights the value of the service without directly claiming it. Show, don't tell.",
      image: "evidence/s11-outsideclinic-emotion-post.jpg",
      imageCaption: "OutsideClinic Instagram post, featuring a patient's story following a home eye test.",
    },
    { source: "Halloween social campaign, OutsideClinic", date: "Oct 2025", text: "Our Halloween best-dressed competition across head office became social content – photos and a lab-team video – giving us our best-performing campaign of the year for impressions and interactions on LinkedIn and Instagram." },
    {
      source: "Seasonal email campaign, OutsideClinic",
      date: "Nov 2026",
      text: "To keep customers engaged through our quietest season, I wrote and built six retargeting emails with follow-ups, each with its own journey, giving previous customers a reason to come back and book.",
      images: [
        { src: "evidence/s3-email-quote-not-purchased.jpg", caption: "Email I created for customers who had a hearing test but didn't buy" },
        { src: "evidence/s3-email-booked-not-tested.jpg", caption: "Email I created for customers who booked a hearing visit that didn't go ahead" },
      ],
    },
    { source: "Customer email refresh, OutsideClinic", date: "Feb 2025", text: "After a lecture on what makes advertising messages stick, I reviewed our customer emails and updated their design and content to make them more engaging." },
  ] },
  { code: "S12", category: "skill", title: "Apply data-led analysis", description: "Apply the appropriate tools for a data-led approach to analyse marketing information and platforms, data and social media and recognise what is actually important for insights and optimisation to provide solutions for marketing decisions.", status: "complete", evidence: [
    { source: "Paid media analysis, OutsideClinic", date: "Dec 2024", text: "Working closely with our paid media manager, I used Google Analytics and Search Console daily to calculate ROI and conversion rates, separating high-performing media from underperforming spend." },
    { source: "SEO audit, OutsideClinic", date: "Sep 2025", text: "With our Senior Account Manager, I worked through a SEMrush site-health audit of our website, identifying the SEO improvements that would sustain our growth in organic views and bookings." },
    { project: "webform-relaunch", date: "Nov 2025 – Feb 2026", text: "Before redesigning the company webform, I used market-relevant insight and data to decide what the new design needed to achieve, so the relaunch was based on evidence rather than opinion." },
    {
      source: "Keyword performance dashboard, OutsideClinic",
      date: "May 2026",
      text: "With our business analyst, I built a BI dashboard that collates the performance of our search keywords – mostly brand versus competitor terms – by conversion rate, dispense rate and revenue, so we can track competitor campaigns and our brand performance from a PPC perspective. I asked our PPC agency to check it against their Google Ads data before we shared it more widely.",
      images: [
        { src: "evidence/s12-keyword-dashboard-email.jpg", caption: "My email asking our PPC agency to validate the keyword performance dashboard (names redacted)" },
      ],
    },
  ] },
  { code: "S13", category: "skill", title: "Contribute to strategy", description: "Contribute to business, planning and marketing strategies to recognise and respond quickly to opportunities and customer requirements whilst embracing change.", status: "complete", evidence: [
    {
      project: "brand-refresh",
      date: "Aug 2025 – Nov 2026",
      text: "As OutsideClinic's main point of contact with our creative agency on the brand refresh, I identified areas for improvement with the agency, taking into account the current market and customer preferences, and helped steer the business through the change.",
      images: [
        { src: "evidence/k3-brand-refresh-next-steps.jpg", caption: "Marketing Operations Manager confirming I'd keep the brand refresh moving with the agency and directors (names redacted)" },
      ],
    },
    { source: "Audiology referrals workshop, OutsideClinic", date: "Apr 2026", text: "In a workshop on Audiology referrals, we found that cross-sales from Optics make up around 80% of our Audio database each month. We used this to look at how to grow referrals and attract customers through new routes." },
    { source: "Marketing strategic plan, OutsideClinic", date: "Apr 2025", text: "Using what I learned about marketing communications planning, I started a strategic marketing plan for OutsideClinic to give our incoming Marketing Operations Manager an action plan and actionable insight." },
    {
      source: "Marketing governance, OutsideClinic",
      date: "Jul 2026",
      text: "When one Direct Mail variant underperformed, I responded by cutting its share of the August order and moving that budget into PAM with refined targeting – a change reported to SLT in our governance deck.",
      images: [
        { src: "evidence/s10-governance-email.jpg", caption: "Governance email confirming my August Direct Mail order and the move of spend into PAM (names redacted)" },
      ],
    },
  ] },
  { code: "S14", category: "skill", title: "Read business intelligence", description: "Identify, recognise and understand internal and external business intelligence and factors that may impact future operations.", status: "complete", evidence: [
    {
      source: "Competitor research, OutsideClinic",
      date: "Aug – Oct 2026",
      text: "My competitor research included a SWOT and a PESTLE of the domiciliary eye care market, identifying the external factors – competitor moves and political, economic, social, technological, legal and environmental trends – that could affect OutsideClinic's future plans.",
      images: [
        { src: "evidence/k1-competitor-research.jpg", caption: "Competitor research board: landscape, comparison matrix, messaging, SWOT and PESTLE" },
      ],
    },
    { source: "Seasonal planning, OutsideClinic", date: "Nov 2026", text: "Our bookings drop sharply ahead of the winter holidays, as customers wait until the new year. Using this, we reduced acquisition spend for December and shifted focus to retargeting previous customers by email." },
    { source: "Audiology referrals workshop, OutsideClinic", date: "Apr 2026", text: "Internal data showed that cross-sales from Optics make up around 80% of our Audio database each month – a dependency we explored in a workshop to plan new ways of attracting Audio customers." },
    { source: "Competitor mapping, OutsideClinic", date: "Nov 2024", text: "During our early brand refresh talks, I helped map our main competitors with a SWOT analysis, then reviewed their best-performing campaigns to judge which ideas we could learn from." },
  ] },
  { code: "S15", category: "skill", title: "Brief stakeholders", description: "Interpret, communicate and brief internal or external stakeholders on digital business requirements.", status: "complete", evidence: [
    { project: "website-revamp", date: "Apr – Nov 2026", text: "On the website rebuild, I was the link between our partner design agency and internal stakeholders – creating and proofing concepts and content, communicating them internally and securing approvals." },
    { source: "SEO agency tender, OutsideClinic", date: "Feb 2026", text: "When we went out to tender for SEO, I ran a SEMrush audit of our website, highlighted the areas for improvement and used them to write the brief for agencies." },
    { source: "Refer-a-friend project, OutsideClinic", date: "Aug – Nov 2026", text: "On our refer-a-friend project, I co-hosted a day of back-to-back briefings with the Process Improvement, Contact Centre, Lab, Complaints Resolution and Scheduling teams to prepare the rollout." },
    {
      project: "brand-refresh",
      date: "Aug 2025 – Nov 2026",
      text: "On the brand refresh, I was the link between our creative agency and our directors – keeping next steps moving after the kick-off, following up with the agency after the discovery workshop, and setting up checkpoints around their schedule.",
      images: [
        { src: "evidence/k3-brand-refresh-next-steps.jpg", caption: "Marketing Operations Manager confirming I'd keep the brand refresh moving with the agency and directors (names redacted)" },
        { src: "evidence/k3-brand-refresh-workshop-thanks.jpg", caption: "My follow-up to the creative agency after the discovery workshop (names redacted)" },
      ],
    },
  ] },

  // KNOWLEDGE
  { code: "K1", category: "knowledge", title: "The disruptive digital environment", description: "The strategic implications of the disruptive digital environment.", status: "complete", evidence: [
    {
      source: "Competitor research, OutsideClinic",
      date: "Aug – Oct 2026",
      text: "AI has changed how we approach marketing strategy at OutsideClinic by making in-depth research faster and more cost-effective. I led the creation of a competitor analysis comparing each competitor's activity and positioning with our own. Using AI as a research assistant, I could review and cross-check multiple sources at once, producing a far more thorough breakdown of every competitor – including a comparison matrix, messaging comparison, SWOT and PESTLE – than would have been practical manually.",
      images: [
        { src: "evidence/k1-competitor-research.jpg", caption: "Competitor research board: landscape, comparison matrix, messaging, SWOT and PESTLE" },
      ],
    },
    { source: "AI search visibility, OutsideClinic", date: "Oct 2025", text: "With a colleague, I met an AI search visibility platform to explore how AI is changing search – in particular how OutsideClinic can appear in answers from AI assistants such as ChatGPT and Perplexity, as well as in traditional search engines." },
    { source: "The Marketing Meetup webinar", date: "Feb 2025", text: "The Marketing Meetup's webinar on AI agents showed me how quickly AI is changing marketing work. Since then I've changed how I use AI platforms day to day, and I have a clearer view of the complex work these agents can now support." },
    { source: "MAD//Fest London", date: "Jul 2025", text: "At MAD//Fest London, I heard from leading marketers and brands on how AI is reshaping marketing – one of several sources shaping how we use AI tools at OutsideClinic." },
  ] },
  { code: "K2", category: "knowledge", title: "Organic vs paid visibility", description: "Natural/organic and paid marketing to increase the visibility and promotion of websites.", status: "complete", evidence: [
    {
      source: "Careers website SEO, OutsideClinic",
      date: "Nov 2024",
      text: "I audited our Careers sub-domain and rewrote its meta titles and descriptions, raising its SEO optimisation score from around 75% to 90%.",
      images: [
        { src: "evidence/k2-careers-site-meeting-invite.jpg", caption: "My meeting invite setting the careers site goals, challenges and a technical SEO audit (names redacted)" },
      ],
    },
    { source: "Google Ads, OutsideClinic", date: "Nov 2024", text: "On the paid side, I refined our Google Ads keywords and locations to maximise lead volume, and removed keywords that consistently delivered poor conversion rates." },
    { source: "SEO agency tender, OutsideClinic", date: "Feb 2026", text: "When we tendered for an SEO agency to manage our organic visibility, I ran a SEMrush audit of the site and used it to write the agency brief." },
    {
      source: "Keyword performance dashboard, OutsideClinic",
      date: "May 2026",
      text: "On the paid side, I built a BI dashboard with our business analyst tracking keyword performance – brand versus competitor terms – by conversion rate, dispense rate and revenue, and asked our PPC agency to validate it against Google Ads before we shared it.",
      images: [
        { src: "evidence/s12-keyword-dashboard-email.jpg", caption: "My email asking our PPC agency to validate the keyword performance dashboard (names redacted)" },
      ],
    },
  ] },
  { code: "K3", category: "knowledge", title: "Brand theory in practice", description: "The leading marketing theorists and practitioners when managing and implementing brand equity, brand awareness and strategic brand management.", status: "complete", evidence: [
    {
      project: "brand-refresh",
      date: "Aug 2025 – Nov 2026",
      text: "On the brand refresh, I took part in the agency pitches to reposition our brand – its image, story and design – then worked as our main point of contact with our creative agency, managing sign-off on assets and copy until the new brand launched alongside our website on 11 November 2026. Direct Mail creative using the new brand visuals and tone of voice went on to achieve our highest response rate of the second half of FY26.",
      images: [
        { src: "evidence/k3-brand-refresh-next-steps.jpg", caption: "Marketing Operations Manager confirming I'd keep the brand refresh moving with the agency and directors (names redacted)" },
        { src: "evidence/k3-brand-refresh-workshop-thanks.jpg", caption: "My follow-up to the creative agency after the discovery workshop (names redacted)" },
      ],
    },
    { source: "Brand reputation research, OutsideClinic", date: "Oct 2024", text: "After a survey on our brand was shared internally, I joined the marketing team in investigating OutsideClinic's reputation within our target demographic, and the stigma attached to products such as hearing aids." },
    {
      project: "brand-refresh",
      date: "Aug 2025 – Nov 2026",
      text: "When our new brand launched on 11 November 2026, I created the announcement comms for all our social channels and internal media, introducing the brand to customers and colleagues.",
      images: [
        { src: "evidence/k3-new-website-instagram-post.jpg", caption: "Instagram post announcing our new website and brand" },
      ],
    },
    { source: "Social media handover, OutsideClinic", date: "Aug 2025", text: "When a new colleague took over social media, I trained her on our brand guidelines and our platform-specific tone of voice, so the brand stayed consistent across channels." },
  ] },
  { code: "K4", category: "knowledge", title: "Professional bodies & emerging trends", description: "Professional bodies and their insights into emerging technologies, trends and themes within the digital marketing environment.", status: "in-progress", evidence: [
    {
      source: "The Marketing Meetup webinar",
      date: "Feb 2025",
      text: "I regularly attend online discussions and webinars to keep up with emerging trends, particularly how AI is changing the digital marketing environment. For example, I attended The Marketing Meetup's webinar with Ashleigh Stearn, 'What do marketers need to know about AI agents?', on how to work effectively alongside AI agents. What I learned changed how I use AI platforms day to day, giving me a clearer understanding of the complexity of work these agents can support.",
      images: [
        { src: "evidence/k4-ai-agents-webinar-invite.jpg", caption: "Calendar booking for The Marketing Meetup webinar on AI agents" },
        { src: "evidence/k4-ai-agents-webinar-registration.jpg", caption: "Webinar registration confirmation" },
      ],
    },
    { source: "MAD//Fest London", date: "Jul 2025", text: "I attended MAD//Fest London with the marketing team – a day of talks from leading marketers and major brands on how they achieved success, including sessions on AI." },
    { source: "Industry trends research", date: "Jul 2025", text: "Over the summer, I researched the social media trends expected for 2025 to find an edge for OutsideClinic's social channels." },
    { source: "Agency mentoring, OutsideClinic", date: "Nov 2026", text: "When a senior figure from one of our agencies visited, I spent the day with him discussing the wider marketing environment, where the industry is heading and my own development." },
  ] },
  { code: "K5", category: "knowledge", title: "Customer insight & retention", description: "Customer insight, strategic relationships, acquisition and focus of customers, taking into account the customer experience and retention/loyalty.", status: "complete", evidence: [
    { project: "rebook-journey", date: "May 2025", text: "With our Process Improvement Manager, I designed an automated rebook journey for optics customers – reminders, information and guides researched to bring them back to our service. Within a few months, rebooks were up 50% month-on-month, increasing customer lifetime value." },
    {
      project: "hubspot-implementation",
      date: "Oct 2024 – Apr 2025",
      text: "Through the HubSpot implementation, I designed automated lifecycle journeys across email, SMS and print aimed at improving repeat purchase rate and customer lifetime value, applying my understanding of customer retention and loyalty.",
      images: [
        { src: "evidence/s3-hubspot-golive-update.jpg", caption: "My one-month HubSpot update to directors: conversion rates, cold-lead automation, staff trained and next steps (names and volumes redacted)" },
      ],
    },
    {
      source: "Customer journey mapping, OutsideClinic",
      date: "Oct 2026",
      text: "Mapping our end-to-end customer journey – from acquisition through to retention and churn – gave our new Head of Marketing a clear view of the full customer experience, including where customers are retained or lost.",
      images: [
        { src: "evidence/s1-customer-journey-map.jpg", caption: "Customer journey map built in FigJam: stages, channels, purpose and decision logic" },
      ],
    },
    { source: "Buyer personas, OutsideClinic", date: "Oct 2024", text: "I researched and built buyer personas for OutsideClinic – one optics and one audiology customer – covering demographics, income, lifestyle and goals, to sharpen how we target and speak to each group." },
  ] },
  { code: "K6", category: "knowledge", title: "B2B relationships via social", description: "How to foster business-to-business (B2B) marketing relationships through social media to launch products based on price and popularity.", status: "complete", evidence: [
    {
      source: "Hearing Dogs for Deaf People partnership",
      date: "Aug 2025",
      text: "I built and maintained a professional relationship with Hearing Dogs for Deaf People, OutsideClinic's charity of the year, acting as the key point of contact for partnership communications. I coordinated fundraising events and charity engagement activities, liaising with colleagues and the charity's fundraising team to make the partnership a success. This strengthened our relationship with a charity closely aligned to our hearing care services, while supporting brand awareness, community engagement and our social impact goals.",
      images: [
        { src: "evidence/k6-hearing-dogs-email.jpg", caption: "Correspondence with Hearing Dogs for Deaf People planning fundraising activity (contact details redacted)" },
      ],
    },
    {
      source: "LinkedIn, OutsideClinic",
      date: "Dec 2025",
      text: "We also use LinkedIn to support our B2B partnerships – for example, sharing The Care Workers' Charity's Winter Prize Draw from our company page to back a partner's fundraising for care workers across the UK.",
      images: [
        { src: "evidence/k6-care-workers-charity-linkedin.jpg", caption: "OutsideClinic LinkedIn post supporting a partner's charity prize draw" },
      ],
    },
    { source: "Hearing aid manufacturer partnership, OutsideClinic", date: "May – Aug 2026", text: "I built our relationship with one of our hearing aid manufacturers – chairing meetings to agree a calendar of projects and the marketing activity to support their product launches, including a new hearing aid range." },
    { source: "Paid Social agency onboarding, OutsideClinic", date: "Feb 2026", text: "I onboarded our new Paid Social agency and built a working relationship with them, learning paid social best practice and industry standards over several calls." },
  ] },
  { code: "K7", category: "knowledge", title: "Paid, owned & earned media", description: "The types of online and offline paid, owned and earned media, and how this works together.", status: "complete", evidence: [
    { source: "Paid and owned media, OutsideClinic", date: "Nov 2024", text: "After a lecture on the POEM model, I applied it at work: for paid media, I refined our Google Ads keywords and locations to maximise leads; for owned media, I audited our social channels and drafted new posts." },
    { source: "Frame range launch, OutsideClinic", date: "Jul – Aug 2025", text: "For our new frame range launch, I used owned and earned media together: a scheduled email series, new website pages, updated social content and retention journey, and PR outreach to local editorials." },
    { source: "PR workshop, OutsideClinic", date: "Oct 2026", text: "To grow organic bookings without extra spend, I co-ran a PR workshop: reviewing our best-performing past PR and industry examples, building a contact list of relevant publications, and planning earned-media pieces around sponsored months, charity work and awareness activity." },
    {
      source: "Local PR strategy, OutsideClinic",
      date: "Nov 2025",
      text: "When a joint-venture partner had a shortage of patients in South Scotland, I connected them with our PR specialist and shared our local PR strategy – using earned media to stimulate bookings in the area far more cost-effectively than paid channels.",
      images: [
        { src: "evidence/k7-local-pr-strategy-email.jpg", caption: "My email connecting a joint-venture partner with our PR specialist and local PR strategy (names redacted)" },
      ],
    },
  ] },
  { code: "K8", category: "knowledge", title: "Regulation, data protection & ethics", description: "Digital marketing regulatory requirements, data protection, compliance and ethics, both national and international.", status: "complete", evidence: [
    {
      source: "GDPR permissions review, OutsideClinic",
      date: "Sep – Oct 2025",
      text: "I found that we didn't hold the correct permissions for some marketing contacts, so I worked with our Data Protection Officer to rewrite the GDPR consent wording on our online booking form and in our contact centre script. Our IT Director asked me to set out the exact script and webform wording so he could assess any database or application changes needed.",
      images: [
        { src: "evidence/k8-gdpr-it-director-email.jpg", caption: "Our IT Director asking me for the exact customer script and webform wording on communication preferences (names redacted)" },
      ],
    },
    { source: "CRM content & data protection, OutsideClinic", date: "Sep 2024 – present", text: "Data protection and ethics are at the forefront of every campaign I run. As the lead on all content creation in our CRM, I work with our Data Protection Officer to create new privacy policies, agree terms and conditions, and update existing policies, so that how we collect and use customer data is compliant and transparent." },
    { source: "Hearing centre promotion, OutsideClinic", date: "Jan 2026", text: "For the Bury St Edmunds door drop, I worked with our data supplier to make sure the household data and demographic targeting we used were sourced and handled in line with GDPR." },
    { source: "Digital Marketing Executive, OutsideClinic", date: "Sep 2024 – present", text: "Because we market healthcare services, I check ad and direct mail copy against the ASA/CAP rules on health claims – focusing on the experience and benefits of our service rather than making clinical promises." },
  ] },
  { code: "K9", category: "knowledge", title: "International & multichannel marketing", description: "The Digital Marketing environment for International marketing and multichannel marketing, for agencies as well as client.", status: "complete", evidence: [
    {
      source: "Agency placement, London",
      date: "Jul 2026",
      text: "I spent three days working alongside our creative agency and its digital arm in their London office, seeing campaign work from the agency side as well as the client side.",
      images: [
        { src: "evidence/k9-agency-placement-email.jpg", caption: "Creative agency confirming my week working in their London office (names and agency redacted)" },
      ],
    },
    { source: "Acquisition channels, OutsideClinic", date: "Oct 2025 – present", text: "Since October 2025, I've run the day-to-day of all our acquisition channels – Direct Mail, cold email, PAM, Paid Social and PPC – managing the agencies behind them from the client side." },
    { source: "Agency pitches, OutsideClinic", date: "Aug 2025 – Apr 2026", text: "I've sat on the client side of agency pitches for both our brand repositioning and our website and CRO project, where I was project owner." },
    { source: "Paid Social agency onboarding, OutsideClinic", date: "Feb 2026", text: "I onboarded our Paid Social agency, briefing them on OutsideClinic and agreeing how we'd work together." },
  ] },
  { code: "K10", category: "knowledge", title: "Stakeholder & commercial awareness", description: "Stakeholder and customer requirements, commercial awareness and business improvement processes that are relevant to campaign management.", status: "complete", evidence: [
    { project: "print-supplier-transition", date: "Aug – Nov 2026", text: "Our print supplier change was driven by a business-wide push for savings. I took part in the conversations with candidate suppliers and helped prepare the key documents and payment plans, so the final choice met our commercial needs." },
    { source: "Audiology commercial journey project, OutsideClinic", date: "May – Jun 2026", text: "On the Audiology commercial journey project, I used Lean and Kaizen process improvement principles with our Process Improvement Officer to plan the work and workflows, then reviewed each person's progress at a follow-up two weeks later." },
    {
      project: "brand-refresh",
      date: "Aug 2025 – Nov 2026",
      text: "After our brand discovery workshop, I checked the agency's timeline with our directors and set up internal work-in-progress meetings around its deadlines, so the project fitted the business's needs and availability.",
      images: [
        { src: "evidence/k3-brand-refresh-wip-request.jpg", caption: "Request for me to check the agency schedule with directors and set up internal WIP meetings (names redacted)" },
        { src: "evidence/k3-brand-refresh-workshop-thanks.jpg", caption: "My follow-up to the creative agency after the discovery workshop (names redacted)" },
      ],
    },
    { project: "website-revamp", date: "Apr – Nov 2026", text: "On the website rebuild, I aligned internal stakeholders and secured approvals, balancing their requirements with the delivery timeline." },
  ] },
  { code: "K11", category: "knowledge", title: "Digital & interface design", description: "Digital graphic design, interface design, and authoring.", status: "complete", evidence: [
    {
      project: "website-revamp",
      date: "Apr – Nov 2026",
      text: "On the new website, I reviewed design, copy and content with our agency – refining the site for the new branding and tailoring its headless CMS to how we work.",
      images: [
        { src: "evidence/k3-new-website-instagram-post.jpg", caption: "Instagram post announcing our new website and brand" },
      ],
    },
    { source: "Website content, OutsideClinic", date: "Nov 2024", text: "I wrote blogs on myopia and hyperopia for our audience and built landing pages for our Meta ad campaigns, authoring the content and layout for each." },
    { source: "Careers website relaunch, OutsideClinic", date: "Feb 2026", text: "I revamped our careers website and set it live on its new platform, authoring the updated content and case studies in line with our new tone of voice and colours." },
    { source: "Social media, OutsideClinic", date: "Jun 2025", text: "When I took on social media, I designed our posts in Adobe Express and planned them in a ClickUp content calendar." },
  ] },
  { code: "K12", category: "knowledge", title: "User experience", description: "The user experience, and how to maximise engagement.", status: "complete", evidence: [
    {
      project: "webform-relaunch",
      date: "Nov 2025 – Feb 2026",
      text: "Our webform's unclear purpose – part booking, part enquiry – caused funnel leakage and drop-outs. I led its redesign with our web development agency to streamline the form and reduce friction, using insight and data to shape the new design. Early results showed first-step completion almost doubling, with completion from paid search and on mobile both improving.",
      images: [
        { src: "evidence/s10-webform-results-email.jpg", caption: "Paid media agency's early results for the relaunched webform, by traffic source and device (names and agency redacted)" },
      ],
    },
    {
      project: "website-revamp",
      date: "Apr – Nov 2026",
      text: "I worked through the UX of our new website with our agency in workshops and design reviews, refining navigation and the e-commerce journey before launch. After launch, our form completion rate rose by 44% month on month and our bounce rate fell by 15%.",
      images: [
        { src: "evidence/k3-new-website-instagram-post.jpg", caption: "Instagram post announcing our new website and brand" },
      ],
    },
    { source: "Careers website relaunch, OutsideClinic", date: "Feb 2026", text: "When relaunching our careers website, I simplified the user journey around two clear calls to action – apply for a job, or call to enquire – and refreshed the case studies so they were accurate and engaging." },
    { source: "Website UX review, OutsideClinic", date: "Feb 2026", text: "Ahead of our rebrand, I reviewed our current website's UX and UI so the new site would keep clear navigation and accessible text and colours." },
  ] },
  { code: "K13", category: "knowledge", title: "Funnels, segmentation & attribution", description: "Segmentation, targeting and application of sales funnel, path to purchase, and customer attribution.", status: "complete", evidence: [
    {
      source: "Customer journey mapping, OutsideClinic",
      date: "Oct 2026",
      text: "I mapped OutsideClinic's full customer journey in FigJam – every touchpoint from first interest to retention – tagging each step as awareness, conversion, loyalty or retention to show the path to purchase and beyond.",
      images: [
        { src: "evidence/s1-customer-journey-map.jpg", caption: "Customer journey map built in FigJam: stages, channels, purpose and decision logic" },
      ],
    },
    {
      source: "Hearing centre promotion, OutsideClinic",
      date: "Jan 2026",
      text: "For the Bury St Edmunds hearing centre campaign, I worked with a data supplier to target households within a 20-minute drive of the centre, segmented by age (70+) and retail habits.",
      images: [
        { src: "evidence/s2-bury-hearing-centre-email.jpg", caption: "Campaign update to stakeholders: targeting, creative sign-off and delivery (names redacted)" },
        { src: "evidence/b7-door-drop-rationale.jpg", caption: "My door-drop rationale: narrowing the catchment and audience step by step (costs redacted)" },
      ],
    },
    { source: "Email journey mapping, OutsideClinic", date: "Oct 2024", text: "I mapped our email marketing against each stage of the customer journey – pre-sale, during sale and after sale – planning content for each path, such as re-engagement offers after a cancellation and educational content before a test rather than a hard sell." },
    {
      project: "hubspot-implementation",
      date: "Oct 2024 – Apr 2025",
      text: "In HubSpot, I built bespoke sales pipelines, funnels and segmented customer journeys, mapping the customer's path to purchase and the follow-up that encourages repeat purchases.",
      images: [
        { src: "evidence/s3-hubspot-golive-update.jpg", caption: "My one-month HubSpot update to directors: conversion rates, cold-lead automation, staff trained and next steps (names and volumes redacted)" },
      ],
    },
  ] },
  { code: "K14", category: "knowledge", title: "E-commerce fundamentals", description: "E-commerce and the importance of product descriptions, images, site layout and what makes a good online shopping experience.", status: "complete", evidence: [
    {
      source: "Online shop strategy project, OutsideClinic",
      date: "Apr – May 2025",
      text: "I contributed to a strategic e-commerce project on the future of OutsideClinic's online shop. Working with internal stakeholders and external digital agencies, I put together the initial slide deck on price ranges and products we could introduce, and supported customer journey mapping, market and competitor analysis, website UX reviews, Google Analytics evaluation and replatforming considerations. The project assessed how improvements to the shopping experience – product categorisation, payment options and site functionality – could increase conversions and support business growth, deepening my understanding of e-commerce fundamentals from customer experience to commercial website optimisation.",
      images: [
        { src: "evidence/shop-whats-going-wrong.jpg", caption: "Slide from my deck: diagnosing the shop's issues – products, pricing, system and visibility" },
        { src: "evidence/shop-pricing-benchmark.jpg", caption: "Slide: price benchmarking against competitors and retailers" },
        { src: "evidence/shop-future-products.jpg", caption: "Slide: future product categories backed by UK demand data" },
        { src: "evidence/k14-online-shop-email.jpg", caption: "Project kick-off email to agency partners, with my initial slide deck (contacts and figures redacted)" },
      ],
    },
    { project: "website-revamp", date: "Apr – Nov 2026", text: "In workshops with our agency, I worked through the e-commerce sub-section of our new website – how products are presented and how the shopping journey works." },
    { project: "website-revamp", date: "Apr – Nov 2026", text: "Before our new website launched on 11 November 2026, I checked the e-commerce side was working end to end, alongside visual style, links and team accounts." },
    { source: "Frame range launch, OutsideClinic", date: "Jul – Aug 2025", text: "For our new frame range, we created new website pages to present the refreshed range of frames and lenses ahead of the launch." },
  ] },

  // BEHAVIOURS – part of the standard, so kept for completeness, but
  // deliberately not the focus of this portfolio (see filter default in script.js)
  { code: "B1", category: "behaviour", title: "Communication", description: "Ability to communicate and actively listen at all levels.", status: "complete", evidence: [
    { source: "Refer-a-friend project, OutsideClinic", date: "Aug – Nov 2026", text: "On our refer-a-friend project, I co-hosted a day of back-to-back briefings with five departments – Process Improvement, Contact Centre, Lab, Complaints Resolution and Scheduling – to prepare the rollout." },
    { source: "Hearing aid manufacturer partnership, OutsideClinic", date: "May – Aug 2026", text: "I chaired two meetings between OutsideClinic and one of our hearing aid manufacturers, agreeing a calendar of upcoming projects and supporting marketing activity." },
    { source: "Social media handover, OutsideClinic", date: "Aug 2025", text: "When a new colleague took over social media, I spent a day training her on our tone of voice, the ideas we were testing and our brand guidelines." },
    {
      source: "Halloween social campaign, OutsideClinic",
      date: "Oct 2025",
      text: "I took my Halloween competition idea to our Director of Customer Services, explained its purpose and prize approach, and after approval coordinated with HR and colleagues across our sites, including Glasgow.",
      images: [
        { src: "evidence/s4-halloween-proposal-email.jpg", caption: "My proposal for the Halloween competition, including the prize approach (names redacted)" },
        { src: "evidence/s4-halloween-approval-email.jpg", caption: "Director approval for my Halloween competition proposal (names redacted)" },
      ],
    },
  ] },
  { code: "B2", category: "behaviour", title: "Resilience & teamwork", description: "Ability to work under pressure and unsupervised, and interact effectively within teams.", status: "complete", evidence: [
    { source: "Acquisition channels, OutsideClinic", date: "Oct 2025 – present", text: "When my line manager left in October 2025 and the team shrank from seven people to two, I took on day-to-day ownership of all acquisition channels – Direct Mail, cold email, PAM, Paid Social and PPC – working largely unsupervised and bringing in agency support to keep delivery on track." },
    {
      source: "Seasonal email campaign, OutsideClinic",
      date: "Nov 2026",
      text: "With December spend reduced but booking targets unchanged, I spent a full day building six emails with follow-ups and journeys so they were ready to deliver bookings on time.",
      images: [
        { src: "evidence/s3-email-quote-not-purchased.jpg", caption: "Email I created for customers who had a hearing test but didn't buy" },
        { src: "evidence/s3-email-booked-not-tested.jpg", caption: "Email I created for customers who booked a hearing visit that didn't go ahead" },
      ],
    },
    { project: "website-revamp", date: "Apr – Nov 2026", text: "On launch day for our new website, I handled last-minute refinements around the DNS switch, released the launch comms, and fixed teething issues as they were raised." },
    { project: "webform-relaunch", date: "Nov 2025 – Feb 2026", text: "On the webform relaunch, I worked across teams – an external agency and our internal IT department – to deliver the project." },
  ] },
  { code: "B3", category: "behaviour", title: "Inclusion & impact awareness", description: "Consider the impact of work on others, especially where related to culture, diversity and equality.", status: "complete", evidence: [
    { source: "Brand reputation research, OutsideClinic", date: "Oct 2024", text: "Researching how our brand is seen within our target demographic showed the stigma some customers feel around hearing aids – something I keep in mind so our marketing is sensitive to it." },
    { source: "Field research, OutsideClinic", date: "Apr 2026", text: "I spent a day in field appointments with one of our optometrists to understand our customers – many of them older people seen in their own homes – so our marketing stays respectful and relevant to them." },
    { source: "Website UX review, OutsideClinic", date: "Feb 2026", text: "Ahead of our rebrand, I reviewed the website with accessibility in mind – checking for clear navigation and accessible text and colours for all users." },
    {
      source: "Halloween social campaign, OutsideClinic",
      date: "Oct 2025",
      text: "I proposed our Halloween competition as a way to bring colleagues together after an office move, opened it to every site including our Glasgow team, and suggested a prize winners could pass on to someone else if they preferred.",
      images: [
        { src: "evidence/s4-halloween-proposal-email.jpg", caption: "My proposal for the Halloween competition, including the prize approach (names redacted)" },
        { src: "evidence/b3-halloween-glasgow-reply.jpg", caption: "Our Glasgow site joining in and sending photos for social (names redacted)" },
      ],
    },
  ] },
  { code: "B4", category: "behaviour", title: "Quality & deadlines", description: "Demonstrate business disciplines and compliance with procedures and principles to ensure work is of high quality and fit for purpose, with high attention to detail and the ability to work to deadlines.", status: "complete", evidence: [
    { project: "website-revamp", date: "Apr – Nov 2026", text: "Before our new website went live on 11 November 2026, I ran final checks across the site – visual style, dead links, team accounts and the e-commerce journey – to make sure the launch was smooth." },
    {
      project: "hubspot-implementation",
      date: "Oct 2024 – Apr 2025",
      text: "Before HubSpot went live on 28 April 2025, I rigorously tested every integration and customer journey to make sure they flowed correctly, and delivered the implementation with staff training built in.",
      images: [
        { src: "evidence/s3-hubspot-golive-update.jpg", caption: "My one-month HubSpot update to directors: conversion rates, cold-lead automation, staff trained and next steps (names and volumes redacted)" },
      ],
    },
    {
      project: "brand-refresh",
      date: "Aug 2025 – Nov 2026",
      text: "On the brand refresh, I managed sign-off on assets and copy, flagged and requested changes where needed, and held the line on deadlines once designs were locked.",
      images: [
        { src: "evidence/k3-brand-refresh-wip-request.jpg", caption: "Request for me to check the agency schedule with directors and set up internal WIP meetings (names redacted)" },
      ],
    },
    {
      project: "print-supplier-transition",
      date: "Aug – Nov 2026",
      text: "Leading the client side of our print supplier transition, I documented the process and transition plan with the new supplier and set up data proofing and mapping, so every mailing met our standards from the first run in November 2026.",
      images: [
        { src: "evidence/s6-print-sftp-email-aug.jpg", caption: "Implementation plan and SFTP account questions from the print supplier (names and supplier redacted)" },
      ],
    },
  ] },
  { code: "B5", category: "behaviour", title: "Integrity & data security", description: "Show integrity and respect for confidentiality and data security in work and personal situations.", status: "complete", evidence: [
    {
      source: "CRM content & data protection, OutsideClinic",
      date: "Sep 2024 – present",
      text: "Integrity and data security are central to how I work. As CRM content lead, I collaborate closely with our Data Protection Officer on privacy policies and terms and conditions, and make sure customer data is only ever used in the ways customers have agreed to.",
      images: [
        { src: "evidence/k8-gdpr-it-director-email.jpg", caption: "Our IT Director asking me for the exact customer script and webform wording on communication preferences (names redacted)" },
      ],
    },
    {
      project: "print-supplier-transition",
      date: "Aug – Nov 2026",
      text: "Leading the client side of our move to a new print supplier, I set up secure SFTP transfer of the customer data used in our mailings, with data proofing and mapping to protect its accuracy.",
      images: [
        { src: "evidence/s6-print-sftp-email-aug.jpg", caption: "Implementation plan and SFTP account questions from the print supplier (names and supplier redacted)" },
      ],
    },
    { project: "hubspot-implementation", date: "Oct 2024 – Apr 2025", text: "During the HubSpot implementation, I made sure customer data was migrated and stored securely, with access restricted by role so staff could only see the records they needed." },
    { source: "Digital Marketing Executive, OutsideClinic", date: "Sep 2024 – present", text: "I respect commercial confidentiality – keeping internal performance figures out of external materials, and redacting colleague and customer details from anything shared publicly, including the evidence in this portfolio." },
  ] },
  { code: "B6", category: "behaviour", title: "CPD & enthusiasm", description: "Be enthusiastic and have a thorough and flexible approach to work and to personal development through CPD and life-long learning.", status: "complete", evidence: [
    { source: "University of Portsmouth", date: "Ongoing", text: "I'm studying for a BA (Hons) Digital Marketing degree apprenticeship at the University of Portsmouth alongside my full-time role, applying what I learn to my day-to-day work." },
    {
      source: "Agency placement, London",
      date: "Jul 2026",
      text: "I arranged to spend three days working with our creative agency and its digital arm in their London office, to learn how an agency runs its work.",
      images: [
        { src: "evidence/k9-agency-placement-email.jpg", caption: "Creative agency confirming my week working in their London office (names and agency redacted)" },
      ],
    },
    { source: "Data analysis learning, OutsideClinic", date: "Oct 2025 – Oct 2026", text: "I've spent time learning from our in-house data analyst – building Power BI dashboards and understanding the theory behind data analysis – to strengthen how I track campaign performance and ROI." },
    { source: "Process improvement pilot, OutsideClinic", date: "Jun 2026", text: "I volunteered for a process improvement pilot run by a colleague, learning the theory and practical skills of process improvement and how they apply at OutsideClinic." },
  ] },
  { code: "B7", category: "behaviour", title: "Structured problem solving", description: "Logical thinking and a creative approach to problem solving to systematically analyse and apply structured techniques to complex systems and situations.", status: "complete", evidence: [
    {
      source: "Direct Mail creative refresh, OutsideClinic",
      date: "Mar 2026",
      text: "When Direct Mail – our main lead source – dropped in performance from November 2025, I worked through the possible causes and identified creative fatigue, as our creative had barely changed in two years. I proposed a quarterly creative calendar, which was agreed, and worked with an external agency on new creative for our May mailing. Our February test supported this: a new creative delivered a weighted average order value 46% higher than our long-running control, and outperformed it in every audience variant.",
      images: [
        { src: "evidence/s10-creative-test-results.jpg", caption: "Direct Mail creative test from my tracker: new 'Y' creative against our control (figures blurred)" },
      ],
    },
    { source: "Audiology commercial journey project, OutsideClinic", date: "May – Jun 2026", text: "On the Audiology commercial journey project, I helped apply Lean and Kaizen techniques to map the journey and build workflows, then created email templates for the Audio Sales team and automated journeys for when customers miss our calls." },
    { project: "webform-relaunch", date: "Nov 2025 – Feb 2026", text: "I traced customer drop-outs on our webform to its unclear purpose – part booking, part enquiry – and fixed it by giving the form one clear direction and removing friction." },
    {
      source: "Hearing centre promotion, OutsideClinic",
      date: "Jan 2026",
      text: "Our inherited hearing centres posed a new problem: driving footfall to a physical store when our model is built on home visits. I tested it with a single-centre pilot in Bury St Edmunds and narrowed the audience step by step – a 25-mile radius could mean a 55-minute drive for our older customers, so I cut it to a 20-minute drive and overlaid MOSAIC groups, age 70+ and retail footprint, taking the target from over 430,000 households to around 49,000. I then projected results from industry-average response rates.",
      images: [
        { src: "evidence/b7-door-drop-rationale.jpg", caption: "My door-drop rationale: narrowing the catchment and audience step by step (costs redacted)" },
        { src: "evidence/s2-bury-hearing-centre-email.jpg", caption: "My update to stakeholders on targeting, sign-off and delivery (names redacted)" },
      ],
    },
  ] },
];
