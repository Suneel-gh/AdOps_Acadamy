var CACHE = "adtech-academy-v24";
var FILES = ["./", "index.html", "style.css", "app.js", "ask.js", "content.js", "content2.js", "content3.js", "content4.js", "content5.js", "content6.js", "content7.js", "content8.js", "content9.js", "content10.js", "content11.js", "topics.js", "deep_m1.js", "deep_m2.js", "deep_m3.js", "deep_m456.js", "deep_i12.js", "deep_i34.js", "explainers.js", "motion.js", "plan.js", "manifest.json",
  "images/ad_quality.png", "images/ads_txt.png", "images/adserver.png", "images/attribution.png", "images/auctions.png", "images/audience_layers.png", "images/bid_landscape.png", "images/brand_lift.png", "images/buy_sell_side.png", "images/career.png", "images/channel_compare.png", "images/ctv_stack.png", "images/deal_types.png", "images/delivery_logic.png", "images/dsp_structure.png", "images/ecosystem.png", "images/floor_tradeoff.png", "images/forecast.png", "images/funnel.png", "images/header_bidding.png", "images/history.png", "images/html5_creative.png", "images/icon-192.png", "images/icon-512.png", "images/identity.png", "images/incrementality.png", "images/openrtb_flow.png", "images/optimisation_loop.png", "images/prebid_flow.png", "images/pricing.png", "images/publisher_metrics.png", "images/reach_frequency.png", "images/reporting.png", "images/retail_media.png", "images/rfp_workflow.png", "images/rtb_flow.png", "images/search_auction.png", "images/social_ads.png", "images/supply_path.png", "images/tag_management.png", "images/targeting_logic.png", "images/trafficking.png", "images/vast_flow.png", "images/viewability.png"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Network-first so updates show up; fall back to cache offline
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copy); }); return r;
    }).catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match("index.html"); }); })
  );
});
