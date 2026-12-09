// Round 6: Intermediate track, Weeks 13-14 (Programmatic Selling; Measurement & Analytics). Loaded after content5.js.
(function () {
  var M = window.MODULES;
  function mod(id) { return M.filter(function (x) { return x.id === id; })[0]; }
  var sell = mod("i3"), meas = mod("i4");
  delete sell.coming; delete meas.coming;
  sell.title = "Programmatic Selling";
  meas.title = "Measurement & Analytics";

  sell.lessons = [
    /* ================= WEEK 13 ================= */
    {
      id: "ls-1", title: "SSP Setup & Floor Pricing", emoji: "🏷️", img: "floor_tradeoff.png", time: 15,
      intro: "So far you have mostly stood on the buyer's side. A publisher faces the opposite question: how do we sell the same impression for the most money without wrecking the site? The SSP and the floor price are the main tools.",
      analogy: "A floor is the minimum price on a stall's tag. Set it too low and you sell cheaply; set it too high and the stall stays empty. The best price is somewhere in the middle, and you find it by testing.",
      takeaways: ["The SSP connects a publisher's inventory to many buyers and runs the auctions.", "Revenue = impressions sold × price. A higher floor raises price but lowers fill.", "Test floors on a slice of traffic and judge total revenue, not just eCPM.", "Fix the basics first: ads.txt, ad units, sizes and blocks."],
      sections: [
        { h: "What the publisher side of programmatic looks like", p: "The publisher's ad server and SSPs (and often header bidding) all compete to fill each ad request. The publisher chooses which SSPs to work with, what floors to set, which buyers or categories to block, and which private deals to offer." },
        { h: "SSP setup checklist", list: ["Add the SSP's lines to your ads.txt (and app-ads.txt for apps) exactly as the SSP provides.", "Map your ad units to the SSP's placements or zones and keep names consistent.", "Declare accepted sizes, formats (banner, video, native) and any size mapping for mobile versus desktop.", "Set floors, deals and brand safety or category blocks.", "Connect to header bidding or the ad server as required.", "Check the SSP appears correctly in its sellers.json entry for your account.", "Test on a staging page, then watch the first days closely."] },
        { h: "Types of floors", list: ["Static floor: one price for an ad unit.", "Segmented floors: different prices by device, geography, format, size or source.", "Deal floors: the minimum price of a private deal.", "Dynamic or data-driven floors: set by an algorithm from recent bids and win prices.", "Platform examples: Google Ad Manager's unified pricing rules; Prebid has a price floors module; most SSPs have floor tools."] },
        { h: "The floor trade-off", p: "Raising the floor removes the cheapest bids, so the average price of what remains goes up, but the share of requests you fill goes down. Revenue per request is roughly fill rate × average eCPM. It usually rises, peaks, then falls as the floor climbs. The peak depends on how many buyers want your inventory." },
        { h: "Don't forget the unfilled impressions", p: "Requests that fail the floor are not worthless: they may go to fallback demand such as lower-priced networks, house ads or the next partner. Always judge a floor by total revenue after fallback, and by user experience, not only by the programmatic line." },
        { h: "Blocks and quality controls", list: ["Block advertisers, categories or domains that do not fit your audience or policy.", "Block too much and you lower demand and price, so review blocks regularly.", "Use creative review tools and scans to catch malware, auto-redirects and heavy ads."] },
        { h: "Deals from the publisher side", p: "To set up a private marketplace deal you agree the price (floor), audience or inventory, the buyer's seat and the deal ID with the buyer, then create the deal in your SSP. After launch, watch bids received, win rate and spend. A deal with no bids usually has a price too high, targeting too narrow, or an ID typed wrongly." },
        { h: "SSP metrics to read", list: ["Bid requests sent, bid rate, bid density (average number of bids per request).", "Win rate and average winning price.", "eCPM and revenue by ad unit, device, geography and buyer.", "Timeout rate and latency.", "Fill rate."] }
      ],
      jargon: [
        { t: "Floor price", d: "Minimum CPM a publisher will accept." },
        { t: "Unified pricing rules", d: "Google Ad Manager feature that sets floors across demand sources." },
        { t: "Bid density", d: "Average number of bids received per ad request." },
        { t: "Fallback demand", d: "Lower-priority demand used when higher-priced sources do not fill." },
        { t: "Size mapping", d: "Rules choosing which ad sizes to request for different screen sizes." },
        { t: "Dynamic floor", d: "Floor adjusted automatically from recent auction data." },
        { t: "Seat", d: "A buyer's account within an SSP or DSP." }
      ],
      example: "A site tests a ₹60 floor on 10% of traffic. In that slice fill falls from 85% to 70%, but eCPM rises from ₹55 to ₹68, so revenue per request edges up. The team rolls it out to 50% of traffic and keeps watching.",
      tip: "Never change floors site-wide in one go. Test on a slice, compare total revenue per 1,000 requests after fallback, and look across several full days.",
      mistake: "Picking the floor that gives the highest eCPM. A very high eCPM on a tiny fill rate earns less than a moderate price on much more volume.",
      check: [
        { q: "Revenue per ad request is roughly…", o: ["Fill rate × average eCPM", "Clicks × CPC", "Floor × bids", "Viewability × CTR"], a: 0, why: "Both how often you sell and what you sell at matter." },
        { q: "Raising a floor usually…", o: ["Raises fill and lowers price", "Raises price of what sells but lowers fill", "Changes nothing", "Removes the need for ads.txt"], a: 1, why: "Cheap bids are filtered out, so fewer requests fill." },
        { q: "A private deal receives no bids. A likely cause is…", o: ["The floor is too high or the deal ID is wrong", "Too many creatives", "Low CTR", "High viewability"], a: 0, why: "Price and set-up errors are the most common causes." },
        { q: "Bid density means…", o: ["Average number of bids per request", "Total ad weight", "Creative size", "The win price"], a: 0, why: "More bids per request usually lifts price." }
      ]
    },
    {
      id: "ls-2", title: "Prebid & Header Bidding Configuration", emoji: "⚙️", img: "prebid_flow.png", time: 16,
      intro: "Header bidding is configured in code, and a few settings control a large part of a publisher's revenue and page speed. You do not need to be a developer, but you do need to read a Prebid setup and know which knob does what.",
      analogy: "Think of an auctioneer who gives all bidders a fixed time to submit a sealed bid. Too short a time and slow bidders miss out; too long and the crowd walks away.",
      takeaways: ["Prebid.js calls all configured bidders in parallel and picks the highest bid.", "Key settings: ad units, bidders, timeout, price granularity.", "Price granularity decides how many ad server line items are needed and how much revenue is lost to rounding.", "A longer timeout can raise revenue but slows the page."],
      sections: [
        { h: "The moving parts", list: ["Ad units: each slot on the page, with its sizes and the list of bidders to ask.", "Bidder adapters: small modules that talk to each SSP.", "Timeout: how long to wait for bids before moving on.", "Price granularity: how prices are bucketed into values the ad server can target.", "Targeting keys sent to the ad server, such as hb_pb, hb_bidder and hb_adid.", "The ad server, with line items that target those keys.", "The Prebid creative that renders the winning bid."] },
        { h: "A simplified configuration", p: "In code you declare ad units and bidders, then set options such as the bidder timeout and price granularity. The exact names are in the Prebid documentation; the lab in this week shows a small example you will read." },
        { h: "Timeout: the key trade-off", list: ["A longer timeout lets more bidders respond, which tends to raise revenue.", "It also delays the ad and can hurt user experience and page speed.", "Bids that arrive after the timeout are ignored for that auction.", "Typical values are in the hundreds of milliseconds up to around a second or more. Test for your own audience and connection speeds."] },
        { h: "Price granularity", p: "The ad server cannot read arbitrary prices, so Prebid rounds each winning bid down to a bucket and sends it as hb_pb. Presets include low (₹ or $0.50 steps up to a cap of 5), medium (0.10 steps up to a cap of 20), and high (0.01 steps up to a cap of 20), plus tiered presets like auto and dense. Finer buckets lose less money to rounding but need many more line items in the ad server: medium needs about 200 and high about 2,000." },
        { h: "Rounding costs money", p: "Because prices are rounded down, a bid of 2.47 under medium becomes 2.40 and under low becomes 2.00. The publisher then competes in the ad server at the lower number. Over millions of impressions that adds up, which is why many publishers choose finer or custom granularity." },
        { h: "Client-side versus server-side", list: ["Client-side Prebid.js: the browser calls each SSP. More transparent and good for identity matching, but heavier on the page.", "Prebid Server: the browser makes one call and a server calls the SSPs. Lighter pages, but identity matching can be harder.", "Many publishers mix both."] },
        { h: "Other Prebid modules you will hear about", list: ["Consent management: passes privacy choices to bidders.", "User ID modules: pass available identifiers to bidders.", "Price floors module: sets floors inside the auction.", "Analytics adapters: send auction data to reporting tools."] },
        { h: "Reading the results", list: ["Bid rate and win rate by bidder.", "Timeout rate by bidder. A bidder that often times out is a candidate for removal or tuning.", "Average bid and revenue by bidder.", "Latency of the auction and its effect on page speed metrics."] },
        { h: "Troubleshooting checklist", list: ["Ads blank? Check the ad unit code matches the page slot ID.", "No bids from one SSP? Check its parameters and that it is in ads.txt.", "Prices odd? Check the granularity and the line items for each bucket.", "Slow page? Check the timeout and the number of bidders.", "Duplicate or missing impressions? Check that the ad server call fires once per auction."] }
      ],
      jargon: [
        { t: "Prebid.js", d: "Open-source header bidding library." },
        { t: "Bidder adapter", d: "Module that lets Prebid talk to one SSP." },
        { t: "Price granularity", d: "How bid prices are bucketed for the ad server." },
        { t: "hb_pb", d: "Prebid key holding the price bucket sent to the ad server." },
        { t: "hb_bidder", d: "Prebid key naming the winning bidder." },
        { t: "Prebid Server", d: "Server-side version of Prebid that runs the auction off the page." },
        { t: "Timeout", d: "Maximum time to wait for bids." },
        { t: "User ID module", d: "Prebid module that passes identifiers to bidders." }
      ],
      example: "A site uses medium granularity and a 1,000 ms timeout. The best bid is $2.47, so hb_pb is 2.40. The ad server has a line item for 2.40 that competes with direct deals. If the winning bid is above the ad server's best competing price, it serves.",
      tip: "Whenever someone says 'Prebid revenue dropped', check three things first: timeouts, the number of active bidders, and any change to granularity or line items.",
      mistake: "Adding every SSP to the wrapper. More bidders add latency and duplicate paths without always adding revenue.",
      check: [
        { q: "In Prebid, hb_pb carries…", o: ["The creative size", "The rounded price bucket", "The advertiser's name", "The user ID"], a: 1, why: "It tells the ad server which price line item to use." },
        { q: "A bidder responds after the timeout. What happens?", o: ["Its bid is ignored for that auction", "It wins automatically", "The page reloads", "The price doubles"], a: 0, why: "Late bids are discarded." },
        { q: "Finer price granularity means…", o: ["Less rounding loss but more line items", "Fewer line items", "No keys", "Slower bidding by definition"], a: 0, why: "More buckets reduce loss but need more set-up." },
        { q: "Prebid Server mainly…", o: ["Runs the auction on a server instead of in the browser", "Hosts the creative", "Stores cookies", "Blocks ads"], a: 0, why: "It reduces page weight by moving calls server-side." }
      ]
    },
    {
      id: "ls-3", title: "Ad Quality & Creative Review (Publisher Side)", emoji: "🧹", img: "ad_quality.png", time: 14,
      intro: "Every ad on your page is a promise to your reader. Bad ads cost you trust, traffic and sometimes your ad serving. A good ad ops person has a routine for finding and removing them quickly.",
      analogy: "Ad quality is like a shop's door policy: you cannot inspect every customer in advance, but you can have rules, spot checks and a fast way to throw out trouble-makers.",
      takeaways: ["Bad ads include malware, auto-redirects, heavy creatives and misleading messages.", "Use the triage routine: capture, identify, block, report, verify, prevent.", "Collect IDs fast: creative ID, advertiser domain and ad source.", "Blocks protect users but can reduce demand, so review them."],
      sections: [
        { h: "What counts as a bad ad", list: ["Malware or malicious redirects.", "Auto-redirects that take users away from the page.", "Very heavy or slow creatives that hurt page speed.", "Auto-playing audio or video where it is not allowed.", "Misleading or deceptive messages, fake buttons or fake system alerts.", "Ads for categories you do not allow, such as certain financial or health products.", "Ads that break the layout or cover content."] },
        { h: "The triage routine", list: ["1. Capture: screenshot or screen recording, URL, time, device and browser.", "2. Identify: creative ID, line item or buyer ID, advertiser domain and the source SSP or ad network. In Google Ad Manager pages, googletag.openConsole() helps find these.", "3. Block: block the advertiser, URL or creative in the ad server or SSP so it cannot repeat.", "4. Report: send the evidence to the SSP or exchange, which can act on the buyer.", "5. Verify: re-test and watch for repeats under a new creative.", "6. Prevent: review rules, enable scans and audit partners."] },
        { h: "Finding the source", p: "If you know the creative ID, many platforms let you look up the advertiser and the buying seat. Otherwise, use browser developer tools to inspect the ad iframe and the network calls it makes. The domains it calls often show which partner served it." },
        { h: "Review tools and settings", list: ["Automated scanning for malware and policy violations.", "Manual or pre-approval review for sensitive campaigns.", "Category, advertiser and URL blocks.", "Rules limiting creative weight, refresh and formats.", "Platform ad review tools: Google Ad Manager's Ad Review Center is one example."] },
        { h: "Industry standards", p: "The Coalition for Better Ads publishes the Better Ads Standards, listing ad experiences that annoy users most, such as pop-ups and autoplay video with sound. IAB's LEAN principles (Light, Encrypted, AdChoices-supported, Non-invasive) are another useful checklist." },
        { h: "Balancing quality and revenue", p: "Every block removes some demand. Keep a list of why each block exists, review it periodically, and prefer targeted blocks (a specific advertiser) over broad ones (an entire category) unless policy demands otherwise." },
        { h: "Ad refresh and layout", p: "Refreshing ads without a user action can raise impressions but hurt viewability and user experience, and some buyers penalise it. Follow platform policies and test the effect on total revenue and engagement." },
        { h: "Document everything", p: "Keep an incident log: date, evidence, source, action and follow-up. It protects you in disputes and spots repeat offenders." }
      ],
      jargon: [
        { t: "Auto-redirect", d: "An ad that sends the user to another page without a click." },
        { t: "Malvertising", d: "Malicious advertising used to spread malware or scams." },
        { t: "Ad review center", d: "Tool for inspecting and blocking creatives and advertisers." },
        { t: "Creative ID", d: "Unique identifier of a creative used to trace its source." },
        { t: "Better Ads Standards", d: "Standards from the Coalition for Better Ads on disliked ad experiences." },
        { t: "Ad refresh", d: "Reloading an ad slot without a page reload." },
        { t: "Pre-approval", d: "Review of creatives before they may serve." }
      ],
      example: "Readers report a full-page redirect on mobile. The team captures a recording, finds the creative ID in the console, traces it to a buying seat through the SSP, blocks the advertiser domain, and sends the SSP the evidence. Two days later a repeat attempt appears under a new domain and is caught by the same block rule.",
      tip: "Create a one-page template for incident reports now, before you need one. A good report has the evidence in the first three lines.",
      mistake: "Blocking an entire category in a panic and losing a large part of programmatic revenue, when one advertiser was the cause.",
      check: [
        { q: "What is the first step of the triage routine?", o: ["Block everything", "Capture evidence", "Raise the floor", "Delete the ad unit"], a: 1, why: "Without evidence you cannot identify or report the source." },
        { q: "Which is the better first response to one bad advertiser?", o: ["Block that advertiser or creative", "Block all programmatic", "Ignore it", "Remove all ads"], a: 0, why: "Targeted blocks stop the problem with the least revenue loss." },
        { q: "The Better Ads Standards list…", o: ["Ad experiences users dislike most", "Best-paying formats", "Bid prices", "Tag syntax"], a: 0, why: "They guide which formats to avoid." },
        { q: "Why keep an incident log?", o: ["To document evidence and spot repeat offenders", "To lower CPM", "To reduce latency", "To remove ads.txt"], a: 0, why: "It supports disputes and pattern-spotting." }
      ]
    },
    {
      id: "lab15", lab: true, title: "Lab 15: Find the Best Floor", emoji: "📈", img: "floor_tradeoff.png", time: 30,
      intro: "A publisher tests five floor prices on the same 1,000,000 ad requests. Work out which floor earns the most.",
      scenario: ["For each floor, the table shows the fill rate and the average eCPM of the impressions that filled. Revenue = requests × fill rate ÷ 1,000 × eCPM. Currency is ₹."],
      table: { head: ["Floor (₹ CPM)", "Fill rate", "Average eCPM (₹)"], rows: [["20", "90%", "48"], ["40", "85%", "55"], ["60", "70%", "68"], ["80", "50%", "90"], ["100", "30%", "120"]] },
      sections: [], jargon: [], check: [],
      steps: [
        { type: "num", q: "What is the total revenue (₹) at a ₹40 floor?", a: 46750, tol: 0, why: "850,000 filled impressions ÷ 1,000 × ₹55 = ₹46,750." },
        { type: "num", q: "What is the total revenue (₹) at a ₹100 floor?", a: 36000, tol: 0, why: "300,000 ÷ 1,000 × ₹120 = ₹36,000." },
        { type: "mcq", q: "Which floor earns the most from this programmatic demand alone?", o: ["₹20", "₹40", "₹60", "₹80"], a: 2, why: "₹60 gives ₹47,600, the highest of the five (₹43,200, ₹46,750, ₹47,600, ₹45,000, ₹36,000)." },
        { type: "num", q: "How many impressions go unfilled at the ₹80 floor?", a: 500000, tol: 0, why: "50% of 1,000,000 = 500,000." },
        { type: "num", q: "Unfilled impressions can be sold to fallback demand at an eCPM of ₹10. What is the total revenue (₹) at the ₹60 floor including fallback?", a: 50600, tol: 0, why: "₹47,600 + 300,000 ÷ 1,000 × ₹10 = ₹47,600 + ₹3,000 = ₹50,600." },
        { type: "mcq", q: "With the ₹10 fallback, compare ₹60 (₹50,600) with ₹80 (₹45,000 + ₹5,000). Which is better?", o: ["₹60", "₹80", "Equal", "Cannot tell"], a: 0, why: "₹50,600 beats ₹50,000." },
        { type: "mcq", q: "What is the safest way to roll out a new floor?", o: ["Change it site-wide at once", "Test on a slice of traffic and compare total revenue over several days", "Copy a competitor's floor", "Only look at eCPM"], a: 1, why: "A slice test limits risk and reveals total revenue impact." },
        { type: "open", q: "Explain to your head of ad ops why the highest floor (₹100) is not the best choice even though its eCPM is the highest.", model: "At a ₹100 floor the average eCPM is ₹120, the highest, but only 30% of requests fill, so total revenue is just ₹36,000. At ₹60 we fill 70% at ₹68 and earn ₹47,600, and with fallback demand on unfilled impressions we reach ₹50,600. Revenue depends on both price and volume, so we should choose around ₹60, run it as a slice test first, and also watch user experience and the effect on deal and buyer behaviour." }
      ]
    },
    {
      id: "lab16", lab: true, title: "Lab 16: Read a Prebid Setup", emoji: "🧪", img: "prebid_flow.png", time: 30,
      intro: "Read a simplified Prebid configuration and work out what it does to prices and page speed.",
      scenario: ["Below is a simplified setup. Prices are in USD. Granularity presets: low = 0.50 steps (cap 5), medium = 0.10 steps (cap 20), high = 0.01 steps (cap 20). Bids are rounded DOWN to the bucket."],
      code: [
        "var adUnits = [{",
        "  code: 'div-top',",
        "  mediaTypes: { banner: { sizes: [[300, 250], [728, 90]] } },",
        "  bids: [",
        "    { bidder: 'sspOne', params: { placementId: 'A1' } },",
        "    { bidder: 'sspTwo', params: { siteId: 77 } }",
        "  ]",
        "}];",
        "",
        "pbjs.setConfig({",
        "  bidderTimeout: 1000,",
        "  priceGranularity: 'medium',",
        "  enableSendAllBids: false",
        "});"
      ],
      sections: [], jargon: [], check: [],
      steps: [
        { type: "num", q: "What is the bidder timeout in milliseconds?", a: 1000, tol: 0, why: "bidderTimeout is 1000." },
        { type: "num", q: "How many bidders are asked for this ad unit?", a: 2, tol: 0, why: "sspOne and sspTwo." },
        { type: "num", q: "The best bid is $2.47. What hb_pb value (USD) is sent to the ad server under medium granularity?", a: 2.4, tol: 0.001, why: "Rounded down to the nearest 0.10 bucket: 2.40." },
        { type: "num", q: "If the granularity were low (0.50 steps), by how much (USD CPM) would that $2.47 bid be understated when the ad server compares it with other line items?", a: 0.47, tol: 0.001, why: "It rounds down to 2.00, so the ad server sees 0.47 less. Prebid's documentation says the winning bidder still pays its actual bid, but the understated value can lose to a direct line item it should have beaten." },
        { type: "num", q: "Roughly how many price-bucket line items does medium granularity need up to its $20 cap?", a: 200, tol: 0, why: "20 ÷ 0.10 = 200." },
        { type: "num", q: "How many would the high preset (0.01 steps up to $20) need?", a: 2000, tol: 0, why: "20 ÷ 0.01 = 2,000." },
        { type: "mcq", q: "sspTwo answers after 1,200 ms. What happens to its bid in this auction?", o: ["It is used", "It is ignored", "It doubles", "It replaces the timeout"], a: 1, why: "The timeout is 1,000 ms, so a 1,200 ms reply is late." },
        { type: "mcq", q: "You cut the timeout to 400 ms. The most likely result is…", o: ["Faster page but some bidders miss the auction and revenue may fall", "Higher prices from every bidder", "No effect", "More line items"], a: 0, why: "Speed and bid participation trade off." },
        { type: "open", q: "A colleague proposes switching from medium to high granularity and raising the timeout to 2,000 ms. List the benefits and risks.", model: "Benefits: high granularity loses less money to rounding, so more of each bid reaches the ad server; a longer timeout lets slower bidders respond, which can lift revenue. Risks: high needs about 2,000 line items to set up and maintain (more error risk and ad server load); a 2,000 ms timeout can slow the page and hurt user experience and viewability. I would test each change separately on a slice of traffic, compare total revenue and page speed, and consider a custom or tiered granularity as a middle path." }
      ]
    }
  ];

  meas.lessons = [
    /* ================= WEEK 14 ================= */
    {
      id: "lm-1", title: "Tag Management & Analytics Setup", emoji: "🏷️", img: "tag_management.png", time: 15,
      intro: "Every conversion number you report depends on tags firing correctly. Tag management is the discipline of putting the right code on the page, at the right moment, with the visitor's consent, and checking it works.",
      analogy: "A tag manager is a fuse box for your website. Instead of wiring each light into the walls by hand, you flip switches in one box, and you can see which circuit is on.",
      takeaways: ["A tag container (such as Google Tag Manager) holds tags, triggers and variables.", "A data layer gives tags clean data from the page.", "Consent decides whether tags may fire.", "Test every change in preview mode before publishing."],
      sections: [
        { h: "The building blocks", list: ["Tag: a snippet that sends data to a tool (analytics, an ads conversion pixel, a social pixel).", "Trigger: the condition that makes a tag fire (page view, button click, form submit, purchase).", "Variable: a piece of data a tag can use (page URL, product ID, order value).", "Container: the package of tags, triggers and variables loaded on the site.", "Data layer: a structured object on the page where developers place information such as the order value, so tags read it reliably instead of scraping the page."] },
        { h: "Analytics events", p: "Modern analytics tools such as Google Analytics 4 record everything as events with parameters, for example a purchase event with a value and currency. You decide which events are the important outcomes (Google calls these key events, which were previously called conversions in GA4) and then share those with advertising platforms." },
        { h: "Naming and structure", list: ["Use a clear naming convention for tags, triggers and variables.", "Group related tags in folders.", "Write a short note on every version describing the change.", "Limit who can publish."] },
        { h: "Testing", list: ["Use the tag manager's preview mode and the analytics tool's debug view.", "Walk through the real user journey: visit, add to cart, purchase.", "Check each tag fires once, with the right values, on the right page.", "Check on mobile as well as desktop.", "Watch for double counting from a tag installed both directly and through the container."] },
        { h: "Consent and privacy", list: ["Tags that use personal data must wait for the visitor's choice through a consent management platform.", "Consent signals (for example Google's Consent Mode) tell tags what they may do.", "Never send personal data such as emails or names to analytics in plain form.", "Follow local law (GDPR, India's DPDP Act and others) and your company's policy."] },
        { h: "Server-side tagging", p: "Instead of each tag firing straight from the browser to many vendors, the page sends one stream to your own server, which forwards data on. Benefits: more control over what is shared, improved page performance and some resilience to browser limits. Costs: infrastructure, setup effort and still needing consent." },
        { h: "UTM parameters and attribution inputs", p: "Tag every campaign link with consistent UTM parameters so analytics can tell sources apart. Missing or inconsistent tags create 'direct' or 'unassigned' traffic and hide results." },
        { h: "Common problems", list: ["No data: tag not firing, wrong trigger, blocked by consent, or ad blocker.", "Double counting: two installs of the same tag.", "Wrong values: currency or tax not handled, value sent as text.", "Missing conversions in the ads platform: event not shared or lookback window too short.", "Self-traffic: staff visits not filtered out."] }
      ],
      jargon: [
        { t: "Tag", d: "Snippet of code that sends data to a tool." },
        { t: "Trigger", d: "Rule that decides when a tag fires." },
        { t: "Data layer", d: "Structured page data that tags can read." },
        { t: "Container", d: "Package of tags, triggers and variables loaded on a site." },
        { t: "Key event", d: "An event marked as important in GA4 (previously called a conversion)." },
        { t: "Consent Mode", d: "Google mechanism adjusting tag behaviour based on user consent." },
        { t: "Server-side tagging", d: "Sending tracking data to your own server first, which then forwards it." },
        { t: "Preview mode", d: "Tag manager feature for testing changes before publishing." }
      ],
      example: "After a checkout redesign, purchase conversions vanish from the ads platform. Preview mode shows the purchase tag no longer fires because the thank-you page URL changed and the trigger still looked for the old one. The trigger is fixed, tested and republished.",
      tip: "After any website release, run the key journey once in preview mode. A five-minute test saves days of missing data.",
      mistake: "Publishing tag changes straight to the live container without preview, then discovering two days later that the purchase tag was firing twice.",
      check: [
        { q: "What does a trigger do?", o: ["Stores data", "Decides when a tag fires", "Sets the bid", "Blocks cookies"], a: 1, why: "Triggers define the firing condition." },
        { q: "The data layer exists to…", o: ["Give tags clean, structured data from the page", "Store creatives", "Speed up bidding", "Replace the tag manager"], a: 0, why: "It is more reliable than scraping page text." },
        { q: "Purchase conversions appear twice. Likely cause?", o: ["The tag is installed twice", "Too many creatives", "Low viewability", "Wrong floor"], a: 0, why: "Duplicate installation or two triggers causes double counting." },
        { q: "Before tags that use personal data fire, a site should…", o: ["Wait for the visitor's consent choice", "Fire immediately", "Raise the bid", "Remove UTMs"], a: 0, why: "Consent comes before using personal data." }
      ]
    },
    {
      id: "lm-2", title: "Verification, Viewability & Brand Lift", emoji: "✅", img: "brand_lift.png", time: 15,
      intro: "Advertisers do not simply trust that ads were seen by real people next to suitable content. Verification vendors and brand studies measure it. You will read these reports every week.",
      analogy: "Verification is like an independent auditor counting the cash in your till, and a brand lift study is a survey asking customers whether the shop's ad changed what they think.",
      takeaways: ["Verification vendors measure viewability, invalid traffic and brand safety.", "Viewability % must be calculated on measured impressions.", "Pre-bid tools avoid bad inventory; post-bid tools report on it.", "Brand lift compares survey answers of exposed and control groups."],
      sections: [
        { h: "What verification measures", list: ["Viewability: did the ad meet the visibility standard?", "Invalid traffic (IVT): general (GIVT) and sophisticated (SIVT) bots and fraud.", "Brand safety and suitability: was the page content acceptable for the brand?", "Geography and device: did the ad reach the intended place?", "Vendors include IAS and DoubleVerify, plus others and platform-native tools."] },
        { h: "Key metrics", list: ["Measured rate = measured impressions ÷ total impressions.", "Viewability rate = viewable impressions ÷ measured impressions.", "IVT rate = invalid impressions ÷ total impressions.", "vCPM = spend ÷ viewable impressions × 1,000.", "Always say which base you used when you quote a percentage."] },
        { h: "Standards", p: "The Media Rating Council (MRC) sets viewability standards. For display, an impression is viewable when at least 50% of the pixels are in view for at least one continuous second; for video, at least two continuous seconds. Large display ads use a 30% pixel threshold. MRC accreditation tells you a vendor's methods were audited." },
        { h: "Pre-bid versus post-bid", list: ["Pre-bid: the vendor's data is used inside the DSP before bidding, so risky or low-viewability impressions are never bought.", "Post-bid: measurement after the ad serves, used for reporting and for seeking credits for invalid traffic."] },
        { h: "Brand safety and suitability", p: "Brand safety avoids clearly harmful content. Suitability is finer and brand-specific: what is acceptable for one brand may not be for another. The industry used a shared framework of content categories (from GARM, an initiative that has since wound down but whose categories are still widely referenced). Remember that keyword blocking can over-block news and legitimate content." },
        { h: "Why numbers differ", list: ["Ad server, DSP and verification vendor count at different moments.", "Not every impression can be measured (for example some apps and iframes).", "Vendors use their own fraud detection methods.", "Time zone and date-range differences."] },
        { h: "Attention metrics", p: "Attention measurement (eye-tracking panels and modelled signals) is growing, but there is no single industry standard yet. Treat these numbers as useful signals and ask how they are computed." },
        { h: "Brand lift studies", list: ["A survey is shown to people who were exposed to the campaign and to a matched control group who were not.", "Metrics: ad recall, brand awareness, consideration, purchase intent.", "Lift is the difference between exposed and control answers, in percentage points or as a percentage change.", "Results need a large enough sample to be reliable.", "Many platforms and vendors offer them, usually with a minimum budget."] }
      ],
      jargon: [
        { t: "Measured rate", d: "Share of impressions that a vendor could measure." },
        { t: "Viewability rate", d: "Viewable impressions ÷ measured impressions." },
        { t: "IVT", d: "Invalid traffic: bots, fraud and other non-human or accidental traffic." },
        { t: "vCPM", d: "Cost per thousand viewable impressions." },
        { t: "Pre-bid", d: "Verification applied before bidding." },
        { t: "Post-bid", d: "Verification measured after the ad has served." },
        { t: "Brand suitability", d: "Brand-specific judgement of whether content is appropriate." },
        { t: "Brand lift", d: "Change in survey metrics caused by exposure to a campaign." },
        { t: "MRC", d: "Media Rating Council: accredits measurement and sets standards." }
      ],
      example: "A brand lift study finds ad recall of 27% in the exposed group and 18% in the control: a 9-point lift, a 50% relative lift. Awareness rises 7 points, consideration 5 and intent 3, showing the effect fades down the funnel.",
      tip: "When a client asks why vendor and ad server counts differ, send three things: the definitions each uses, the date range and time zone, and the percentage gap. Most gaps explain themselves.",
      mistake: "Quoting viewability as viewable ÷ total impressions when many impressions were not measurable, which understates the true rate.",
      check: [
        { q: "Viewability rate is calculated on…", o: ["Total impressions", "Measured impressions", "Clicks", "Conversions"], a: 1, why: "Only measured impressions can be judged." },
        { q: "Pre-bid verification works by…", o: ["Reporting after serving", "Avoiding risky impressions before bidding", "Raising CPM", "Editing creatives"], a: 1, why: "It stops the purchase before it happens." },
        { q: "A brand lift study compares…", o: ["Exposed and control survey respondents", "Two creatives only", "Two ad servers", "Clicks and views"], a: 0, why: "The difference is the lift." },
        { q: "MRC display viewability standard is…", o: ["50% of pixels for 1 second", "100% for 5 seconds", "25% for 1 second", "75% for 3 seconds"], a: 0, why: "That is the standard for display." }
      ]
    },
    {
      id: "lm-3", title: "Attribution & Incrementality in Practice", emoji: "🧪", img: "incrementality.png", time: 16,
      intro: "Attribution tells you which touchpoints were present before a sale. Incrementality tells you whether the ads actually caused it. The difference can be huge, and it is the most valuable question an analyst can answer.",
      analogy: "If you hand out umbrellas outside a station and track who carries one, you will 'prove' umbrellas cause rain days. Incrementality asks: how many would have bought anyway if you had not handed any out?",
      takeaways: ["Attribution credits touchpoints; incrementality measures cause.", "Platform-reported results often include sales that would have happened anyway.", "A randomised test-versus-control comparison is the cleanest way to measure lift.", "iROAS (incremental ROAS) is usually far lower than platform ROAS, and is the one to trust."],
      sections: [
        { h: "Why attribution is not enough", list: ["Last-click and similar rules assign credit; they do not prove cause.", "Retargeting and branded search often capture people who were about to buy anyway.", "Platforms report their own conversions, including view-through ones, and may overlap with each other.", "Privacy changes and consent reduce visible conversions, so models fill the gaps."] },
        { h: "Windows and conversion types", list: ["Click-through conversions: after a click, within a lookback window.", "View-through conversions: after an impression with no click. Useful for awareness but easy to over-credit.", "Always compare platforms using the same windows.", "De-duplicate across channels in your own analytics, or totals will exceed real sales."] },
        { h: "Three measurement approaches", list: ["Multi-touch attribution (MTA): user-level credit across touchpoints; limited by missing identifiers.", "Marketing mix modelling (MMM): statistical model on aggregated spend and sales over time; privacy-friendly, slower, less granular.", "Incrementality or lift tests: experiments that measure the extra outcomes caused by ads.", "Mature teams triangulate: use all three and compare."] },
        { h: "Designing an incrementality test", list: ["Pick one clear outcome (purchases, sign-ups).", "Randomly split a comparable audience into test (sees ads) and control (does not, or sees a neutral ad).", "Alternatively split by geography when user-level splitting is impossible, pairing similar regions.", "Run long enough to collect enough conversions in both groups.", "Keep everything else equal: budget, timing, creative, other channels.", "Decide in advance how you will judge significance."] },
        { h: "The formulas", list: ["Conversion rate (test) = test conversions ÷ test users.", "Conversion rate (control) = control conversions ÷ control users.", "Relative lift = (test rate − control rate) ÷ control rate.", "Incremental conversions = (test rate − control rate) × test users.", "iROAS = incremental revenue ÷ spend.", "Incremental CPA = spend ÷ incremental conversions."] },
        { h: "Reading a result carefully", list: ["Lift must be statistically reliable: check the confidence interval or p-value reported by the tool.", "A small lift on a huge audience can be significant; a large lift on a tiny one may be noise.", "Effects can be short-lived or build over time: consider the test length.", "A zero or negative result is valuable information, not a failure."] },
        { h: "Ghost ads and PSA tests", p: "To make the control group comparable, some platforms show them a public service ad (PSA), or use 'ghost ads', which log when a control user would have been shown an ad. These controls reduce bias from only comparing people who happened to be reachable." },
        { h: "Using results", p: "Feed incrementality into your decisions: reallocate budget toward channels with higher iROAS, reduce spend where lift is low, and use the test to calibrate your attribution and MMM models." }
      ],
      jargon: [
        { t: "Incrementality", d: "The extra outcomes caused by advertising, compared with a no-ads baseline." },
        { t: "iROAS", d: "Incremental ROAS: incremental revenue divided by spend." },
        { t: "Test group", d: "Users or regions exposed to the ads." },
        { t: "Control group", d: "Comparable users or regions not exposed." },
        { t: "Relative lift", d: "Difference between test and control as a percentage of control." },
        { t: "PSA control", d: "Control group shown a neutral public service ad." },
        { t: "Ghost ads", d: "Logging when a control user would have seen an ad, without showing one." },
        { t: "Geo experiment", d: "Test comparing matched geographic areas with and without ads." },
        { t: "Statistical significance", d: "Evidence that a result is unlikely to be due to chance." }
      ],
      example: "Test group: 500,000 users, 2,500 purchases (0.50%). Control: 500,000 users, 2,000 purchases (0.40%). Relative lift is 25% and incremental purchases are 500, even though the platform credits all 2,500 to the ads.",
      tip: "Always ask the question 'what would have happened without the ads?' before accepting any ROAS figure. If nobody has measured it, say it is unmeasured.",
      mistake: "Treating platform ROAS as the real return. Platform ROAS counts every attributed conversion, not just the extra ones the ads caused.",
      check: [
        { q: "Incrementality measures…", o: ["Which touchpoint was last", "Extra outcomes caused by ads", "Page speed", "Bid price"], a: 1, why: "It isolates the effect of the ads." },
        { q: "Test rate 0.6%, control rate 0.5%. Relative lift?", o: ["10%", "20%", "0.1%", "120%"], a: 1, why: "(0.6 − 0.5) ÷ 0.5 = 20%." },
        { q: "A holdout group is…", o: ["Shown the same ads twice", "Deliberately not shown ads for comparison", "The best customers", "A type of creative"], a: 1, why: "It provides the baseline." },
        { q: "Why is platform ROAS often higher than incremental ROAS?", o: ["It counts all attributed conversions, including those that would have happened anyway", "It uses smaller spend", "It ignores revenue", "It excludes clicks"], a: 0, why: "Attribution is not causation." }
      ]
    },
    {
      id: "lab17", lab: true, title: "Lab 17: Verification Report Maths", emoji: "🧮", img: "viewability.png", time: 30,
      intro: "A verification vendor sends you its report for a campaign. Check the numbers and work out what the client really paid for.",
      scenario: ["Campaign CPM ₹100. The ad server counted 1,000,000 impressions.", "The verification vendor reports: measured impressions 900,000; viewable impressions 585,000; invalid traffic (IVT) 36,000; and its own total impression count 950,000."],
      sections: [], jargon: [], check: [],
      steps: [
        { type: "num", q: "What is the measured rate in % (measured ÷ ad server impressions)?", a: 90, tol: 0.05, why: "900,000 ÷ 1,000,000 = 90%." },
        { type: "num", q: "What is the viewability rate in % (viewable ÷ measured)?", a: 65, tol: 0.05, why: "585,000 ÷ 900,000 = 65%." },
        { type: "num", q: "What is the IVT rate in % of ad server impressions (1 decimal)?", a: 3.6, tol: 0.05, why: "36,000 ÷ 1,000,000 = 3.6%." },
        { type: "num", q: "What is the total spend (₹)?", a: 100000, tol: 0, why: "1,000,000 ÷ 1,000 × ₹100 = ₹100,000." },
        { type: "num", q: "How much (₹) was spent on invalid traffic?", a: 3600, tol: 0, why: "36,000 ÷ 1,000 × ₹100 = ₹3,600." },
        { type: "num", q: "What is the vCPM (₹, 2 decimals)?", a: 170.94, tol: 0.05, why: "₹100,000 ÷ 585,000 × 1,000 = ₹170.94." },
        { type: "num", q: "What is the discrepancy in % between the ad server and the vendor's total count (relative to the ad server)?", a: 5, tol: 0.05, why: "(1,000,000 − 950,000) ÷ 1,000,000 = 5%, within a normal range." },
        { type: "mcq", q: "A buyer wants to avoid paying for low-viewability inventory in the first place. Which approach fits?", o: ["Post-bid reporting only", "Pre-bid avoidance using verification data", "Raising the floor", "Fewer creatives"], a: 1, why: "Pre-bid tools prevent the buy; post-bid only reports it." },
        { type: "open", q: "The client asks why they paid ₹3,600 for invalid traffic. Write a short, factual answer and a next step.", model: "The verification vendor flagged 36,000 of 1,000,000 impressions (3.6%) as invalid traffic, which at ₹100 CPM is ₹3,600 of spend. This is within the range that most platforms flag. Our next step is to claim credit for these impressions under the IVT policy of our DSP and SSP, review the domain report for sources with high IVT to block, and consider enabling pre-bid avoidance." }
      ]
    },
    {
      id: "lab18", lab: true, title: "Lab 18: Incrementality vs Platform ROAS", emoji: "⚖️", img: "incrementality.png", time: 35,
      intro: "A platform says your campaign earned a 15x return. A holdout test says otherwise. Work out the difference.",
      scenario: ["Test group: 500,000 users, 2,500 purchases. Control group: 500,000 users, 2,000 purchases.", "Campaign spend: ₹250,000. Each purchase is worth ₹1,500. The ad platform credits all 2,500 test-group purchases to the ads."],
      sections: [], jargon: [], check: [],
      steps: [
        { type: "num", q: "What is the test group's conversion rate in %?", a: 0.5, tol: 0.001, why: "2,500 ÷ 500,000 = 0.5%." },
        { type: "num", q: "What is the control group's conversion rate in %?", a: 0.4, tol: 0.001, why: "2,000 ÷ 500,000 = 0.4%." },
        { type: "num", q: "What is the relative lift in %?", a: 25, tol: 0.1, why: "(0.5 − 0.4) ÷ 0.4 = 25%." },
        { type: "num", q: "How many incremental purchases did the ads cause?", a: 500, tol: 0, why: "(0.005 − 0.004) × 500,000 = 500." },
        { type: "num", q: "What ROAS does the platform report (all 2,500 purchases credited)?", a: 15, tol: 0.01, why: "2,500 × ₹1,500 = ₹3,750,000 ÷ ₹250,000 = 15." },
        { type: "num", q: "What is the true incremental ROAS (iROAS)?", a: 3, tol: 0.01, why: "500 × ₹1,500 = ₹750,000 ÷ ₹250,000 = 3." },
        { type: "num", q: "What is the incremental CPA (₹)?", a: 500, tol: 0.5, why: "₹250,000 ÷ 500 = ₹500, versus ₹100 platform-reported." },
        { type: "mcq", q: "Why is the platform's 15x so much higher than the 3x iROAS?", o: ["The platform credits purchases that would have happened anyway", "The test was too short", "Revenue was miscounted", "Control users were bigger"], a: 0, why: "Four out of five credited purchases (2,000 of 2,500) occurred without ads." },
        { type: "mcq", q: "Before you present the 25% lift as fact, what should you confirm?", o: ["That the split was random and the result is statistically significant", "That the creative was blue", "That the CPM was high", "Nothing"], a: 0, why: "Random assignment and significance make the result trustworthy." },
        { type: "open", q: "Write a two-line summary for the CFO: what the ads delivered, and what you recommend.", model: "The ads caused about 500 extra purchases for ₹250,000 (incremental CPA ₹500, iROAS 3.0x), a 25% lift over the control group, rather than the 15x the platform reports, because 2,000 of the 2,500 credited purchases would have happened anyway. If 3.0x clears our margin target we keep investing and scale gradually; if not, we trim spend, test improved creative and audiences, and re-test with a larger sample to confirm the lift is statistically reliable." }
      ]
    }
  ];
})();
