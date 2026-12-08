// AdTech Academy content. Each lesson: id, title, emoji, img, time, intro, sections[], jargon[], example, check[]
window.TRACKS = [
  { id: "entry", name: "Beginner", emoji: "🌱", color: "#34d399", blurb: "Learn the vocabulary, the players and how an ad gets from advertiser to screen." },
  { id: "intermediate", name: "Intermediate", emoji: "🚀", color: "#818cf8", blurb: "Run campaigns: trafficking, targeting, optimisation, measurement, troubleshooting." },
  { id: "professional", name: "Professional", emoji: "🏆", color: "#f472b6", blurb: "Strategy: supply path, yield, identity, attribution models, privacy, leadership." }
];

window.MODULES = [
/* ============================ ENTRY ============================ */
{
 id: "m1", track: "entry", title: "Advertising Basics", emoji: "📣", lessons: [
 {
  id: "l1-1", title: "What is Digital Advertising?", emoji: "🌐", img: "ecosystem.png", time: 6,
  intro: "Digital advertising is paying to show messages to people on websites, apps, video and connected TVs. What makes it different from TV or print is that it can be targeted, measured and changed in real time.",
  sections: [
   { h: "Why it matters", p: "Every free website, app and video you use is mostly paid for by ads. Advertisers want customers, publishers want revenue, and users want free content. Ad tech is the plumbing that connects these three." },
   { h: "Traditional vs digital", list: ["Traditional (TV, print, radio, billboards): you buy a time slot or space and hope the right people see it.", "Digital: you can choose who sees it (age, interests, location), how often, and pay only for results such as clicks or sales.", "Digital reports are near real-time; TV ratings arrive weeks later."] },
   { h: "The three big groups", list: ["Advertisers (buy side): companies who want to promote something.", "Publishers (sell side): owners of websites, apps and channels that have space for ads.", "Users: the audience. Everything is built to reach them."] }
  ],
  jargon: [
   { t: "Impression", d: "One time an ad is loaded and shown. If the same person sees it 3 times, that is 3 impressions." },
   { t: "Inventory", d: "The ad space a publisher has available to sell. Also called supply." },
   { t: "Creative", d: "The actual ad file: image, video, HTML or text." },
   { t: "Campaign", d: "A set of ads with a goal, budget, dates and targeting." },
   { t: "Targeting", d: "Choosing who should see the ad." }
  ],
  example: "A shoe brand wants to sell running shoes in Bengaluru. It runs a 2-week campaign with a banner creative, targeted at people aged 20–40 interested in fitness, in Bengaluru, and sets a budget of ₹2,00,000.",
  check: [
   { q: "A publisher's available ad space is called…", o: ["Creative", "Inventory", "Campaign", "Impression"], a: 1, why: "Inventory (supply) is what a publisher has to sell." },
   { q: "One ad shown one time to one person is…", o: ["A click", "A conversion", "An impression", "A campaign"], a: 2, why: "An impression is a single ad view served." }
  ]
 },
 {
  id: "l1-2", title: "The Players: Advertiser, Agency, Publisher, Retailer, Brand", emoji: "🤝", img: "buy_sell_side.png", time: 8,
  intro: "Before tools and acronyms, know who the people and companies are. Most confusion in ad ops comes from not knowing which side someone is on.",
  sections: [
   { h: "Advertiser vs brand", p: "A brand is the product or name consumers know (for example a soft drink). The advertiser is whoever pays for the ad; often the brand's company. One advertiser can own many brands." },
   { h: "Agency", p: "Agencies plan and buy media for advertisers. Types: full-service, media agency, creative agency, performance agency, and independent trading desks. Agencies usually earn a fee or commission and sometimes buy inventory themselves and resell it (principal-based buying)." },
   { h: "Publisher", p: "Owns the audience and the space: news sites, apps, streaming services, social platforms, even retailers. Publishers want the highest revenue without hurting user experience." },
   { h: "Retailer / retail media", p: "Retailers like Amazon, Walmart or Flipkart now sell ad space on their own sites and apps, using their shopper purchase data. This is called retail media and is one of the fastest growing areas." },
   { h: "Buy side vs sell side", list: ["Buy side: advertiser, agency, trading desk, DSP.", "Sell side: publisher, publisher ad server, SSP, ad network."] }
  ],
  jargon: [
   { t: "Buy side", d: "Everyone who spends money on ads." },
   { t: "Sell side", d: "Everyone who earns money from selling ad space." },
   { t: "Trading desk", d: "A team (often inside an agency group) that runs programmatic buying." },
   { t: "Retail media", d: "Ads sold on a retailer's own properties using shopper data." },
   { t: "Principal-based buying", d: "Agency buys inventory in bulk and resells it to clients at a markup." }
  ],
  example: "Nike (brand and advertiser) hires a media agency. The agency buys ad space on a news site (publisher) and on a grocery retailer's app (retail media) using a DSP.",
  check: [
   { q: "A DSP belongs to which side?", o: ["Sell side", "Buy side", "Neither", "User side"], a: 1, why: "Demand-side platforms are used by buyers." },
   { q: "Retail media means…", o: ["Ads on TV news", "Ads sold on a retailer's own sites and apps", "Printing ads in shops", "Ad agencies for stores"], a: 1, why: "Retailers monetise their audience and shopper data with ads." }
  ]
 },
 {
  id: "l1-3", title: "Channels & Formats", emoji: "📺", img: "funnel.png", time: 8,
  intro: "Channels are where ads appear; formats are how they look. Choose them by the goal you are chasing.",
  sections: [
   { h: "Main channels", list: ["Display: banners and rich media on sites and apps.", "Video: in-stream (pre/mid/post-roll), out-stream, YouTube-type platforms.", "CTV / OTT: ads on connected TVs and streaming services.", "Native: ads that match the look of the page.", "Search: text ads on search results (SEM).", "Social: ads inside social feeds and stories.", "Audio / podcast / digital out-of-home (DOOH).", "Email, SMS, push notifications."] },
   { h: "Common display sizes (IAB)", list: ["300x250 Medium Rectangle", "728x90 Leaderboard", "320x50 Mobile banner", "160x600 Wide Skyscraper", "300x600 Half Page", "970x250 Billboard"] },
   { h: "Funnel thinking", p: "Top of funnel builds awareness, the middle builds consideration, the bottom drives conversion, and after that you work on loyalty. The picture above matches channel and metric to each stage." }
  ],
  jargon: [
   { t: "CTV", d: "Connected TV: internet-connected TV screens, including smart TVs and streaming sticks." },
   { t: "OTT", d: "Over-the-top: content delivered over the internet instead of cable." },
   { t: "Pre-roll", d: "A video ad that plays before the content." },
   { t: "Out-stream", d: "Video ad that plays inside an article, not within a video player." },
   { t: "DOOH", d: "Digital out-of-home: digital billboards and screens in public places." },
   { t: "IAB", d: "Interactive Advertising Bureau: sets industry standards for formats and measurement." }
  ],
  example: "A launch of a new phone uses CTV and video for awareness, search for consideration, and retargeting display for conversion.",
  check: [
   { q: "Which format plays before the main video content?", o: ["Out-stream", "Pre-roll", "Native", "Skyscraper"], a: 1, why: "Pre-roll plays before the content starts." },
   { q: "Which is most suitable for awareness?", o: ["Retargeting", "Reach-focused video / CTV", "Loyalty emails", "Branded search only"], a: 1, why: "Awareness aims for broad reach." }
  ]
 }
]},
{
 id: "m2", track: "entry", title: "Pricing & Metrics", emoji: "💰", lessons: [
 {
  id: "l2-1", title: "Buying Models: CPM, CPC, CPA and more", emoji: "🏷️", img: "pricing.png", time: 9,
  intro: "Ads are sold in different ways. Knowing how each model works is basic to every ad ops and analyst job.",
  sections: [
   { h: "The models", list: ["CPM: cost per mille (1,000 impressions). Used for awareness.", "CPC: cost per click. Used for traffic.", "CPA / CPL: cost per acquisition or lead. Used for performance.", "CPV / CPCV: cost per view / completed view for video.", "Flat fee / sponsorship: fixed price for a time period or placement."] },
   { h: "The formulas", list: ["CPM = (Cost ÷ Impressions) × 1000", "CTR = Clicks ÷ Impressions × 100%", "CPC = Cost ÷ Clicks", "CPA = Cost ÷ Conversions", "eCPM = (Revenue ÷ Impressions) × 1000"] },
   { h: "Why eCPM matters", p: "A publisher might sell one slot at CPC and another at CPM. eCPM turns every deal into 'revenue per 1000 impressions' so they can be compared." },
   { h: "Who takes the risk?", p: "With CPM the advertiser carries performance risk. With CPA the publisher or network carries it. That is why CPA rates are usually higher per conversion." }
  ],
  jargon: [
   { t: "CPM", d: "Cost per thousand impressions (M = mille, Latin for thousand)." },
   { t: "eCPM", d: "Effective CPM: a common yardstick to compare revenue across pricing models." },
   { t: "CTR", d: "Click-through rate: clicks divided by impressions." },
   { t: "CVR", d: "Conversion rate: conversions divided by clicks (or visits)." },
   { t: "ROAS", d: "Return on ad spend: revenue ÷ ad cost." },
   { t: "CPCV", d: "Cost per completed view for video." }
  ],
  example: "Spend ₹10,000, get 500,000 impressions and 1,000 clicks and 50 sales. CPM = ₹20. CTR = 0.2%. CPC = ₹10. CPA = ₹200.",
  check: [
   { q: "₹5,000 spent for 250,000 impressions. CPM?", o: ["₹5", "₹20", "₹50", "₹200"], a: 1, why: "5,000 ÷ 250,000 × 1000 = ₹20." },
   { q: "100 clicks from 20,000 impressions. CTR?", o: ["0.5%", "5%", "0.05%", "2%"], a: 0, why: "100 ÷ 20,000 = 0.005 = 0.5%." }
  ]
 },
 {
  id: "l2-2", title: "Core Metrics & Viewability", emoji: "📊", img: "viewability.png", time: 8,
  intro: "Numbers tell you if a campaign works. Learn the metric families and what each can and cannot tell you.",
  sections: [
   { h: "Delivery metrics", list: ["Impressions served, reach (unique users), frequency (impressions per user).", "Pacing: is the campaign spending at the planned speed?"] },
   { h: "Engagement metrics", list: ["Clicks, CTR, video completion rate, quartile views, engagement rate."] },
   { h: "Outcome metrics", list: ["Conversions, CVR, CPA, ROAS, revenue, LTV (lifetime value)."] },
   { h: "Quality metrics", list: ["Viewability: did the ad have a chance to be seen?", "Invalid traffic (IVT): bots and fraud.", "Brand safety: is the ad next to suitable content?"] },
   { h: "Measured vs viewable", p: "Measured impressions are those where a measurement tool could tell if the ad was viewable. Viewable % = viewable ÷ measured. Using total impressions as the base is a common mistake." }
  ],
  jargon: [
   { t: "Reach", d: "Number of unique people who saw the ad." },
   { t: "Frequency", d: "Average times each person saw the ad." },
   { t: "Viewability", d: "Share of impressions that met the visibility standard." },
   { t: "IVT", d: "Invalid traffic: non-human or accidental traffic. GIVT = general, SIVT = sophisticated." },
   { t: "Brand safety", d: "Keeping ads away from harmful or unsuitable content." },
   { t: "Pacing", d: "How fast a budget or impression goal is being delivered." }
  ],
  example: "Campaign served 1,000,000 impressions; 900,000 were measured; 540,000 were viewable. Viewability = 540,000 ÷ 900,000 = 60%.",
  check: [
   { q: "MRC display viewability standard?", o: ["100% for 5s", "50% pixels for 1s", "25% for 1s", "75% for 3s"], a: 1, why: "At least 50% of pixels for at least 1 second." },
   { q: "Viewable % should be calculated on…", o: ["All served impressions", "Measured impressions", "Clicks", "Conversions"], a: 1, why: "Only measured impressions can be judged." }
  ]
 }
]},
{
 id: "m3", track: "entry", title: "The Ad Tech Stack", emoji: "⚙️", lessons: [
 {
  id: "l3-1", title: "Ad Servers", emoji: "🖥️", img: "adserver.png", time: 8,
  intro: "The ad server is the decision-maker and counter of ad delivery. Almost every ad you see passes through one.",
  sections: [
   { h: "Two kinds", list: ["Publisher (sell-side) ad server: decides which ad fills a slot on the site, e.g. Google Ad Manager.", "Advertiser (buy-side / third-party) ad server: hosts creatives, tracks impressions and clicks across publishers, e.g. Campaign Manager 360, Innovid, Flashtalking."] },
   { h: "What it does", list: ["Stores and serves creatives.", "Applies targeting, frequency caps and pacing.", "Chooses between competing line items using priority.", "Counts impressions and clicks (the 'source of truth' for billing).", "Provides reports."] },
   { h: "Key structure (Ad Manager style)", list: ["Order: the deal with an advertiser.", "Line item: the targeting, dates, price and goal.", "Creative: the ad file attached to the line item.", "Ad unit: the slot on the page.", "Placement: a group of ad units."] },
   { h: "Priority order (typical)", p: "Sponsorship > Standard (guaranteed) > Network > Bulk > Price priority > House. Higher priority gets served first." }
  ],
  jargon: [
   { t: "Line item", d: "Specifies targeting, dates, rate and goal for an ad within an order." },
   { t: "Ad tag", d: "A snippet of code placed on the page that requests an ad." },
   { t: "Frequency cap", d: "Limit on how often one user sees the same ad." },
   { t: "House ad", d: "A publisher's own promotion used as fallback when no paid ad is available." },
   { t: "Third-party tag", d: "A tag from an outside ad server that the publisher server calls to get the creative." },
   { t: "Trafficking", d: "Setting up the campaign in the ad server." }
  ],
  example: "A publisher has a sponsorship line item for a bank (priority 4) and an AdX line item (lower). The bank's line item wins whenever the user meets targeting.",
  check: [
   { q: "Which usually wins in a normal priority setup?", o: ["House", "Sponsorship", "Price priority", "Network"], a: 1, why: "Sponsorship sits at the top of the priority chain." },
   { q: "Which is the source of truth for billing?", o: ["The ad server's counts", "Browser history", "Social likes", "Agency email"], a: 0, why: "Ad server counts are usually the billing reference." }
  ]
 },
 {
  id: "l3-2", title: "DSP, SSP, Ad Exchange & Ad Networks", emoji: "🔁", img: "rtb_flow.png", time: 12,
  intro: "This is the heart of programmatic. Learn what each box does and how they cooperate in a fraction of a second.",
  sections: [
   { h: "DSP: demand-side platform", p: "Used by advertisers and agencies to buy impressions across many sources. It decides whether to bid, how much, and for whom, using targeting, data and budget rules. Examples: The Trade Desk, DV360, Amazon DSP, Xandr Invest, Yahoo DSP." },
   { h: "SSP: supply-side platform", p: "Used by publishers to sell inventory to many buyers at once and to maximise revenue. Examples: Magnite, PubMatic, Index Exchange, OpenX, Google Ad Manager." },
   { h: "Ad exchange", p: "A digital marketplace where the auction runs between SSPs and DSPs. Many SSPs now include their own exchange so the line between them is blurry." },
   { h: "Ad network", p: "Bundles inventory from many publishers and sells it to advertisers, often at a blended price and with less transparency. Good for scale and small publishers." },
   { h: "Header bidding", p: "Instead of calling one ad server in a waterfall, the page asks many SSPs for bids simultaneously before the ad server decides. More competition means higher revenue. Can be client-side (in the browser) or server-side (S2S)." },
   { h: "Waterfall (older method)", p: "The ad server asks partners one after another in a fixed order until one fills. Simple but unfair, because a lower priced partner earlier in the chain can win." }
  ],
  jargon: [
   { t: "RTB", d: "Real-time bidding: auctioning each impression as the page loads." },
   { t: "Bid request", d: "Information about the impression and user sent to bidders." },
   { t: "Bid response", d: "The price and creative a bidder returns." },
   { t: "Floor price", d: "Minimum price the publisher accepts." },
   { t: "PMP", d: "Private marketplace: an invite-only auction with set terms." },
   { t: "PG / Programmatic guaranteed", d: "A fixed deal with guaranteed volume and price, executed via programmatic pipes." },
   { t: "Preferred deal", d: "Fixed price, no guaranteed volume; buyer gets first look." },
   { t: "Header bidding / Prebid", d: "Open-source wrapper that lets many SSPs bid at once." },
   { t: "Deal ID", d: "A code that identifies a negotiated deal in the auction." },
   { t: "Win rate", d: "Bids won ÷ bids placed." }
  ],
  example: "A user opens a news site. The page triggers header bidding; 6 SSPs return bids between ₹40–₹95 eCPM. Ad Manager compares the best header bid with its own direct line items, and the highest value wins.",
  check: [
   { q: "Who uses a DSP?", o: ["Publishers", "Advertisers and agencies", "Users", "Browsers"], a: 1, why: "DSPs serve the buy side." },
   { q: "What is the main benefit of header bidding vs waterfall?", o: ["Fewer ads", "All partners compete at once", "No auctions", "No floor prices"], a: 1, why: "Simultaneous competition lifts yield and fairness." },
   { q: "A deal with set price but NO guaranteed volume is…", o: ["Programmatic guaranteed", "Preferred deal", "Open auction", "House ad"], a: 1, why: "Preferred deals fix price but not volume." }
  ]
 },
 {
  id: "l3-3", title: "Data, Cookies & Identity", emoji: "🍪", img: "identity.png", time: 9,
  intro: "Targeting needs data. Privacy rules and browser changes are reshaping how data is used, so every analyst should understand the identity landscape.",
  sections: [
   { h: "Types of data", list: ["1st-party: you collect it from your own customers. Most valuable and compliant.", "2nd-party: someone else's first-party data shared directly with you.", "3rd-party: data aggregated from many sources and sold. Declining in use."] },
   { h: "DMP vs CDP", p: "DMP (data management platform) mostly handles anonymous, cookie-based audiences for ads. CDP (customer data platform) unifies known customer data from CRM, web and app for marketing across channels." },
   { h: "Replacing third-party cookies", list: ["Contextual targeting.", "Login-based IDs (hashed email): UID2, RampID.", "Mobile device IDs with consent (IDFA, GAID).", "Data clean rooms.", "Browser APIs (Privacy Sandbox-style Topics) where available."] },
   { h: "Privacy laws you should know", list: ["GDPR (EU), CCPA/CPRA (California), India's DPDP Act, and similar laws.", "Consent management platforms (CMPs) record user choices.", "IAB TCF is the common consent string standard."] }
  ],
  jargon: [
   { t: "Cookie", d: "Small file stored by a browser to remember something about a user." },
   { t: "Pixel", d: "A tiny image or script used to record an event." },
   { t: "DMP", d: "Data management platform." },
   { t: "CDP", d: "Customer data platform." },
   { t: "Clean room", d: "Secure place where two parties match data without exposing raw records." },
   { t: "CMP", d: "Consent management platform." },
   { t: "Lookalike", d: "Audience modelled to resemble your best customers." },
   { t: "Contextual", d: "Targeting based on page content, not user identity." }
  ],
  example: "A retailer uploads hashed emails of past buyers to a clean room, matches them with a publisher's logged-in audience, and builds a segment without either side seeing the other's raw data.",
  check: [
   { q: "Which data type is collected directly from your own customers?", o: ["1st-party", "2nd-party", "3rd-party", "Zero-party only"], a: 0, why: "1st-party data comes straight from your audience." },
   { q: "A tool that unifies known customer data for marketing is…", o: ["DSP", "CDP", "SSP", "CDN"], a: 1, why: "A CDP builds unified customer profiles." }
  ]
 }
]},
{
 id: "m4", track: "entry", title: "Digital Marketing Essentials", emoji: "🔍", lessons: [
 {
  id: "l4-1", title: "SEO, SEM, Social, Email & Content", emoji: "🧭", img: "funnel.png", time: 10,
  intro: "Digital marketing is bigger than ad tech. Ads are one tool in a mix that also includes owned and earned channels.",
  sections: [
   { h: "Paid, owned, earned", list: ["Paid: you pay for placement (ads, sponsorships).", "Owned: you control it (website, app, email list, blog).", "Earned: others create it (reviews, press, shares)."] },
   { h: "SEO", p: "Search engine optimisation: improving pages so they rank higher in unpaid search results. Pillars are technical health, content relevance and authority (links)." },
   { h: "SEM / PPC", p: "Search engine marketing: paid text ads on search results. You bid on keywords in an auction where the Ad Rank depends on bid and quality score." },
   { h: "Social media marketing", p: "Organic posting plus paid social (feed, story, reel, video ads) with strong audience targeting." },
   { h: "Email & CRM", p: "Highest ROI channel for many brands. Key ideas: list quality, segmentation, deliverability, open rate, click rate and unsubscribe rate." },
   { h: "Affiliate & influencer", p: "Pay partners or creators for traffic or sales, often CPA or revenue share." },
   { h: "Attribution (intro)", p: "Attribution decides which touchpoint gets credit for a conversion. Common models: last-click, first-click, linear, time-decay, position-based, and data-driven." }
  ],
  jargon: [
   { t: "Keyword", d: "Search term you want to target." },
   { t: "Quality Score", d: "Search engine's rating of ad and landing page relevance." },
   { t: "Landing page", d: "The page a user lands on after clicking." },
   { t: "UTM", d: "Tags added to URLs to track source, medium and campaign." },
   { t: "Retargeting", d: "Showing ads to people who already interacted with your brand." },
   { t: "Attribution", d: "Assigning credit for a conversion to touchpoints." },
   { t: "A/B test", d: "Comparing two versions to see which performs better." }
  ],
  example: "A user sees a video ad (first touch), clicks a social ad (middle touch) and finally searches the brand name and buys (last touch). Last-click gives all credit to search. A linear model splits it equally.",
  check: [
   { q: "Which attribution model gives 100% credit to the final touch?", o: ["Linear", "First-click", "Last-click", "Time-decay"], a: 2, why: "Last-click credits the final interaction." },
   { q: "UTM parameters are used for…", o: ["Encrypting data", "Tracking traffic sources", "Blocking ads", "Resizing creatives"], a: 1, why: "UTMs label campaign sources in analytics." }
  ]
 }
]},
{
 id: "m5", track: "entry", title: "Ad Operations Day-to-Day", emoji: "🛠️", lessons: [
 {
  id: "l5-1", title: "The Ad Ops Workflow", emoji: "📋", img: "adserver.png", time: 10,
  intro: "Ad operations (ad ops) is the team that makes campaigns actually run: setting them up, checking them, fixing problems and reporting results.",
  sections: [
   { h: "Campaign lifecycle", list: ["1. Insertion order (IO) or deal confirmed.", "2. Creative received and checked (specs, file size, click-through URL).", "3. Trafficking: create order, line items, attach creatives, set targeting.", "4. QA: test tags, targeting, tracking and rendering on devices.", "5. Launch and monitor pacing and delivery.", "6. Optimise: fix underdelivery, adjust targeting, swap creatives.", "7. Report and reconcile.", "8. Invoice and close."] },
   { h: "Common issues", list: ["Underdelivery: not enough impressions served (limited targeting, low bid, low inventory).", "Overdelivery: too many impressions served.", "Creative not rendering: wrong size, blocked by SSL, heavy file, broken tag.", "Discrepancy: counts from two systems differ."] },
   { h: "Discrepancies", p: "Differences of up to about 10% between ad servers are normal. Causes: timing of counting, ad blockers, latency, bot filtering, and counting methods. Always compare using the same date range and time zone." },
   { h: "Skills to build", list: ["Attention to detail.", "Spreadsheet skills (pivot tables, VLOOKUP/XLOOKUP).", "Basic HTML, JavaScript and URL knowledge.", "Browser developer tools to inspect network calls.", "Clear client communication."] }
  ],
  jargon: [
   { t: "IO", d: "Insertion order: the contract describing a campaign's terms." },
   { t: "RFP", d: "Request for proposal from an advertiser to publishers." },
   { t: "Click macro", d: "Placeholder in a tag replaced at serve time with a click tracking URL." },
   { t: "Creative specs", d: "Required size, format and weight of a creative." },
   { t: "Discrepancy", d: "Difference in numbers between two systems." },
   { t: "Make-good", d: "Extra impressions given to compensate for underdelivery." },
   { t: "SLA", d: "Service level agreement." }
  ],
  example: "A banner line item is 40% behind pace three days before the end. Ad ops checks targeting overlap, raises priority, widens geo and approaches the client for more creatives.",
  check: [
   { q: "A normal discrepancy range between two ad servers is about…", o: ["0%", "Up to ~10%", "50%", "100%"], a: 1, why: "Under about 10% is generally accepted." },
   { q: "Setting up orders and line items in the ad server is called…", o: ["Trafficking", "Attribution", "Retargeting", "Billing"], a: 0, why: "Trafficking = campaign setup." }
  ]
 }
]},

/* ===================== INTERMEDIATE (outline) ===================== */
{ id: "m6", track: "intermediate", title: "Campaign Execution & Optimisation", emoji: "🎯", lessons: [], coming: ["Advanced trafficking and tag types (JS, iFrame, VAST, VPAID, VMAP)", "Targeting: geo, audience, contextual, daypart, device, deal-based", "Frequency and pacing algorithms", "Bidding strategies in DSPs (manual vs automated, bid shading)", "Optimisation levers and test design", "Creative testing and dynamic creative optimisation"] },
{ id: "m7", track: "intermediate", title: "Measurement & Reporting", emoji: "📈", lessons: [], coming: ["Third-party verification (IAS, DoubleVerify, MOAT-type tools)", "Brand lift and incrementality tests", "Multi-touch attribution vs MMM", "Excel and SQL for ad analysts", "Building dashboards"] },
{ id: "m8", track: "intermediate", title: "Troubleshooting & Quality", emoji: "🧪", lessons: [], coming: ["Reading network logs and ad calls", "Discrepancy deep dives", "Ads.txt, sellers.json and supply chain object", "Ad fraud types and detection", "Brand safety tiers and keyword lists"] },

/* ===================== PROFESSIONAL (outline) ===================== */
{ id: "m9", track: "professional", title: "Strategy & Yield", emoji: "♟️", lessons: [], coming: ["Publisher yield management and unified auctions", "Supply path optimisation (SPO) and curation", "Deal strategy: PMP, PG, curated marketplaces", "Revenue forecasting and inventory planning", "Retail media network strategy"] },
{ id: "m10", track: "professional", title: "Identity, Privacy & Future", emoji: "🔮", lessons: [], coming: ["Post-cookie identity architecture", "Clean room workflows", "Privacy law compliance in practice", "AI in ad tech: bidding, creative generation, measurement", "CTV and streaming ad stack"] },
{ id: "m11", track: "professional", title: "Leadership & Business", emoji: "🧠", lessons: [], coming: ["Pricing and commercial negotiation", "Client and stakeholder management", "Building ad ops processes and SLAs", "Vendor evaluation", "Career paths: analyst, ad ops manager, programmatic lead, solutions consultant"] }
];

