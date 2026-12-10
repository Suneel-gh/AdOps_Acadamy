// Animated explainers, keyed by lesson id. Each is a small stage with nodes, travelling packets and captions.
window.EXPLAINERS = {
  "li-1": {
    title: "Who gets this impression?",
    sub: "A visitor in Mumbai, on a phone, opens an article with a 300×250 slot.",
    h: 250,
    nodes: [
      { id: "pg", e: "📰", n: "Page", x: 13, y: 50 },
      { id: "as", e: "🧮", n: "Ad server", x: 40, y: 50 },
      { id: "a", e: "🏆", n: "A: sponsorship", x: 78, y: 16 },
      { id: "b", e: "📦", n: "B: standard", x: 78, y: 50 },
      { id: "c", e: "💱", n: "C: price priority", x: 78, y: 84 }
    ],
    steps: [
      { from: "pg", to: "as", label: "Ad request", cap: "The page asks the ad server for a 300×250 ad. The request carries the visitor's city, device and the slot." },
      { from: "as", to: "a", label: "Eligible?", marks: { a: "lose" }, tags: { a: "Delhi only ✗" }, cap: "Line item A is a sponsorship, but it targets Delhi only. This visitor is in Mumbai, so A fails eligibility and drops out." },
      { from: "as", to: "b", label: "Eligible?", marks: { b: "on" }, tags: { b: "Eligible · behind pace" }, cap: "Line item B is a standard line item for Mumbai and Delhi. It passes, and it is slightly behind its delivery goal." },
      { from: "as", to: "c", label: "Eligible?", marks: { c: "on" }, tags: { c: "Bids ₹95" }, cap: "Line item C is price priority with a live bid of ₹95. It is also eligible." },
      { from: "as", to: "as", label: "Compare", marks: { c: "lose", b: "win" }, tags: { c: "Lower tier" }, cap: "Priority is checked before price. Standard (B) sits above price priority (C), so C is not even considered while B is eligible." },
      { from: "as", to: "pg", label: "B's creative", marks: { b: "win" }, cap: "B wins and its creative is returned. C would have paid more per thousand, but priority beat price. To let C compete, raise it to the same tier." }
    ]
  },

  "lp-1": {
    title: "One auction in about 120 milliseconds",
    sub: "A 300×250 slot, floor ₹50 CPM, mobile user in Bengaluru.",
    h: 260,
    nodes: [
      { id: "pg", e: "📱", n: "Page / app", x: 13, y: 50 },
      { id: "ssp", e: "🏪", n: "SSP", x: 38, y: 50 },
      { id: "da", e: "🤖", n: "DSP A", x: 78, y: 16 },
      { id: "db", e: "🤖", n: "DSP B", x: 78, y: 50 },
      { id: "dc", e: "🤖", n: "DSP C", x: 78, y: 84 }
    ],
    steps: [
      { from: "pg", to: "ssp", label: "Slot ready", cap: "The page loads and a 300×250 slot needs an ad. The SSP learns the slot size, the site and that the floor price is ₹50." },
      { from: "ssp", to: ["da", "db", "dc"], label: "Bid request", cap: "The SSP builds an OpenRTB bid request and sends it to several DSPs at the same moment. The reply deadline (tmax) is about 120 ms." },
      { from: "da", to: "ssp", label: "Bid ₹62", marks: { da: "on", db: "lose", dc: "lose" }, tags: { da: "₹62", db: "No bid", dc: "₹48 < floor" }, cap: "DSP A values the user at ₹80 but shades to ₹62 for a first-price auction. DSP B skips (no match). DSP C bids ₹48, below the floor, so it cannot win." },
      { from: "ssp", to: "da", label: "Win notice", marks: { da: "win" }, cap: "A has the highest valid bid, so the SSP sends a win notice. In a first-price auction A pays its bid: ₹62." },
      { from: "da", to: "pg", label: "Ad markup", cap: "The winning ad (creative markup) travels back through the SSP to the page, which draws it in the slot." },
      { from: "pg", to: "da", label: "Impression pixel", marks: { da: "win" }, cap: "When the ad renders, the impression pixel fires back to the buyer. Win notice means bought; the pixel confirms it was delivered." }
    ]
  },

  "li-5": {
    title: "Follow a VAST wrapper chain",
    sub: "A video player asks for an ad and is passed from tag to tag.",
    h: 230,
    nodes: [
      { id: "pl", e: "▶️", n: "Player", x: 13, y: 50 },
      { id: "dsp", e: "🤖", n: "DSP tag", x: 36, y: 50 },
      { id: "ver", e: "🛡️", n: "Verifier", x: 62, y: 50 },
      { id: "host", e: "🎞️", n: "Creative host", x: 80, y: 50 }
    ],
    steps: [
      { from: "pl", to: "dsp", label: "Request tag", cap: "The player requests the VAST tag URL it was given." },
      { from: "dsp", to: "pl", label: "Wrapper", marks: { dsp: "on" }, tags: { dsp: "Wrapper" }, cap: "The DSP answers with a Wrapper: no video yet, only a pointer to the next tag plus its own tracking URLs." },
      { from: "pl", to: "ver", label: "Next tag", cap: "The player follows the pointer and requests the verification partner's tag." },
      { from: "ver", to: "pl", label: "Wrapper", marks: { ver: "on" }, tags: { ver: "Wrapper + tracking" }, cap: "Another Wrapper. Each extra step adds delay and one more chance to fail, so keep chains short." },
      { from: "pl", to: "host", label: "Next tag", cap: "The third request goes to the creative host." },
      { from: "host", to: "pl", label: "InLine", marks: { host: "win" }, tags: { host: "InLine ✓" }, cap: "Finally an InLine response: it holds the MediaFile list, the duration and the tracking events. The chain ends here." },
      { from: "pl", to: "host", label: "Fetch video", cap: "The player picks the best MediaFile for its format and bitrate and downloads it." },
      { from: "pl", to: ["dsp", "ver", "host"], label: "Fire pixels", marks: { dsp: "win", ver: "win", host: "win" }, tags: { dsp: "Impression ✓", ver: "Impression ✓", host: "Impression ✓" }, cap: "On playback the player fires the impression and quartile events for every party in the chain, not only the last one." }
    ]
  },

  "l3-2": {
    title: "The programmatic chain, end to end",
    sub: "Who talks to whom when one impression is bought.",
    h: 250,
    nodes: [
      { id: "adv", e: "🏢", n: "Advertiser", x: 13, y: 22 },
      { id: "dsp", e: "🤖", n: "DSP", x: 33, y: 78 },
      { id: "ex", e: "🔄", n: "Exchange", x: 52, y: 22 },
      { id: "ssp", e: "🏪", n: "SSP", x: 72, y: 78 },
      { id: "pub", e: "📰", n: "Publisher", x: 87, y: 22 }
    ],
    steps: [
      { from: "pub", to: "ssp", label: "Ad request", cap: "A reader opens a page. The publisher's page asks its SSP (the sell-side platform) to fill the slot." },
      { from: "ssp", to: "ex", label: "Auction", cap: "The SSP offers the impression to an ad exchange, the marketplace where buyers and sellers meet." },
      { from: "ex", to: "dsp", label: "Bid request", cap: "The exchange sends a bid request to the DSPs (the buy-side platforms) that may want it." },
      { from: "adv", to: "dsp", label: "Budget + goals", marks: { adv: "on" }, cap: "The advertiser has already given the DSP a budget, a target audience and creatives. The DSP decides if this impression fits." },
      { from: "dsp", to: "ex", label: "Bid", marks: { dsp: "on" }, tags: { dsp: "₹62" }, cap: "In milliseconds the DSP checks the user and the site against the campaign and returns a bid." },
      { from: "ex", to: "ssp", label: "Winner", marks: { dsp: "win" }, cap: "The exchange picks the winning bid and tells the SSP." },
      { from: "ssp", to: "pub", label: "Ad shown", marks: { pub: "win" }, cap: "The winning ad appears on the page. Money then flows back the other way: the advertiser pays the DSP, and the publisher is paid after fees." }
    ]
  },

  "l3-4": [
    {
      title: "The old way: the waterfall",
      sub: "Buyers are asked one at a time, in a fixed order.",
      h: 230,
      nodes: [
        { id: "pg", e: "📰", n: "Page", x: 13, y: 50 },
        { id: "t1", e: "1️⃣", n: "Tier 1", x: 32, y: 50 },
        { id: "t2", e: "2️⃣", n: "Tier 2", x: 55, y: 50 },
        { id: "t3", e: "3️⃣", n: "Tier 3", x: 78, y: 50 },
        { id: "t4", e: "4️⃣", n: "Tier 4", x: 82, y: 18 }
      ],
      steps: [
        { from: "pg", to: "t1", label: "Offer slot", marks: { t1: "lose" }, tags: { t1: "Passes" }, cap: "The first tier is asked first, at its set price. It has no ad that fits, so it passes." },
        { from: "t1", to: "t2", label: "Pass down", marks: { t2: "lose" }, tags: { t2: "Passes" }, cap: "The slot drops to the next tier. Also no ad." },
        { from: "t2", to: "t3", label: "Pass down", marks: { t3: "win" }, tags: { t3: "Fills ₹40" }, cap: "Tier 3 takes it at ₹40. The waterfall stops at the first taker." },
        { from: "t3", to: "t4", label: "Never asked", marks: { t4: "lose" }, tags: { t4: "Would pay ₹65" }, cap: "Tier 4 was never asked, though it would have paid ₹65. The fixed order cost the publisher money." }
      ]
    },
    {
      title: "The new way: header bidding",
      sub: "Everyone bids at the same time and the highest price wins.",
      h: 330,
      nodes: [
        { id: "pg", e: "📰", n: "Page", x: 13, y: 50 },
        { id: "a", e: "🤖", n: "Bidder A", x: 48, y: 14 },
        { id: "b", e: "🤖", n: "Bidder B", x: 48, y: 38 },
        { id: "c", e: "🤖", n: "Bidder C", x: 48, y: 62 },
        { id: "d", e: "🤖", n: "Bidder D", x: 48, y: 86 },
        { id: "as", e: "🧮", n: "Ad server", x: 80, y: 50 }
      ],
      steps: [
        { from: "pg", to: ["a", "b", "c", "d"], label: "Ask all", cap: "Before the ad server is called, the page asks every bidder for a price at the same time." },
        { from: ["a", "b", "c", "d"], to: "as", label: "Bids", marks: { a: "on", b: "on", c: "on", d: "on" }, tags: { a: "₹40", b: "₹52", c: "₹48", d: "₹65" }, cap: "All the bids arrive within the timeout and are passed to the ad server as key-values." },
        { from: "as", to: "as", label: "Compare", marks: { d: "win", a: "lose", b: "lose", c: "lose" }, cap: "The highest bid, ₹65, competes against the ad server's own line items. Everyone was seen, so nothing is left on the table." },
        { from: "as", to: "pg", label: "D's ad", marks: { d: "win" }, cap: "Bidder D's ad is shown. The cost is page speed: a longer timeout can earn more but slows the page." }
      ]
    }
  ],

  "l1-5": {
    title: "Reach, frequency and impressions",
    sub: "One campaign, four people in the target audience.",
    h: 340,
    nodes: [
      { id: "c", e: "📣", n: "Campaign", x: 14, y: 50 },
      { id: "p1", e: "🧑", n: "Asha", x: 74, y: 14 },
      { id: "p2", e: "🧑", n: "Ben", x: 74, y: 38 },
      { id: "p3", e: "🧑", n: "Chen", x: 74, y: 62 },
      { id: "p4", e: "🧑", n: "Dev", x: 74, y: 86 }
    ],
    steps: [
      { from: "c", to: ["p1", "p2", "p3"], label: "3 ads", tags: { p1: "seen 1×", p2: "seen 1×", p3: "seen 1×" }, cap: "The first round of ads reaches Asha, Ben and Chen once each. That is 3 impressions so far." },
      { from: "c", to: ["p1", "p2"], label: "2 ads", tags: { p1: "seen 2×", p2: "seen 2×" }, cap: "A second round hits Asha and Ben again. Impressions now total 5, but nobody new was reached." },
      { from: "c", to: "p1", label: "1 ad", tags: { p1: "seen 3×" }, cap: "Asha sees the ad a third time. Total impressions: 6. Frequency is uneven, and Asha is getting most of the delivery." },
      { from: "c", to: "c", label: "Work it out", marks: { p1: "win", p2: "win", p3: "win", p4: "lose" }, tags: { p4: "Not reached" }, cap: "Impressions = 6. Reach = 3 unique people, which is 75% of the audience of 4. Average frequency = 6 ÷ 3 = 2. Dev was never reached, so more frequency would not fix that. Wider targeting would." }
    ]
  },

  "l1-6": {
    title: "From RFP to invoice",
    sub: "The path every campaign follows, and where the IO sits.",
    h: 270,
    nodes: [
      { id: "adv", e: "🏢", n: "Advertiser", x: 14, y: 22 },
      { id: "pub", e: "📰", n: "Publisher", x: 80, y: 22 },
      { id: "as", e: "🧮", n: "Ad server", x: 80, y: 78 },
      { id: "rep", e: "📊", n: "Report", x: 47, y: 78 },
      { id: "inv", e: "🧾", n: "Invoice", x: 14, y: 78 }
    ],
    steps: [
      { from: "adv", to: "pub", label: "RFP", cap: "The advertiser (or its agency) sends a request for proposal: goals, audience, dates and budget." },
      { from: "pub", to: "adv", label: "Proposal", cap: "The publisher answers with formats, targeting, volumes and prices." },
      { from: "adv", to: "pub", label: "Signed IO", marks: { pub: "on" }, tags: { pub: "IO = contract" }, cap: "After negotiation both sides sign the insertion order. It is the contract, so everything that follows must match it." },
      { from: "pub", to: "as", label: "Traffic it", marks: { as: "on" }, tags: { as: "Matches the IO" }, cap: "Ad ops builds the campaign in the ad server exactly as the IO says, then QA's it and launches." },
      { from: "as", to: "rep", label: "Delivery data", marks: { rep: "on" }, cap: "The campaign runs and the ad server counts impressions, clicks and conversions." },
      { from: "rep", to: "adv", label: "Report", tags: { rep: "Agreed numbers" }, cap: "A report goes to the advertiser. Agree up front which system is the source of truth for billing, or discrepancies will stall payment." },
      { from: "rep", to: "inv", label: "Bill from it", marks: { inv: "on" }, cap: "The invoice is built from the agreed numbers and the IO's rates and terms." },
      { from: "inv", to: "adv", label: "Pay", marks: { inv: "win", adv: "win" }, tags: { inv: "Paid ✓" }, cap: "The advertiser pays within the agreed terms. Ad ops adds value at every step by matching the IO, catching problems early and keeping numbers clean." }
    ]
  },

  "l2-1": {
    title: "Same ₹100, three ways to pay",
    sub: "A campaign gets 1,000 views, 20 clicks and 2 sales.",
    h: 290,
    nodes: [
      { id: "v", e: "👀", n: "Views", x: 15, y: 18 },
      { id: "k", e: "👆", n: "Clicks", x: 15, y: 50 },
      { id: "s", e: "🛒", n: "Sales", x: 15, y: 82 },
      { id: "b", e: "🧾", n: "Advertiser's bill", x: 76, y: 50 }
    ],
    steps: [
      { from: "v", to: "b", label: "CPM ₹100", tags: { v: "1,000 views", b: "₹100 (CPM)" }, cap: "CPM: pay per thousand impressions. 1,000 views at ₹100 per thousand = ₹100. You pay whether or not anyone clicks." },
      { from: "k", to: "b", label: "CPC ₹5", tags: { k: "20 clicks", b: "₹100 (CPC)" }, cap: "CPC: pay per click. 20 clicks × ₹5 = ₹100. Views that nobody clicks cost nothing." },
      { from: "s", to: "b", label: "CPA ₹50", tags: { s: "2 sales", b: "₹100 (CPA)" }, cap: "CPA: pay per action. 2 sales × ₹50 = ₹100. Clicks that do not convert cost nothing." },
      { from: "b", to: "b", label: "Compare", marks: { b: "win" }, cap: "Same bill this time. With 10 clicks or 1 sale the CPC and CPA bills would halve while CPM stays at ₹100. The further down the funnel you pay, the more risk moves from the advertiser to the publisher, so rates rise." }
    ]
  },

  "l2-3": [
    {
      title: "First-price auction",
      sub: "Three buyers bid for one impression. Highest bid wins and pays its bid.",
      h: 280,
      nodes: [
        { id: "au", e: "🔨", n: "Auction", x: 14, y: 50 },
        { id: "a", e: "🤖", n: "Buyer A", x: 76, y: 20 },
        { id: "b", e: "🤖", n: "Buyer B", x: 76, y: 50 },
        { id: "c", e: "🤖", n: "Buyer C", x: 76, y: 80 }
      ],
      steps: [
        { from: "au", to: ["a", "b", "c"], label: "Bid now", cap: "An impression is up for auction and three buyers are asked for a price." },
        { from: ["a", "b", "c"], to: "au", label: "Sealed bids", tags: { a: "₹50", b: "₹70", c: "₹60" }, cap: "Each buyer sends one sealed bid (CPM). Nobody sees the others." },
        { from: "au", to: "b", label: "You win", marks: { b: "win", a: "lose", c: "lose" }, cap: "B has the highest bid, so B wins." },
        { from: "b", to: "au", label: "Pays ₹70", tags: { b: "Pays ₹70" }, cap: "In a first-price auction the winner pays exactly its bid. B could have won at about ₹61, so ₹9 was left on the table. This is why buyers use bid shading to guess the lowest winning price." }
      ]
    },
    {
      title: "Second-price auction",
      sub: "Same bids. The winner pays just above the runner-up.",
      h: 280,
      nodes: [
        { id: "au", e: "🔨", n: "Auction", x: 14, y: 50 },
        { id: "a", e: "🤖", n: "Buyer A", x: 76, y: 20 },
        { id: "b", e: "🤖", n: "Buyer B", x: 76, y: 50 },
        { id: "c", e: "🤖", n: "Buyer C", x: 76, y: 80 }
      ],
      steps: [
        { from: "au", to: ["a", "b", "c"], label: "Bid now", cap: "The same impression, the same three buyers." },
        { from: ["a", "b", "c"], to: "au", label: "Sealed bids", tags: { a: "₹50", b: "₹70", c: "₹60" }, cap: "The same bids: ₹50, ₹70 and ₹60." },
        { from: "au", to: "b", label: "You win", marks: { b: "win", a: "lose", c: "lose" }, cap: "B still wins, as the highest bidder." },
        { from: "b", to: "au", label: "Pays about ₹60", tags: { b: "Pays ~₹60" }, cap: "The winner pays a small increment above the second-highest bid (₹60), not its own ₹70. Honest bidding is the best strategy, so buyers can simply bid their true value. Most exchanges have since moved to first-price." }
      ]
    }
  ],

  "l3-1": {
    title: "What an ad server does for one ad",
    sub: "From the page's request to the count in your report.",
    h: 290,
    nodes: [
      { id: "pg", e: "📰", n: "Page", x: 14, y: 50 },
      { id: "as", e: "🧮", n: "Ad server", x: 46, y: 50 },
      { id: "cdn", e: "🖼️", n: "Creative file", x: 80, y: 18 },
      { id: "rep", e: "📊", n: "Reports", x: 80, y: 82 }
    ],
    steps: [
      { from: "pg", to: "as", label: "Ad request", cap: "The page has an empty slot and asks the ad server which ad to show." },
      { from: "as", to: "as", label: "Choose", marks: { as: "on" }, tags: { as: "Order → line item → creative" }, cap: "The ad server finds the eligible line items and picks one by priority, targeting and goals. The chosen line item points to a creative." },
      { from: "as", to: "pg", label: "Creative link", cap: "It answers with a link to the creative, not the ad itself." },
      { from: "pg", to: "cdn", label: "Fetch it", cap: "The browser downloads the image, HTML5 file or video from where the creative is stored." },
      { from: "cdn", to: "pg", label: "Ad appears", marks: { cdn: "win" }, cap: "The ad is drawn in the slot." },
      { from: "pg", to: "as", label: "Impression", cap: "When the ad loads, a tracking call reports an impression back to the ad server." },
      { from: "as", to: "rep", label: "+1 impression", marks: { rep: "win" }, tags: { rep: "+1 impression" }, cap: "The ad server adds it to your delivery counts. Clicks work the same way: the click goes through the ad server, is counted, and then the visitor reaches the landing page." }
    ]
  },

  "l3-3": {
    title: "Cookie sync: how two companies recognise the same person",
    sub: "Where third-party cookies are still allowed.",
    h: 310,
    nodes: [
      { id: "br", e: "🌐", n: "Browser", x: 14, y: 50 },
      { id: "ssp", e: "🏪", n: "SSP", x: 50, y: 16 },
      { id: "dsp", e: "🤖", n: "DSP", x: 50, y: 84 },
      { id: "tb", e: "🗂️", n: "DSP match table", x: 82, y: 50 }
    ],
    steps: [
      { from: "br", to: "ssp", label: "Visit site", tags: { br: "SSP cookie: u123" }, cap: "A visitor opens a page. The SSP sets its own cookie and now knows this browser as u123." },
      { from: "ssp", to: "br", label: "Redirect + u123", cap: "A tiny sync pixel redirects the browser to the DSP and passes along the SSP's ID, u123." },
      { from: "br", to: "dsp", label: "Sync call", marks: { dsp: "on" }, tags: { dsp: "Sees u123 + its own d456" }, cap: "The DSP receives u123 together with its own cookie, d456. Now it can see both IDs for the same browser." },
      { from: "dsp", to: "tb", label: "u123 = d456", marks: { tb: "win" }, tags: { tb: "u123 ↔ d456" }, cap: "The DSP stores the pair in a match table. The match rate is the share of IDs that get linked this way." },
      { from: "ssp", to: "dsp", label: "Bid request: u123", marks: { dsp: "win" }, tags: { dsp: "That is d456" }, cap: "Later, a bid request arrives carrying u123. The DSP looks it up, knows it is d456 and applies that person's audience data." },
      { from: "dsp", to: "dsp", label: "Today", cap: "This works only where browsers allow third-party cookies and the user consents. That is why the industry is moving to first-party data, login-based IDs, contextual targeting and clean rooms." }
    ]
  },

  "l3-7": {
    title: "How ads.txt blocks a fake seller",
    sub: "A buyer checks who is allowed to sell a site's ad space.",
    h: 310,
    nodes: [
      { id: "file", e: "📄", n: "ads.txt on the site", x: 14, y: 50 },
      { id: "good", e: "🏪", n: "Authorised SSP", x: 50, y: 16 },
      { id: "bad", e: "🕵️", n: "Fake seller", x: 50, y: 84 },
      { id: "dsp", e: "🤖", n: "Buyer (DSP)", x: 82, y: 50 }
    ],
    steps: [
      { from: "good", to: "dsp", label: "Bid request", tags: { good: "Seller ID 1234" }, cap: "A bid request arrives for example.com. It says it comes from an SSP with seller ID 1234." },
      { from: "dsp", to: "file", label: "Fetch ads.txt", cap: "The buyer looks up the file the publisher hosts on its own domain, listing everyone allowed to sell its inventory." },
      { from: "file", to: "dsp", label: "SSP 1234: DIRECT", marks: { file: "on" }, tags: { file: "Lists seller 1234" }, cap: "The file contains a line for that SSP and seller ID, marked DIRECT: the publisher has a direct account there." },
      { from: "dsp", to: "good", label: "Match: bid", marks: { good: "win" }, tags: { good: "Authorised ✓" }, cap: "The seller matches, so the buyer bids." },
      { from: "bad", to: "dsp", label: "Same site, ID 9999", tags: { bad: "Seller ID 9999" }, cap: "Another request claims to sell inventory from the same site, but with seller ID 9999." },
      { from: "dsp", to: "bad", label: "Not listed: no bid", marks: { bad: "lose" }, tags: { bad: "Unauthorised ✗" }, cap: "ID 9999 is not in the publisher's file, so the buyer refuses it. That stops domain spoofing. It does not prove the site is good quality, so ads.txt is a floor, not a guarantee." }
    ]
  }
};
