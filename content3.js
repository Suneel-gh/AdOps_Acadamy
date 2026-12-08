// Round 3: 4 deeper lessons, 6 practice labs, Expert track, revised outlines. Loaded after content2.js.
(function () {
  var M = window.MODULES;
  function mod(id) { return M.filter(function (m) { return m.id === id; })[0]; }
  function add(id, arr) { arr.forEach(function (l) { mod(id).lessons.push(l); }); }

  /* ---- Tracks: add Expert (4 tracks x ~2 months) ---- */
  window.TRACKS.splice(2, 0, { id: "expert", name: "Expert", emoji: "⚡", color: "#fb923c", blurb: "Own optimisation, yield, data and automation. Diagnose any problem and design better systems." });
  window.TRACKS.forEach(function (t) {
    if (t.id === "entry") t.name = "Beginner";
    t.span = { entry: "Weeks 1-8", intermediate: "Weeks 9-16", expert: "Weeks 17-24", professional: "Weeks 25-32" }[t.id];
  });

  /* ---- 4 new lessons ---- */
  add("m1", [{
    id: "l1-6", title: "From RFP to Invoice: The Buying Workflow", emoji: "🧾", img: "rfp_workflow.png", time: 9,
    intro: "Behind every campaign is a commercial process: a request, a plan, a contract, delivery, a bill and a payment. Ad ops sits in the middle of it and touches most steps.",
    analogy: "It is like building a house: the client asks for quotes (RFP), the builder proposes a design and price (proposal), both sign a contract (IO), the work happens (delivery), and the final bill is checked against the work done (invoice).",
    takeaways: ["RFP > proposal > IO > delivery > reporting > invoice > payment.", "The IO is the contract; trafficking must match it.", "Agree the billing source of truth up front."],
    sections: [
      { h: "The steps", list: ["RFP (request for proposal): the advertiser or agency states goals, audience, budget and dates.", "Proposal / media plan: the publisher or seller responds with formats, rates, estimated impressions and targeting.", "Negotiation: rates, added value, make-good rules, cancellation terms.", "IO (insertion order): the signed order. It becomes the reference for everything after it.", "Trafficking and launch: ad ops builds the campaign to match the IO.", "Delivery reporting: regular reports, sometimes a mid-flight review.", "Invoice and reconciliation: the publisher bills based on the agreed source.", "Payment: commonly net 30, 45 or 60 days after the invoice."] },
      { h: "What an IO normally contains", list: ["Parties and contacts.", "Campaign name, flight dates and time zone.", "Products, sizes and placements.", "Targeting and frequency cap.", "Pricing model, rate and total budget or goal.", "Creative deadlines and specs.", "Reporting and billing terms: which ad server counts, allowed discrepancy, payment terms.", "Cancellation and make-good terms."] },
      { h: "Standard terms", p: "Industry bodies publish standard terms and conditions for buying digital media (for example from the IAB and the 4A's), so that not every deal is negotiated from scratch. Many publishers have their own standard terms attached to the IO." },
      { h: "Billing and discrepancies", p: "Because two ad servers never match exactly, the IO says which system is the billing source and how large a gap is accepted (commonly around 10%). If the gap is bigger, the parties reconcile before the invoice is paid." },
      { h: "Where ad ops adds value", list: ["Catching IO ambiguities before launch.", "Making sure delivery and reporting match what was sold.", "Giving finance clean, reconciled numbers.", "Flagging underdelivery early so make-goods can be arranged."] }
    ],
    jargon: [
      { t: "RFP", d: "Request for proposal." },
      { t: "IO", d: "Insertion order: the signed campaign contract." },
      { t: "Net 30", d: "Payment due 30 days after the invoice date." },
      { t: "Billing source", d: "The ad server whose counts are used for invoicing." },
      { t: "Added value", d: "Extras given on top of the paid plan, such as bonus impressions or a sponsored article." },
      { t: "Cancellation clause", d: "Terms that say how and when a campaign can be cancelled and any fees due." },
      { t: "Reconciliation", d: "Comparing the buyer's and seller's numbers to agree what to invoice." }
    ],
    example: "A publisher's IO says: 2,000,000 impressions at ₹140 CPM, billing by the publisher's ad server, discrepancy tolerance 10%. The advertiser's ad server counts 1,820,000 and the publisher's counts 2,000,000: the gap is 9%, so the invoice goes out for 2,000,000.",
    tip: "Read the billing and discrepancy clauses of every IO. They decide which numbers you will be judged and paid on.",
    mistake: "Starting to traffic from an email or verbal request instead of the signed IO, then having no proof of what was agreed.",
    check: [
      { q: "The document that becomes the reference for trafficking is the…", o: ["RFP", "IO", "Invoice", "Press release"], a: 1, why: "The signed IO is the agreed contract." },
      { q: "Net 45 means payment is due…", o: ["45 days before delivery", "45 days after the invoice", "45% upfront", "In 45 hours"], a: 1, why: "Net N = N days after the invoice date." },
      { q: "Why does the IO name a billing source?", o: ["To pick the font", "Because two ad servers never match exactly", "To skip reporting", "To avoid trafficking"], a: 1, why: "A single agreed source avoids billing disputes." }
    ]
  }]);

  add("m3", [
    {
      id: "l3-8", title: "Publisher Metrics: Fill Rate, eCPM, RPM & Sell-through", emoji: "📰", img: "publisher_metrics.png", time: 9,
      intro: "Publishers think in revenue per page and per request, not in clicks. Learn their vocabulary and you will understand why they make the choices they do.",
      analogy: "A publisher is a landlord. Ad requests are people knocking on the door, fill rate is how many get a room, eCPM is the rent per room and RPM is the rent per visitor who walked in.",
      takeaways: ["Fill rate = impressions / ad requests.", "eCPM = revenue / impressions x 1000.", "Page RPM = revenue / pageviews x 1000.", "Ad load hurts user experience if pushed too far."],
      sections: [
        { h: "The metrics", list: ["Ad request: a call asking the ad server for an ad.", "Fill rate: share of requests that return an ad (filled / requests).", "Impression: a rendered ad.", "eCPM (ad eCPM): revenue per 1,000 impressions.", "Page RPM: revenue per 1,000 pageviews, all ad slots combined.", "Session RPM: revenue per 1,000 sessions.", "Sell-through: sold impressions divided by available impressions in direct campaigns."] },
        { h: "Worked example", p: "100,000 requests, 82,000 filled, 76,000 rendered, revenue ₹3,800. Fill rate = 82%. eCPM = 3,800 / 76,000 x 1000 = ₹50. If those came from 40,000 pageviews, page RPM = 3,800 / 40,000 x 1000 = ₹95." },
        { h: "Why not just add more ads?", list: ["More ad slots can raise page RPM but increase clutter and bounce.", "Ads that load slowly or shift the layout hurt user experience and search ranking signals such as Core Web Vitals (for example cumulative layout shift).", "Lower viewability reduces what buyers will pay."] },
        { h: "Levers publishers use", list: ["Add or improve demand sources (more SSPs, direct deals).", "Floors and deal pricing.", "Ad placement and size choices (for example higher-paying 300x250 and video units).", "Lazy loading and refresh rules that keep viewability high.", "Cleaner pages and faster loading."] },
        { h: "Direct vs programmatic revenue", p: "Direct sold deals usually pay the highest CPMs but need sales effort and have limited volume. Programmatic fills the rest at lower, variable prices. A good publisher balances both and compares them using eCPM." }
      ],
      jargon: [
        { t: "Fill rate", d: "Share of ad requests that return an ad." },
        { t: "Page RPM", d: "Revenue per 1,000 pageviews." },
        { t: "Sell-through", d: "Share of available inventory that has been sold." },
        { t: "Ad load", d: "Amount of advertising on a page." },
        { t: "Ad refresh", d: "Reloading an ad slot after some time without a page reload." },
        { t: "Lazy loading", d: "Loading ads only when the slot is about to enter view." },
        { t: "Core Web Vitals", d: "Google's page experience metrics, such as loading speed and layout stability." }
      ],
      example: "A news site tests adding a fifth ad slot. Page RPM rises 6% but session length drops 9% and viewability falls. Net revenue over the month is lower, so the test is rolled back.",
      tip: "When someone quotes a publisher number, ask which denominator they used: requests, impressions, pageviews or sessions.",
      mistake: "Comparing an eCPM from one site with a page RPM from another. They measure different things.",
      check: [
        { q: "50,000 requests, 40,000 filled. Fill rate?", o: ["20%", "40%", "80%", "125%"], a: 2, why: "40,000 / 50,000 = 80%." },
        { q: "Revenue ₹6,000 from 120,000 impressions. eCPM?", o: ["₹5", "₹50", "₹500", "₹0.5"], a: 1, why: "6,000 / 120,000 x 1000 = ₹50." },
        { q: "Page RPM uses which denominator?", o: ["Clicks", "Pageviews", "Bids", "Users only"], a: 1, why: "Page RPM = revenue / pageviews x 1000." }
      ]
    },
    {
      id: "l3-9", title: "Buying in a DSP: Campaign Setup Basics", emoji: "🎛️", img: "dsp_structure.png", time: 10,
      intro: "Buy-side ad ops and traders live in a DSP. The screens differ, but almost every DSP follows the same structure and asks the same questions.",
      analogy: "A DSP is the cockpit. The structure is the panel layout, targeting is the route, the bid strategy is the throttle and reports are the instruments.",
      takeaways: ["Settings are layered: advertiser, campaign, order, line item, creative.", "Targeting and bid strategy decide delivery and cost.", "Always check tracking before launch."],
      sections: [
        { h: "Typical structure", p: "Advertiser (owns pixels, brand safety, budget rules) > Campaign (goal, dates) > Insertion order or ad group (budget and pacing per tactic) > Line item (targeting, bid, frequency) > Creatives. Names differ between platforms, but the layering is the same." },
        { h: "Setup checklist", list: ["Objective and KPI (reach, views, clicks, conversions, ROAS).", "Flight dates, budget and pacing.", "Geo, device, language, time of day.", "Audience and contextual targeting.", "Inventory: open auction, deals, allowlists, blocklists.", "Brand safety and verification settings.", "Frequency cap.", "Creatives, click URLs and trackers.", "Conversion tracking and attribution window."] },
        { h: "Bid strategies", list: ["Fixed bid: you set the CPM.", "Optimise for viewable impressions, clicks or conversions.", "Target CPA or ROAS: the system adjusts bids toward your goal.", "Automated bidding needs enough conversion data and a learning period; avoid big changes while it learns."] },
        { h: "Bid levers", list: ["Higher bid raises win rate but also cost.", "Narrow targeting limits scale.", "Broad targeting with strong optimisation often scales better than many tiny segments.", "Frequency caps stop waste on a few heavy users."] },
        { h: "Quality checks after launch", list: ["Bids and wins: is the line item bidding at all?", "Win rate and average CPM.", "Domain / app report: remove poor sources.", "Viewability, IVT and brand safety reports.", "Creative performance: pause weak ads."] },
        { h: "Troubleshooting a line item that does not spend", list: ["Is it active, within dates and funded?", "Is the bid below the market price?", "Is targeting too narrow or contradictory?", "Are deal IDs approved and bidding?", "Are creatives approved and sized correctly?", "Is brand safety blocking too much?"] }
      ],
      jargon: [
        { t: "Insertion order (DSP)", d: "Budget and pacing container within a campaign." },
        { t: "Bid strategy", d: "Rule the DSP uses to decide how much to bid." },
        { t: "Learning phase", d: "Period in which automated bidding collects data and fluctuates." },
        { t: "Win rate", d: "Bids won divided by bids placed." },
        { t: "Floodlight / pixel", d: "Tracking tag that records conversions on your site." },
        { t: "Allowlist / blocklist", d: "Domains or apps to buy only on, or to avoid." },
        { t: "Audience list", d: "Saved group of users used for targeting or exclusion." }
      ],
      example: "A line item has a ₹60 CPM bid but wins only 2% of auctions because the typical clearing price for that audience is ₹95. The trader tests ₹90 and delivery rises, then widens the audience to hold the CPM down.",
      tip: "Change one thing at a time and note it with a date. Delivery and performance cannot be explained if three settings changed together.",
      mistake: "Setting a very narrow audience and a low bid, then wondering why the line item never spends.",
      check: [
        { q: "Where would you typically set brand safety so it applies to all campaigns?", o: ["Creative level", "Advertiser level", "Line item only", "Nowhere"], a: 1, why: "Setting it high in the structure applies it widely." },
        { q: "A line item has a very low win rate. First suspect…", o: ["The bid is too low for the market", "The logo colour", "Too many creatives", "The IO number"], a: 0, why: "Low win rate often means bids are under the clearing price." }
      ]
    }
  ]);

  add("m4", [{
    id: "l4-5", title: "Social Media Advertising", emoji: "📱", img: "social_ads.png", time: 9,
    intro: "Paid social puts ads in the feeds where people already spend their time. Setup is more structured than display, and creative matters more than targeting.",
    analogy: "Social ads are like a stall inside a busy market: people are not looking for you, so the first second of your pitch decides whether they stop.",
    takeaways: ["Structure: campaign (objective) > ad set (audience, placement, budget) > ad (creative).", "Creative quality drives results.", "First-party data and conversion events feed the algorithm."],
    sections: [
      { h: "Platforms", p: "Major paid social platforms include Meta (Facebook and Instagram), YouTube, TikTok, LinkedIn, Pinterest, Snapchat and X. Each has its own audience, formats and rules, but similar campaign logic." },
      { h: "Objectives", list: ["Awareness and reach.", "Traffic and engagement.", "Leads.", "App installs.", "Sales / conversions."] },
      { h: "Audiences", list: ["Custom audiences: your customer list or website/app visitors.", "Lookalike or similar audiences: people like your best customers.", "Interest and behaviour targeting: broader, and increasingly limited by privacy changes.", "Broad targeting plus strong creative often works well because the platform's algorithm finds the right people."] },
      { h: "Creative best practices", list: ["Hook the viewer in the first 1-3 seconds.", "Design for mobile and vertical (9:16) first.", "Use captions: many people watch muted.", "Show the product in use, with one clear call to action.", "Refresh creatives to fight ad fatigue.", "Test several variations at once."] },
      { h: "Measurement", list: ["Pixel and server-side events (for example a conversions API) send actions back to the platform.", "iOS tracking limits reduce visible conversions, so platform numbers can understate results.", "Use platform metrics together with your own analytics and, when possible, lift tests."] },
      { h: "Learning phase", p: "Platform algorithms need a number of conversions to optimise. Frequent edits or very small budgets can keep campaigns stuck in learning." }
    ],
    jargon: [
      { t: "Custom audience", d: "Audience built from your own data." },
      { t: "Lookalike", d: "Audience modelled on your best customers." },
      { t: "Placement", d: "Where in the platform the ad shows: feed, stories, reels, search." },
      { t: "Ad fatigue", d: "Declining results as people see the same ad too often." },
      { t: "Conversions API", d: "Server-to-server way of sending conversion events to a platform." },
      { t: "Creative hook", d: "The opening seconds designed to stop the scroll." },
      { t: "UGC", d: "User-generated content style creative." }
    ],
    example: "A clothing brand tests 5 videos with 3 hooks each under one broad audience. After a week, two hooks have double the click rate and are scaled, while the weakest are paused.",
    tip: "Name creatives by concept and hook (for example 'testimonial_hookA'). You will be able to see which ideas win, not just which ads.",
    mistake: "Changing budget, audience and creative every day, which restarts learning and hides what worked.",
    check: [
      { q: "In paid social, the audience and budget are normally set at the…", o: ["Ad set level", "Creative level only", "Browser", "Pixel"], a: 0, why: "The ad set holds audience, placement, budget and schedule." },
      { q: "Ad fatigue means…", o: ["Servers are tired", "Performance drops from over-exposure", "The IO ended", "The budget doubled"], a: 1, why: "People see the same ad repeatedly and respond less." }
    ]
  }]);

  /* ---- Practice Labs module ---- */
  var IO = ["Advertiser: FreshBrew Coffee. Campaign: Winter Launch. Flight: 1 Jan to 14 Jan 2027 (14 days).", "Budget: ₹2,80,000. Pricing: CPM ₹140. Viewability target: 60% or higher.", "Targeting: metro cities in India, ages 22-40, mobile and desktop. Frequency cap: 3 per user per day.", "Sizes: 300x250, 320x50, 728x90. Billing source: publisher's ad server. Creatives due 5 working days before launch."];
  var labs = {
    id: "m5c", track: "entry", title: "Practice Labs", emoji: "🧪", lessons: [
      {
        id: "lab1", lab: true, title: "Lab 1: Read the IO", emoji: "📑", img: "rfp_workflow.png", time: 25,
        intro: "Your first job on any campaign is reading the IO properly. Work through the numbers and spot what is missing.",
        scenario: IO, sections: [], jargon: [], check: [],
        steps: [
          { type: "num", q: "How many impressions must be delivered? (budget ÷ CPM × 1000)", a: 2000000, tol: 0, why: "280,000 / 140 x 1000 = 2,000,000 impressions." },
          { type: "num", q: "What is the average daily impressions needed over the 14-day flight? (round to a whole number)", a: 142857, tol: 50, why: "2,000,000 / 14 = 142,857 per day." },
          { type: "mcq", q: "What is NOT in the IO yet and must be confirmed before trafficking?", o: ["The CPM rate", "Creative files and click-through URLs", "The flight dates", "The budget"], a: 1, why: "The IO lists sizes but you still need the actual files and the landing URLs." },
          { type: "mcq", q: "A 300x50 file arrives where the IO asked for 320x50. What do you do?", o: ["Stretch it to fit", "Traffic it anyway", "Ask for a correct 320x50 file", "Skip the size"], a: 2, why: "Never traffic the wrong size; ask for the right spec." },
          { type: "open", q: "Write 3 questions you would send to the agency before building the campaign.", model: "1. What time zone should the flight use, and should it start at 00:00 on 1 Jan?\n2. Which cities are 'metro cities' exactly (please share the list)?\n3. Where do we send the creative files and click-through URLs, and which UTM tags should be used?\n(Also good: how should viewability be measured and reported, and what is the tolerated discrepancy?)" }
        ]
      },
      {
        id: "lab2", lab: true, title: "Lab 2: Build the Line Item", emoji: "🛠️", img: "trafficking.png", time: 25,
        intro: "Turn the IO into ad server settings. Each wrong choice here becomes a problem in the first week of the campaign.",
        scenario: IO, sections: [], jargon: [], check: [],
        steps: [
          { type: "mcq", q: "Which line item type fits a guaranteed 2,000,000 impression CPM buy?", o: ["Standard (guaranteed) with an impression goal", "House", "Price priority with no goal", "Network"], a: 0, why: "A guaranteed, goal-based buy is set as a standard line item." },
          { type: "mcq", q: "Which pacing is the best default for a 14-day launch with a fixed goal?", o: ["Even", "ASAP", "None", "Delete after day 1"], a: 0, why: "Even pacing spreads delivery across the flight." },
          { type: "mcq", q: "Which time zone should the flight dates use?", o: ["UTC always", "IST (the client's local time) unless the IO says otherwise", "US Pacific", "Any, it does not matter"], a: 1, why: "Using the wrong zone starts and ends the campaign at the wrong hour." },
          { type: "mcq", q: "Which targeting setting would be a mistake here?", o: ["Geo: metro cities in India", "Device: mobile and desktop", "Frequency cap 3 per day", "Geo: all countries"], a: 3, why: "The IO limits delivery to India metro cities." },
          { type: "open", q: "Write a line item name using advertiser_campaign_channel_size_flight.", model: "Example: freshbrew_winterlaunch_display_300x250_0101-1401\n(One line item per size, or one per package, depending on your team's convention. The point: anyone can read the name and know what it is.)" }
        ]
      },
      {
        id: "lab3", lab: true, title: "Lab 3: Tag & Creative QA", emoji: "🔍", img: "adserver.png", time: 20,
        intro: "Spot creative defects before they go live. The spec: sizes 300x250, 320x50 or 728x90; max 150 KB; all assets HTTPS; click URL must be HTTPS and contain utm_source.",
        scenario: ["Six creatives arrive from the agency. Check each against the spec."],
        table: { head: ["Creative", "Size", "Weight", "Assets", "Click URL"], rows: [["A", "300x250", "120 KB", "HTTPS", "https, utm_source present"], ["B", "728x90", "210 KB", "HTTPS", "https, utm_source present"], ["C", "320x50", "80 KB", "one asset on HTTP", "https, utm_source present"], ["D", "300x250", "140 KB", "HTTPS", "https, no utm_source"], ["E", "300x600", "100 KB", "HTTPS", "https, utm_source present"], ["F", "728x90", "150 KB", "HTTPS", "https, utm_source present"]] },
        sections: [], jargon: [], check: [],
        steps: [
          { type: "num", q: "How many of the six creatives pass every check?", a: 2, tol: 0, why: "A and F pass. B is over 150 KB, C has a non-HTTPS asset, D lacks utm_source, E is not an allowed size." },
          { type: "mcq", q: "Which creative fails because of a non-HTTPS asset?", o: ["B", "C", "D", "E"], a: 1, why: "Creative C loads an asset over HTTP." },
          { type: "mcq", q: "Which creative fails because tracking is missing?", o: ["A", "B", "D", "F"], a: 2, why: "Creative D has no utm_source." },
          { type: "mcq", q: "Creative B is 210 KB. What is the best action?", o: ["Traffic it anyway", "Ask for a version at or below 150 KB", "Delete the campaign", "Change the spec to 210 KB"], a: 1, why: "Send it back to be compressed." },
          { type: "open", q: "Write a short message to the agency listing the problems and what you need.", model: "Hi team, we reviewed the six creatives. A and F are approved. Please fix and resend:\n- B (728x90): 210 KB, max is 150 KB.\n- C (320x50): one asset loads over HTTP; all assets must be HTTPS.\n- D (300x250): click URL is missing utm_source.\n- E (300x600): size is not in the IO; please confirm if it should be added or replaced with an approved size.\nCould you send corrected files by Friday so we can QA before launch? Thanks." }
        ]
      },
      {
        id: "lab4", lab: true, title: "Lab 4: Discrepancy Detective", emoji: "🕵️", img: "adserver.png", time: 30,
        intro: "The advertiser's ad server and the publisher's ad server disagree. Find out how bad it is and where the gap comes from.",
        scenario: ["Daily impressions for one week. Billing source: publisher's ad server. Tolerated discrepancy: 10%. Calculate the gap as (advertiser − publisher) ÷ advertiser."],
        table: { head: ["Day", "Advertiser server", "Publisher server"], rows: [["Mon", "100,000", "95,000"], ["Tue", "110,000", "104,000"], ["Wed", "105,000", "99,000"], ["Thu", "120,000", "78,000"], ["Fri", "115,000", "108,000"], ["Sat", "90,000", "85,000"], ["Sun", "95,000", "90,000"]] },
        sections: [], jargon: [], check: [],
        steps: [
          { type: "num", q: "Overall weekly discrepancy in % (2 decimals)?", a: 10.34, tol: 0.1, why: "Advertiser total 735,000; publisher total 659,000. (735,000 - 659,000) / 735,000 = 10.34%." },
          { type: "num", q: "Discrepancy on Thursday in %?", a: 35, tol: 0.1, why: "(120,000 - 78,000) / 120,000 = 35%." },
          { type: "num", q: "Overall discrepancy in % if you exclude Thursday (2 decimals)?", a: 5.53, tol: 0.1, why: "Without Thursday: advertiser 615,000; publisher 581,000. 34,000 / 615,000 = 5.53%." },
          { type: "mcq", q: "What is the best first step on the Thursday gap?", o: ["Ignore it", "Look for an event that day: tag outage, creative change, site incident, time-zone cut-off", "Blame the advertiser", "Cancel the campaign"], a: 1, why: "One abnormal day points to a specific event, not a general counting difference." },
          { type: "open", q: "Write a short escalation note to the publisher about Thursday.", model: "Hi, in our weekly reconciliation all days are within about 5-6% except Thursday, where our server counted 120,000 impressions and yours 78,000 (35% gap). Could you check for any ad server incident, delivery pause, creative or tag change, or site issue on that day? Please send hourly delivery for Thursday so we can compare. We would like to agree the billable figure before invoicing." }
        ]
      },
      {
        id: "lab5", lab: true, title: "Lab 5: Pacing Doctor", emoji: "🩺", img: "trafficking.png", time: 25,
        intro: "It is the end of day 5 of a 10-day campaign. Diagnose each line item.",
        scenario: ["Expected delivery by now = goal × (days elapsed ÷ total days). Pace % = delivered ÷ expected × 100."],
        table: { head: ["Line item", "Goal", "Delivered", "Days elapsed", "Total days"], rows: [["LI-1", "1,000,000", "520,000", "5", "10"], ["LI-2", "600,000", "190,000", "5", "10"], ["LI-3", "2,000,000", "1,300,000", "5", "10"]] },
        sections: [], jargon: [], check: [],
        steps: [
          { type: "num", q: "LI-2 pace % (1 decimal)?", a: 63.3, tol: 0.2, why: "Expected 300,000. 190,000 / 300,000 = 63.3%." },
          { type: "num", q: "LI-2 needs how many impressions per day over the remaining 5 days?", a: 82000, tol: 10, why: "(600,000 - 190,000) / 5 = 82,000 per day, up from 60,000 originally planned." },
          { type: "num", q: "LI-3 pace % (whole number)?", a: 130, tol: 0.5, why: "Expected 1,000,000. 1,300,000 / 1,000,000 = 130%." },
          { type: "mcq", q: "LI-3 is over-delivering. What do you check first?", o: ["Pacing setting (is it ASAP?) and frequency caps", "The logo", "The invoice font", "Nothing"], a: 0, why: "Over-delivery often comes from ASAP pacing or loose caps." },
          { type: "mcq", q: "LI-2 is under-delivering. Which is NOT a likely cause?", o: ["Targeting too narrow", "Lower priority than competing lines", "Bid or rate too low", "The CEO's birthday"], a: 3, why: "Check targeting, priority, bid, inventory and creative approval." },
          { type: "open", q: "Write your action plan for LI-2 in 3 bullets.", model: "- Check status, dates, creative approvals and any blocks.\n- Review targeting overlap and widen the narrowest dimension (for example geo or audience) if the IO allows; check priority and bid vs market.\n- Tell the client now that delivery is at 63% pace and what we are changing; agree a make-good or extension if it does not recover within 2 days." }
        ]
      },
      {
        id: "lab6", lab: true, title: "Lab 6: Performance Readout", emoji: "📊", img: "pricing.png", time: 30,
        intro: "Three channels, same budget. Calculate the metrics and give a recommendation. Profit margin on sales is 25%.",
        scenario: ["Break-even ROAS = 1 ÷ margin. Use the formulas from the metrics lessons."],
        table: { head: ["Channel", "Spend", "Impressions", "Clicks", "Conversions", "Revenue"], rows: [["Search", "100,000", "400,000", "20,000", "800", "480,000"], ["Social", "100,000", "2,000,000", "30,000", "600", "360,000"], ["Display", "100,000", "5,000,000", "10,000", "200", "150,000"]] },
        sections: [], jargon: [], check: [],
        steps: [
          { type: "num", q: "Search CPA?", a: 125, tol: 0.5, why: "100,000 / 800 = 125." },
          { type: "num", q: "Social ROAS (2 decimals)?", a: 3.6, tol: 0.02, why: "360,000 / 100,000 = 3.6." },
          { type: "num", q: "Display CTR in % (1 decimal)?", a: 0.2, tol: 0.05, why: "10,000 / 5,000,000 = 0.2%." },
          { type: "num", q: "What is the break-even ROAS?", a: 4, tol: 0, why: "1 / 0.25 = 4." },
          { type: "mcq", q: "At a 25% margin, which channel is profitable on a last-click view?", o: ["Search only", "Social only", "Display only", "All three"], a: 0, why: "Only search (4.8) clears the break-even ROAS of 4." },
          { type: "mcq", q: "Why not move 100% of the budget into search?", o: ["Search demand is limited and partly created by other channels", "Search has no tracking", "Social is free", "Display never works"], a: 0, why: "Upper-funnel channels help create the searches; test before cutting them." },
          { type: "open", q: "Write a 3-line readout for your manager.", model: "1. Search returns 4.8x ROAS (CPA ₹125), the only channel above the 4x break-even, but its volume is limited and it harvests demand created elsewhere.\n2. Social returns 3.6x (CPA ₹167): close to break-even, so test better creative and audiences before scaling.\n3. Display returns 1.5x (CPA ₹500) on last-click; reduce spend or reposition it as an awareness channel and run a holdout or lift test to measure its true contribution." }
        ]
      }
    ]
  };
  var idx = 0; for (var i = 0; i < M.length; i++) { if (M[i].track === "entry") idx = i + 1; }
  M.splice(idx, 0, labs);

  /* ---- Revised outlines for the upper tracks (placeholders) ---- */
  for (var j = M.length - 1; j >= 0; j--) { if (M[j].track !== "entry" && !M[j].lessons.length) M.splice(j, 1); }
  function ph(id, track, title, emoji, coming) { M.push({ id: id, track: track, title: title, emoji: emoji, lessons: [], coming: coming }); }
  ph("i1", "intermediate", "Ad Server Mastery", "🖥️", ["Advanced targeting, key-values, custom criteria", "Forecasting and inventory management", "Creative management: HTML5, VAST, SIMID, OMID", "Reporting APIs and scheduled reports"]);
  ph("i2", "intermediate", "Programmatic Buying", "🎯", ["DSP setup in depth, audiences and deals", "Bid strategies and optimisation", "Supply path and inventory quality", "Programmatic video, CTV and mobile"]);
  ph("i3", "intermediate", "Programmatic Selling", "📰", ["SSP setup, floors and deals", "Prebid configuration and troubleshooting", "Ad quality and creative review", "Direct vs programmatic revenue balance"]);
  ph("i4", "intermediate", "Measurement & Analytics", "📈", ["Tag management and analytics setup", "Verification vendors and brand lift", "Excel advanced, SQL basics", "Dashboards"]);
  ph("e1", "expert", "Yield & Revenue Optimisation", "💹", ["Unified pricing and floor strategy", "Header bidding architecture and latency", "Ad layout, UX and Core Web Vitals", "Revenue forecasting"]);
  ph("e2", "expert", "Advanced Buying & Curation", "🧩", ["SPO and curated marketplaces", "Algorithmic bidding and bid shading", "Incrementality design", "Cross-channel planning"]);
  ph("e3", "expert", "Data, Identity & Privacy Engineering", "🔐", ["Server-side tagging and conversion APIs", "Clean rooms and identity solutions", "Consent frameworks and compliance in practice"]);
  ph("e4", "expert", "Analytics & Automation", "🤖", ["Advanced SQL and BI", "Python or Apps Script for ad ops automation", "Working with ad platform APIs", "Anomaly detection and QA automation"]);
  ph("p1", "professional", "Strategy & Commercial", "♟️", ["Commercial negotiation and pricing", "Forecasting and planning at scale", "Retail media and CTV strategy", "Partnership and vendor strategy"]);
  ph("p2", "professional", "Leadership & Operations", "🧠", ["Building ad ops processes and SLAs", "Hiring and training", "Incident management and post-mortems", "Stakeholder communication"]);
  ph("p3", "professional", "Industry Future & Career", "🔮", ["AI in ad tech", "Regulation and privacy outlook", "Interview prep and case studies", "Portfolio and personal brand"]);
})();