// Extra glossary entries not tied to a lesson
window.EXTRA_GLOSSARY = [
 { t: "ACR", d: "Automatic content recognition: smart TV technology that identifies what is on screen for measurement and targeting." },
 { t: "Ads.txt", d: "Public file on a publisher's domain listing sellers authorised to sell its inventory; reduces domain spoofing." },
 { t: "Sellers.json", d: "File published by SSPs/exchanges that lists the sellers they represent." },
 { t: "Bid shading", d: "Technique where a DSP lowers its bid in a first-price auction to avoid overpaying." },
 { t: "Click fraud", d: "Fake or invalid clicks created to waste budget or generate revenue." },
 { t: "Conversion", d: "A desired action: purchase, sign-up, install, lead." },
 { t: "Cross-device", d: "Recognising the same person across phone, laptop and TV." },
 { t: "DCO", d: "Dynamic creative optimisation: assembling ad variants automatically for each viewer." },
 { t: "First-price auction", d: "Winner pays the amount they bid." },
 { t: "Second-price auction", d: "Winner pays one cent above the second highest bid." },
 { t: "Geo-fencing", d: "Targeting people within a defined physical area." },
 { t: "Incrementality", d: "The extra conversions caused by the ad, versus what would have happened anyway." },
 { t: "Latency", d: "Delay between request and response; slow ads hurt user experience." },
 { t: "Lookback window", d: "Time period in which a conversion can be credited to an ad touch." },
 { t: "MMM", d: "Marketing mix modelling: statistical top-down model of channel contribution." },
 { t: "MRC", d: "Media Rating Council: accredits measurement and sets viewability standards." },
 { t: "Open auction", d: "Any buyer can bid on the inventory." },
 { t: "Private marketplace", d: "Invite-only auction with negotiated terms." },
 { t: "Prebid", d: "Open-source header bidding library." },
 { t: "ROI", d: "Return on investment: (gain − cost) ÷ cost." },
 { t: "SPO", d: "Supply path optimisation: choosing the shortest, cheapest, most transparent routes to inventory." },
 { t: "Takeover", d: "A sponsorship where one advertiser owns all ad slots on a page or site for a period." },
 { t: "VAST", d: "Video Ad Serving Template: standard XML format for delivering video ads to players." },
 { t: "VPAID", d: "Older interactive video ad standard, now deprecated in favour of OMID/SIMID." },
 { t: "OMID", d: "Open Measurement interface definition: standard for verification in apps and video." },
 { t: "View-through conversion", d: "A conversion after someone saw but did not click an ad." },
 { t: "White-label / Walled garden", d: "Closed platforms (e.g. big social and search platforms) that keep their data and measurement inside their own system." }
];
