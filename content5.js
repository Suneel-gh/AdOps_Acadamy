// Round 5: Intermediate track, Weeks 11-12 (Programmatic Buying). Loaded after content4.js.
(function () {
  var M = window.MODULES;
  var m = M.filter(function (x) { return x.id === "i2"; })[0];
  delete m.coming;
  m.title = "Programmatic Buying (Weeks 11-12)";

  m.lessons = [
    /* ================= WEEK 11 ================= */
    {
      id: "lp-1", title: "Anatomy of a Bid: OpenRTB from Request to Win Notice", emoji: "🔬", img: "openrtb_flow.png", time: 16,
      intro: "Every programmatic problem you will debug, from 'why is this not spending?' to 'why is my CPM so high?', comes back to one exchange: a bid request goes out, a bid response comes back, and an auction decides. If you can read that exchange, you can reason about almost anything in programmatic.",
      analogy: "A bid request is a sealed invitation: 'Here is a slot on this page, for this kind of person, minimum price this much, reply within 120 milliseconds.' A bid response is your reply: 'I will pay this much, and here is my ad.' Most invitations get no reply at all.",
      takeaways: ["OpenRTB is the JSON standard that SSPs and DSPs use to talk.", "A bid request describes the impression, the site or app, the device and the user.", "A bid response carries a price (CPM) and the ad.", "Win, loss and billing notices tell each side what happened.", "Most requests get a no-bid, and the reason matters."],
      sections: [
        { h: "What OpenRTB is", p: "OpenRTB is a protocol maintained by IAB Tech Lab. An SSP or exchange sends a bid request to many DSPs (bidders) as JSON over HTTP, and each bidder replies with a bid or a no-bid. You will see versions 2.5 and 2.6 in the wild. Platforms add their own extensions, so always read your partner's documentation." },
        { h: "What is inside a bid request", list: ["id: unique request ID.", "at: auction type. 1 means first-price, 2 means second-price.", "tmax: the maximum time in milliseconds the bidder has to answer.", "imp: the impression(s) for sale: the format (banner, video, native, audio), size, the bid floor (bidfloor, in CPM), and any private deals (pmp with deal IDs and their own floors).", "site or app: the page domain and URL, or the app's bundle ID, plus the publisher.", "device: user agent, IP, device type, operating system, advertising ID where permitted, and geo.", "user: the buyer's ID for this user and other identifiers where available.", "regs and consent signals: privacy flags such as GDPR or child-directed indicators.", "source and schain: the supply chain, showing which intermediaries handled the request."] },
        { h: "What is inside a bid response", list: ["seatbid > bid: one or more bids, each with an id and the impression ID it answers.", "price: the bid in CPM.", "adm: the ad markup (HTML or VAST), or a URL to fetch it.", "adomain and crid: the advertiser's domain and the creative ID, used for blocking and ad review.", "w and h: size.", "dealid: when answering a private deal.", "A no-bid is an empty response or an HTTP 204."] },
        { h: "Notices after the auction", list: ["Win notice (nurl): called when the bid wins. A price macro in the URL is replaced with the clearing price.", "Billing notice (burl): called when the impression is billable, for example when the ad actually renders.", "Loss notice (lurl): called when the bid loses, often with a reason code and sometimes the winning price.", "These notices are how DSP and SSP reports can disagree: each side counts at a different moment."] },
        { h: "What a DSP does in a few milliseconds", list: ["Parse the request and drop anything malformed or outside its sources.", "Filter: does any active line item match geo, device, inventory, audience, brand safety, deal, frequency and budget?", "Score: predict how likely this impression is to click, view or convert.", "Price: apply the bid strategy to turn that prediction into a bid, then shade it if the auction is first-price.", "Respond before tmax, or the answer is thrown away."] },
        { h: "Why most requests get no bid", p: "An exchange can send a DSP millions of requests a second, and most match nothing the DSP wants. Typical no-bid reasons: no matching line item, below the floor, blocked or unapproved site, seller not authorised in ads.txt, budget or frequency cap used up, the creative size does not match, or a timeout. When a line item is not spending, a good first question is how many requests matched it, how many it bid on and how many it won." },
        { h: "The four numbers to know", list: ["Bid rate = bids ÷ requests received.", "Win rate = wins ÷ bids.", "Timeout rate = timeouts ÷ requests (slow responses count as no bid).", "Clearing price = the price actually paid. In first-price auctions it equals the winning bid."] }
      ],
      jargon: [
        { t: "OpenRTB", d: "IAB Tech Lab's standard protocol for real-time bidding between exchanges and bidders." },
        { t: "tmax", d: "Maximum time in milliseconds a bidder has to respond to a bid request." },
        { t: "bidfloor", d: "Minimum CPM the seller will accept for an impression." },
        { t: "Seat", d: "An account or buyer identity within a DSP or exchange that places bids." },
        { t: "adm", d: "The ad markup returned in a bid response." },
        { t: "nurl / burl / lurl", d: "Win, billing and loss notice URLs." },
        { t: "No-bid", d: "A bidder's decision not to bid on a request." },
        { t: "QPS", d: "Queries per second: how many bid requests a system handles." },
        { t: "Bid rate", d: "Share of received requests that a bidder actually bids on." },
        { t: "Clearing price", d: "The price paid by the winner of an auction." },
        { t: "Buyer UID", d: "The user identifier a DSP has synced with the SSP for this user." }
      ],
      example: "A request arrives for a 300x250 banner on a cricket page, first-price (at=1), floor ₹45, tmax 120. Your DSP matches one line item, predicts a good chance of conversion, bids ₹80, and wins. Because it is first-price, you pay ₹80 per 1,000 impressions.",
      tip: "When a line item delivers nothing, ask your DSP or SSP for bid-level logs: requests matched, bids sent, wins, and the no-bid reasons. That one table usually points at the cause.",
      mistake: "Assuming a low win rate always means the bid is too low. Timeouts, floor rejections and creative-size mismatches look the same in a summary but need different fixes.",
      check: [
        { q: "In an OpenRTB request, at = 1 means…", o: ["Second-price auction", "First-price auction", "Private deal", "Video request"], a: 1, why: "at = 1 is first-price; 2 is second-price." },
        { q: "tmax tells the bidder…", o: ["The maximum bid", "How long it has to respond, in milliseconds", "The number of impressions", "The daily budget"], a: 1, why: "A late reply counts as a no-bid." },
        { q: "A bidder returns an empty response. That is called…", o: ["A win notice", "A no-bid", "A make-good", "A wrapper"], a: 1, why: "Not bidding is a normal, frequent outcome." },
        { q: "Win rate is…", o: ["Wins ÷ bids", "Bids ÷ requests", "Clicks ÷ impressions", "Wins ÷ requests received"], a: 0, why: "Win rate compares wins with the bids actually placed." }
      ]
    },
    {
      id: "lp-2", title: "Audiences & Targeting in a DSP", emoji: "👥", img: "audience_layers.png", time: 14,
      intro: "Choosing who to reach is the biggest lever in a DSP after the budget itself. The skill is balancing precision against scale, and checking that the audience you built is real.",
      analogy: "Audiences are fishing nets. A narrow net catches only the fish you want but very few of them; a wide net catches many fish but mostly the wrong ones. You choose the mesh to match the goal.",
      takeaways: ["Audience types range from retargeting (high intent, small) to broad (large, low intent).", "Exclusions matter as much as inclusions.", "Match rates and scale must be checked before launch.", "Retargeting can take credit for sales that would have happened anyway."],
      sections: [
        { h: "Audience types", list: ["Retargeting: people who visited your site, used your app or interacted with your ads, collected through a pixel or SDK.", "First-party customer lists: your CRM data (hashed emails or phone numbers) matched to IDs the DSP can reach.", "Lookalike or similar audiences: modelled from your best customers.", "In-market and interest segments: built from browsing or purchase behaviour by the platform or a data provider.", "Contextual: pages about the topic, with no user data needed.", "Demographic and geographic: age, gender, location.", "Deals and curated packages: audiences or environments packaged by a seller or curator."] },
        { h: "Match rates and scale", p: "When you upload a customer list, only some of it can be matched to reachable IDs. Match rates vary widely and are often far below 100%, so a list of 100,000 customers may reach a fraction. Always check the matched size and the daily reachable volume before you plan spend." },
        { h: "Layering and stacking", list: ["Each added condition with AND shrinks the audience.", "Using several segments with OR widens it.", "Test a strong segment on top of a broader one to measure lift, rather than guessing which is better."] },
        { h: "Recency and frequency", list: ["Retargeting works in pools by recency: for example 0 to 7 days, 8 to 30 days, 31 to 90 days. Recent visitors are worth more and may justify higher bids.", "Cap frequency, since heavily retargeted users get annoyed and results fall (ad fatigue).", "Burn out is real: a small pool hit too often stops responding."] },
        { h: "Exclusions", list: ["Exclude existing customers when acquiring new ones.", "Exclude people who just converted for a set period.", "Exclude employees and test users where possible.", "Exclude brand-unsafe or irrelevant content categories and domains."] },
        { h: "Retargeting and incrementality", p: "Retargeted users are already close to buying, so last-click reports often give retargeting credit for purchases that would have happened anyway. A holdout test (not showing ads to a random slice) shows how many conversions the ads truly caused." },
        { h: "Costs", p: "Third-party audience data usually adds a CPM data fee on top of media cost. Always compare the lift from the data with its fee." },
        { h: "Privacy and consent", p: "Audience building must respect consent and local law. Identifier availability differs by browser, device and region, and walled gardens keep their own data inside their platforms." }
      ],
      jargon: [
        { t: "Match rate", d: "Share of an uploaded list that can be matched to reachable IDs." },
        { t: "Lookalike", d: "Audience modelled to resemble your existing customers." },
        { t: "Recency window", d: "How recently a user took an action to qualify for an audience." },
        { t: "Burn out", d: "Falling response when a small audience sees ads too often." },
        { t: "Data fee", d: "Per-thousand-impression charge for using third-party audience data." },
        { t: "Holdout", d: "Random group deliberately not shown ads to measure true impact." },
        { t: "Suppression list", d: "Users excluded from a campaign." },
        { t: "Curated deal", d: "Package of inventory and data assembled and sold as a deal." }
      ],
      example: "A bank uploads 200,000 hashed emails and the DSP matches 60,000. Planned daily reach is 8,000 people. The planner sets a frequency cap of 3 per day and excludes existing credit card holders from the acquisition line.",
      tip: "Before you launch, write the audience in one sentence and check the matched size. If you cannot explain who it is, you cannot judge whether it worked.",
      mistake: "Celebrating a retargeting line with a great last-click CPA without checking how many of those buyers would have bought anyway.",
      check: [
        { q: "Which audience usually has the highest intent but the smallest size?", o: ["Broad run of site", "Retargeting", "Contextual", "Interest"], a: 1, why: "Retargeting reaches people who already engaged with you." },
        { q: "You upload 100,000 customers and 40% match. Reachable matched users are about…", o: ["4,000", "40,000", "60,000", "100,000"], a: 1, why: "40% of 100,000 is 40,000." },
        { q: "Why exclude recent converters from an acquisition campaign?", o: ["To waste less spend on people who already bought", "To raise CPM", "To reduce viewability", "To avoid IVT"], a: 0, why: "They are no longer prospects." },
        { q: "A holdout test measures…", o: ["Creative size", "The true incremental effect of ads", "Bid shading", "Latency"], a: 1, why: "Comparing exposed and unexposed groups shows what the ads caused." }
      ]
    },
    {
      id: "lp-3", title: "Bid Strategies, Pacing & the Win-rate Trade-off", emoji: "🎚️", img: "bid_landscape.png", time: 16,
      intro: "The bid is the DSP's throttle. Bid too low and you do not spend; bid too high and you overpay for impressions you would have won cheaper. The best traders understand the shape of the market, not just the number.",
      analogy: "Think of bidding at a crowded auction. A small increase near the going price wins many more lots, but once you are already winning most of them, extra money buys almost nothing.",
      takeaways: ["Fixed bids give control; goal-based bids give automation.", "Win rate rises steeply, then flattens: diminishing returns.", "Marginal cost of the last conversions is much higher than the average.", "Budget and bid must be balanced, or the line item under- or over-spends."],
      sections: [
        { h: "Common strategies", list: ["Fixed CPM: you set the price. Simple and predictable.", "Maximise viewable impressions or reach: the DSP bids more for impressions likely to be seen or to reach new people.", "Goal-based: target CPC, CPA or ROAS. The DSP predicts the chance of each outcome and sets a bid to hit your target.", "Dynamic or automated bidding: platform-controlled, with your caps and floors."] },
        { h: "How goal-based bidding works (simplified)", p: "For each impression the DSP estimates the probability of the desired outcome, multiplies by what an outcome is worth to you, and bids that amount, adjusted for your target. It needs enough outcome data to learn. Platforms often need dozens of conversions in a window before an automated strategy stabilises, and big edits can send it back into a learning phase." },
        { h: "Bid modifiers", list: ["Raise or lower the bid by device, location, time of day, audience, site list or deal.", "Use them where you have evidence, not on a hunch.", "Keep a cap so a stack of modifiers cannot produce a runaway bid."] },
        { h: "First-price auctions and bid shading", p: "In a first-price auction you pay what you bid, so bidding your full value gives away profit. Bid shading algorithms lower the bid toward the estimated clearing price, keeping the win but cutting cost. Some DSPs shade for you; always check whether yours does and how it reports it." },
        { h: "The win-rate curve", p: "Plot win rate against bid and the curve is S-shaped. A small increase around the going price wins a lot more impressions. Further up, each extra rupee buys little. The efficient bid is usually on the steep part of the curve, not at the top." },
        { h: "Average versus marginal cost", p: "The average CPA of a campaign hides what the last increment costs. If raising your bid wins many more impressions but each extra conversion costs far more than your target, the extra spend is poor value even though the average still looks fine. Always compare the extra spend with the extra outcomes." },
        { h: "Budget and pacing", list: ["Pacing types: even, ASAP, or front-loaded, and a daily or flight budget cap.", "Budget too low for the audience spreads delivery thin and wastes learning.", "Bid too low for the market means underspend.", "A hard daily cap can stop a line item early in the day when it is cheapest to buy.", "Underspending line items should be diagnosed in order: status, budget, bid, targeting, supply."] },
        { h: "Change management", list: ["Change one setting at a time and log it.", "As a rule of thumb, avoid very large bid changes in one step. Move in moderate increments and check the result.", "Allow time for delivery to settle before judging."] },
        { h: "Match the goal to the real objective", p: "Optimising for clicks usually finds people and pages that click a lot, including accidental clicks. If your real goal is sales, optimise toward a downstream event such as a purchase or a qualified lead, even if it has less data." }
      ],
      jargon: [
        { t: "Bid modifier", d: "Multiplier raising or lowering the bid for a dimension." },
        { t: "Bid shading", d: "Lowering a bid in a first-price auction toward the expected clearing price." },
        { t: "Win rate", d: "Wins ÷ bids placed." },
        { t: "Marginal CPA", d: "Extra spend divided by extra conversions when you raise a bid or budget." },
        { t: "Learning phase", d: "Period when an automated strategy gathers data and performs unevenly." },
        { t: "Target CPA", d: "A strategy that tries to hold the average cost per acquisition at a goal." },
        { t: "vCPM", d: "Cost per thousand viewable impressions." },
        { t: "Bid cap", d: "A maximum limit on the bid the system may place." }
      ],
      example: "At a ₹60 bid you win 15% of eligible auctions; at ₹80, 30%; at ₹100, 40%. Going from 80 to 100 buys only 10 more points of win rate for a 25% higher price, so the last stretch is poor value.",
      tip: "Plot your own win rate against bid for a line item. If the curve is flat, bidding higher is wasted; if it is steep, a small raise may unlock delivery.",
      mistake: "Chasing delivery by raising bids on every line item, then discovering the CPA has doubled because you bought the expensive end of the curve.",
      check: [
        { q: "In a first-price auction, bid shading is used to…", o: ["Raise the floor", "Lower the bid toward the expected clearing price", "Block fraud", "Increase frequency"], a: 1, why: "It avoids paying more than needed to win." },
        { q: "Marginal CPA means…", o: ["Average CPA over the flight", "Extra spend ÷ extra conversions from a change", "Cost per click", "Revenue ÷ spend"], a: 1, why: "It measures what the last increment costs." },
        { q: "A line item underspends, bids are fine and targeting is huge. First check…", o: ["Status, budget and approvals", "The logo", "The invoice", "The IO number"], a: 0, why: "Work down the basics before touching strategy." },
        { q: "Optimising purely for CTR usually…", o: ["Finds accidental or low-quality clickers", "Guarantees sales", "Lowers CPM always", "Removes fraud"], a: 0, why: "CTR is a weak proxy for business outcome." }
      ]
    },
    {
      id: "lab11", lab: true, title: "Lab 11: Decode a Bid Request", emoji: "🧾", img: "openrtb_flow.png", time: 30,
      intro: "Read a simplified bid request and decide what the DSP can do with it.",
      scenario: ["Your DSP receives this request. All prices are CPM in rupees. Answer the questions about it."],
      code: [
        "{",
        '  "id": "req-8841",',
        '  "at": 1,',
        '  "tmax": 120,',
        '  "imp": [{',
        '    "id": "1",',
        '    "banner": { "w": 300, "h": 250 },',
        '    "bidfloor": 45, "bidfloorcur": "INR",',
        '    "pmp": { "deals": [ { "id": "DEAL-SPORTS-01", "bidfloor": 90 } ] }',
        "  }],",
        '  "site":   { "domain": "news.example", "page": "https://news.example/cricket/match" },',
        '  "device": { "devicetype": 4, "os": "Android", "geo": { "country": "IND", "city": "Mumbai" } },',
        '  "user":   { "buyeruid": "u-77aa" }',
        "}"
      ],
      sections: [], jargon: [], check: [],
      steps: [
        { type: "mcq", q: "What type of auction is this?", o: ["Second-price", "First-price", "Guaranteed", "Not an auction"], a: 1, why: "at = 1 means first-price." },
        { type: "num", q: "How many milliseconds does the DSP have to respond?", a: 120, tol: 0, why: "tmax is 120." },
        { type: "num", q: "What is the lowest bid (₹ CPM) accepted in the OPEN auction?", a: 45, tol: 0, why: "bidfloor on the impression is 45." },
        { type: "num", q: "What is the lowest bid (₹ CPM) accepted for DEAL-SPORTS-01?", a: 90, tol: 0, why: "The deal carries its own floor of 90." },
        { type: "mcq", q: "Which device is this (devicetype 4)?", o: ["Desktop", "Phone", "Connected TV", "Set-top box"], a: 1, why: "In OpenRTB device types, 4 is a phone." },
        { type: "mcq", q: "Your only active line item targets desktop devices. What should the DSP do?", o: ["Bid anyway", "No-bid", "Raise the floor", "Change the device"], a: 1, why: "No line item matches, so the right answer is a no-bid." },
        { type: "num", q: "The DSP bids ₹80 in the open auction and wins. In this first-price auction, what does it pay per 1,000 impressions (₹)?", a: 80, tol: 0, why: "First-price winners pay their own bid." },
        { type: "open", q: "Explain what bid shading would do here and why it matters.", model: "In a first-price auction the DSP pays its full bid. If it estimates the clearing price for this kind of impression is around ₹55, shading would lower the bid from ₹80 to something like ₹58. It would still likely win but would pay about ₹22 less per 1,000 impressions, around 27% lower cost on the same inventory. The risk is shading too low and losing the auction, so good algorithms keep adjusting from observed win rates." }
      ]
    },
    {
      id: "lab12", lab: true, title: "Lab 12: Bid Math & Marginal CPA", emoji: "📐", img: "bid_landscape.png", time: 30,
      intro: "Use the win-rate table to decide how high to bid. Remember: you pay your bid (first-price).",
      scenario: ["Your DSP sees 1,000,000 eligible bid opportunities for this audience. Each impression you win produces a conversion with probability 0.05% (that is 0.5 conversions per 1,000 impressions). Your target CPA is ₹150."],
      table: { head: ["Your bid (₹ CPM)", "Win rate"], rows: [["40", "5%"], ["60", "15%"], ["80", "30%"], ["100", "40%"]] },
      sections: [], jargon: [], check: [],
      steps: [
        { type: "num", q: "At a ₹60 bid, how many impressions do you win?", a: 150000, tol: 0, why: "15% of 1,000,000 = 150,000." },
        { type: "num", q: "At a ₹60 bid, what is the total spend (₹)?", a: 9000, tol: 0, why: "150,000 ÷ 1,000 × 60 = ₹9,000." },
        { type: "num", q: "At a ₹60 bid, what is the CPA (₹)?", a: 120, tol: 0.5, why: "Conversions = 150,000 × 0.05% = 75. 9,000 ÷ 75 = ₹120." },
        { type: "num", q: "How many conversions do you get at a ₹100 bid?", a: 200, tol: 0, why: "40% × 1,000,000 = 400,000 impressions × 0.05% = 200." },
        { type: "num", q: "What is the CPA at a ₹80 bid (₹)?", a: 160, tol: 0.5, why: "Spend ₹24,000 ÷ 150 conversions = ₹160." },
        { type: "num", q: "Moving the bid from ₹80 to ₹100, what is the marginal CPA (₹)? (extra spend ÷ extra conversions)", a: 320, tol: 0.5, why: "Extra spend = 40,000 − 24,000 = 16,000. Extra conversions = 200 − 150 = 50. 16,000 ÷ 50 = ₹320." },
        { type: "mcq", q: "With a target CPA of ₹150, which of the four tested bids is best?", o: ["₹40", "₹60", "₹80", "₹100"], a: 1, why: "₹60 gives CPA ₹120, within target, and more conversions than ₹40. ₹80 (CPA ₹160) and ₹100 (CPA ₹200) miss the target." },
        { type: "open", q: "Explain why marginal CPA matters when your manager says 'just raise the bid to get more conversions'.", model: "Raising the bid does get more conversions, but the extra ones cost much more than the average. Going from ₹80 to ₹100 adds 50 conversions at ₹320 each, more than double the ₹150 target, and the campaign's average CPA also rises to ₹200. I would hold the bid near ₹60 to stay inside target, and look for volume elsewhere: wider audience, more inventory sources, or improving conversion rate, rather than paying the expensive end of the curve." }
      ]
    },

    /* ================= WEEK 12 ================= */
    {
      id: "lp-4", title: "The Optimisation Playbook", emoji: "🛠️", img: "optimisation_loop.png", time: 15,
      intro: "Optimisation is not 'change things until numbers go up'. It is a disciplined loop: find which part of the funnel is broken, change one thing, wait, compare and write it down. This lesson gives you the playbook.",
      analogy: "Optimising is like a doctor's diagnosis. You check vital signs in a fixed order before prescribing anything, change one treatment at a time, and keep a chart.",
      takeaways: ["Diagnose in order: delivery, cost, quality, performance.", "Change one variable at a time.", "Wait for enough data and avoid early calls.", "Keep an optimisation log."],
      sections: [
        { h: "The diagnosis ladder", list: ["1. Delivery: is it spending at the planned pace?", "2. Cost: are CPM, CPC and CPA where they should be?", "3. Quality: viewability, invalid traffic, brand safety, domain mix.", "4. Performance: does it achieve the business outcome?", "Fix problems in this order. There is no point polishing creative on a line item that is not delivering."] },
        { h: "Levers by problem", list: ["Not spending: status and approvals, budget, bid, targeting width, floors and deals, creative sizes.", "Too expensive: bids and shading, inventory mix, frequency, fees, narrow audience.", "Low quality: site and app lists, verification settings, blocklists, formats.", "Weak performance: audience, creative and message, landing page, attribution window, goal choice."] },
        { h: "Site and app optimisation", p: "A report by domain or app usually shows a long tail. A few sources deliver most of the results, many deliver little, and some are bad (low viewability, high invalid traffic). Cut the clearly bad ones, keep a test budget for new ones, and build an allowlist of proven sources. Do not cut on tiny samples." },
        { h: "Creative optimisation", list: ["Test concepts, not only small tweaks.", "Retire creatives that fatigue.", "Make sure every size is covered; missing sizes reduce reach."] },
        { h: "Running a clean test", list: ["Change one variable at a time (creative, audience or bid strategy).", "Split traffic evenly and randomly.", "Run both versions at the same time to avoid seasonality.", "Decide the success metric and the minimum sample in advance.", "Do not stop the moment one version leads. Early differences are often noise.", "Enough conversions per variant are needed; for rare outcomes, that means running longer or testing a higher-volume proxy."] },
        { h: "Cadence", list: ["Daily: pacing and delivery, errors, budget caps.", "Weekly: site list, creatives, audience performance, frequency.", "Monthly: strategy, channel mix, learnings and next tests."] },
        { h: "The optimisation log", p: "Write one line per change: date, what changed, why, expected effect, and the result after a fair period. The log stops repeat mistakes, supports client conversations and shows your thinking." },
        { h: "Common traps", list: ["Optimising only to last-click and starving upper-funnel channels.", "Judging after one day.", "Changing many things at once.", "Cutting to the 'best' few sources and losing scale.", "Ignoring quality because the CPA looks good."] }
      ],
      jargon: [
        { t: "Optimisation log", d: "Record of changes, reasons and results." },
        { t: "A/B test", d: "Comparing two versions run at the same time on split traffic." },
        { t: "Statistical noise", d: "Random variation that can look like a real difference in small samples." },
        { t: "Long tail", d: "Many small sources contributing little each." },
        { t: "Allowlist", d: "Approved list of sites or apps to buy on." },
        { t: "Blocklist", d: "List of sites or apps to avoid." },
        { t: "Ad fatigue", d: "Falling response as people see the same ad repeatedly." }
      ],
      example: "A campaign has a CPA of ₹700 against a target of ₹500. The log shows: Monday, delivery fine; Tuesday, domain report shows two sites with CPA above ₹2,000 and high invalid traffic; Wednesday, they are blocked; Friday, CPA is ₹520.",
      tip: "Before changing anything, write the sentence 'I expect X to happen because Y'. If you cannot, you are guessing.",
      mistake: "Calling a test winner after two days because the line is ahead, then watching the gap vanish.",
      check: [
        { q: "What should you diagnose first on an underperforming line item?", o: ["Creative colours", "Delivery: is it spending?", "Landing page fonts", "Invoice terms"], a: 1, why: "Delivery comes first in the ladder." },
        { q: "A clean A/B test changes…", o: ["Everything at once", "One variable at a time", "Only the budget", "Nothing"], a: 1, why: "One variable makes the result interpretable." },
        { q: "A site with a high CTR but very high IVT and poor CPA probably…", o: ["Has great creative", "Has low-quality or invalid clicks", "Should get more budget", "Has perfect viewability"], a: 1, why: "Accidental or bot clicks inflate CTR without conversions." },
        { q: "The purpose of an optimisation log is to…", o: ["Decorate reports", "Record changes, reasons and results", "Replace reporting", "Hide mistakes"], a: 1, why: "It builds knowledge and avoids repeating mistakes." }
      ]
    },
    {
      id: "lp-5", title: "Supply Path & Inventory Quality", emoji: "🛤️", img: "supply_path.png", time: 15,
      intro: "Two buyers can reach the same impression through very different paths, with very different amounts of their money arriving at the publisher. Supply path optimisation is about choosing the shortest, cleanest, most transparent route.",
      analogy: "Imagine sending a parcel through five couriers who each take a cut. The recipient gets less, it arrives later, and one of the couriers might not be who they say they are. A direct route is cheaper and safer.",
      takeaways: ["Every hop in the chain can take a fee and add risk.", "ads.txt, sellers.json and schain let buyers verify the path.", "Prefer direct (DIRECT) paths to the publisher where possible.", "Made-for-advertising and spoofed inventory waste budget."],
      sections: [
        { h: "Why the path matters", p: "A bid can reach a buyer through several intermediaries: the publisher's SSP, a reseller, an exchange, another reseller. Each may take a fee, add latency and reduce transparency. Industry studies have repeatedly found that a large share of programmatic spend goes to fees and non-working media. Exact numbers vary by study, but the direction is consistent." },
        { h: "A worked fee waterfall", p: "Illustrative numbers: a buyer pays ₹100 CPM. The DSP fee, data and verification, a reseller and the final SSP take ₹12, ₹6, ₹9 and ₹10, so about ₹63 reaches the publisher. Remove the reseller and more arrives, or the buyer can bid less for the same result. Real fees vary by company and contract." },
        { h: "Reading ads.txt", p: "A publisher's ads.txt file lists who may sell its inventory, one line per account: the advertising system's domain, the publisher's account ID in that system, the relationship (DIRECT or RESELLER) and optionally a certification authority ID. If a request arrives from a seller that is not listed, a careful buyer does not bid." },
        { h: "Reading sellers.json and schain", list: ["sellers.json: published by an SSP or exchange, it lists the sellers it represents, showing whether each is a publisher or an intermediary and who they are.", "schain: a bid request field showing every node the request passed through, in order.", "Together they let a buyer check that the path is real and complete."] },
        { h: "Supply path optimisation (SPO)", list: ["Count how many SSPs offer the same publisher inventory to you.", "Prefer SSPs with direct relationships to the publisher.", "Prefer fewer hops and lower total fees for the same impression.", "Reduce duplicate paths so you do not bid against yourself.", "Review regularly, since paths change."] },
        { h: "Inventory quality risks", list: ["Domain or app spoofing: low-quality inventory disguised as a premium site.", "Made-for-advertising (MFA) sites: pages built mainly to carry ads, often with poor user value and aggressive refresh.", "Invalid traffic and bots.", "Ad stacking and hidden ads.", "Unauthorised resellers."] },
        { h: "Controls", list: ["Allowlists of known good domains and apps.", "Blocklists for known bad ones.", "Require ads.txt or app-ads.txt authorisation.", "Use verification vendors, pre-bid where possible.", "Review domain and app reports on a schedule.", "Ask partners for fee transparency in writing."] },
        { h: "Curation", p: "Curated marketplaces package vetted publishers, supply paths and sometimes data into a single deal. They can simplify buying and improve quality, but they add another party and fee, so judge them on measured results." }
      ],
      jargon: [
        { t: "SPO", d: "Supply path optimisation: choosing the most direct, efficient routes to inventory." },
        { t: "Reseller", d: "An intermediary that sells inventory on behalf of a publisher or another seller." },
        { t: "DIRECT", d: "ads.txt relationship where the account holder directly controls the publisher's inventory." },
        { t: "RESELLER", d: "ads.txt relationship where the account is authorised to resell the inventory." },
        { t: "schain", d: "Supply chain object listing every hop of a bid request." },
        { t: "MFA", d: "Made-for-advertising site built mainly to monetise through ads." },
        { t: "Non-working media", d: "Money spent on fees and technology rather than on the ad impression itself." },
        { t: "Curation", d: "Packaging vetted inventory and data into a ready-to-buy deal." }
      ],
      example: "Two SSPs offer the same news site. SSP-A is listed as DIRECT in the publisher's ads.txt; SSP-B is a RESELLER that buys from SSP-A. The buyer shifts spend to SSP-A. The publisher receives more per impression and the buyer's CPM falls.",
      tip: "Make a one-page map of how you buy your top 20 publishers: which SSP, direct or reseller, and what fees. Gaps and duplicates become obvious.",
      mistake: "Adding every SSP to get 'more scale', which creates duplicate paths, pushes up your own clearing prices and lets low-quality resellers in.",
      check: [
        { q: "In ads.txt, DIRECT means…", o: ["The seller directly controls the publisher's inventory in that system", "Free inventory", "A fraud warning", "A private deal"], a: 0, why: "RESELLER is the one authorised to resell." },
        { q: "What does supply path optimisation try to do?", o: ["Add more intermediaries", "Choose shorter, more transparent paths with lower total fees", "Increase frequency", "Block all deals"], a: 1, why: "Fewer hops usually means more money reaches the publisher." },
        { q: "A request arrives from a seller NOT listed in the publisher's ads.txt. A cautious buyer should…", o: ["Bid higher", "Not bid", "Bid only on weekends", "Ignore the file"], a: 1, why: "Unlisted sellers are unauthorised." },
        { q: "The supply chain object (schain) shows…", o: ["The creative size", "Every hop a bid request passed through", "The CPM", "The user's name"], a: 1, why: "It is the path record for the request." }
      ]
    },
    {
      id: "lp-6", title: "Video, CTV & Mobile In-app Buying", emoji: "📺", img: "channel_compare.png", time: 15,
      intro: "The same DSP buys banners, video, connected TV and in-app, but each channel has its own metrics, identifiers and fraud risks. This lesson gives you the differences that matter on day one.",
      analogy: "They are three different roads for the same car. The vehicle (the DSP) is the same, but speed limits, signs and hazards differ on each.",
      takeaways: ["Video: judge by completion and viewable video, and check the player context.", "CTV: household-level reach, app-level reporting and spoofing risk.", "In-app: bundle IDs, advertising IDs with consent, and attribution through an MMP."],
      sections: [
        { h: "Online video", list: ["Metrics: video completion rate (VCR), cost per completed view (CPCV), viewable impressions, quartile completions, average view time.", "Check the context: in-stream (before, during or after content) versus out-stream (inside an article). Out-stream is cheaper but not equivalent.", "Check the player size, whether sound is on, and whether the ad is skippable.", "Creative length matters: 6, 15 and 30 seconds perform differently."] },
        { h: "Connected TV (CTV)", list: ["Identity: often household-based, using IP address, device IDs and, with some TV makers, viewing data from automatic content recognition (ACR).", "Metrics: reach, household frequency, completion rate, cost per completed view, and sometimes sales or site visits lift.", "Ads usually are not skippable, so completion is high by design.", "Frequency is hard to control across many apps, so cap it and watch for repeats.", "Report by app and channel, since quality varies a lot between premium streamers and obscure apps.", "Ads are often inserted into the stream on the server (SSAI), which affects tracking and blocking."] },
        { h: "Mobile in-app", list: ["Inventory identified by the app's bundle ID. Always check app-ads.txt authorisation.", "Identity: advertising IDs (IDFA on iOS, GAID on Android) when the user consents; Apple's attribution frameworks give aggregated install data on iOS.", "A mobile measurement partner (MMP) links ad exposure to installs and in-app events.", "Metrics: CPI, retention (D1, D7, D30), ROAS by cohort, cost per in-app action.", "Formats: banner, interstitial, rewarded video, native."] },
        { h: "Fraud and quality in each channel", list: ["Video: out-stream sold as in-stream, autoplay with sound off, pixel stuffing.", "CTV: spoofed apps or devices claiming to be premium streamers, so check app lists and use verification.", "In-app: SDK spoofing, hidden or accidental clicks that produce fake installs, app-ads.txt gaps."] },
        { h: "Choosing deals versus open", p: "Premium video and CTV are often bought through private marketplaces or programmatic guaranteed deals because supply quality is uneven. Open exchange buying can work with strict allowlists and verification." },
        { h: "Cross-channel planning", p: "Use video and CTV for reach and attention, mobile and display for flexible scale and retargeting. Measure each channel with its own appropriate metric, then compare total business impact using lift or modelling rather than clicks alone." }
      ],
      jargon: [
        { t: "VCR", d: "Video completion rate: completed views ÷ starts." },
        { t: "CPCV", d: "Cost per completed view." },
        { t: "In-stream / out-stream", d: "Video ad inside a video player versus inside an article or feed." },
        { t: "SSAI", d: "Server-side ad insertion in video streams." },
        { t: "ACR", d: "Automatic content recognition on smart TVs." },
        { t: "Bundle ID", d: "Unique identifier of a mobile app." },
        { t: "MMP", d: "Mobile measurement partner." },
        { t: "Rewarded video", d: "Video ad a user chooses to watch for an in-app reward." },
        { t: "Pixel stuffing", d: "Fraud that squeezes an ad into a tiny space but still counts it." }
      ],
      example: "A CTV buy of ₹10,00,000 runs across 40 apps. The app report shows 5 apps took 70% of spend and delivered 95% completion, while 8 unknown apps delivered almost no completed views. The trader builds an allowlist of the 12 best apps and moves the rest to a small test budget.",
      tip: "For any CTV or in-app buy, ask for an app-level or bundle-level report in week one, before the budget is spent, not after.",
      mistake: "Comparing the CPM of out-stream video with in-stream video as if they were the same product.",
      check: [
        { q: "VCR is calculated as…", o: ["Completed views ÷ starts", "Clicks ÷ impressions", "Spend ÷ clicks", "Impressions ÷ requests"], a: 0, why: "Completion rate compares completed views with starts." },
        { q: "How are mobile apps identified in bid requests?", o: ["By domain", "By bundle ID", "By cookie", "By page URL only"], a: 1, why: "Apps use bundle IDs." },
        { q: "Why do CTV buyers ask for app-level reports?", o: ["Quality varies hugely between apps and spoofing exists", "It makes CPM lower", "It is required by law", "It avoids frequency caps"], a: 0, why: "Premium and obscure apps perform very differently." },
        { q: "Out-stream video differs from in-stream because it plays…", o: ["Only on TVs", "Inside an article or feed rather than a video player", "Without any ads", "Only with sound"], a: 1, why: "Context changes attention and price." }
      ]
    },
    {
      id: "lab13", lab: true, title: "Lab 13: Optimise the Campaign", emoji: "🧭", img: "optimisation_loop.png", time: 35,
      intro: "A site and app report arrives. Decide what to cut, and be careful: a cut is only good if it improves the outcome without wrecking scale.",
      scenario: ["Campaign target CPA is ₹500. Report by source, whole flight so far. Currency is ₹."],
      table: { head: ["Source", "Spend", "Impressions", "Clicks", "Conversions", "Viewability %", "IVT %"], rows: [["S1 news-a", "40,000", "500,000", "1,000", "80", "72", "1"], ["S2 video-b", "30,000", "300,000", "600", "40", "65", "2"], ["S3 deals-c", "25,000", "600,000", "3,000", "5", "38", "14"], ["S4 blog-d", "15,000", "250,000", "400", "30", "70", "1"], ["S5 app-e", "20,000", "400,000", "800", "10", "55", "6"], ["S6 misc-f", "10,000", "200,000", "500", "35", "80", "0.5"]] },
      sections: [], jargon: [], check: [],
      steps: [
        { type: "num", q: "What is the overall CPA (₹)?", a: 700, tol: 0.5, why: "Total spend 140,000 ÷ total conversions 200 = ₹700." },
        { type: "num", q: "What is the CPA of S3 (₹)?", a: 5000, tol: 0.5, why: "25,000 ÷ 5 = ₹5,000." },
        { type: "num", q: "What is S3's CTR in % (1 decimal)?", a: 0.5, tol: 0.05, why: "3,000 ÷ 600,000 = 0.5%, the highest of all sources." },
        { type: "mcq", q: "S3 has the highest CTR yet the worst CPA. The most likely explanation is…", o: ["Excellent creative", "Low-quality or invalid clicks, helped by low viewability and high IVT", "A great landing page", "A low CPM"], a: 1, why: "Poor viewability (38%), 14% IVT and almost no conversions point to accidental or bot clicks." },
        { type: "num", q: "If you block S3 and S5, what is the new overall CPA (₹, 2 decimals)?", a: 513.51, tol: 0.1, why: "Spend 140,000 − 45,000 = 95,000. Conversions 200 − 15 = 185. 95,000 ÷ 185 = ₹513.51." },
        { type: "mcq", q: "Why not simply move all the freed ₹45,000 into S6, the best CPA at ₹286?", o: ["S6's CPA will probably rise as you buy more; its supply is limited and results do not scale linearly", "S6 is too viewable", "Budget cannot be moved", "S6 has no conversions"], a: 0, why: "Marginal results are worse than the average. Add budget gradually and watch." },
        { type: "mcq", q: "S3 shows 14% IVT. What is the best action alongside blocking it?", o: ["Do nothing", "Ask the SSP and verification vendor about invalid traffic credit under your agreement", "Increase its bid", "Ignore the report"], a: 1, why: "Many agreements allow IVT credits, so ask in writing." },
        { type: "open", q: "Write a log entry for these changes.", model: "Date: [today]. Change: blocked S3 (deals-c) and S5 (app-e); redistributed ₹45,000 across S1, S4 and S6 in gradual daily steps. Reason: S3 CPA ₹5,000, viewability 38%, IVT 14%; S5 CPA ₹2,000, viewability 55%, IVT 6%. Expected: overall CPA falls from ₹700 toward ~₹514 and quality improves. Check on day 5: CPA, delivery pace (can S1, S4, S6 absorb the budget?) and CPA of the receiving sources. Also: request IVT credit for S3 from the SSP." }
      ]
    },
    {
      id: "lab14", lab: true, title: "Lab 14: Supply Path Fee Maths & ads.txt", emoji: "🧮", img: "supply_path.png", time: 35,
      intro: "Compare two routes to the same impressions, then read a publisher's ads.txt.",
      scenario: ["The buyer pays ₹100 CPM in total. The DSP takes a 10% fee on that, then ₹5 goes to data and verification, leaving the bid that reaches the supply side.", "Path A: the bid goes straight to SSP-1, which has a direct relationship with the publisher and takes 15% of the bid.", "Path B: the bid goes to SSP-2 (a reseller), which takes 12%, then on to SSP-1, which takes 15% of what it receives.", "Below are lines from news.example/ads.txt."],
      code: [
        "ssp-one.example, 90210, DIRECT, a1b2c3d4",
        "ssp-two.example, 555, RESELLER, e5f6a7b8",
        "ssp-two.example, 556, DIRECT",
        "shady-ssp.example, 999, RESELLER"
      ],
      sections: [], jargon: [], check: [],
      steps: [
        { type: "num", q: "After the DSP fee and the ₹5 data and verification cost, what bid (₹ CPM) reaches the supply side?", a: 85, tol: 0, why: "100 − 10 (10% of 100) − 5 = ₹85." },
        { type: "num", q: "Path A: how much (₹ CPM) does the publisher receive?", a: 72.25, tol: 0.01, why: "85 × (1 − 0.15) = ₹72.25." },
        { type: "num", q: "Path B: how much (₹ CPM) does the publisher receive?", a: 63.58, tol: 0.01, why: "85 × 0.88 = 74.80, then × 0.85 = ₹63.58." },
        { type: "num", q: "How much more (₹ per 1,000 impressions) does the publisher get on Path A?", a: 8.67, tol: 0.01, why: "72.25 − 63.58 = ₹8.67." },
        { type: "num", q: "Over 2,000,000 impressions, how much more does the publisher earn through Path A (₹)?", a: 17340, tol: 1, why: "8.67 × 2,000 = ₹17,340." },
        { type: "mcq", q: "Which ads.txt line states that the account is only authorised to RESELL?", o: ["ssp-one.example, 90210", "ssp-two.example, 555", "ssp-two.example, 556", "None of them"], a: 1, why: "The relationship field on the 555 line says RESELLER." },
        { type: "mcq", q: "A bid request claims to sell news.example via ssp-three.example account 777. What should a careful buyer do?", o: ["Bid, it looks fine", "Not bid: the seller is not listed in ads.txt", "Bid double", "Add it to the allowlist"], a: 1, why: "Unlisted sellers are unauthorised." },
        { type: "open", q: "Write two lines recommending which path to use and why.", model: "Recommend Path A (direct through SSP-1). The publisher receives ₹72.25 versus ₹63.58 per 1,000, ₹8.67 more, and over 2,000,000 impressions that is ₹17,340. A direct path also has fewer hops, lower latency and a cleaner supply chain record, and lets us ask for a lower floor or better deals. Path B should only be used if it provides unique inventory or deal access that we cannot get directly." }
      ]
    }
  ];
})();
