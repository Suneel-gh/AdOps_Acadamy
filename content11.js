// Round 11: in-app monetisation and mediation (Expert e1-5) plus glossary entries. Loaded after content10.js.
(function () {
  var e1 = window.MODULES.filter(function (x) { return x.id === "e1"; })[0];
  var labs = e1.lessons.filter(function (l) { return l.lab; });
  var rest = e1.lessons.filter(function (l) { return !l.lab; });
  rest.push({
    id: "e1-5", title: "In-App Monetisation & Mediation", emoji: "📱", img: "header_bidding.png", time: 22,
    intro: "A mobile app earns from ads by showing them through an SDK. An app usually works with several ad networks, and mediation is the layer that decides which network's ad to show for each impression. It does for apps what header bidding and the ad server do for websites.",
    analogy: "Mediation is like a hotel booking site. Your room (the ad slot) is shown to several travel agents (ad networks), and the site picks the best offer each time, instead of you phoning agents one by one.",
    takeaways: ["A mediation platform sits inside the app, connects several ad networks through adapters, and chooses which one fills each ad request.", "Waterfall mediation calls networks one at a time in order of expected price. In-app bidding lets networks bid at the same time in a single auction.", "Most mediation platforms now combine both, with bidders competing against the waterfall's price levels.", "The key publisher levers are ad formats and placement, floors per network, timeouts, and the user experience."],
    sections: [
      { h: "What mediation does", style: "tiles", list: ["Connects networks: one integration in the app, with an adapter for each ad network or bidder.", "Chooses the winner: runs the waterfall or auction for each ad request.", "Applies rules: floors, frequency limits and placement settings per ad unit.", "Reports revenue: combines network data into one view of impressions and eCPM.", "Handles failure: if a network has no ad or is too slow, it moves on to the next.", "Supports testing: A/B tests of ordering, floors and formats."] },
        { h: "Waterfall versus in-app bidding", style: "swipe", list: ["Waterfall: networks are called in order of expected eCPM, and the first to fill at or above its price level wins. It is simple, but slow and based on estimates.", "In-app bidding: networks bid in real time, with one unified auction. Prices reflect the actual impression and fewer calls are wasted.", "Hybrid: bidders compete against the waterfall's price levels, so the highest real bid or price level wins.", "Latency: a waterfall with many levels can be slow, while bidding has one timeout for all bidders.", "Control: waterfalls give manual control of order, while bidding relies on the auction.", "Direction: the industry has moved toward bidding, but many apps still use a waterfall for some networks."] },
        { h: "App ad formats", style: "tiles", list: ["Banner: a small strip, usually at the top or bottom of a screen, refreshed over time.", "Interstitial: a full-screen ad shown at a natural pause, such as between levels.", "Rewarded video: a user chooses to watch a video in return for an in-app reward.", "Native: an ad styled to fit the app's own design.", "App open: an ad shown when the app is opened or returns from the background.", "Placement matters: the same format earns and annoys differently depending on timing."] },
        { h: "Mediation numbers", style: "formula", list: ["Fill rate % = ad requests filled ÷ ad requests × 100", "eCPM = revenue ÷ impressions × 1,000", "ARPDAU = ad revenue ÷ daily active users", "Impressions per DAU = impressions ÷ daily active users", "Revenue per 1,000 requests = fill rate × eCPM"] },
        { h: "Mediation launch checklist", style: "check", list: ["Each network's SDK adapter is on a supported version.", "Ad units are set per format and placement, with clear names.", "Floors and timeouts are set and logged.", "app-ads.txt is published and lists every seller.", "Consent and privacy signals are passed to the SDK.", "Test devices confirm that each network can serve.", "Revenue is reconciled with each network's own report."] },
      { h: "Mediation problems", style: "pf", list: ["Problem: Fill rate is low on one network. Fix: Check adapter version, region coverage, floor and timeouts for that network.", "Problem: Ads slow the app or cause crashes. Fix: Update SDKs and adapters, limit the number of networks and test on older phones.", "Problem: Revenue reports do not match. Fix: Compare time zones, currencies and how each network counts impressions.", "Problem: Users complain about too many ads. Fix: Cap frequency, place interstitials at natural pauses and favour rewarded formats.", "Problem: A network's floor is set by guess. Fix: Test floors and compare revenue per 1,000 requests."] },
      { h: "Common misconceptions", style: "myth", list: ["Mediation is the same as an ad network. It is the layer that chooses between networks, and it is not itself the buyer of the impression.", "More networks always means more revenue. Each added network adds latency and SDK weight, so test the value.", "A higher eCPM is always better. If it lowers fill or harms retention, total revenue can fall.", "App ads do not need ads.txt. Apps use app-ads.txt, which works in the same way."] }
    ],
    jargon: [{ t: "Mediation", d: "The layer in an app that chooses between several ad networks for each ad request." }, { t: "Adapter", d: "A small piece of code that connects an ad network's SDK to a mediation platform." }, { t: "Waterfall (in-app)", d: "A sequence in which networks are called one after another in price order." }, { t: "In-app bidding", d: "A real-time auction in which several networks bid at once for an in-app ad slot." }, { t: "ARPDAU", d: "Average revenue per daily active user." }, { t: "Rewarded video", d: "A video ad a user chooses to watch in exchange for an in-app reward." }],
    example: "An app has 100,000 daily active users, and each sees 6 ad impressions a day, so there are 600,000 impressions. At an eCPM of ₹120, ad revenue is 600,000 ÷ 1,000 × 120 = ₹72,000 a day, so ARPDAU = 72,000 ÷ 100,000 = ₹0.72. The team adds a rewarded-video placement and moves one network into in-app bidding. They watch fill rate, eCPM and day-7 retention to be sure revenue gains do not cost players.",
    tip: "Always judge an ad change by revenue per user and by retention. An extra interstitial can lift today's revenue and lose next month's players.",
    mistake: "Adding every available network to the mediation stack. Each one adds weight and delay, so test whether it brings new revenue.",
    check: [
      { q: "What does a mediation platform do?", o: ["Chooses which ad network fills each ad request", "Designs creatives", "Pays the app's users", "Replaces the app store"], a: 0, why: "It connects several networks and picks the winner for each impression." },
      { q: "In-app bidding differs from a waterfall because…", o: ["Networks bid at the same time in one auction", "It only uses one network", "It does not use eCPM", "It is only for banners"], a: 0, why: "Bidding gives real-time prices instead of estimated price levels called in order." },
      { q: "600,000 impressions at ₹120 eCPM give…", o: ["₹72,000", "₹7,200", "₹720", "₹1,20,000"], a: 0, why: "600,000 ÷ 1,000 × 120 = 72,000." }
    ]
  });
  e1.lessons = rest.concat(labs);

  window.DEEP = window.DEEP || {};
  window.DEEP["e1-5"] = {
    addTime: 5,
    bridge: { prev: "You have tuned floors and header bidding for websites. Apps have their own version of the problem.", next: "Next we look at ad layout and page speed on the web." },
    walk: { h: "Read an app's mediation numbers", intro: "An app has 100,000 daily active users and 6 impressions per user per day.", steps: ["Impressions per day = 100,000 × 6 = 600,000.", "At ₹120 eCPM, revenue = 600,000 ÷ 1,000 × 120 = ₹72,000.", "ARPDAU = 72,000 ÷ 100,000 = ₹0.72.", "Add a rewarded placement and move one network to in-app bidding, then compare fill rate, eCPM and ARPDAU.", "Check day-7 retention so revenue gains do not cost players."],
    },
    faq: [
      { q: "Which mediation platforms exist?", a: "Examples include Google AdMob mediation, AppLovin MAX and Unity LevelPlay. Check each one's current documentation, because features and names change." },
      { q: "Do I still need a waterfall?", a: "Many apps use bidding for most networks and a waterfall for networks that do not support bidding. Test what works for your app." },
      { q: "What is app-ads.txt?", a: "A file on the developer's website that lists the sellers authorised to sell the app's ad inventory, like ads.txt for websites." },
      { q: "How do I choose floors?", a: "Test them on a slice of traffic and compare revenue per 1,000 requests, not only eCPM." }
    ]
  };

  var G = window.EXTRA_GLOSSARY = window.EXTRA_GLOSSARY || [];
  [["Mediation", "The layer in an app that chooses between several ad networks for each ad request, so the best offer fills the slot."],
   ["In-app bidding", "A real-time auction where several networks bid at once for an in-app ad slot, instead of being called one after another."],
   ["Adapter", "Code that connects an ad network's SDK to a mediation platform."],
   ["app-ads.txt", "A public file that lists the sellers authorised to sell a mobile app's ad inventory."],
   ["Rewarded video", "A video ad a user chooses to watch in return for an in-app reward."],
   ["ARPDAU", "Average revenue per daily active user."]].forEach(function (x) {
    if (!G.some(function (g) { return g.t.toLowerCase() === x[0].toLowerCase(); })) G.push({ t: x[0], d: x[1], l: "e1-5" });
  });
})();
