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
  ]
};
