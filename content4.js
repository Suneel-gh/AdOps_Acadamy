// Round 4: Intermediate track, Weeks 9-10 (Ad Server Mastery). Loaded after content3.js.
(function () {
  var M = window.MODULES;
  var m = M.filter(function (x) { return x.id === "i1"; })[0];
  delete m.coming;
  m.title = "Ad Server Mastery (Weeks 9-10)";

  m.lessons = [
    /* ================= WEEK 9 ================= */
    {
      id: "li-1", title: "Delivery Logic: How the Ad Server Picks a Winner", emoji: "⚖️", img: "delivery_logic.png", time: 14,
      intro: "When a page asks for an ad, the ad server has a few milliseconds to choose. Nearly every 'why did my line item not serve?' ticket is answered by this one decision process, so learn it until it is automatic.",
      analogy: "Picture a club door. First the bouncer checks you are on the guest list (eligibility). Then he lets VIPs in before regular guests (priority). Only when two guests are equally important does he care who is paying more (price).",
      takeaways: ["Step 1: is the line item eligible for this request?", "Step 2: the lowest priority number wins.", "Step 3: price decides only among lines in the same price-competing tier.", "Guaranteed lines can block higher-paying programmatic bids unless the platform lets them compete."],
      sections: [
        { h: "Step 1: Eligibility", p: "A line item is only a candidate if every condition below is true for this specific request. If any fails, it is out, however much it pays." },
        { h: "Eligibility checklist", list: ["Status is delivering and today is within the flight dates.", "Targeting matches the request (geo, device, inventory, key-values, audience).", "The user has not hit the frequency cap for this line item or order.", "The line item still has goal left (or has no goal).", "A creative of the right size is attached and approved.", "No rule blocks it: competitive exclusion, advertiser or ad-review protections, publisher blocks.", "Delivery is allowed by pacing right now (an even-paced line can be 'ahead of schedule' and wait)."] },
        { h: "Step 2: Priority tiers", p: "Among eligible lines, the platform looks at priority. The lowest number wins, regardless of price. In Google Ad Manager the typical defaults are: Sponsorship 4, Standard 6 (adjustable from 1 to 10), Network, Bulk and Price priority 12, House 16. Other ad servers use different scales and names, and defaults change, so always confirm in your own platform's documentation." },
        { h: "Line item types in plain words", list: ["Sponsorship: a share of voice or whole-page ownership for a period, at a fixed price. Highest priority.", "Standard: a guaranteed impression goal at a CPM. The workhorse of direct sales.", "Network / Bulk: lower-value or remnant delivery, often for ad networks, with a goal that is not strictly guaranteed.", "Price priority: competes with other demand on price. Header bidding bids and programmatic demand usually enter here.", "House: the publisher's own promotion, used as the fallback when nothing paid is eligible."] },
        { h: "Step 3: Inside a tier", list: ["Guaranteed lines (sponsorship, standard): the server spreads delivery to meet goals, so a line that is behind pace gets more chances.", "Price-competing lines: highest CPM or eCPM wins the impression.", "Header bidding: each price bucket is usually a price priority line item, so bids compete as price against other price-priority demand."] },
        { h: "The money trap: priority beats price", p: "If a guaranteed Standard line at priority 6 pays ₹150 and a programmatic bid at priority 12 pays ₹260, the Standard line wins unless the platform lets the bid compete. Over 500,000 impressions the publisher gives up ₹55,000. Platforms offer features (Google calls one dynamic allocation) that let programmatic demand compete with guaranteed lines on value. Learn which switches your platform has." },
        { h: "How to debug 'my line item is not serving'", list: ["Is it active, funded and inside its dates and time zone?", "Does the targeting actually match real traffic? Check the forecast.", "Are creatives attached, approved and the right size?", "Is it at a lower priority than lines that always win the same request?", "Is its rate or bid too low in a price-competing tier?", "Did a frequency cap or protection block it?", "Does pacing say it is ahead of schedule?", "Use the platform's delivery or ad-request debug tools on a real page view."] }
      ],
      jargon: [
        { t: "Priority", d: "Number deciding which eligible line item is considered first. Lower number wins." },
        { t: "Eligibility", d: "Whether a line item may legally compete for a specific ad request." },
        { t: "Share of voice", d: "Percentage of the available impressions a sponsorship line gets." },
        { t: "Dynamic allocation", d: "Google's name for letting exchange or programmatic demand compete with guaranteed lines on value." },
        { t: "Price priority", d: "Line item type that competes on price with other demand." },
        { t: "Competitive exclusion", d: "Rule preventing competing advertisers' ads on the same page view." },
        { t: "Protection", d: "Rule that blocks certain advertisers, categories or URLs from an ad unit." },
        { t: "Run of network", d: "Delivery across all of a publisher's inventory rather than a chosen slot." }
      ],
      example: "A request is eligible for: Sponsorship A (paused), Standard B (priority 6, ₹150), Standard C (priority 8, ₹200) and a header bid (priority 12, ₹260). B wins: A is out, and B beats C and the bid on priority even though both pay more.",
      tip: "When revenue is weak even though demand looks strong, check whether guaranteed lines at high priority are absorbing impressions that programmatic would have bought at a higher price.",
      mistake: "Setting every guaranteed line to the highest available priority 'to be safe'. It starves everything below it and drags down yield.",
      check: [
        { q: "A Standard line (priority 6, ₹150) and a price priority bid (₹260) both qualify. With no dynamic allocation, which wins?", o: ["The ₹260 bid", "The Standard line", "They split 50/50", "The house ad"], a: 1, why: "Priority beats price across tiers." },
        { q: "Which is NOT part of eligibility?", o: ["Targeting matches", "Frequency cap not reached", "The creative's colour palette", "Line item is inside its dates"], a: 2, why: "Colour is irrelevant to delivery decisions." },
        { q: "In Ad Manager-style defaults, which type has the highest priority?", o: ["House (16)", "Price priority (12)", "Standard (6)", "Sponsorship (4)"], a: 3, why: "Lower number = higher priority." },
        { q: "Price decides the winner mainly…", o: ["Across all tiers", "Inside a tier of price-competing lines", "Never", "Only for house ads"], a: 1, why: "Within a tier, the highest CPM or eCPM wins." }
      ]
    },
    {
      id: "li-2", title: "Targeting Deep Dive: Geo, Device, Key-values & Frequency", emoji: "🎯", img: "targeting_logic.png", time: 14,
      intro: "Targeting turns an IO sentence like 'sports fans in Mumbai and Delhi on mobile' into rules the ad server can test on every request. Done well it gives precision; done badly it gives a campaign that never serves.",
      analogy: "Targeting is a series of locked doors in a row. A request must pass through every door to reach your ad. Each extra door removes people.",
      takeaways: ["Values inside one dimension combine with OR.", "Different dimensions combine with AND.", "Exclusions win over inclusions.", "Key-values let the page itself describe the impression."],
      sections: [
        { h: "The core logic", list: ["Inside one dimension: OR. 'Mumbai OR Delhi' matches either.", "Between dimensions: AND. Geo AND device AND key-value must all match.", "Exclusions override: if the page is excluded, it is out even if everything else matches."] },
        { h: "Geography", list: ["Levels: country, region or state, city, postal code, sometimes metro areas.", "Web geo comes mostly from the IP address. It is reliable at country level, less so at city level, and wrong for VPN or some mobile-carrier traffic.", "In apps, GPS-based location needs user consent.", "Geo-fencing targets a small physical area. Expect much smaller scale."] },
        { h: "Device and technology", list: ["Device category: desktop, mobile, tablet, connected TV.", "Operating system, browser and app versus web.", "Connection and carrier in some platforms.", "Check creative compatibility with the devices you select."] },
        { h: "Inventory and time", list: ["Inventory targeting picks ad units, placements, sites or sections. Run of site (ROS) or run of network (RON) means no specific placement.", "Daypart and day-of-week targeting follow a time zone. Confirm which one."] },
        { h: "Audience and context", list: ["First-party segments from the publisher or advertiser.", "Third-party segments from data providers.", "Contextual categories describing the page content."] },
        { h: "Custom targeting and key-values", p: "The page adds labels to the ad request, and line items target them. For Google Publisher Tags the page code looks like googletag.pubads().setTargeting('section', 'sports'). A line item that targets section = sports then qualifies only on sports pages. Typical keys: section, content type, logged-in status, test flags and A/B variants." },
        { h: "Key-values and header bidding", p: "Prebid passes the winning header bid to the ad server through key-values such as hb_pb (price bucket), hb_bidder and hb_adid. The ad server has price priority line items that each target one hb_pb value, so the bid's price becomes the line item's price." },
        { h: "Frequency caps", list: ["Limit impressions per user per time period at line item, order or campaign level.", "They rely on cookies or IDs, so they are never exact. Lost IDs and several devices mean real exposure is usually higher than the cap.", "Set caps on programmatic buys too, or a few heavy users absorb the spend."] },
        { h: "Key-value hygiene", list: ["Agree names with developers and keep them documented.", "Use lowercase and a small set of values.", "Never put personal data in a key-value.", "Check the platform's limits on how many values a key can hold."] }
      ],
      jargon: [
        { t: "Key-value", d: "A label (key=value) passed with an ad request that line items can target." },
        { t: "Custom criteria", d: "Another name for custom key-value targeting in some platforms." },
        { t: "ROS", d: "Run of site: delivery anywhere on a site." },
        { t: "RON", d: "Run of network: delivery anywhere in a network's inventory." },
        { t: "Geo-fencing", d: "Targeting a small defined physical area." },
        { t: "Daypart", d: "Time-of-day targeting window." },
        { t: "Contextual targeting", d: "Targeting by page content rather than user identity." },
        { t: "hb_pb", d: "Prebid key holding the winning bid's price bucket." }
      ],
      example: "The IO says: Mumbai or Delhi, mobile only, sports pages. You set Geo = Mumbai OR Delhi, Device = mobile, Key-value section = sports. A desktop user in Delhi on a sports page is NOT eligible because one AND fails.",
      tip: "After every targeting change, run a forecast. If the available number collapses, you added one door too many.",
      mistake: "Stacking five narrow conditions because 'more precision is better', then discovering the line item can only reach a few thousand impressions.",
      check: [
        { q: "Geo = Mumbai OR Delhi AND Device = mobile. A desktop user in Delhi is…", o: ["Eligible", "Not eligible", "Eligible on weekends", "Excluded by default"], a: 1, why: "Different dimensions are ANDed, so the device must also match." },
        { q: "Stacking many narrow AND conditions most likely causes…", o: ["Over-delivery", "Under-delivery from tiny reach", "Higher viewability", "Faster pacing"], a: 1, why: "Each AND removes more traffic." },
        { q: "A key-value is…", o: ["A pricing rule", "A label passed with the ad request that lines can target", "A creative size", "A billing code"], a: 1, why: "It describes the impression so line items can match it." },
        { q: "If an exclusion and an inclusion conflict, which wins?", o: ["Inclusion", "Exclusion", "Random", "The older rule"], a: 1, why: "Exclusions always override." }
      ]
    },
    {
      id: "li-3", title: "Forecasting & Inventory Management", emoji: "🔮", img: "forecast.png", time: 13,
      intro: "Before you sell an impression, you must know it exists. Forecasting is how publishers avoid promising what they cannot deliver, and how agencies check a plan is realistic.",
      analogy: "A forecast is a hotel's room availability. Past seasons tell you how many rooms you will have, bookings take some of them, and overbooking is a gamble on cancellations.",
      takeaways: ["Available = forecast − booked (by equal or higher priority lines).", "Sell-through = booked ÷ forecast.", "Overbooking % = (booked − forecast) ÷ forecast.", "Forecasts miss on new targeting, events and seasonality."],
      sections: [
        { h: "What a forecast is", p: "A forecast projects how many impressions a given targeting package will have in a date range, using historical traffic, seasonality and the line items already booked. It is an estimate, not a promise." },
        { h: "Formulas to know", list: ["Available = forecast − booked by lines that outrank or equal the new line.", "Sell-through = booked ÷ forecast.", "Overbooking % = (booked − forecast) ÷ forecast.", "Required daily pace = remaining goal ÷ remaining days.", "Forecast error = (actual − forecast) ÷ forecast. Track it monthly."] },
        { h: "Why forecasts miss", list: ["New targeting with little history behind it.", "Events and seasons: festivals, cricket tournaments, elections, sale days.", "Site changes: redesigns, fewer ad slots, traffic from search shifting.", "Overlapping targeting counted twice or ignored.", "Traffic quality filters that remove invalid traffic after the fact."] },
        { h: "Handling a shortfall", list: ["Offer fewer impressions.", "Extend the flight.", "Widen targeting with the client's approval.", "Move part of the buy to programmatic or another inventory pool.", "Overbook only with a clear policy and a make-good plan."] },
        { h: "Overbooking", p: "Because delivery is never perfectly even, some publishers deliberately sell slightly more than forecast on low-risk packages. The risk is under-delivery and make-goods. Set a policy: maximum overbooking by package, priority and customer, and review it against forecast error." },
        { h: "Inventory planning habits", list: ["Reserve peak-event inventory for premium sponsorships early.", "Keep a calendar of events that change traffic.", "Check forecast against actual after each campaign.", "Review sell-through weekly for the next 4 to 8 weeks."] }
      ],
      jargon: [
        { t: "Forecast", d: "Estimate of available impressions for a targeting and date range." },
        { t: "Available inventory", d: "Impressions not yet taken by other lines." },
        { t: "Sell-through", d: "Share of forecast inventory that is booked." },
        { t: "Overbooking", d: "Selling more than the forecast." },
        { t: "Make-good", d: "Replacement delivery for a shortfall." },
        { t: "Seasonality", d: "Regular traffic patterns across weeks, months or events." },
        { t: "Reservation", d: "Inventory held for a deal." }
      ],
      example: "Forecast 3,000,000. Sponsorship booked 1,200,000 and Standard booked 900,000, so 2,100,000 booked and 900,000 available. A new request for 1,200,000 leaves a shortfall of 300,000. Sell-through before the request is 70%.",
      tip: "Always quote forecasts as a range and a date. 'About 900,000 as of today' protects you; '900,000 guaranteed' does not.",
      mistake: "Trusting a forecast for a brand new targeting combination with no history, then promising it to a client.",
      check: [
        { q: "Forecast 2,000,000; booked 1,500,000. Available?", o: ["500,000", "3,500,000", "1,500,000", "75%"], a: 0, why: "2,000,000 − 1,500,000 = 500,000." },
        { q: "Sell-through equals…", o: ["Booked ÷ forecast", "Forecast ÷ booked", "Clicks ÷ impressions", "Revenue ÷ spend"], a: 0, why: "It is the share of inventory already sold." },
        { q: "Booked 2,200,000 against forecast 2,000,000. Overbooking?", o: ["5%", "10%", "20%", "0%"], a: 1, why: "200,000 ÷ 2,000,000 = 10%." },
        { q: "Why do forecasts for new targeting often miss?", o: ["Too much history", "Little history plus events and seasonality", "Too many creatives", "Wrong CPM"], a: 1, why: "Forecasts rest on past traffic, which is missing or unrepresentative." }
      ]
    },
    {
      id: "lab7", lab: true, title: "Lab 7: Who Wins? Priority Puzzles", emoji: "🧩", img: "delivery_logic.png", time: 30,
      intro: "Apply the delivery logic. For each situation, decide which line item serves the next impression.",
      scenario: ["A user in Mumbai on mobile loads a sports page. Every line below matches the request except where noted. Assume no dynamic allocation. Lower priority number wins."],
      table: { head: ["Line item", "Type", "Priority", "Rate (CPM)", "Matches request?", "Status"], rows: [["A", "Sponsorship", "4", "₹80", "Yes", "Paused"], ["B", "Standard", "6", "₹150", "Yes", "Delivering"], ["C", "Standard", "8", "₹200", "Yes", "Delivering"], ["D", "Price priority (header bid)", "12", "₹260", "Yes", "Delivering"], ["E", "Price priority", "12", "₹210", "Yes", "Delivering"], ["F", "Standard", "6", "₹170", "No: targets Delhi only", "Delivering"], ["G", "House", "16", "₹0", "Yes", "Delivering"]] },
      sections: [], jargon: [], check: [],
      steps: [
        { type: "mcq", q: "Which line item serves this request?", o: ["A", "B", "C", "D"], a: 1, why: "A is paused and F does not match. Of the rest, B has the lowest priority number (6)." },
        { type: "mcq", q: "B reaches its goal and stops. Which line serves next?", o: ["C", "D", "E", "G"], a: 0, why: "C (priority 8) now has the lowest number among eligible lines." },
        { type: "mcq", q: "B and C both finish. Which line serves?", o: ["D", "E", "G", "A"], a: 0, why: "D and E share priority 12 and compete on price. ₹260 beats ₹210." },
        { type: "num", q: "In Q1, B won at ₹150 while D was willing to pay ₹260. How much revenue (₹) is given up across 500,000 such impressions?", a: 55000, tol: 0, why: "(260 − 150) = ₹110 per 1,000. 500,000 ÷ 1,000 × 110 = ₹55,000." },
        { type: "mcq", q: "Which change would let the ₹260 bid compete with line B?", o: ["Allow programmatic demand to compete with guaranteed lines on value (for example dynamic allocation)", "Lower the bid to ₹100", "Delete the creative", "Move D to House priority"], a: 0, why: "Platforms provide a way for programmatic demand to compete with guaranteed lines on value." },
        { type: "open", q: "Explain to a sales colleague why the ₹260 header bid lost to a ₹150 line, and what you propose.", model: "The ₹150 line is a guaranteed Standard line at priority 6, and priority is checked before price. The header bid sits in the price priority tier (12), so it only competes with other price-priority demand. Over 500,000 impressions we gave up about ₹55,000. Proposal: enable the platform feature that lets programmatic demand compete with guaranteed lines on value, and review whether the Standard line really needs priority 6 or could sit at 8 to 10." }
      ]
    },
    {
      id: "lab8", lab: true, title: "Lab 8: Forecast & Overbooking", emoji: "📦", img: "forecast.png", time: 30,
      intro: "A sales manager wants to sell a large package. Work out whether it fits.",
      scenario: ["Package: India, mobile, sports section, 1 Jan to 14 Jan (14 days). Forecast available inventory for that targeting: 3,000,000 impressions.", "Already booked by equal or higher priority lines: sponsorship 1,200,000 and standard 900,000.", "New request from a client: 1,200,000 impressions in the same window."],
      sections: [], jargon: [], check: [],
      steps: [
        { type: "num", q: "How many impressions are available?", a: 900000, tol: 0, why: "3,000,000 − (1,200,000 + 900,000) = 900,000." },
        { type: "num", q: "What is the shortfall for the new request?", a: 300000, tol: 0, why: "1,200,000 − 900,000 = 300,000." },
        { type: "num", q: "Sell-through BEFORE the new request, in %?", a: 70, tol: 0.1, why: "2,100,000 ÷ 3,000,000 = 70%." },
        { type: "num", q: "If the full 1,200,000 were sold anyway, what is the overbooking in %?", a: 10, tol: 0.1, why: "Booked would be 3,300,000. (3,300,000 − 3,000,000) ÷ 3,000,000 = 10%." },
        { type: "num", q: "What daily pace would the new line need to deliver 1,200,000 over 14 days? (whole number)", a: 85714, tol: 5, why: "1,200,000 ÷ 14 = 85,714 per day." },
        { type: "num", q: "The client agrees to add tablets, which raises the forecast by 10%. How many impressions are now available?", a: 1200000, tol: 0, why: "New forecast 3,300,000 minus booked 2,100,000 = 1,200,000. It now fits exactly, with no safety margin." },
        { type: "mcq", q: "Which response to the original shortfall is the WORST idea?", o: ["Offer 900,000 impressions", "Extend the flight by a few days", "Sell the full 1,200,000 and hope traffic is high", "Widen targeting with the client's approval"], a: 2, why: "Selling blindly risks under-delivery and make-goods." },
        { type: "mcq", q: "Which event would most likely make this forecast unreliable?", o: ["A major cricket tournament or festival not reflected in past traffic", "A new logo on the site", "A different advertiser name", "A creative with a new colour"], a: 0, why: "Events change traffic in ways history may not capture." }
      ]
    },

    /* ================= WEEK 10 ================= */
    {
      id: "li-4", title: "Creative Management & HTML5 Specs", emoji: "🎨", img: "html5_creative.png", time: 13,
      intro: "Creatives cause more launch-day fires than any other part of a campaign. A strong ad ops person can spot a bad creative file in under a minute.",
      analogy: "A creative is a parcel and the ad slot is a letterbox with strict size rules. Anything too big, or addressed wrongly, bounces back.",
      takeaways: ["HTML5 ads ship as a zip with index.html and assets.", "The exit link must come from the ad server (clickTag), not be hard-coded.", "Weight limits, HTTPS and policy rules are checked before launch.", "Test on real devices and in the actual ad unit."],
      sections: [
        { h: "Creative types", list: ["Image: static banner.", "HTML5: animated or interactive banner built in HTML, CSS and JavaScript.", "Third-party tag: code that calls another ad server.", "Video: hosted file or a VAST tag.", "Native: assets (headline, image, text) styled by the publisher.", "Rich media: expandable or interactive formats."] },
        { h: "HTML5 packaging", p: "Most platforms want a zip containing an index.html and its assets. The size is usually declared in the file, for example a meta tag such as ad.size with the width and height. Always follow your platform's exact packaging guide." },
        { h: "The clickTag", p: "The exit URL must not be written into the creative. The ad server injects it, so clicks are counted and the advertiser can change the destination. The classic pattern is a variable named clickTag that the click handler opens, for example window.open(window.clickTag). Hard-coded URLs break tracking." },
        { h: "Spec checklist", list: ["Dimensions match the slot.", "Initial load weight is under the publisher limit (commonly somewhere around 150 to 200 KB, varies widely). Polite loading of extra assets afterwards may be allowed.", "All files and calls use HTTPS.", "Backup or static image included.", "No document.write, auto-redirects or auto-playing audio.", "Animation length and loops follow the publisher's policy.", "Only approved libraries."] },
        { h: "Third-party tags", list: ["Check whether it is a JavaScript or iFrame tag and that it is HTTPS.", "Macros are placeholders the ad server fills at serve time. In Google Ad Manager, for example, %%CLICK_URL_UNESC%% inserts the click URL and %%CACHEBUSTER%% a random number.", "Count the redirects. Each hop adds latency and failure risk."] },
        { h: "LEAN ads", p: "IAB's LEAN principles ask for ads that are Light, Encrypted, AdChoices-supported and Non-invasive. They are a good mental checklist for any creative." },
        { h: "The creative QA routine", list: ["Check specs against the IO and the publisher guide.", "Load in the ad server preview and in the real ad unit.", "Test on desktop, Android and iOS, on a slow connection.", "Click through: confirm the destination and that the click counts.", "Fire-test every tracking pixel.", "Record the version and file name before activating."] },
        { h: "Rotation and versions", p: "When a line has several creatives, rotation decides which serves: evenly, weighted or optimised toward better performers. Name files with a version so you always know which one is live." }
      ],
      jargon: [
        { t: "clickTag", d: "Variable through which the ad server supplies the click-through URL." },
        { t: "Initial load", d: "Weight loaded before the ad is considered rendered; usually subject to a limit." },
        { t: "Polite load", d: "Loading extra assets only after the main ad has rendered." },
        { t: "Backup image", d: "Static fallback shown if the HTML5 ad cannot run." },
        { t: "Macro", d: "Placeholder in a tag replaced at serve time." },
        { t: "Cache-buster", d: "Random value that stops the browser reusing an old ad response." },
        { t: "Rich media", d: "Interactive or expandable ad formats." },
        { t: "LEAN", d: "IAB principles: Light, Encrypted, AdChoices-supported, Non-invasive." }
      ],
      example: "An agency sends a 300x250 zip at 320 KB with the landing URL typed into the code. You reject it twice: it exceeds the weight limit and has no clickTag, so clicks would not be counted.",
      tip: "Keep a one-page spec sheet per publisher or platform. It saves hours of back-and-forth.",
      mistake: "Approving a creative because it looks fine on your laptop. Many failures only appear on mobile, slow networks or secure pages.",
      check: [
        { q: "The purpose of a clickTag is to…", o: ["Let the ad server inject the tracked click URL", "Compress files", "Block bots", "Set the bid"], a: 0, why: "It keeps the exit URL under the ad server's control." },
        { q: "A creative loads an image over HTTP on an HTTPS page. Likely result?", o: ["Fine", "It is blocked or flagged as mixed content", "It loads faster", "It is more viewable"], a: 1, why: "Secure pages block or flag non-secure content." },
        { q: "LEAN stands for…", o: ["Light, Encrypted, AdChoices-supported, Non-invasive", "Large, Efficient, Active, Native", "Low, Even, Accurate, Neutral", "None of these"], a: 0, why: "That is the IAB principle set." },
        { q: "A cache-buster macro is replaced at serve time by…", o: ["A random value", "The advertiser's name", "The bid price", "A user's name"], a: 0, why: "It makes each request unique so the browser does not reuse a cached ad." }
      ]
    },
    {
      id: "li-5", title: "VAST in Depth: How Video Ads Are Delivered", emoji: "🎬", img: "vast_flow.png", time: 15,
      intro: "Every in-stream video ad you buy or sell is described by a small XML document called VAST. If you can read one, you can debug most video problems.",
      analogy: "A VAST response is a recipe card handed to the video player: which video to play, which timers to start, who to tell when each stage is reached, and where to send a click.",
      takeaways: ["VAST is the standard XML format telling a video player what to play and what to track.", "InLine contains the ad; Wrapper points to another VAST.", "Tracking events fire at fixed points: start, quartiles, complete.", "Errors have codes that tell you where the chain broke."],
      sections: [
        { h: "Versions and roles", p: "VAST (Video Ad Serving Template) is maintained by IAB Tech Lab. You will meet versions 2.0, 3.0 and the 4.x family. The video player requests a VAST tag from an ad server, follows any wrappers, then plays the chosen media file and fires tracking URLs." },
        { h: "InLine vs Wrapper", list: ["InLine: contains the actual ad: media files, duration, tracking and click URLs.", "Wrapper: contains a VASTAdTagURI pointing to the next VAST response, plus its own impression and tracking URLs. Each hop in the chain adds its own tracking.", "Players commonly cap the wrapper chain, often around 5 hops. Long chains add latency and failures."] },
        { h: "Key nodes", list: ["Impression: URL pinged when the ad is counted as an impression.", "Creatives > Creative > Linear: the video ad itself. The skipoffset attribute sets when the viewer may skip, for example 00:00:05.", "Duration: length of the ad.", "TrackingEvents: URLs for start, firstQuartile, midpoint, thirdQuartile, complete and others such as mute, pause and skip.", "VideoClicks > ClickThrough: where a click leads.", "MediaFiles > MediaFile: one or more renditions with type, width, height and bitrate.", "Error: URL pinged with an error code when something fails."] },
        { h: "Quartile events", p: "For a 30-second ad, firstQuartile fires at 7.5 seconds, midpoint at 15, thirdQuartile at 22.5 and complete at 30. 'Complete' only fires if the viewer stays to the end, so completion rate is a real engagement signal." },
        { h: "Choosing a media file", p: "A good tag offers several renditions, for example 1280x720 at 4000 kbps, 640x360 at 1000 kbps and 320x180 at 300 kbps in MP4. The player picks one that suits its size and connection. A single large file causes buffering and abandoned ads." },
        { h: "Common errors", list: ["301: timeout fetching a VAST URI in a wrapper.", "303: no ad returned after one or more wrappers.", "402: timeout fetching the media file.", "403: no supported media file found for this player.", "900: undefined error.", "Look the exact code up in the IAB spec before concluding."] },
        { h: "Related standards", list: ["VMAP: describes where ad breaks (pre, mid, post) sit in a video.", "Ad pods: several ads in one break, ordered with a sequence number.", "VPAID: older interactive standard, now deprecated.", "SIMID: the successor for interactive video ads.", "OMID: lets verification vendors measure viewability in apps and video players.", "SSAI: ads stitched into the stream on the server, with beacons fired from the server."] },
        { h: "Debugging workflow", list: ["Open the tag URL in a browser or a VAST tester tool and read the XML.", "In the browser's Network tab, filter for the VAST request and its wrappers.", "Check every hop returns HTTPS and valid XML.", "Confirm the media file plays on its own.", "Compare impressions, starts and completes across the chain."] }
      ],
      jargon: [
        { t: "VAST", d: "Video Ad Serving Template: XML format describing a video ad to a player." },
        { t: "Wrapper", d: "VAST response that points to another VAST and adds its own tracking." },
        { t: "InLine", d: "VAST response that contains the final ad." },
        { t: "MediaFile", d: "One video rendition listed in a VAST response." },
        { t: "skipoffset", d: "Time after which a viewer may skip the ad." },
        { t: "Quartile", d: "25, 50, 75 and 100% points of playback that fire tracking events." },
        { t: "VMAP", d: "Standard describing ad break positions in a video." },
        { t: "SIMID", d: "Standard for interactive video ads, replacing VPAID." },
        { t: "OMID", d: "Open Measurement interface for verification in apps and video." },
        { t: "Ad pod", d: "A group of ads in one break." }
      ],
      example: "A 30-second ad has skipoffset 00:00:05 and three MediaFiles. A viewer on mobile data gets the 640x360 rendition, can skip after 5 seconds, and if they stay, midpoint fires at 15 seconds.",
      tip: "When two systems disagree on video starts, trace the wrapper chain first. Latency and timeouts in the middle hops explain most gaps.",
      mistake: "Treating an impression as the same moment as a video start. They can differ, so check which event each report counts.",
      check: [
        { q: "A VAST Wrapper contains…", o: ["The video file itself", "A pointer to another VAST plus its own tracking", "Only a banner", "An invoice"], a: 1, why: "A wrapper hands the player on to the next VAST." },
        { q: "For a 30-second ad, midpoint fires at about…", o: ["7.5 s", "15 s", "22.5 s", "30 s"], a: 1, why: "Midpoint is 50% of playback." },
        { q: "VAST error 303 indicates…", o: ["No ad returned after one or more wrappers", "Video too long", "Wrong language", "Player muted"], a: 0, why: "The chain ended without an InLine ad." },
        { q: "The standard that replaces VPAID for interactive video ads is…", o: ["SIMID", "VMAP", "DMP", "SSL"], a: 0, why: "SIMID is the successor; OMID covers verification." }
      ]
    },
    {
      id: "li-6", title: "Reporting: Dimensions, Metrics & Scheduled Reports", emoji: "📊", img: "reporting.png", time: 12,
      intro: "Reports are how ad ops proves what happened. Anyone can export numbers; the skill is building a report that is correct, repeatable and tells someone what to do.",
      analogy: "A report is a pivot table over the ad server's log. Dimensions are the row labels, metrics are the numbers in the cells.",
      takeaways: ["Dimensions group the data; metrics are the numbers.", "Fix date range, time zone and filters before comparing anything.", "Scheduled reports save time and spread silent mistakes.", "Cross-check totals using two different breakdowns."],
      sections: [
        { h: "Dimensions vs metrics", list: ["Dimensions: date, order, line item, creative, ad unit, site, device, geo, key-value.", "Metrics: impressions, clicks, CTR, viewable impressions and viewability, revenue, eCPM, ad requests, unfilled impressions, fill rate."] },
        { h: "Reports every ad ops person builds", list: ["Delivery by line item and day: pacing against goal.", "By creative: which ads win and which are stale.", "By ad unit or site: where delivery and revenue come from.", "By geo and device: does delivery match the IO?", "Sell-through and forecast: what is left to sell.", "Discrepancy: your server versus the other party's."] },
        { h: "Before you compare any numbers", list: ["Same date range.", "Same time zone.", "Same filters and same definitions (impression versus start, viewable versus measured).", "Same currency."] },
        { h: "Data freshness", p: "Recent hours can be incomplete or revised. Many platforms finalise data after a delay, so do not escalate a small gap on today's numbers. Check how long your platform takes to finalise data." },
        { h: "Scheduled reports", list: ["Use them for recurring work: daily delivery, weekly client summaries, pacing alerts.", "Name them consistently, for example advertiser_delivery_daily.", "Choose the right format (CSV or Excel) and recipient list.", "Re-check a scheduled report whenever the campaign structure changes. A wrong filter sends wrong numbers silently every time."] },
        { h: "Sanity checks", list: ["Totals should be the same whether you group by line item or by creative.", "Impressions should not exceed ad requests.", "A display CTR far above a few percent deserves suspicion.", "A line item showing delivery outside its flight dates is a red flag."] },
        { h: "Going deeper", p: "Some platforms offer log-level data and reporting APIs for analysts who need row-level detail or automation. You will use them in later weeks." },
        { h: "From report to readout", p: "A good readout has three parts: what happened (the numbers), why (your diagnosis), and what we do next. Lead with the one number that matters." }
      ],
      jargon: [
        { t: "Dimension", d: "A category used to group data, such as creative or device." },
        { t: "Metric", d: "A number being measured, such as impressions." },
        { t: "Scheduled report", d: "Report that runs automatically and is emailed or stored." },
        { t: "Data freshness", d: "How up to date and final the numbers are." },
        { t: "Unfilled impressions", d: "Ad requests that returned no ad." },
        { t: "Log-level data", d: "Row-per-impression data exports for deep analysis." },
        { t: "Reporting API", d: "Programmatic access to reports for automation." }
      ],
      example: "You build a daily report by line item and creative. The grand totals match across both groupings, so you trust it. Creative C has 250,000 impressions at 0.2% CTR, so you propose moving weight to the better creatives.",
      tip: "Save every report you rebuild more than twice. A library of templates is the fastest way to look senior.",
      mistake: "Comparing a report cut in one time zone with another party's in a different time zone, and then escalating a 'discrepancy' that does not exist.",
      check: [
        { q: "Which is a dimension?", o: ["Impressions", "Creative", "CTR", "Revenue"], a: 1, why: "Creative is a category to group by." },
        { q: "Why fix time zone and date range before comparing reports?", o: ["To avoid false discrepancies from different cut-offs", "It changes the CPM", "It speeds loading", "Required by law"], a: 0, why: "Different cut-offs create gaps that are not real." },
        { q: "A scheduled report with a wrong filter will…", o: ["Be flagged automatically", "Silently send wrong numbers every time", "Not send", "Fix itself"], a: 1, why: "Automation repeats mistakes without warning." },
        { q: "The best sanity check on a report is…", o: ["Look at one view only", "Cross-check totals using two different breakdowns", "Trust the first number", "Round everything"], a: 1, why: "Totals should agree across breakdowns." }
      ]
    },
    {
      id: "lab9", lab: true, title: "Lab 9: Read a VAST Response", emoji: "🧾", img: "vast_flow.png", time: 30,
      intro: "Read two simplified VAST responses (a wrapper and the inline ad it points to) and answer questions about them.",
      scenario: ["Response 1 comes from the seller's ad server. Response 2 is what the buyer's ad server returns when the player follows the VASTAdTagURI."],
      code: [
        "// RESPONSE 1 (wrapper)",
        '<VAST version="4.2"><Ad id="123"><Wrapper>',
        "  <AdSystem>SellerAdServer</AdSystem>",
        "  <VASTAdTagURI>https://buyer.example/vast?id=77</VASTAdTagURI>",
        "  <Impression>https://seller.example/imp</Impression>",
        "</Wrapper></Ad></VAST>",
        "",
        "// RESPONSE 2 (inline)",
        '<VAST version="4.2"><Ad id="77"><InLine>',
        "  <Impression>https://buyer.example/imp</Impression>",
        '  <Creatives><Creative><Linear skipoffset="00:00:05">',
        "    <Duration>00:00:30</Duration>",
        "    <TrackingEvents> start, firstQuartile, midpoint, thirdQuartile, complete </TrackingEvents>",
        "    <MediaFiles>",
        '      <MediaFile type="video/mp4" width="1280" height="720" bitrate="4000">.../hd.mp4</MediaFile>',
        '      <MediaFile type="video/mp4" width="640" height="360" bitrate="1000">.../sd.mp4</MediaFile>',
        '      <MediaFile type="video/mp4" width="320" height="180" bitrate="300">.../low.mp4</MediaFile>',
        "    </MediaFiles>",
        "  </Linear></Creative></Creatives>",
        "</InLine></Ad></VAST>"
      ],
      sections: [], jargon: [], check: [],
      steps: [
        { type: "mcq", q: "What type of response is Response 1?", o: ["An InLine ad with the video", "A Wrapper pointing to another VAST", "A VMAP break schedule", "An error"], a: 1, why: "It contains a VASTAdTagURI instead of media files." },
        { type: "num", q: "How many Impression URLs will be pinged in total when the ad plays through this chain?", a: 2, tol: 0, why: "The wrapper's seller impression URL and the buyer's inline impression URL both fire." },
        { type: "num", q: "At which second of the 30-second ad does the midpoint event fire?", a: 15, tol: 0, why: "50% of 30 seconds." },
        { type: "num", q: "After how many seconds can a viewer first skip the ad?", a: 5, tol: 0, why: "skipoffset is 00:00:05." },
        { type: "mcq", q: "A 640-pixel-wide player on a mobile connection should most likely receive which MediaFile?", o: ["1280x720, 4000 kbps", "640x360, 1000 kbps", "320x180, 300 kbps", "None, the tag is invalid"], a: 1, why: "It matches the player size and is light enough for mobile." },
        { type: "mcq", q: "The player reports VAST error 303. What does it mean?", o: ["The viewer skipped", "No ad was returned after following one or more wrappers", "The video is too long", "The ad was muted"], a: 1, why: "The wrapper chain ended without an InLine response." },
        { type: "open", q: "The buyer reports 12% fewer video starts than the seller. List three things you would check.", model: "1. Latency or timeouts in the wrapper chain (301/303 errors) so some players give up before the ad starts.\n2. Counting definitions: is the seller counting the impression at ad request or response, while the buyer counts at actual start?\n3. Whether tracking URLs are blocked, mis-formatted or not HTTPS.\nAlso check time zone and date range, and ask both sides for hourly data." }
      ]
    },
    {
      id: "lab10", lab: true, title: "Lab 10: Build the Report & Write the Readout", emoji: "🧮", img: "reporting.png", time: 30,
      intro: "You have a creative-level report. Work out the metrics and make a recommendation.",
      scenario: ["The campaign was sold at a CPM of ₹120. Report grouped by creative, whole flight."],
      table: { head: ["Creative", "Impressions", "Clicks"], rows: [["A", "400,000", "1,200"], ["B", "350,000", "2,450"], ["C", "250,000", "500"]] },
      sections: [], jargon: [], check: [],
      steps: [
        { type: "num", q: "What is the total campaign cost in ₹?", a: 120000, tol: 0, why: "1,000,000 impressions ÷ 1,000 × ₹120 = ₹120,000." },
        { type: "num", q: "CTR of creative B in % (2 decimals)?", a: 0.7, tol: 0.005, why: "2,450 ÷ 350,000 = 0.70%." },
        { type: "num", q: "Overall CTR in % (3 decimals)?", a: 0.415, tol: 0.001, why: "Total clicks 4,150 ÷ 1,000,000 = 0.415%." },
        { type: "num", q: "Overall CPC in ₹ (2 decimals)?", a: 28.92, tol: 0.05, why: "120,000 ÷ 4,150 = ₹28.92." },
        { type: "num", q: "If C's 250,000 impressions had run at B's CTR instead, how many extra clicks would you expect?", a: 1250, tol: 0, why: "250,000 × (0.70% − 0.20%) = 1,250 clicks." },
        { type: "mcq", q: "Which creative would you give more rotation weight to, and what should you confirm first?", o: ["A; nothing", "B; that its clicks also lead to conversions, not just clicks", "C; that it is cheaper", "None; stop the test"], a: 1, why: "B has the best CTR, but click quality matters, so confirm with conversion or landing page data." },
        { type: "mcq", q: "Which report grouping best helps you find a creative that underperforms only on one site or device?", o: ["Date only", "Creative × ad unit × device", "Advertiser only", "Currency"], a: 1, why: "Combining those dimensions reveals where the weakness sits." },
        { type: "open", q: "Write a 3-line readout: what happened, why, what next.", model: "1. What happened: 1,000,000 impressions, 4,150 clicks (0.415% CTR), ₹120,000 spend, CPC ₹28.92.\n2. Why: creative B earns 0.70% CTR versus 0.30% for A and 0.20% for C; C is dragging the average down.\n3. Next: shift rotation weight toward B, retire or rework C, and confirm with landing-page conversion data that B's clicks are good quality. Expected gain from moving C's volume to B is about 1,250 clicks." }
      ]
    }
  ];
})();
