// Round 2: deeper Entry content. Loaded after content.js.
(function () {
  var M = window.MODULES;
  function mod(id) { return M.filter(function (m) { return m.id === id; })[0]; }
  function add(id, arr) { arr.forEach(function (l) { mod(id).lessons.push(l); }); }

  /* ---------- Extra fields (analogy / takeaways / tip / mistake) for the first 10 lessons ---------- */
  var PATCH = {
    "l1-1": { analogy: "Think of digital advertising as a giant shop-window street. The advertiser rents a window (inventory), puts up a poster (creative), and the system decides which passers-by get to see it.", takeaways: ["Ads are bought per impression, click or action.", "Digital lets you target and measure.", "Three groups: advertisers, publishers, users."], tip: "Always ask first: what is the goal of this campaign? Every metric and setting follows from that.", mistake: "Treating impressions as the same thing as people reached. One person can generate many impressions." },
    "l1-2": { analogy: "A property deal: the advertiser is the buyer, the publisher is the owner of the building, and the agency is the buyer's broker. The SSP is the owner's broker.", takeaways: ["Buy side spends, sell side earns.", "Agencies plan and buy for advertisers.", "Retailers have become publishers (retail media)."], tip: "When someone gives you a company name, first place it on the buy side or sell side. That decides what they want.", mistake: "Assuming the advertiser and the brand are always the same company, or that an agency always works only for one side." },
    "l1-3": { analogy: "Channels are the roads (TV, search, social). Formats are the vehicles (banner, video, native). You choose the road by where your audience travels, and the vehicle by what you need to say.", takeaways: ["Know the main channels and the funnel stage each fits.", "Memorise 6 standard banner sizes.", "CTV and retail media are growth areas."], tip: "Learn the IAB standard sizes by heart. You will see 300x250 and 728x90 every single day.", mistake: "Using the same creative on every channel instead of adapting to format and context." },
    "l2-1": { analogy: "Paying per impression (CPM) is like paying for a billboard by week. Paying per click (CPC) is like paying a leaflet-giver only for people who take a leaflet. Paying per acquisition (CPA) is paying only for customers who buy.", takeaways: ["CPM = cost per 1000 impressions.", "eCPM puts every deal on one scale.", "Know the formulas cold."], tip: "When comparing deals, convert everything to eCPM or to CPA. Never compare a CPM to a CPC directly.", mistake: "Dividing by impressions without multiplying by 1000 when calculating CPM." },
    "l2-2": { analogy: "Viewability is like a billboard facing the road. Served means the billboard was put up; viewable means it faced traffic; seen means someone actually looked.", takeaways: ["Reach counts people, impressions count views.", "Viewable % = viewable / measured.", "IVT and brand safety protect budget and reputation."], tip: "Always check frequency alongside reach. High reach with very low frequency may not build memory.", mistake: "Using total impressions as the base for viewability instead of measured impressions." },
    "l3-1": { analogy: "The ad server is a traffic controller at a busy junction: it decides which ad goes next, counts every one that passes, and keeps a log.", takeaways: ["Publisher ad server vs advertiser ad server.", "Order > line item > creative.", "Priority decides who wins when several qualify."], tip: "Learn your ad server's hierarchy (order, line item, creative, ad unit). Almost every task lives there.", mistake: "Mixing up the publisher's ad server counts with the advertiser's ad server counts and expecting an exact match." },
    "l3-2": { analogy: "An ad exchange works like a stock exchange. The SSP is the broker acting for the seller, the DSP is the broker acting for the buyer, and each page view is a tiny trade that finishes in milliseconds.", takeaways: ["DSP buys, SSP sells, the exchange hosts the auction.", "Header bidding lets all buyers compete at once.", "Deal types: open, PMP, preferred, guaranteed."], tip: "Draw the flow on paper: user, page, SSP, exchange, DSP, creative. Redraw it until you can do it without looking.", mistake: "Thinking the exchange and the SSP are always separate products. Many SSPs run their own exchange." },
    "l3-3": { analogy: "A cookie is like a name tag stuck on you by one shop. First-party: the shop you are in put it on you. Third-party: a stranger followed you into many shops and wrote notes about you.", takeaways: ["First-party data is the most valuable and compliant.", "Third-party cookies are being phased out in many browsers.", "Contextual, login IDs and clean rooms are the replacements."], tip: "When someone says 'we lost cookies', ask which browser and which data source. The impact differs widely.", mistake: "Believing that privacy changes end personalisation. They only change how identity is created and shared." },
    "l4-1": { analogy: "Digital marketing is a toolbox. Ads are one tool; SEO, email and content are others. A good marketer picks the right tool for each stage of the customer's journey.", takeaways: ["Paid, owned, earned.", "SEO is free but slow; SEM is paid and fast.", "Attribution decides who gets the credit."], tip: "Tag every campaign link with UTMs before launch. Untagged traffic cannot be traced later.", mistake: "Giving all credit to last-click channels like branded search and cutting the upper-funnel channels that created the demand." },
    "l5-1": { analogy: "Ad ops is the pit crew of a race team. The strategy team drives; ad ops makes sure the car is fuelled, tyres checked, and problems fixed in seconds.", takeaways: ["Learn the 8-step lifecycle.", "Underdelivery and discrepancies are the daily problems.", "Detail and communication are the core skills."], tip: "Keep a personal checklist for QA. Pilots do it, and so should you.", mistake: "Launching without testing the tag on mobile and desktop, and discovering a broken creative from the client." }
  };
  Object.keys(PATCH).forEach(function (id) {
    M.forEach(function (m) { m.lessons.forEach(function (l) { if (l.id === id) { for (var k in PATCH[id]) l[k] = PATCH[id][k]; } }); });
  });

  /* ---------- Module 1: more lessons ---------- */
  add("m1", [
    {
      id: "l1-4", title: "A Short History of Online Ads", emoji: "🕰️", img: "history.png", time: 6,
      intro: "Why is ad tech so complicated? Because it grew in layers over 30 years. Each layer solved a problem and created a new one.",
      analogy: "Like a city that grew without a master plan: old roads, new highways and tunnels all exist together, and you need a map to navigate.",
      takeaways: ["The first banner ad appeared in 1994.", "Ad servers, then auctions, then real-time bidding.", "Transparency and privacy drive the current changes."],
      sections: [
        { h: "1994 to 2000: The banner era", p: "The first widely cited banner ad ran in 1994 on HotWired. Ads were sold directly by salespeople as fixed placements. Ad servers (such as DoubleClick, founded 1996) appeared so that ads could be rotated, counted and reported automatically." },
        { h: "2000s: Search and networks", p: "Auction-based search ads (Google AdWords, 2000) proved that bidding by keyword worked. Ad networks emerged to pool unsold inventory from many small sites and sell it in bulk to advertisers." },
        { h: "2009 onward: Exchanges and RTB", p: "Ad exchanges let many buyers bid for individual impressions in real time. DSPs and SSPs formed on either side of the exchange. Data (DMPs) allowed targeting by audience, not just by site." },
        { h: "Mid 2010s: Header bidding and transparency", p: "Publishers wanted fair competition, so header bidding spread. Concerns about fraud and unauthorised sellers led to ads.txt (2017) and later sellers.json and the supply chain object." },
        { h: "Late 2010s to now: Privacy, CTV and retail media", p: "Laws like GDPR (2018), browser limits on third-party cookies and mobile OS changes reduced cross-site tracking. Money moved toward connected TV, retail media and first-party data." }
      ],
      jargon: [
        { t: "Banner ad", d: "A rectangular graphic ad placed on a web page." },
        { t: "Ad network", d: "Company that aggregates inventory from many publishers and sells it to advertisers." },
        { t: "Direct sold", d: "Inventory sold by a publisher's sales team straight to an advertiser." },
        { t: "Remnant inventory", d: "Unsold ad space that is sold cheaply, often via networks or exchanges." },
        { t: "Programmatic", d: "Buying and selling ads using software and automated auctions." }
      ],
      example: "In 2005 a travel site sold its homepage banner to one airline for a fixed monthly fee. In 2025 the same slot is auctioned to many advertisers on every page view, in about 100 milliseconds.",
      tip: "When you meet an odd rule in ad tech, ask which past problem it was invented to solve. History explains most of the strange parts.",
      mistake: "Believing programmatic means only open-auction RTB. Programmatic also includes private and guaranteed deals.",
      check: [
        { q: "Why were ad servers invented?", o: ["To store emails", "To rotate, deliver and count ads automatically", "To block ads", "To create websites"], a: 1, why: "Ad servers automated delivery, counting and reporting." },
        { q: "ads.txt was introduced mainly to…", o: ["Speed up pages", "Reduce unauthorised selling of inventory", "Increase CPMs", "Replace cookies"], a: 1, why: "It lets publishers declare who may sell their inventory." }
      ]
    },
    {
      id: "l1-5", title: "Reach, Frequency & Media Planning Basics", emoji: "🗺️", img: "reach_frequency.png", time: 8,
      intro: "A media plan answers three questions: who do we want, how many times, and with what money? Reach and frequency are the first two levers.",
      analogy: "Imagine telling a joke to a crowd. Reach is how many people hear it at least once. Frequency is how many times each person hears it. Too few times and nobody remembers; too many and they get annoyed.",
      takeaways: ["Reach = unique people. Frequency = average exposures per person.", "Impressions = reach x average frequency.", "More frequency has diminishing returns."],
      sections: [
        { h: "Key formulas", list: ["Impressions = Reach x Average Frequency.", "Average Frequency = Impressions / Reach.", "GRP (gross rating point) = Reach % x Average Frequency. Used mainly in TV and some digital planning."] },
        { h: "Effective frequency", p: "Most planners aim for a minimum number of exposures for the message to register, and a cap to avoid waste and annoyance. The right number depends on category, creative and funnel stage. There is no universal magic number; test it." },
        { h: "Building a simple media plan", list: ["Define objective (awareness, traffic, sales).", "Define audience (who, where, which devices).", "Pick channels that match the funnel stage.", "Set the budget split and pricing model.", "Set flight dates, frequency cap and pacing.", "Define KPIs and how they will be measured."] },
        { h: "Flight, pacing and budgets", p: "A flight is the start and end date of a campaign. Even pacing spreads spend evenly; front-loaded spends faster at the start; ASAP spends as quickly as inventory allows." }
      ],
      jargon: [
        { t: "Flight", d: "The dates a campaign or line runs." },
        { t: "GRP", d: "Gross rating point: reach percentage multiplied by average frequency." },
        { t: "Effective frequency", d: "The number of exposures needed for the ad to have an effect." },
        { t: "Frequency cap", d: "Maximum number of times one user sees an ad in a period." },
        { t: "Media plan", d: "The document that sets channels, targeting, budgets and timing." },
        { t: "Share of voice", d: "Your share of total advertising in a category." }
      ],
      example: "A campaign delivers 3,000,000 impressions to 750,000 unique users. Average frequency = 3,000,000 / 750,000 = 4.",
      tip: "Always ask for unique reach, not only impressions, when comparing partners.",
      mistake: "Setting no frequency cap on programmatic campaigns and ending with a small group of users seeing the ad dozens of times.",
      check: [
        { q: "3,600,000 impressions reached 900,000 users. Average frequency?", o: ["2", "3", "4", "6"], a: 2, why: "3,600,000 / 900,000 = 4." },
        { q: "What does a frequency cap do?", o: ["Raises the CPM", "Limits exposures per user", "Increases reach", "Blocks bots"], a: 1, why: "It limits how often one user sees the same ad." }
      ]
    }
  ]);

  /* ---------- Module 2: more lessons ---------- */
  add("m2", [
    {
      id: "l2-3", title: "Auctions: First-Price vs Second-Price", emoji: "🔨", img: "auctions.png", time: 7,
      intro: "Every programmatic impression is sold in an auction. How the price is decided changes how buyers bid and how publishers earn.",
      analogy: "Second-price is like a quiet auction where the winner pays just above the runner-up. First-price is like writing what you will pay on a paper: you pay exactly that, so you think hard about not overpaying.",
      takeaways: ["Second-price: winner pays about the second-highest bid.", "First-price: winner pays what they bid.", "Bid shading is the buyer's answer to first-price."],
      sections: [
        { h: "Second-price auction", p: "The highest bidder wins but pays only a small increment above the next highest bid. Honest bidding is the best strategy, so buyers can bid their true value." },
        { h: "First-price auction", p: "The highest bidder wins and pays exactly their bid. This is simpler and more transparent. Buyers now try to guess the lowest price that still wins." },
        { h: "Where the industry is", p: "Over recent years most exchanges, and Google Ad Manager's unified auction (2019), moved to first-price. Because of that, DSPs added bid shading algorithms." },
        { h: "Floors and deals", p: "A floor price is the minimum a publisher accepts. A deal ID attaches negotiated terms (price, audience) to an auction." }
      ],
      jargon: [
        { t: "Bid shading", d: "Algorithm that lowers a bid in a first-price auction to avoid overpaying." },
        { t: "Floor price", d: "Minimum price a publisher will accept for an impression." },
        { t: "Clearing price", d: "The price actually paid by the winner." },
        { t: "Bid landscape", d: "The distribution of bids from competitors for similar impressions." },
        { t: "Unified auction", d: "One auction where direct and programmatic demand compete together." }
      ],
      example: "Bids are $5.00, $4.00 and $3.00. Second-price: winner pays about $4.01. First-price: winner pays $5.00.",
      tip: "When a publisher's CPMs change after an auction rule change, check the clearing price, not only the bids.",
      mistake: "Assuming a high bid equals a high price paid. In second-price the winner can pay far less than the bid.",
      check: [
        { q: "In a first-price auction the winner pays…", o: ["The second-highest bid", "Their own bid", "The floor price", "Nothing"], a: 1, why: "First-price means you pay what you bid." },
        { q: "Bid shading is used mainly in…", o: ["Second-price auctions", "First-price auctions", "Guaranteed deals", "Email marketing"], a: 1, why: "Shading lowers bids to avoid overpaying in first-price." }
      ]
    },
    {
      id: "l2-4", title: "Metric Math Practice", emoji: "🧮", img: "pricing.png", time: 10,
      intro: "Metrics only stick when you calculate them. Work through these, then use the Tools tab to check yourself.",
      analogy: "These formulas are like kitchen measurements. Once you can switch between cups and grams without thinking, you can cook anything.",
      takeaways: ["CPM = cost / impressions x 1000.", "CTR = clicks / impressions.", "CVR = conversions / clicks.", "ROAS = revenue / spend."],
      sections: [
        { h: "Cheat sheet", list: ["CPM = Cost / Impressions x 1000", "CTR = Clicks / Impressions", "CPC = Cost / Clicks", "CVR = Conversions / Clicks", "CPA = Cost / Conversions", "ROAS = Revenue / Cost", "ROI = (Revenue - Cost) / Cost", "eCPM = Revenue / Impressions x 1000"] },
        { h: "Worked example", p: "Spend ₹50,000. Impressions 2,500,000. Clicks 5,000. Conversions 250. Revenue ₹2,00,000. CPM = 20. CTR = 0.2%. CPC = 10. CVR = 5%. CPA = 200. ROAS = 4.0. ROI = 300%." },
        { h: "Chain thinking", p: "Cost per acquisition equals CPC divided by conversion rate. That tells you the two ways to lower CPA: get cheaper clicks, or convert more of them." }
      ],
      jargon: [
        { t: "ROAS", d: "Return on ad spend: revenue divided by cost." },
        { t: "ROI", d: "Return on investment: profit divided by cost." },
        { t: "Break-even ROAS", d: "ROAS at which profit is zero: 1 / profit margin." },
        { t: "CPL", d: "Cost per lead." },
        { t: "AOV", d: "Average order value." }
      ],
      example: "Margin is 25%. Break-even ROAS = 1 / 0.25 = 4. A campaign with ROAS 3 loses money even if it looks like a 'good' return.",
      tip: "Always write the formula and the units before you calculate. Most errors are unit errors (percent vs fraction, thousand vs one).",
      mistake: "Confusing ROAS (revenue based) with ROI (profit based).",
      check: [
        { q: "Spend ₹1,000, clicks 200. CPC?", o: ["₹2", "₹5", "₹20", "₹0.2"], a: 1, why: "1,000 / 200 = ₹5." },
        { q: "400 conversions from 10,000 clicks. CVR?", o: ["0.4%", "4%", "40%", "2.5%"], a: 1, why: "400 / 10,000 = 4%." },
        { q: "Revenue ₹90,000 on spend ₹30,000. ROAS?", o: ["2", "3", "0.33", "60"], a: 1, why: "90,000 / 30,000 = 3." },
        { q: "Profit margin 20%. Break-even ROAS?", o: ["2", "4", "5", "20"], a: 2, why: "1 / 0.20 = 5." }
      ]
    }
  ]);

  /* ---------- Module 3: more lessons ---------- */
  add("m3", [
    {
      id: "l3-4", title: "Header Bidding vs Waterfall", emoji: "🪜", img: "header_bidding.png", time: 8,
      intro: "How does a publisher decide which buyer gets an impression? The old way was a ladder; the new way is an open competition.",
      analogy: "Waterfall: a seller calls buyers one by one and sells to the first who says yes. Header bidding: the seller shouts the offer to the whole room and picks the best price.",
      takeaways: ["Waterfall is sequential and can leave money on the table.", "Header bidding is simultaneous and fairer.", "Prebid is the open-source standard wrapper."],
      sections: [
        { h: "Waterfall (daisy chain)", p: "The ad server calls partners in a fixed order based on historical average price. If the first partner fills, the rest never get a chance, even if they would have paid more for that impression." },
        { h: "Header bidding", p: "A script in the page header asks multiple SSPs for bids before the ad server call. The highest bid is passed into the ad server as one competing line item against direct deals." },
        { h: "Client-side vs server-side", list: ["Client-side: auctions run in the user's browser. Transparent, can match cookies, but adds page load time.", "Server-side (S2S): the browser makes one call and a server runs the auction. Faster pages, may have lower match rates."] },
        { h: "Trade-offs", list: ["More revenue from competition.", "More code and more latency risk.", "More complexity to monitor and debug."] }
      ],
      jargon: [
        { t: "Prebid.js", d: "Open-source header bidding library." },
        { t: "Wrapper", d: "The code layer that manages calls to many bidders." },
        { t: "Latency", d: "Delay between a request and its response." },
        { t: "Timeout", d: "Maximum time the page waits for bids before moving on." },
        { t: "S2S", d: "Server-to-server header bidding." },
        { t: "Bidder adapter", d: "Code module that talks to one SSP." }
      ],
      example: "SSP1 bids $3.20, SSP2 $5.10, SSP3 $4.40. The wrapper sends $5.10 to the ad server where it competes with a direct line item worth $4.80. The $5.10 wins.",
      tip: "When ads load slowly, look at the header bidding timeout and number of bidders first.",
      mistake: "Adding every SSP available. More partners raise latency and may lower overall quality.",
      check: [
        { q: "In a waterfall, partners are called…", o: ["All at once", "One after another", "Randomly", "Only by users"], a: 1, why: "Waterfall is sequential." },
        { q: "Which approach usually adds page load time?", o: ["Client-side header bidding", "House ads", "Direct IO", "Email"], a: 0, why: "Auctions in the browser add requests and latency." }
      ]
    },
    {
      id: "l3-5", title: "Programmatic Deal Types", emoji: "🤝", img: "deal_types.png", time: 8,
      intro: "Programmatic does not mean only open auctions. Deals range from fully open to fully guaranteed, and each suits a different goal.",
      analogy: "Open auction is a street market. PMP is an invite-only market. Preferred deal is a regular customer's price. Programmatic guaranteed is a signed supply contract.",
      takeaways: ["Four deal types on a spectrum of certainty.", "Deal IDs connect buyer and seller.", "Higher certainty usually costs more."],
      sections: [
        { h: "Open auction", p: "Any approved buyer bids. Widest scale, least control, usually lowest prices." },
        { h: "Private marketplace (PMP)", p: "Invite-only auction. The publisher sets a floor and offers selected inventory or audiences; only invited buyers can bid via a deal ID." },
        { h: "Preferred deal", p: "A fixed price negotiated in advance. The buyer gets first look at the impression and can choose whether to buy. No volume guarantee." },
        { h: "Programmatic guaranteed (PG)", p: "Fixed price and guaranteed volume, like a direct IO, but trafficked through programmatic pipes. The publisher must deliver or give make-goods." },
        { h: "Choosing", list: ["Need scale at low cost: open auction.", "Need quality environments: PMP.", "Need priority access: preferred deal.", "Need certain delivery for a launch: PG."] }
      ],
      jargon: [
        { t: "Deal ID", d: "Identifier attached to a bid request that signals negotiated terms." },
        { t: "Curated deal", d: "A package of inventory from multiple publishers assembled by a curator and sold as a deal." },
        { t: "First look", d: "Right to see an impression before others." },
        { t: "Make-good", d: "Compensation for undelivered impressions." },
        { t: "Guaranteed", d: "A commitment to deliver an agreed volume." }
      ],
      example: "A car brand launching a new model buys PG on a premium news site for the launch week, then uses a PMP for the rest of the month, and open auction for retargeting.",
      tip: "A deal ID alone does not mean spend. Check that the buyer has actually bid on the deal.",
      mistake: "Setting a PMP floor so high that the deal never wins any impressions.",
      check: [
        { q: "Which deal gives fixed price AND guaranteed volume?", o: ["Open auction", "PMP", "Preferred deal", "Programmatic guaranteed"], a: 3, why: "PG guarantees both." },
        { q: "A PMP is best described as…", o: ["Open to all", "Invite-only auction", "Free inventory", "A type of cookie"], a: 1, why: "Only invited buyers can bid." }
      ]
    },
    {
      id: "l3-6", title: "Ad Tags, Creatives & VAST", emoji: "🏷️", img: "adserver.png", time: 9,
      intro: "A tag is the small piece of code that asks for an ad and records what happens. Creative specs are the rules the ad file must follow.",
      analogy: "A tag is a delivery address card. It tells the ad server where to send the ad, and it carries a counter that clicks every time something is delivered.",
      takeaways: ["Tags request ads; pixels record events.", "VAST is the standard for video ads.", "Test creatives on real devices before launch."],
      sections: [
        { h: "Tag types", list: ["JavaScript tag: flexible, most common for display.", "iFrame tag: isolates the ad in a frame.", "Image / click tag: simple image and a link.", "Third-party tag: provided by an outside ad server for the publisher to call.", "Impression pixel / conversion pixel: tracks views or actions."] },
        { h: "Macros", p: "Macros are placeholders in a tag, such as a click URL or a cache-buster, which the ad server replaces with real values when serving." },
        { h: "Creative specs", list: ["Dimensions (e.g. 300x250).", "File type and weight limit (HTML5 or image, small KB limits).", "Initial load size vs total size.", "SSL / HTTPS compliance.", "Click-through URL and tracking."] },
        { h: "VAST, VMAP, SIMID, OMID", list: ["VAST: XML template that tells a video player which ad to play and which URLs to ping.", "VMAP: describes where ad breaks sit in a video.", "SIMID: standard for interactive video ads (replacing VPAID).", "OMID: lets verification vendors measure viewability inside apps and video players."] }
      ],
      jargon: [
        { t: "Cache-buster", d: "Random value added to a tag URL so the browser fetches a fresh ad each time." },
        { t: "HTML5 creative", d: "Ad built in HTML, CSS and JavaScript, usually zipped for upload." },
        { t: "Wrapper tag", d: "VAST tag that points to another VAST tag in a chain." },
        { t: "Ad pod", d: "A group of ads played in one break." },
        { t: "Companion banner", d: "Static ad shown beside a video ad." },
        { t: "SSL", d: "Secure connection (HTTPS); required by most publishers." }
      ],
      example: "A video line item uses a VAST tag. The player requests the tag, gets XML pointing to a video file and tracking URLs, plays the ad and fires tracking pixels at the start, quartiles and completion.",
      tip: "Open the browser developer tools Network tab and watch the tag fire. Seeing the requests teaches you more than any document.",
      mistake: "Uploading a creative that loads non-HTTPS resources. Most sites will block it.",
      check: [
        { q: "VAST is a standard for…", o: ["Display banners", "Video ad delivery", "Email templates", "Cookie consent"], a: 1, why: "VAST tells video players how to play ads." },
        { q: "A cache-buster is used to…", o: ["Speed up bidding", "Avoid cached ad responses", "Block bots", "Compress files"], a: 1, why: "It forces a new request each time." }
      ]
    },
    {
      id: "l3-7", title: "Ads.txt, Fraud & Brand Safety", emoji: "🛡️", img: "ads_txt.png", time: 9,
      intro: "Not every impression is real, and not every real impression is wanted. Quality controls protect advertisers and honest publishers.",
      analogy: "ads.txt is a guest list at the door of a party. Only sellers on the list get in. Ad fraud is people sneaking in with fake tickets.",
      takeaways: ["ads.txt lists who may sell a publisher's inventory.", "IVT is invalid traffic; GIVT is easy to filter, SIVT is sophisticated.", "Brand safety and suitability control where ads appear."],
      sections: [
        { h: "Transparency files", list: ["ads.txt: file on the publisher's domain listing authorised sellers.", "app-ads.txt: the same idea for apps.", "sellers.json: file by SSPs and exchanges listing sellers they represent.", "SupplyChain object (schain): shows every hop in the path of a bid request."] },
        { h: "Types of invalid traffic", list: ["General IVT (GIVT): known bots, crawlers, data-centre traffic. Filtered with lists.", "Sophisticated IVT (SIVT): bots that mimic humans, hijacked devices, click farms, domain spoofing, hidden ads."] },
        { h: "Brand safety vs suitability", p: "Brand safety avoids clearly harmful content (for example violence or hate). Brand suitability is a finer setting: what is acceptable for this specific brand. Tools use keyword lists, page category and AI classification." },
        { h: "Verification vendors", p: "Third-party vendors such as IAS and DoubleVerify measure viewability, IVT and brand safety, and may block or avoid bad impressions before bidding (pre-bid) or report after (post-bid)." }
      ],
      jargon: [
        { t: "Domain spoofing", d: "Fraud where low-quality inventory pretends to be a premium site." },
        { t: "MFA site", d: "Made-for-advertising site: built mainly to sell ads, often with poor user value." },
        { t: "Pre-bid blocking", d: "Avoiding bids on risky inventory before bidding." },
        { t: "Blocklist / allowlist", d: "Lists of domains or apps to avoid or to restrict buying to." },
        { t: "Keyword blocking", d: "Avoiding pages containing certain words; can over-block." },
        { t: "Ad stacking", d: "Placing multiple ads on top of each other so only one is visible." }
      ],
      example: "A buyer's DSP checks a bid request, sees the seller is not in the publisher's ads.txt, and skips the bid. That avoids paying a fraudster pretending to be the publisher.",
      tip: "Review domain-level reports weekly. Unknown domains with huge volume and low engagement are red flags.",
      mistake: "Blocking too many keywords and ending up with no scale or with news content wrongly excluded.",
      check: [
        { q: "ads.txt is published by…", o: ["The advertiser", "The publisher", "The user", "The browser"], a: 1, why: "Publishers declare their authorised sellers." },
        { q: "Domain spoofing is…", o: ["Fake site pretending to be another", "A caching method", "A bidding algorithm", "A creative format"], a: 0, why: "Low quality inventory is disguised as premium." }
      ]
    }
  ]);

  /* ---------- Module 4: more lessons ---------- */
  add("m4", [
    {
      id: "l4-2", title: "Search Ads & Ad Rank", emoji: "🔎", img: "search_auction.png", time: 8,
      intro: "Search ads show when someone types a query. They are auctions too, but with a twist: the highest bid does not automatically win.",
      analogy: "A shop on the main street gets customers if it has both a fair price and a good reputation. A high price with a poor shop does not win the best spot.",
      takeaways: ["Ad Rank combines bid and quality.", "Match types control which searches trigger your ad.", "Negative keywords save budget."],
      sections: [
        { h: "How it works", p: "You choose keywords and set a bid. When someone searches, the engine decides whether to show an ad and in what position, based on Ad Rank. In simplified form, Ad Rank = bid x quality." },
        { h: "Quality factors (simplified)", list: ["Expected click-through rate.", "Ad relevance to the query.", "Landing page experience.", "Plus context (device, time) and ad assets."] },
        { h: "Match types", list: ["Broad: wide set of related searches.", "Phrase: searches that include the meaning of your phrase.", "Exact: searches with the same meaning as the keyword.", "Negative keywords: exclude searches you do not want."] },
        { h: "What you pay", p: "In the classic model you pay just enough to keep your position, so your actual CPC is often lower than your maximum bid." },
        { h: "Structure", list: ["Account > Campaign > Ad group > Keywords and ads.", "Keep tightly related keywords together in each ad group."] }
      ],
      jargon: [
        { t: "Ad Rank", d: "Score deciding whether and where a search ad appears." },
        { t: "Quality Score", d: "Diagnostic rating of ad and landing page relevance." },
        { t: "Search term report", d: "List of real queries that triggered your ads." },
        { t: "Negative keyword", d: "Keyword that prevents your ad from showing for matching queries." },
        { t: "Impression share", d: "Share of eligible impressions you actually received." },
        { t: "Branded search", d: "Searches that include your brand name." }
      ],
      example: "Advertiser A bids ₹20 with quality 4 (rank 80). Advertiser B bids ₹14 with quality 9 (rank 126). B wins the top spot and pays less per click.",
      tip: "Read the search term report weekly. It tells you exactly what people typed and what to add as negatives.",
      mistake: "Using only broad match without negatives, then paying for clicks that never convert.",
      check: [
        { q: "Search Ad Rank mainly depends on…", o: ["Bid only", "Bid and quality", "Clicks only", "Budget only"], a: 1, why: "Quality factors weigh in with the bid." },
        { q: "Negative keywords are used to…", o: ["Boost bids", "Exclude unwanted searches", "Add ad formats", "Track conversions"], a: 1, why: "They stop ads showing for irrelevant queries." }
      ]
    },
    {
      id: "l4-3", title: "Attribution Models", emoji: "🧭", img: "attribution.png", time: 8,
      intro: "A customer rarely buys after one ad. Attribution decides how the credit for a sale is shared between the touchpoints along the way.",
      analogy: "Think of a football goal. Last-click gives all credit to the striker who scored. Linear thanks everyone who touched the ball. Data-driven asks how often a move leads to a goal.",
      takeaways: ["Rule-based models split credit by a fixed rule.", "Data-driven models learn the split from data.", "No model is perfect; compare more than one view."],
      sections: [
        { h: "Common models", list: ["Last click: 100% to the final touch.", "First click: 100% to the first touch.", "Linear: equal credit to each touch.", "Time decay: more credit to touches nearer the sale.", "Position based: more credit to first and last, remainder shared.", "Data-driven: algorithm estimates each touch's contribution."] },
        { h: "Windows", p: "A lookback window is how long after an ad touch a conversion can be credited. Click-through and view-through conversions often have different windows." },
        { h: "Limits", list: ["Cookies and device limits break the journey.", "Walled gardens report their own conversions.", "Attribution measures correlation; incrementality tests measure true lift."] },
        { h: "Other approaches", p: "Marketing mix modelling (MMM) uses aggregate data to estimate channel contribution without user-level tracking. Incrementality or holdout tests compare exposed and unexposed groups. Some tools, including GA4, have retired several rule-based models, so check what yours offers." }
      ],
      jargon: [
        { t: "Touchpoint", d: "Any interaction between a person and your brand." },
        { t: "Lookback window", d: "How far back a touch can be credited." },
        { t: "View-through", d: "A conversion after an impression without a click." },
        { t: "MTA", d: "Multi-touch attribution." },
        { t: "Holdout test", d: "Leaving a group unexposed to measure the true effect." },
        { t: "Walled garden", d: "Closed platform that keeps data and measurement in-house." }
      ],
      example: "A buyer sees a video ad, clicks a social ad, opens an email and then searches the brand. Last-click gives 100% to search; linear gives 25% to each.",
      tip: "Look at at least two attribution views side by side. When they disagree, investigate the channel that changes most.",
      mistake: "Defunding upper-funnel channels because last-click gives them no credit.",
      check: [
        { q: "Which model splits credit equally?", o: ["Last click", "Linear", "First click", "Time decay"], a: 1, why: "Linear gives equal credit to every touch." },
        { q: "What measures the true extra effect of ads?", o: ["Last click", "Incrementality / holdout tests", "CTR", "Impressions"], a: 1, why: "They compare exposed and unexposed groups." }
      ]
    },
    {
      id: "l4-4", title: "Analytics Basics: UTMs, Funnels & Reporting", emoji: "📈", img: "funnel.png", time: 8,
      intro: "To learn from campaigns you need to see where visitors come from and what they do after the click. Analytics ties the two ends together.",
      analogy: "Analytics is the CCTV and till record of your shop. It shows who came in, what they looked at and whether they bought.",
      takeaways: ["UTM tags label where traffic came from.", "A funnel shows drop-offs between steps.", "Dashboards should answer a question, not just show numbers."],
      sections: [
        { h: "UTM parameters", list: ["utm_source: where it came from (google, newsletter).", "utm_medium: the type (cpc, email, social).", "utm_campaign: the campaign name.", "utm_content and utm_term: variants and keywords."] },
        { h: "Naming conventions", p: "Use lowercase, consistent separators and a shared template. 'Facebook', 'facebook' and 'fb' become three separate rows in reports." },
        { h: "Funnels", p: "A funnel report shows how many users reach each step (view, add to cart, checkout, purchase). The biggest drop between two steps is the first place to investigate." },
        { h: "Good reporting", list: ["Start with the question and the decision it supports.", "Show trend and comparison, not only totals.", "Add a short note: what changed and why.", "Keep definitions consistent and written down."] },
        { h: "Spreadsheet skills to practise", list: ["Pivot tables.", "VLOOKUP / XLOOKUP.", "SUMIFS and COUNTIFS.", "Charts that compare periods."] }
      ],
      jargon: [
        { t: "Session", d: "A group of user interactions within a time window." },
        { t: "Bounce / engagement", d: "Visit with little interaction vs one with meaningful interaction." },
        { t: "Event", d: "A recorded action such as a click or a purchase." },
        { t: "Conversion rate", d: "Share of visitors completing the goal." },
        { t: "Cohort", d: "A group of users sharing a starting point, tracked over time." },
        { t: "Dimension / metric", d: "Dimension is a category (country); metric is a number (clicks)." }
      ],
      example: "A page gets 10,000 visits, 2,000 add to cart, 400 start checkout and 200 buy. The big drop at 'add to cart' (20%) is the first thing to examine.",
      tip: "Create one UTM template in a spreadsheet and make everyone use it.",
      mistake: "Using inconsistent campaign names, which split data across rows and hide the real total.",
      check: [
        { q: "Which UTM parameter shows the type such as email or cpc?", o: ["utm_source", "utm_medium", "utm_campaign", "utm_term"], a: 1, why: "utm_medium describes the marketing medium." },
        { q: "A funnel report shows…", o: ["Server health", "Drop-off between steps", "Ad file sizes", "Auction prices"], a: 1, why: "It shows how many users progress or drop." }
      ]
    }
  ]);

  /* ---------- Module 5: more lessons ---------- */
  add("m5", [
    {
      id: "l5-2", title: "Trafficking Walkthrough", emoji: "🧰", img: "trafficking.png", time: 10,
      intro: "Trafficking is setting up the campaign in the ad server exactly as the IO says. Here is a step by step mental model you can reuse in any platform.",
      analogy: "Trafficking is like programming a train timetable: which train (ad), which route (placement), which hours (flight) and how many trains per day (goal).",
      takeaways: ["Read the IO twice before building.", "Test every tag before launch.", "Document what you built."],
      sections: [
        { h: "Step by step", list: ["1. Read the IO: dates, budget, goal, targeting, pricing, creative list.", "2. Create the advertiser and order.", "3. Create line items: type, priority, dates, goal, rate, size, targeting, frequency cap.", "4. Upload or attach creatives with the correct click-through URL.", "5. Add tracking pixels and third-party tags.", "6. Preview and test on desktop and mobile.", "7. Get internal approval and activate.", "8. Check delivery in the first hours."] },
        { h: "Checklist before activating", list: ["Dates and time zone correct.", "Goal and pacing correct.", "Targeting matches the IO, nothing extra.", "Creative sizes match the slots.", "Click URL opens correctly and has UTMs.", "Frequency cap set.", "Tracking pixels fire."] },
        { h: "Naming", p: "Use a consistent pattern for orders and line items, such as advertiser_campaign_channel_size_flight. Good names make reports and troubleshooting much faster." },
        { h: "After launch", list: ["Check delivery in the first hour and day.", "Watch pacing daily.", "Keep a log of changes."] }
      ],
      jargon: [
        { t: "Line item type", d: "Sponsorship, standard, network, bulk, price priority, house and so on." },
        { t: "Priority", d: "Rank deciding which line item wins when several compete." },
        { t: "Goal", d: "Impressions, clicks or a percentage of impressions to deliver." },
        { t: "Pacing", d: "Speed of delivery: even, front-loaded or ASAP." },
        { t: "Targeting", d: "Geo, device, audience, key-value, inventory and so on." },
        { t: "Key-value", d: "Custom targeting parameters passed from the page to the ad server." }
      ],
      example: "An IO says 1M impressions, India only, mobile only, 1-14 Dec. You set the line item with a 1M goal, geo India, device mobile, dates in IST, even pacing, frequency cap 3 per day.",
      tip: "Peer review every build. A second pair of eyes catches typos in dates, URLs and targeting.",
      mistake: "Setting the time zone wrongly so the campaign starts or stops hours away from plan.",
      check: [
        { q: "Which step catches most errors before launch?", o: ["QA / testing", "Invoicing", "Pitching", "Billing"], a: 0, why: "Testing tags and settings prevents costly mistakes." },
        { q: "Which of these should match the IO exactly?", o: ["Dates, goal and targeting", "Office colour", "Browser history", "Agency logo"], a: 0, why: "Line items must reflect the contract." }
      ]
    },
    {
      id: "l5-3", title: "Troubleshooting & Discrepancies", emoji: "🔧", img: "adserver.png", time: 9,
      intro: "Something will go wrong every week. The skill is a calm, repeatable process for finding the cause.",
      analogy: "Troubleshooting is detective work: gather facts, form a hypothesis, test it, fix and write it down.",
      takeaways: ["Check settings first, then the creative, then the page.", "Discrepancies under about 10% are common.", "Compare like with like."],
      sections: [
        { h: "Underdelivery checklist", list: ["Is the line item active and within dates?", "Is targeting too narrow or overlapping?", "Is the priority lower than competing lines?", "Is the rate or bid too low in an auction?", "Is there enough inventory for the audience?", "Are creatives approved and sized right?", "Is the frequency cap too tight?"] },
        { h: "Creative problems", list: ["Wrong size or format.", "Non-HTTPS content blocked.", "Heavy file that times out.", "Broken or expired third-party tag.", "Click URL redirects incorrectly."] },
        { h: "Why counts differ", list: ["Different counting points (server vs browser).", "Bot filtering and IVT rules.", "Latency: user leaves before the ad fully loads.", "Ad blockers.", "Time zone and date-range mismatches.", "Different definitions (ad request vs impression)."] },
        { h: "Reconciling", p: "Compare the same date range and time zone. Check by day, by placement and by creative. If one segment differs hugely, the cause is probably there." },
        { h: "Tools", list: ["Browser developer tools (Network tab).", "Ad server preview and debug options.", "Verification vendor reports.", "Delivery forecasting tools."] }
      ],
      jargon: [
        { t: "Underdelivery", d: "Delivering below the planned pace or goal." },
        { t: "Latency", d: "Delay in loading." },
        { t: "Reconciliation", d: "Comparing two sources to explain differences." },
        { t: "Ad request", d: "A call asking for an ad; not the same as an impression." },
        { t: "Fill rate", d: "Share of ad requests that were filled." },
        { t: "Rendering", d: "The ad actually drawn on the screen." }
      ],
      example: "Advertiser report: 100,000 impressions; publisher report: 91,000. The 9% gap is within the normal range, so no action is needed except documenting it.",
      tip: "When you escalate a problem, include screenshots, line item IDs, dates and what you already checked.",
      mistake: "Changing many settings at once. You will not know which change fixed it.",
      check: [
        { q: "A usual acceptable discrepancy between ad servers is up to…", o: ["1%", "~10%", "40%", "70%"], a: 1, why: "Up to around 10% is common." },
        { q: "What is the first step when delivery is low?", o: ["Delete the campaign", "Check settings, dates and targeting", "Email the CEO", "Wait a month"], a: 1, why: "Always verify the basics first." }
      ]
    },
    {
      id: "l5-4", title: "Careers & Skills Roadmap", emoji: "🪜", img: "career.png", time: 6,
      intro: "You want to move from entry level to professional. This lesson maps the path and the skills that unlock each step.",
      analogy: "A career in ad ops is a staircase. Each level asks for the skills of the previous one plus a wider view of the business.",
      takeaways: ["Master fundamentals first.", "Add data and technical skills early.", "Learn the business: money, clients and strategy."],
      sections: [
        { h: "Levels and skills", list: ["Entry (associate/analyst): trafficking, QA, reporting, clear communication.", "Intermediate (specialist): optimisation, troubleshooting, programmatic platforms, spreadsheets and SQL basics.", "Senior: deal strategy, forecasting, vendor management, mentoring.", "Leadership: revenue, process, commercial negotiation, hiring."] },
        { h: "Skills to build in order", list: ["Core vocabulary and ecosystem map.", "Ad server and one DSP or SSP in depth.", "Excel or Sheets mastery.", "SQL and a dashboard tool.", "Basic HTML, JavaScript and browser dev tools.", "Privacy and measurement concepts.", "Business and presentation skills."] },
        { h: "Certifications and practice", p: "Platform certifications (ad server, DSP, analytics) show you know the tools. Practise on sandbox accounts, build small test campaigns, and keep notes on every issue you solve." },
        { h: "Habits that stand out", list: ["Document everything you do.", "Ask why, not only how.", "Share findings clearly in a few lines.", "Learn from every incident."] }
      ],
      jargon: [
        { t: "Yield analyst", d: "Role that maximises publisher revenue from inventory." },
        { t: "Programmatic trader", d: "Person who runs campaigns in a DSP." },
        { t: "Solutions engineer", d: "Technical specialist who helps clients integrate products." },
        { t: "SQL", d: "Language used to query databases." },
        { t: "QBR", d: "Quarterly business review with a client." }
      ],
      example: "A six-month plan: month 1-2 vocabulary and ad server basics; month 3 spreadsheets; month 4 DSP basics; month 5 SQL basics; month 6 build and present a small campaign analysis.",
      tip: "Write one short note after every problem you solve: symptom, cause, fix. In a year you will own a priceless playbook.",
      mistake: "Learning tools without understanding the ecosystem concepts underneath them.",
      check: [
        { q: "Which skill set best marks the step from entry to intermediate?", o: ["Optimisation and troubleshooting", "Only data entry", "Only filing", "No technical skills"], a: 0, why: "Intermediate roles run and fix campaigns independently." },
        { q: "What is SQL used for?", o: ["Designing banners", "Querying databases", "Blocking ads", "Making videos"], a: 1, why: "SQL retrieves and analyses data." }
      ]
    }
  ]);

  /* ---------- New module: Retail, CTV & Mobile ---------- */
  var newMod = {
    id: "m5b", track: "entry", title: "Retail, CTV & Mobile", emoji: "📱", lessons: [
      {
        id: "l6-1", title: "Retail Media", emoji: "🛒", img: "retail_media.png", time: 8,
        intro: "Retailers know what people actually buy. Selling ads against that knowledge has become one of the fastest growing parts of advertising.",
        analogy: "A supermarket putting a brand's product at eye level on the shelf, but online and measured to the rupee.",
        takeaways: ["Retail media = ads sold on retailer properties and data.", "On-site, off-site and in-store.", "Closed-loop measurement ties ads to sales."],
        sections: [
          { h: "Why it grew", list: ["Retailers hold first-party purchase data.", "Ads near the purchase decision convert well.", "Cookie loss pushed brands to first-party data.", "Brands can measure sales impact directly."] },
          { h: "Where retail media shows up", list: ["On-site: sponsored product listings, banners, search ads on the retailer's site or app.", "Off-site: using retailer data to reach shoppers on other sites, CTV or social.", "In-store: digital screens, checkout screens and receipts."] },
          { h: "Examples", p: "Large retail media networks include Amazon Ads, Walmart Connect, Instacart Ads and Target's Roundel, plus regional players such as Flipkart's ad business in India." },
          { h: "Measurement", p: "Closed-loop measurement links ad exposure to a later purchase in the retailer's own data. Common metrics: ROAS, incremental sales, new-to-brand customers and share of shelf online." },
          { h: "Challenges", list: ["Each retailer has its own tools and reporting rules.", "Walled gardens limit comparison between retailers.", "Standards for measurement are still developing."] }
        ],
        jargon: [
          { t: "Sponsored product", d: "A paid listing within search results or category pages." },
          { t: "Closed loop", d: "Measurement that connects ad exposure to sales in the same system." },
          { t: "New-to-brand", d: "Customers who bought the brand for the first time in a period." },
          { t: "Retail media network (RMN)", d: "A retailer's advertising business." },
          { t: "Shopper data", d: "First-party purchase and browse data collected by the retailer." },
          { t: "Share of shelf", d: "Your visibility in search or category results compared with competitors." }
        ],
        example: "A coffee brand buys sponsored product ads for 'filter coffee' on a grocery app. Ads show in search, shoppers buy, and the retailer reports sales and new-to-brand customers.",
        tip: "Start retail media planning from the shopper search terms. They are the 'keywords' of the retail world.",
        mistake: "Comparing ROAS from different retailers as if the data and attribution windows were identical.",
        check: [
          { q: "Closed-loop measurement means…", o: ["No measurement at all", "Linking ads to sales within the retailer's data", "Only brand surveys", "Only clicks"], a: 1, why: "Exposure and purchase are in the same system." },
          { q: "Which is an on-site retail media example?", o: ["Sponsored product listing", "A TV spot", "A newspaper insert", "A radio ad"], a: 0, why: "Sponsored listings appear on the retailer's site." }
        ]
      },
      {
        id: "l6-2", title: "Connected TV (CTV)", emoji: "📺", img: "ctv_stack.png", time: 8,
        intro: "CTV brings the big screen into the programmatic world. It mixes the impact of TV with the targeting and measurement of digital.",
        analogy: "Traditional TV is a megaphone to the whole street. CTV is a polite knock on selected doors.",
        takeaways: ["CTV ads are served via streaming apps and devices.", "SSAI stitches ads into the stream.", "Models: AVOD, SVOD with ad tiers, and FAST."],
        sections: [
          { h: "Models", list: ["AVOD: free with ads.", "SVOD: paid subscription, many now have a cheaper tier with ads.", "FAST: free ad-supported streaming TV channels that look like linear TV.", "Linear addressable: targeted ads on traditional TV."] },
          { h: "How ads reach the TV", p: "A device (smart TV, streaming stick, console) runs an app. The app requests an ad. Often the ad is stitched into the video stream on the server (SSAI), which makes it hard to block and keeps playback smooth." },
          { h: "Targeting and buying", list: ["Household level targeting is common, often based on IP address or ACR data.", "Buy via DSPs, direct deals or PMPs.", "Typically CPM-based; premium because of attention and completion rates."] },
          { h: "Measurement", list: ["Completion rate (often very high).", "Reach and frequency across devices.", "Household reach, incrementality and sales lift.", "Cross-screen deduplication is still hard."] },
          { h: "Challenges", list: ["Fragmented supply across many apps and devices.", "Inconsistent measurement standards.", "Fraud such as device spoofing exists in CTV too.", "Ad pods and frequency control across apps."] }
        ],
        jargon: [
          { t: "SSAI", d: "Server-side ad insertion: ads stitched into the content stream." },
          { t: "CSAI", d: "Client-side ad insertion: the app fetches and plays ads." },
          { t: "ACR", d: "Automatic content recognition used by smart TVs to detect what is playing." },
          { t: "FAST", d: "Free ad-supported streaming TV channels." },
          { t: "AVOD / SVOD", d: "Ad-supported / subscription video on demand." },
          { t: "Ad pod", d: "Group of ads in one break." }
        ],
        example: "A car brand buys CTV across several streaming apps targeted at households in 3 cities, with a frequency cap of 3 per week. It measures reach, completion rate and showroom visits.",
        tip: "Always ask where the CTV impression ran (app name, device) and request app-level reports.",
        mistake: "Treating all CTV as equal. A premium streaming app and an unknown app are very different environments.",
        check: [
          { q: "SSAI means ads are…", o: ["Fetched by the app", "Inserted on the server into the stream", "Only banner ads", "Not measurable"], a: 1, why: "Server-side insertion stitches ads into the stream." },
          { q: "FAST channels are…", o: ["Paid subscriptions", "Free ad-supported streaming channels", "Radio stations", "Email newsletters"], a: 1, why: "FAST = free ad-supported streaming TV." }
        ]
      },
      {
        id: "l6-3", title: "Mobile App Advertising", emoji: "📲", img: "identity.png", time: 9,
        intro: "Most time online is spent in apps. App advertising has its own vocabulary: installs, SDKs, attribution partners and OS privacy rules.",
        analogy: "Web ads go to a website's door. App ads need a different key because apps live in separate rooms with their own privacy locks.",
        takeaways: ["Apps use SDKs and device identifiers.", "MMPs attribute installs to campaigns.", "OS privacy changes limit tracking."],
        sections: [
          { h: "Two goals", list: ["User acquisition (UA): get new installs.", "Re-engagement / retargeting: bring back existing users."] },
          { h: "Monetisation", list: ["In-app ads: banner, interstitial, rewarded video, native.", "Mediation platforms run auctions across ad networks to maximise yield.", "In-app bidding is the app version of header bidding."] },
          { h: "Measurement stack", p: "A mobile measurement partner (MMP) such as AppsFlyer, Adjust or Branch connects ad clicks and views to installs and in-app events (purchase, level, subscription). The app contains an SDK that reports events." },
          { h: "Privacy changes", list: ["On iOS, app tracking transparency (since iOS 14.5) requires user consent to access the advertising identifier (IDFA).", "Apple's SKAdNetwork and newer AdAttributionKit provide privacy-preserving, aggregated install attribution.", "On Android, the advertising ID (GAID) is still used with user controls, and Google's Privacy Sandbox for Android is evolving."] },
          { h: "Key metrics", list: ["CPI: cost per install.", "ROAS by cohort (D1, D7, D30 revenue).", "Retention (D1, D7, D30).", "ARPU / LTV.", "Ad revenue per daily active user."] }
        ],
        jargon: [
          { t: "SDK", d: "Software development kit: code inside the app that talks to ad or measurement partners." },
          { t: "MMP", d: "Mobile measurement partner." },
          { t: "IDFA / GAID", d: "Advertising IDs on iOS and Android." },
          { t: "CPI", d: "Cost per install." },
          { t: "LTV", d: "Lifetime value of a user." },
          { t: "Rewarded video", d: "Ad a user chooses to watch in exchange for an in-app reward." },
          { t: "Deep link", d: "Link that opens a specific screen inside an app." }
        ],
        example: "A game spends ₹1,00,000 for 5,000 installs: CPI = ₹20. After 7 days, installers have generated ₹1,50,000. D7 ROAS = 1.5.",
        tip: "Judge UA campaigns by cohort ROAS and retention, not by CPI alone.",
        mistake: "Optimising only for cheap installs and ending with users who never come back.",
        check: [
          { q: "CPI stands for…", o: ["Cost per impression", "Cost per install", "Click per interaction", "Cost per invoice"], a: 1, why: "CPI = cost per install." },
          { q: "An MMP is used to…", o: ["Design icons", "Attribute installs and events to campaigns", "Host websites", "Sell TV ads"], a: 1, why: "MMPs connect ad touches to app outcomes." }
        ]
      }
    ]
  };
  var idx = 0; for (var i = 0; i < M.length; i++) { if (M[i].track === "entry") idx = i + 1; }
  M.splice(idx, 0, newMod);

  /* ---------- Extra glossary ---------- */
  window.EXTRA_GLOSSARY = window.EXTRA_GLOSSARY.concat([
    { t: "Above the fold", d: "Part of a page visible without scrolling." },
    { t: "Ad blocker", d: "Browser tool that blocks ads and some trackers." },
    { t: "Ad fatigue", d: "Drop in performance when people see the same ad too many times." },
    { t: "Ad unit", d: "A defined slot where an ad can appear." },
    { t: "Affiliate", d: "Partner paid for traffic or sales they generate." },
    { t: "Audience segment", d: "A group of users sharing characteristics used for targeting." },
    { t: "Bounce rate", d: "Share of visits with no meaningful interaction." },
    { t: "Burst / front-loaded pacing", d: "Spending faster at the start of a flight." },
    { t: "Call to action (CTA)", d: "Prompt telling the user what to do next." },
    { t: "Churn", d: "Share of customers who stop using a product in a period." },
    { t: "Co-viewing", d: "More than one person watching an ad on the same screen." },
    { t: "Contextual signal", d: "Page-level information such as topic or keywords used for targeting." },
    { t: "Daypart", d: "A time-of-day segment used for scheduling." },
    { t: "Demand", d: "Advertisers' budgets and willingness to buy." },
    { t: "Fill rate", d: "Share of ad requests that return an ad." },
    { t: "Floor", d: "Minimum price accepted." },
    { t: "Frequency", d: "How often the same person sees an ad." },
    { t: "Holdout", d: "Group deliberately not shown ads, used for testing." },
    { t: "Interstitial", d: "Full-screen ad shown between content steps." },
    { t: "Keyword", d: "Term triggering a search ad." },
    { t: "Landing page", d: "Page where users arrive after clicking." },
    { t: "Lead", d: "A person who shows interest and gives contact details." },
    { t: "Make-good", d: "Compensation for under-delivery." },
    { t: "Native ad", d: "Ad styled to match the surrounding content." },
    { t: "Opt-in / opt-out", d: "User choosing to allow or refuse a use of their data." },
    { t: "Pageview", d: "A page loaded by a user." },
    { t: "Pixel", d: "Tiny code snippet used to record an event." },
    { t: "Rich media", d: "Interactive ad formats beyond static images." },
    { t: "RTB", d: "Real-time bidding." },
    { t: "Segment", d: "A defined group of users or impressions." },
    { t: "Supply", d: "Inventory available for sale." },
    { t: "Unique visitor", d: "Distinct user counted once in a period." },
    { t: "Waterfall", d: "Sequential calls to demand partners in a set order." },
    { t: "Whitelist / allowlist", d: "List of approved domains or apps." },
    { t: "Yield", d: "Revenue earned from available inventory." }
  ]);
})();
