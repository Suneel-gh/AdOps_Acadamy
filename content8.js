// Round 8: Expert chapters e3 (Data, Identity & Privacy Engineering) and e4 (Analytics & Automation), plus Expert labs. Loaded after content7.js.
(function () {
  var M = window.MODULES;
  function mod(id) { return M.filter(function (x) { return x.id === id; })[0]; }
  var e1 = mod("e1"), e2 = mod("e2"), e3 = mod("e3"), e4 = mod("e4");
  delete e3.coming; delete e4.coming;

  e3.lessons = [
    {
      id: "e3-1", title: "Server-Side Tagging & Conversion APIs", emoji: "🛰️", img: "tag_management.png", time: 20,
      intro: "Browser tracking loses data to ad blockers, consent choices and browser limits. Server-side tagging and conversion APIs send events from a server you control instead. They recover some of the lost signal and give you control over what leaves your systems, but they do not remove the need for consent.",
      analogy: "Browser tracking is like every shop assistant phoning each supplier separately. Server-side tracking is a single back office that receives one message from the shop, then decides which suppliers should hear what.",
      takeaways: ["Server-side tagging runs a Tag Manager container on a server you control, so you decide what is shaped and where it is routed.", "Serving the container from your own first-party domain is recommended for production.", "Meta's Conversions API deduplicates a browser event and a server event using matching event_id and event_name, within 48 hours.", "Consent rules still apply wherever the data is sent from."],
      sections: [
        { h: "How server-side tagging flows", style: "tiles", list: ["Device sends a request: the website or app sends data to your server container URL instead of straight to each vendor.", "Client receives it: a client in the container claims the request and turns it into an event.", "Triggers decide: the container's triggers decide when each tag should fire for that event.", "Tags forward: tags send shaped data on to destinations such as analytics or ad platforms.", "Response returns: the client packages a reply and sends it back to the device.", "You control routing: you can drop, hash or enrich fields before anything leaves your server."] },
        { h: "Browser, server, or both", style: "swipe", list: ["Browser only: easiest to set up and limited by blockers and browser rules.", "Server only: good for events that happen off-site, such as a CRM sale or a refund.", "Both with deduplication: the most complete picture, as long as the same event is not counted twice.", "Platform APIs: Meta's Conversions API and Google's enhanced conversions let advertisers send first-party data, hashed, to improve matching.", "Offline conversions: upload sales from phone calls or shops using a click or customer ID."] },
        { h: "Tracking numbers", style: "formula", list: ["Unique events = browser events + server events − events seen by both", "Coverage % = unique events ÷ real events in the source system × 100", "Duplicate rate % = (browser events + server events − unique events) ÷ unique events × 100", "Match rate % = matched events ÷ sent events × 100", "Data loss % = (source events − recorded events) ÷ source events × 100"] },
        { h: "Server-side launch checklist", style: "check", list: ["The server container runs on your own first-party subdomain.", "Consent status is passed to the server and respected by every tag.", "Each event carries an event ID that is the same in browser and server.", "Personal data such as email is hashed as the platform requires, never sent in plain text.", "Browser and server counts are compared against the order system.", "Monitoring alerts you if the server stops receiving events.", "Hosting cost and ownership are agreed before launch."] },
        { h: "Common server-side problems", style: "pf", list: ["Problem: Purchases are counted twice. Fix: Send the same event_id and event_name from both browser and server so the platform can deduplicate.", "Problem: Server events never match users. Fix: Pass the identifiers the platform expects, such as hashed email and click IDs, with consent.", "Problem: Events arrive late. Fix: Check queues and timeouts, and remember Meta deduplicates only within 48 hours.", "Problem: The server goes down and nobody notices. Fix: Add uptime and event-volume alerts.", "Problem: Consent is ignored on the server. Fix: Forward the consent state and block tags when consent is denied."] },
        { h: "Common misconceptions", style: "myth", list: ["Server-side tracking avoids consent rules. Consent and privacy law apply to the data, wherever it is processed.", "It fixes all missing data. It recovers some signal, but users who decline tracking stay uncounted.", "Server-side is free. You pay for hosting and maintenance, and someone must own it.", "A Conversions API replaces the pixel. Meta recommends both together, with deduplication."] }
      ],
      jargon: [{ t: "Server container", d: "A Tag Manager container that runs on a server instead of in the browser." }, { t: "Client (server-side)", d: "The part of a server container that receives requests and turns them into events." }, { t: "Conversions API", d: "Meta's way to send conversion events from a server." }, { t: "Event ID", d: "A unique ID for one event, used to remove duplicates." }, { t: "First-party domain", d: "A domain you own, such as metrics.yoursite.com, used to serve your tracking." }],
      example: "A shop gets 1,250 real orders. The browser pixel records 1,000 and the server API records 900, with 700 seen by both. Unique events = 1,000 + 900 − 700 = 1,200, which is 96% coverage. Without deduplication the platform would count 1,900, which is 152% of real orders and would ruin its optimisation.",
      tip: "Always reconcile against the order system, not against another ad platform. The source system is the only number that is not itself an estimate.",
      mistake: "Turning on the Conversions API without sending event IDs, then wondering why conversions doubled overnight.",
      check: [
        { q: "How does Meta match a browser event with a server event?", o: ["By matching event_id and event_name", "By file size", "By IP address only", "By campaign name"], a: 0, why: "Meta uses the event ID and event name sent from both sides, within a 48-hour window." },
        { q: "Does server-side tagging remove the need for consent?", o: ["Yes", "No, consent rules still apply", "Only in India", "Only for video"], a: 1, why: "Privacy rules apply to the data regardless of where it is processed." },
        { q: "Browser 1,000, server 900, both 700. How many unique events?", o: ["1,900", "1,200", "700", "1,600"], a: 1, why: "1,000 + 900 − 700 = 1,200." }
      ]
    },

    {
      id: "e3-2", title: "Identity, Clean Rooms & the Cookie Reality", emoji: "🧬", img: "identity.png", time: 20,
      intro: "Identity decides whether you can recognise a person across sites and devices. The cookie debate has changed several times, so an expert should know the current position, not the headlines from three years ago.",
      analogy: "Identity solutions are like different kinds of membership cards. A cookie is a ticket stub that any shop may refuse. A login ID is a card the customer chose to show. A clean room is a locked meeting room where two companies compare lists without showing each other their customers.",
      takeaways: ["On 17 October 2025 Google said Chrome keeps its current approach of giving users a choice about third-party cookies, and retired many Privacy Sandbox APIs including Topics, Protected Audience and Attribution Reporting.", "Google kept CHIPS, FedCM and Private State Tokens.", "UID2 is an open-source identity framework built from hashed and salted email or phone data.", "Clean rooms let parties analyse combined data under rules, so raw customer records are not exchanged."],
      sections: [
        { h: "Identity options compared", style: "tiles", list: ["Third-party cookies: still available in Chrome with user choice, but blocked by default in Safari and Firefox, so coverage is partial.", "First-party data: customers you know through logins, purchases and sign-ups. The most durable asset.", "Authenticated IDs such as UID2: created from hashed and salted email or phone data when users log in, passed through the ad chain.", "Contextual targeting: uses page content, so it needs no personal identifier.", "Mobile advertising IDs: device IDs on phones, limited by user permissions and platform rules.", "Clean-room matching: joins two parties' data inside a controlled environment."] },
        { h: "What changed with Privacy Sandbox", style: "tiles", list: ["Cookies: Chrome keeps giving users the choice instead of removing third-party cookies for everyone.", "Retired: Attribution Reporting, IP Protection, On-Device Personalization, Private Aggregation, Protected Audience, Protected App Signals, Related Website Sets, SelectURL, SDK Runtime and Topics.", "Kept: CHIPS (partitioned cookies), FedCM (federated login) and Private State Tokens (fraud signals).", "Date: the announcement was on 17 October 2025, and phase-outs follow Chrome's and Android's deprecation process.", "Lesson: do not build a strategy on one browser's roadmap. Build durable first-party and contextual capability."] },
        { h: "How a clean room works", style: "swipe", list: ["Each party loads its own data into a protected environment or keeps it where it is.", "Data is matched on a shared key, often a hashed email, without either side seeing the other's raw rows.", "Queries run under rules: only approved questions and only aggregated answers.", "Small groups are suppressed so individuals cannot be picked out.", "Results such as overlap, reach and conversion lift go back to both parties.", "Access, usage and output are logged for audit."] },
        { h: "Identity numbers", style: "formula", list: ["Match rate % = matched IDs ÷ uploaded IDs × 100", "Overlap % = matched customers seen in the publisher's audience ÷ advertiser customers × 100", "Addressable reach % = users with a usable ID ÷ total users × 100", "Cost per addressable user = spend ÷ addressable users reached", "Suppression threshold = smallest group size a clean room will report"] },
        { h: "Identity strategy checklist", style: "check", list: ["First-party data collection has clear notice and consent.", "Login or newsletter sign-up is encouraged on the main surfaces.", "Customer data is stored securely and hashed before sharing.", "Contextual targeting is available as a fallback.", "Each ID solution is tested for reach and uplift, not just adopted.", "Clean-room questions are written before access is bought.", "The team reviews browser and regulatory news quarterly."] },
        { h: "Identity pitfalls", style: "pf", list: ["Problem: Match rates are low. Fix: Check email formatting, hashing rules and whether the other side has many logged-in users.", "Problem: Reach shrinks when cookies are blocked. Fix: Add authenticated IDs and contextual buys to cover the gap.", "Problem: A clean room gives results nobody uses. Fix: Define the decision before running the query.", "Problem: Different partners use different IDs. Fix: Pick a small set and map them through an ID resolution partner.", "Problem: A vendor promises full coverage. Fix: Ask for match-rate evidence and test on your own data."] },
        { h: "Common misconceptions", style: "myth", list: ["Cookies are gone. They are blocked by default in some browsers, but Chrome still lets users choose, so cookies remain a partial signal.", "Hashing an email makes it anonymous. Hashed data can still be matched to a person, so it is still personal data.", "A clean room means no privacy risk. It reduces exposure, but you still need a lawful basis and good governance.", "One universal ID will replace everything. The market is a mix of IDs, contextual and first-party data."] }
      ],
      jargon: [{ t: "UID2", d: "An open-source identity framework based on hashed and salted email or phone data." }, { t: "Clean room", d: "A controlled space where parties analyse combined data without sharing raw records." }, { t: "CHIPS", d: "Partitioned cookies, kept by Chrome after the Privacy Sandbox update." }, { t: "FedCM", d: "A browser feature for federated login without third-party cookies." }, { t: "Addressable", d: "A user you can reach with a usable identifier and permission." }],
      example: "An advertiser uploads 100,000 customer emails to a clean room and 62,000 match a publisher's logged-in users, a 62% match rate. The room reports that 12,000 of the advertiser's 50,000 buyers appear in the publisher's audience, so overlap is 24%. The advertiser uses it to decide whether the publisher is worth a direct deal.",
      tip: "Before buying any identity product, ask for its match rate on a sample of your own customers. Marketing claims about national coverage rarely match your audience.",
      mistake: "Treating hashed emails as non-personal data and sharing them freely. They remain linkable to individuals and fall under privacy law.",
      check: [
        { q: "What did Google announce for Chrome's third-party cookies in October 2025?", o: ["It would remove them for everyone immediately", "It would keep giving users a choice", "It would ban all cookies", "Nothing at all"], a: 1, why: "Chrome keeps its current approach of giving users third-party cookie choice." },
        { q: "UID2 is created from…", o: ["Hashed and salted email or phone data", "A random number only", "Device colour", "Page content"], a: 0, why: "UID2 starts from email or phone data that is hashed and salted." },
        { q: "A clean room mainly lets two parties…", o: ["Share raw customer lists freely", "Analyse combined data under controls without exchanging raw records", "Skip consent", "Buy cookies"], a: 1, why: "It allows rule-based analysis without exposing raw records." }
      ]
    },

    {
      id: "e3-3", title: "Consent & Compliance in Practice", emoji: "⚖️", img: "audience_layers.png", time: 20,
      intro: "Privacy rules decide what data you may collect, which tags may fire and what you may send to ad platforms. An ad ops expert is not a lawyer, but needs enough to run campaigns safely and to ask the right questions of legal and privacy teams.",
      analogy: "Consent is a visitor's key to the door. Without it, certain rooms stay locked. Your job is to make sure every tag knows which rooms it may enter, and that the door log is kept.",
      takeaways: ["Google consent mode has four consent types: ad_storage, analytics_storage, ad_user_data and ad_personalization.", "In basic consent mode Google tags stay blocked until the user acts. In advanced mode they load with consent denied and send cookieless pings.", "TCF 2.3 has been mandatory since 28 February 2026 and makes the disclosed-vendors segment required in every consent string.", "India's DPDP Rules were notified on 13 November 2025 and apply in phases over 18 months."],
      sections: [
        { h: "Google consent signals", style: "tiles", list: ["ad_storage: allows advertising cookies or device identifiers.", "analytics_storage: allows analytics cookies or identifiers, such as for measuring visits.", "ad_user_data: consent to send user data to Google for advertising.", "ad_personalization: consent to use data for personalised advertising.", "Basic mode: Google tags are blocked until the user acts, and nothing is sent if they decline.", "Advanced mode: tags load with consent denied and send cookieless measurement, which Google can use for conversion modelling."] },
        { h: "Frameworks and laws to recognise", style: "tiles", list: ["TCF (IAB Europe): a standard format for passing consent choices through the ad chain. Version 2.3 became mandatory on 28 February 2026.", "Disclosed vendors segment: TCF 2.3 makes this part of the consent string mandatory, so it is clear which vendors were shown to the user.", "GPP (Global Privacy Platform): a container for signals from several regional laws.", "GDPR and ePrivacy: European rules that require a lawful basis, and consent for most advertising cookies.", "India DPDP Act and Rules: notice, consent, consent managers and a Data Protection Board. The Rules were notified on 13 November 2025.", "Platform policies: ad platforms add their own consent requirements for the data you send."] },
        { h: "India DPDP timeline", style: "swipe", list: ["13 November 2025: the DPDP Rules were notified.", "Immediately: the provisions creating the Data Protection Board took effect.", "About 12 months later (around November 2026): the rules on registering and running consent managers apply.", "About 18 months later (around May 2027): the remaining obligations apply.", "Check with your privacy or legal team for the exact current obligations, because details can change."] },
        { h: "Consent numbers", style: "formula", list: ["Consent rate % = users who accept ÷ users shown the banner × 100", "Modelled estimate (very simple) = observed conversions ÷ consented share", "Consent gap % = (all visits − consented visits) ÷ all visits × 100", "Tag block rate % = events blocked by consent ÷ total events × 100", "Opt-out rate % = users who reject ÷ users shown the banner × 100"] },
        { h: "Consent audit checklist", style: "check", list: ["The banner offers a clear choice, with reject as easy as accept.", "No marketing or analytics tag fires before the choice is made, where the law requires consent.", "Consent state is passed to every tag, including server-side tags.", "The consent string reaches the ad chain correctly.", "Consent records are stored with time and version.", "Withdrawal is as easy as giving consent.", "Privacy notice lists the vendors and purposes accurately."] },
        { h: "Compliance problems", style: "pf", list: ["Problem: Tags fire before consent. Fix: Set the default consent state to denied and use the consent platform to update it.", "Problem: Conversions fall after a banner change. Fix: Compare consent rates and use consent-aware modelling, and do not remove the banner.", "Problem: The consent string is not passed to partners. Fix: Test the string in the ad request and check the CMP integration.", "Problem: Nobody owns privacy. Fix: Name one owner and a quarterly review with legal.", "Problem: Data goes to a vendor that is not disclosed. Fix: Remove it or add it to the notice and consent choices."] },
        { h: "Common misconceptions", style: "myth", list: ["Compliance is a legal problem only. Tags, data flows and campaign settings are all ad ops decisions with legal effect.", "Consent mode is the same as a consent banner. It adjusts how tags behave based on the choice, and you still need a compliant banner.", "Modelled conversions are real conversions. They are statistical estimates for people who did not consent.", "Only large companies are affected. The rules depend on whose data you process, not on your size."] }
      ],
      jargon: [{ t: "CMP", d: "Consent management platform: the tool that shows the banner and records choices." }, { t: "TCF", d: "The Transparency and Consent Framework from IAB Europe." }, { t: "Consent string", d: "A coded record of a user's choices passed along the ad chain." }, { t: "Consent manager", d: "Under India's rules, a registered entity that helps people give, manage and withdraw consent." }, { t: "Lawful basis", d: "The legal ground for processing personal data, such as consent." }],
      example: "A site shows its banner to 100,000 visitors and 70% grant analytics_storage. Analytics records 1,400 purchases. A very rough estimate of all purchases is 1,400 ÷ 0.70 = 2,000, though real modelling is far more careful. The team compares this with its order system, finds 2,150 real orders and uses the gap to tune its consent mode setup.",
      tip: "Keep a one-page data-flow map: which tags and vendors receive which data, under which consent. When legal asks a question, you answer in minutes.",
      mistake: "Hiding the reject button or making it harder to find. It can break the law, and regulators look at exactly this.",
      check: [
        { q: "In advanced consent mode, before the user chooses…", o: ["Google tags are blocked completely", "Tags load with consent denied and send cookieless pings", "Cookies are always set", "Nothing is measured"], a: 1, why: "Advanced mode loads tags with consent denied and allows cookieless measurement." },
        { q: "TCF 2.3 made which segment mandatory?", o: ["Disclosed vendors", "Creative IDs", "Bid shading", "Viewability"], a: 0, why: "The disclosed vendors segment is mandatory in TCF 2.3 consent strings." },
        { q: "India's DPDP Rules were notified on…", o: ["13 November 2025", "1 January 2020", "28 February 2026", "17 October 2025"], a: 0, why: "They were notified on 13 November 2025, with phased implementation." }
      ]
    }
  ];

  e4.lessons = [
    {
      id: "e4-1", title: "Advanced SQL & BI for Ad Ops", emoji: "🗃️", img: "reporting.png", time: 22,
      intro: "Spreadsheets break when data gets large. SQL lets you ask a database questions on millions of rows, and a BI tool turns the answers into dashboards others can use. This is the most useful technical skill for moving from running campaigns to analysing them.",
      analogy: "A spreadsheet is a notebook you read page by page. SQL is a librarian who understands precise questions, such as 'bring me every campaign whose cost per conversion rose for three weeks in a row', and returns the answer in seconds.",
      takeaways: ["Most ad analysis uses SELECT, WHERE, GROUP BY, JOIN and window functions.", "Divide safely, because zero conversions or zero clicks will otherwise break a query.", "A GA4 BigQuery export writes one events_YYYYMMDD table per day, plus an intraday table for streaming, and a standard property's daily export is limited to 1 million events.", "A dashboard should answer a question, and the query behind each chart should be documented."],
      sections: [
        { h: "The query toolkit", style: "tiles", list: ["SELECT and FROM: choose the columns and the table.", "WHERE: keep only the rows you need, such as a date range or one advertiser.", "GROUP BY: collapse rows into totals, for example spend and conversions per campaign.", "JOIN: combine tables, such as delivery data with a campaign names table.", "Window functions: calculate across related rows, such as a seven-day moving average.", "CTEs (WITH): break a long query into named steps that are easy to read."] },
        { h: "A query to read", style: "notebook", p: "SELECT campaign, SUM(spend) AS spend, SUM(conversions) AS conv, SAFE_DIVIDE(SUM(spend), SUM(conversions)) AS cpa FROM ads.daily WHERE date BETWEEN '2026-11-01' AND '2026-11-30' GROUP BY campaign ORDER BY cpa. This returns one row per campaign with its total spend, total conversions and cost per acquisition for November. SAFE_DIVIDE returns an empty value instead of an error when conversions are zero." },
        { h: "Analysis formulas", style: "formula", list: ["CPA = SUM(spend) ÷ SUM(conversions)", "Moving average = average of the last N days, calculated with a window function", "Week-over-week % = (this week − last week) ÷ last week × 100", "Share of total % = SUM(part) ÷ SUM(total) × 100", "Conversion rate = SUM(conversions) ÷ SUM(clicks) × 100"] },
        { h: "SQL habits checklist", style: "check", list: ["Filter on dates first, to keep queries cheap and quick.", "Name columns clearly with AS.", "Use SAFE_DIVIDE or NULLIF to avoid dividing by zero.", "Check row counts after every JOIN to catch duplicated rows.", "Aggregate sums of numbers, then divide, instead of averaging averages.", "Save and comment queries that others will reuse.", "Compare one result with a number from the source system."] },
        { h: "Query mistakes", style: "pf", list: ["Problem: Totals are too high after a JOIN. Fix: The join duplicated rows, so check the key and the grain of each table.", "Problem: CPA is wrong. Fix: Sum spend and conversions first, then divide, rather than averaging each row's CPA.", "Problem: A query scans huge tables and costs money. Fix: Filter on the date partition and select only the columns you need.", "Problem: Numbers differ from the platform's UI. Fix: Check time zone, attribution window and filters before blaming the data.", "Problem: Today's data looks wrong. Fix: Remember that the daily GA4 export arrives after the day closes, and streaming data is best effort."] },
        { h: "Common misconceptions", style: "myth", list: ["SQL is only for engineers. Ad analysts use it daily to answer questions that spreadsheets cannot handle.", "A dashboard is the analysis. It shows what happened, and someone must explain why.", "Averaging daily CPAs gives the campaign CPA. Days with more spend should count for more, so total first and then divide.", "A query result is always right. Joins, filters and time zones create silent errors, so always sanity check."] }
      ],
      jargon: [{ t: "Grain", d: "What one row of a table represents, such as one campaign per day." }, { t: "CTE", d: "A named temporary result in a query, written with WITH." }, { t: "Window function", d: "A calculation across related rows without collapsing them." }, { t: "Partition", d: "A way of splitting a table, usually by date, so queries read less data." }, { t: "BI tool", d: "Software that turns query results into dashboards." }],
      example: "An analyst queries November delivery. Campaign A has ₹60,000 spend and 120 conversions, so CPA is ₹500. Campaign B has ₹45,000 and 60 conversions, so CPA is ₹750. Campaign C has ₹30,000 and no conversions, so SAFE_DIVIDE returns an empty value instead of failing. The analyst flags C for review.",
      tip: "Write the question in plain words above every query. When you return in a month, you will know what the numbers were meant to answer.",
      mistake: "Averaging the daily CPA column to get a campaign CPA. Always total the spend and the conversions first, then divide.",
      check: [
        { q: "Which approach gives a campaign's CPA?", o: ["Average of daily CPAs", "Total spend ÷ total conversions", "Highest daily CPA", "Spend × conversions"], a: 1, why: "Total first, then divide, so each day counts in proportion to its volume." },
        { q: "SAFE_DIVIDE is useful because…", o: ["It avoids an error when dividing by zero", "It makes queries faster", "It joins tables", "It sorts rows"], a: 0, why: "It returns an empty value instead of failing on a zero denominator." },
        { q: "A JOIN makes totals too high. The likely cause is…", o: ["Duplicated rows from a mismatched key or grain", "A missing semicolon", "Too few columns", "A slow network"], a: 0, why: "A join on a non-unique key repeats rows, inflating sums." }
      ]
    },

    {
      id: "e4-2", title: "Automating Ad Ops with Scripts", emoji: "⚙️", img: "optimisation_loop.png", time: 22,
      intro: "Many ad ops tasks repeat: pull a report, check pacing, email a summary. Anything you do the same way twice a week is a candidate for a script. Google Apps Script is a friendly start because it lives inside Sheets and Gmail and needs no server.",
      analogy: "A script is a very patient junior who never forgets. You write the checklist once, and it runs it every morning at the same time, long before you open your laptop.",
      takeaways: ["Automate tasks that are frequent, rule-based and easy to check.", "Apps Script has quotas: scripts run for up to 6 minutes per execution, and URL Fetch is limited to 20,000 calls a day for consumer accounts and 100,000 for Workspace.", "Daily trigger time is also limited, at 90 minutes a day for consumer accounts and 6 hours for Workspace.", "Always log what the script did, and send alerts that tell a person what to do."],
      sections: [
        { h: "What to automate first", style: "tiles", list: ["Pacing checks: compare delivered with expected impressions and alert when a campaign is behind.", "Daily summaries: pull yesterday's numbers into a sheet and email a short summary.", "Naming checks: flag campaign names that break the naming convention.", "Tag and link checks: test that landing pages return a good response.", "Report assembly: combine several exports into one tidy report.", "Housekeeping: archive finished campaigns and clean old data."] },
        { h: "Script building blocks", style: "swipe", list: ["Read data: get rows from a sheet or a file into variables.", "Process: loop through rows and apply your rules.", "Call services: fetch data from an API with UrlFetch, or send an email with the mail service.", "Write results: put the output back into a sheet so people can see it.", "Trigger: run on a schedule, such as every morning at 7.", "Log and handle errors: record each run and send a message if something fails."] },
        { h: "Automation numbers", style: "formula", list: ["Expected delivery to date = goal × days elapsed ÷ flight days", "Pacing % = delivered ÷ expected delivery to date × 100", "Alert threshold = the pacing percentage below which a person is notified", "Time saved per month = minutes per run × runs per month", "Runs per day limit = daily quota ÷ calls per run"] },
        { h: "Script safety checklist", style: "check", list: ["The script has one clear job and a short description.", "It writes to a test copy first, never to the live sheet.", "It logs every run with a time and a result.", "Errors send an alert to a named person.", "Credentials are kept in protected settings, never typed into the code.", "It stays within the platform's quotas with room to spare.", "A person checks its output regularly."] },
        { h: "Automation problems", style: "pf", list: ["Problem: The script times out. Fix: Process data in batches, because a single run is limited to 6 minutes.", "Problem: Alerts arrive every day and are ignored. Fix: Raise the threshold or group alerts so each one needs action.", "Problem: The script breaks after a column is moved. Fix: Read columns by header name and validate the sheet's layout.", "Problem: A quota error appears. Fix: Reduce calls, cache results or move heavy work to a proper server.", "Problem: Only the author understands the script. Fix: Add comments and a README with an owner."] },
        { h: "Common misconceptions", style: "myth", list: ["Automation replaces judgement. It handles the routine checks, so people can spend time on decisions.", "You must be a developer to write a useful script. A short script that reads a sheet and sends an email delivers real value.", "More automation is always better. Fragile scripts that nobody maintains create new work.", "Quotas do not matter for small jobs. Daily call and trigger limits can stop a script that works fine in testing."] }
      ],
      jargon: [{ t: "Apps Script", d: "Google's scripting platform for Sheets, Gmail and other Workspace tools." }, { t: "Trigger", d: "A rule that runs a script on a schedule or an event." }, { t: "UrlFetch", d: "The Apps Script service for calling web addresses and APIs." }, { t: "Quota", d: "A limit on how much a script may do in a day or a run." }, { t: "Idempotent", d: "Safe to run twice, because it gives the same result the second time." }],
      example: "A pacing sheet lists campaigns with goal, flight days, days elapsed and delivered impressions. A script computes pacing % for each row and emails the team if any campaign is under 85%. On day 10 of a 30-day, 1,200,000 impression flight, delivery is 340,000 against 400,000 expected, which is exactly 85%, so no alert. On day 11, delivery is 360,000 against 440,000, which is 81.8%, so the script sends an alert.",
      tip: "Start with a script that only reads and reports. Add automatic changes later, once you trust the checks.",
      mistake: "Letting a script change live campaigns without any logging or limits. One wrong rule can pause or overspend everything overnight.",
      check: [
        { q: "How long may one Apps Script execution run?", o: ["6 minutes", "6 seconds", "6 hours", "No limit"], a: 0, why: "The documented limit is 6 minutes per execution." },
        { q: "Delivered 360,000, expected 440,000. What is pacing?", o: ["About 81.8%", "About 122%", "About 50%", "About 99%"], a: 0, why: "360,000 ÷ 440,000 = 0.818." },
        { q: "A good first automation is usually…", o: ["A read-only check that reports problems", "A script that edits every live campaign", "A script with no logs", "A script that stores passwords in code"], a: 0, why: "Read-only checks are safe and build trust before you automate changes." }
      ]
    },

    {
      id: "e4-3", title: "Working with Ad Platform APIs", emoji: "🔌", img: "openrtb_flow.png", time: 22,
      intro: "Every major ad platform exposes an API: a way for programs to read data and make changes. Knowing how APIs behave lets you pull reports automatically, build your own dashboards and avoid manual exports.",
      analogy: "An API is a restaurant's order window. You do not walk into the kitchen. You hand over a precise order, show proof that you are allowed to order, and receive exactly what you asked for, in a fixed format.",
      takeaways: ["An API request needs a clear address, the right method, authentication and often parameters such as dates and fields.", "Large results come in pages, and your code must keep asking until no pages remain.", "Platforms limit how fast you can call, so build retries with growing waits.", "APIs change, so read each platform's current documentation and plan for versions."],
      sections: [
        { h: "Anatomy of an API call", style: "tiles", list: ["Endpoint: the web address that identifies what you want, such as a report or a campaign list.", "Method: GET reads data, POST creates or requests a report, PUT or PATCH changes something, DELETE removes it.", "Authentication: proof of who you are, commonly OAuth tokens or keys that must be kept secret.", "Parameters: filters such as date range, fields and page size.", "Response: usually JSON, with a status code that says whether the call worked.", "Errors and limits: codes that tell you to slow down, fix a field or check permissions."] },
        { h: "Habits of a good integration", style: "swipe", list: ["Paginate: keep requesting pages until the platform says there are no more.", "Back off: when told to slow down, wait and retry with growing delays.", "Be idempotent: design the job so running it twice does not duplicate data.", "Store raw responses: save the original data before transforming it, so you can re-run without calling again.", "Watch versions: platforms retire old API versions on a schedule, so track notices.", "Respect permissions: request only the access the job needs."] },
        { h: "API planning numbers", style: "formula", list: ["Requests needed = total rows ÷ page size, rounded up", "Time needed = requests ÷ allowed requests per second", "Retry wait (simple doubling) = base wait × 2 ^ attempt number", "Data freshness = time of the data pull − time of the latest event in it", "Error rate % = failed calls ÷ total calls × 100"] },
        { h: "Integration checklist", style: "check", list: ["Credentials are stored securely and rotated.", "The job asks only for the fields and dates it needs.", "Pagination is handled until the last page.", "Rate limit and error responses are handled with retries.", "Results are validated against the platform's own UI for a sample day.", "Each run is logged, and failures alert someone.", "The API version in use is recorded and monitored."] },
        { h: "Integration problems", style: "pf", list: ["Problem: The report is missing rows. Fix: Pagination was not finished, so keep requesting pages until none remain.", "Problem: Calls fail with a rate-limit error. Fix: Slow down and retry with growing waits, and check the platform's current limits.", "Problem: The token stops working. Fix: Refresh or re-authorise it, and automate the renewal.", "Problem: Totals differ from the platform's screen. Fix: Match the time zone, the date range, the attribution settings and the metrics definitions.", "Problem: A job breaks after a platform update. Fix: Track version notices and test against new versions early."] },
        { h: "Common misconceptions", style: "myth", list: ["An API call always returns everything. Results are paged and filtered, and you must ask for the rest.", "If it works once, it will keep working. Tokens expire, versions retire and limits change.", "APIs make data perfectly consistent across platforms. Each platform still uses its own definitions.", "Sharing an API key is harmless. Keys grant access to accounts and spending, so keep them secret."] }
      ],
      jargon: [{ t: "REST", d: "A common style of web API built around addresses and standard methods." }, { t: "JSON", d: "A text format for structured data used by most APIs." }, { t: "OAuth", d: "A standard way to grant an application limited access without sharing a password." }, { t: "Pagination", d: "Returning large results in pages." }, { t: "Rate limit", d: "A cap on how many calls you may make in a period." }],
      example: "A reporting job needs 25,000 rows and each page holds 1,000. It needs 25 requests. If a call fails with a rate-limit response, the job waits 1 second, then 2, then 4, and retries. After 25 successful pages it stores the raw data, then writes totals to a table that the team's dashboard reads.",
      tip: "Always save the raw response before you clean it. When a number looks odd, you can check the original data without calling the platform again.",
      mistake: "Pulling yesterday's data at midnight and assuming it is final. Many platforms revise recent days, so re-pull the last few days each run.",
      check: [
        { q: "25,000 rows with a page size of 1,000 need…", o: ["25 requests", "1,000 requests", "2.5 requests", "1 request"], a: 0, why: "25,000 ÷ 1,000 = 25 pages." },
        { q: "A rate-limit response should lead to…", o: ["Retrying immediately forever", "Waiting and retrying with growing delays", "Deleting the job", "Sharing the key"], a: 1, why: "Backing off lets the limit reset and avoids being blocked." },
        { q: "Why store the raw response?", o: ["To re-run and check without calling again", "To slow the job down", "To avoid logging", "To hide errors"], a: 0, why: "Raw data lets you reprocess and verify without more calls." }
      ]
    },

    {
      id: "e4-4", title: "Anomaly Detection & QA Automation", emoji: "🚨", img: "delivery_logic.png", time: 22,
      intro: "The most expensive problems in ad ops are the ones nobody notices for days: a tag that stopped firing, a budget that ran out at noon, a creative that fails on one browser. Automated checks catch these early. The skill is in tuning them so they alert on real problems and not on noise.",
      analogy: "A smoke alarm that never rings is useless, and one that rings when you make toast gets ignored. Anomaly detection is about setting the sensitivity so the alarm rings for fires.",
      takeaways: ["A z-score measures how many standard deviations a value is from its recent average.", "A common alert rule flags values beyond three standard deviations, but you should tune it to your data.", "Compare like with like: the same weekday, the same hour and similar volume.", "Every alert should say what changed, how big it is and what to check first."],
      sections: [
        { h: "What to monitor", style: "tiles", list: ["Delivery: impressions against pacing, by campaign and by hour.", "Spend: budget used against plan, to catch overspend or stalls.", "Quality metrics: CTR, viewability and completion rate against their normal range.", "Tracking: conversion counts and tag firing, where a drop to zero is a red flag.", "Errors: creative load failures, VAST errors and rejected bids.", "Data pipelines: missing days, late files and unusual row counts."] },
        { h: "Detection methods", style: "swipe", list: ["Fixed thresholds: simple rules such as pacing below 85%. Easy to explain, but they ignore normal variation.", "Z-score: compares today with the recent mean and standard deviation. Good for stable metrics.", "Moving median and spread: robust to the occasional odd day.", "Same-weekday comparison: handles weekly patterns by comparing Mondays with Mondays.", "Forecast bands: compare to a seasonal forecast with an upper and lower limit.", "Zero-volume checks: alert whenever something that normally has volume has none."] },
        { h: "Detection numbers", style: "formula", list: ["Z-score = (today − mean) ÷ standard deviation", "Lower alert limit = mean − k × standard deviation", "Upper alert limit = mean + k × standard deviation", "Alert precision % = alerts that were real problems ÷ alerts sent × 100", "Detection delay = time alert sent − time problem started"] },
        { h: "Alert design checklist", style: "check", list: ["Each alert has an owner and a clear first action.", "The message states the metric, the value, the normal range and the size of the deviation.", "Thresholds are reviewed against past incidents.", "Low-volume campaigns use wider limits or a minimum volume.", "Alerts are grouped so one outage sends one message.", "A quiet hours or holiday rule avoids false alarms.", "Precision is reviewed monthly and rules are tuned."] },
        { h: "Alerting problems", style: "pf", list: ["Problem: Too many false alarms. Fix: Widen the threshold, use same-weekday baselines and set a minimum volume.", "Problem: A real outage was missed. Fix: Add zero-volume and freshness checks, since a flat zero has no variation to flag.", "Problem: Weekend dips trigger alerts every Saturday. Fix: Compare with the same weekday, not the previous day.", "Problem: Nobody acts on alerts. Fix: Name an owner and put the first diagnostic step in the message.", "Problem: Alerts arrive hours late. Fix: Check how often data refreshes and run checks as soon as new data lands."] },
        { h: "Common misconceptions", style: "myth", list: ["An anomaly is always a problem. It can be a good surprise, such as a viral post, and still needs a look.", "Three standard deviations is a law. It is a common starting point, and the right level depends on your data and tolerance.", "Machine learning is needed for monitoring. Simple rules and z-scores catch most issues and are easier to trust.", "More alerts means better coverage. Too many alerts teach people to ignore all of them."] }
      ],
      jargon: [{ t: "Z-score", d: "How many standard deviations a value is from the mean." }, { t: "Standard deviation", d: "A measure of how spread out values usually are." }, { t: "Baseline", d: "The normal level used for comparison." }, { t: "False positive", d: "An alert that fires when nothing is wrong." }, { t: "Freshness check", d: "A test that data has arrived on time." }],
      example: "A campaign's daily CTR over 14 days averages about 0.206% with a standard deviation of about 0.014. Today it is 0.14%. The z-score is (0.14 − 0.206) ÷ 0.014 ≈ −4.7, far beyond −3. The alert tells the owner that CTR is 4.7 deviations below normal, and the first check shows a broken click URL on one creative.",
      tip: "Test a new alert rule on last quarter's data first. Count how many alerts it would have sent and how many were real incidents.",
      mistake: "Setting one threshold for every campaign. Large and small campaigns vary differently, so a rule that suits one floods or misses the other.",
      check: [
        { q: "The z-score formula is…", o: ["(today − mean) ÷ standard deviation", "today × mean", "mean ÷ today", "today − 3"], a: 0, why: "It measures distance from the mean in units of standard deviation." },
        { q: "Why compare Mondays with Mondays?", o: ["To remove weekly patterns from the comparison", "To save storage", "To change the time zone", "To raise CTR"], a: 0, why: "Many metrics follow weekly cycles, so like-for-like comparisons cut false alarms." },
        { q: "Why add a zero-volume check?", o: ["A flat zero has no variation, so spread-based rules may not flag it", "It is faster", "It reduces cost", "It improves CTR"], a: 0, why: "A metric stuck at zero is a clear failure that statistical rules can miss." }
      ]
    }
  ];

  /* ---------- Expert labs ---------- */
  e1.lessons.push(
    {
      id: "lab19", lab: true, title: "Lab 19: Judge a Floor Test", emoji: "🧮", img: "floor_tradeoff.png", time: 30,
      intro: "You tested a higher floor on half of a site's traffic. Work out whether it paid off, including the fallback revenue.",
      scenario: ["Control (old floor): 500,000 requests, fill rate 90%, eCPM ₹40.", "Test (new floor): 500,000 requests, fill rate 75%, eCPM ₹58.", "Impressions lost by the test group are sold through fallback demand at an eCPM of ₹12."],
      sections: [], jargon: [], check: [],
      steps: [
        { type: "num", q: "Control revenue (₹)?", a: 18000, tol: 0, why: "500,000 × 0.90 ÷ 1,000 × 40 = ₹18,000." },
        { type: "num", q: "Test revenue before fallback (₹)?", a: 21750, tol: 0, why: "500,000 × 0.75 ÷ 1,000 × 58 = ₹21,750." },
        { type: "num", q: "Uplift before fallback, in % (1 decimal)?", a: 20.8, tol: 0.05, why: "(21,750 − 18,000) ÷ 18,000 = 20.8%." },
        { type: "num", q: "How many impressions did the test group lose compared with the control fill rate?", a: 75000, tol: 0, why: "500,000 × (0.90 − 0.75) = 75,000." },
        { type: "num", q: "Fallback revenue from those impressions (₹)?", a: 900, tol: 0, why: "75,000 ÷ 1,000 × 12 = ₹900." },
        { type: "num", q: "Total uplift including fallback, in % (1 decimal)?", a: 25.8, tol: 0.05, why: "(21,750 + 900 − 18,000) ÷ 18,000 = 25.8%." },
        { type: "mcq", q: "What is the best measure to judge a floor change?", o: ["eCPM only", "Revenue per 1,000 requests after fallback", "Fill rate only", "Bid count"], a: 1, why: "It captures both price and volume, including what the lost impressions earn elsewhere." },
        { type: "open", q: "Write a two-line recommendation for the head of revenue.", model: "The higher floor lifted revenue by about 26% after fallback on half the traffic, even though fill fell from 90% to 75%. I recommend extending it to 50% of traffic for two more weeks, checking guaranteed and deal demand for side effects, then rolling out fully with a monthly review." }
      ]
    },
    {
      id: "lab20", lab: true, title: "Lab 20: Prune a Header Bidding Stack", emoji: "⚡", img: "header_bidding.png", time: 30,
      intro: "One bidder looks slow. Decide whether to keep it, using timeout and incremental revenue data.",
      scenario: ["Bidder X was asked for bids 100,000 times this month; 35,000 requests timed out.", "Monthly header bidding revenue with Bidder X: ₹1,20,000. Without it (a one-week test scaled to a month): ₹1,17,000.", "The page's auction timeout is 1,200 ms. Prebid Server uses its default timeout share."],
      sections: [], jargon: [], check: [],
      steps: [
        { type: "num", q: "Bidder X's timeout rate in %?", a: 35, tol: 0.05, why: "35,000 ÷ 100,000 = 35%." },
        { type: "num", q: "Incremental revenue of Bidder X (₹ per month)?", a: 3000, tol: 0, why: "1,20,000 − 1,17,000 = ₹3,000." },
        { type: "num", q: "Its share of total revenue in % (1 decimal)?", a: 2.5, tol: 0.05, why: "3,000 ÷ 1,20,000 = 2.5%." },
        { type: "num", q: "What is the default Prebid Server timeout in ms (75% of the page timeout)?", a: 900, tol: 0, why: "1,200 × 0.75 = 900 ms." },
        { type: "mcq", q: "What is the best next step?", o: ["Keep it, because any revenue is good", "Test removing it, and measure revenue per 1,000 page views and page speed", "Double its timeout", "Ignore the timeout rate"], a: 1, why: "A bidder with a 35% timeout rate and 2.5% incremental revenue is a candidate for removal, and a test confirms the effect." },
        { type: "open", q: "Explain in two sentences to a sales colleague why the bidder may be removed.", model: "Bidder X times out on 35% of requests and adds only about 2.5% of header bidding revenue, while waiting for it slows ads for every visitor. We will test without it, and keep it off if revenue per 1,000 page views holds and pages load faster." }
      ]
    }
  );

  e2.lessons.push(
    {
      id: "lab21", lab: true, title: "Lab 21: Is the Curated Deal Worth It?", emoji: "🧭", img: "supply_path.png", time: 30,
      intro: "Compare a direct deal with a curated package, and learn why comparing on media cost alone misleads.",
      scenario: ["Total spend on each path: ₹2,00,000.", "Direct path: SSP fee 10%. Curated path: curator fee 20%, then SSP fee 10% of what is left.", "Test results at equal total spend: direct 300 conversions, curated 345 conversions."],
      sections: [], jargon: [], check: [],
      steps: [
        { type: "num", q: "Direct working media (₹)?", a: 180000, tol: 0, why: "2,00,000 × 0.90 = ₹1,80,000." },
        { type: "num", q: "Curated working media (₹)?", a: 144000, tol: 0, why: "2,00,000 × 0.80 × 0.90 = ₹1,44,000." },
        { type: "num", q: "Break-even uplift in % per working rupee for the curated path (1 decimal)?", a: 25, tol: 0.05, why: "(1,80,000 ÷ 1,44,000 − 1) × 100 = 25%." },
        { type: "num", q: "Direct CPA on total cost (₹, 2 decimals)?", a: 666.67, tol: 0.05, why: "2,00,000 ÷ 300 = ₹666.67." },
        { type: "num", q: "Curated CPA on total cost (₹, 2 decimals)?", a: 579.71, tol: 0.05, why: "2,00,000 ÷ 345 = ₹579.71." },
        { type: "num", q: "Direct CPA on media cost only (₹)?", a: 600, tol: 0.05, why: "1,80,000 ÷ 300 = ₹600." },
        { type: "num", q: "Curated CPA on media cost only (₹, 2 decimals)?", a: 417.39, tol: 0.05, why: "1,44,000 ÷ 345 = ₹417.39." },
        { type: "mcq", q: "Which comparison is correct for the buying decision?", o: ["Media cost only, because it is shown in the DSP", "Total cost including all fees", "Number of deal IDs", "Creative size"], a: 1, why: "Total cost includes the fees you actually pay. Media cost alone makes the curated path look far cheaper than it is." },
        { type: "open", q: "Write a short recommendation using the total-cost comparison.", model: "On total cost the curated package delivers a CPA of about ₹580 against ₹667 direct, roughly 13% cheaper, after paying all fees. Media-only reporting would suggest a 30% gap, which is misleading. I recommend moving a moderate share of budget to the curated deal and re-testing next quarter." }
      ]
    },
    {
      id: "lab22", lab: true, title: "Lab 22: Size an Incrementality Test", emoji: "🧪", img: "incrementality.png", time: 30,
      intro: "Before launching a geo or holdout test, work out whether you have enough data to read the result.",
      scenario: ["Baseline conversion rate: 4%. You want to detect a rise to 4.5%.", "About 3,000 eligible users arrive per group per day.", "Rough rule for 80% power at 5% significance: users per group = 16 × p × (1 − p) ÷ Δ², where Δ is the absolute difference."],
      sections: [], jargon: [], check: [],
      steps: [
        { type: "num", q: "Δ, the absolute difference (as a decimal, 3 places)?", a: 0.005, tol: 0.0005, why: "0.045 − 0.040 = 0.005." },
        { type: "num", q: "Users needed per group (nearest whole number)?", a: 24576, tol: 5, why: "16 × 0.04 × 0.96 ÷ 0.000025 = 0.6144 ÷ 0.000025 = 24,576." },
        { type: "num", q: "How many days of traffic is that (1 decimal)?", a: 8.2, tol: 0.05, why: "24,576 ÷ 3,000 ≈ 8.2 days." },
        { type: "mcq", q: "How long should you schedule the test?", o: ["8 days exactly", "Two full weeks, so weekdays and weekends are both covered", "One day", "Until the result looks good"], a: 1, why: "Round up to whole weekly cycles and fix the duration in advance." },
        { type: "mcq", q: "If you only wanted to detect a smaller rise, to 4.1%, the sample would be…", o: ["Much larger", "Smaller", "The same", "Zero"], a: 0, why: "Δ becomes 0.001, and users per group scale with 1 ÷ Δ², so the sample grows about 25 times." },
        { type: "open", q: "Write a one-line decision rule you would pre-register for this test.", model: "If the conversion rate in the treatment group is higher than control with a lift of at least 0.5 percentage points after two full weeks, we will scale the campaign. Otherwise we will keep spend flat and review the creative." }
      ]
    }
  );

  e3.lessons.push({
    id: "lab23", lab: true, title: "Lab 23: Deduplicate Browser and Server Events", emoji: "🛰️", img: "tag_management.png", time: 30,
    intro: "A shop sends purchases from the browser pixel and a server API. Find the true coverage and the cost of getting it wrong.",
    scenario: ["Orders in the shop's own system: 1,250.", "Browser pixel recorded 1,000 purchases. Server API recorded 900. 700 purchases were recorded by both.", "Revenue per order: ₹1,500. Ad spend: ₹3,00,000."],
    sections: [], jargon: [], check: [],
    steps: [
      { type: "num", q: "Unique purchases after deduplication?", a: 1200, tol: 0, why: "1,000 + 900 − 700 = 1,200." },
      { type: "num", q: "Coverage in % of real orders (1 decimal)?", a: 96, tol: 0.05, why: "1,200 ÷ 1,250 = 96%." },
      { type: "num", q: "Purchases the platform would count without deduplication?", a: 1900, tol: 0, why: "1,000 + 900 = 1,900." },
      { type: "num", q: "ROAS if the platform counted 1,900 purchases (2 decimals)?", a: 9.5, tol: 0.05, why: "1,900 × 1,500 ÷ 3,00,000 = 9.5." },
      { type: "num", q: "ROAS using real unique purchases of 1,200 (2 decimals)?", a: 6, tol: 0.05, why: "1,200 × 1,500 ÷ 3,00,000 = 6." },
      { type: "mcq", q: "What fields let Meta match a browser event with a server event?", o: ["Matching event_id and event_name", "Campaign name", "File size", "Ad format"], a: 0, why: "Send the same event ID and event name from both sides, within 48 hours." },
      { type: "open", q: "Explain to the marketing manager why the reported ROAS dropped from 9.5 to 6 after fixing deduplication.", model: "The earlier 9.5 counted 700 purchases twice because the same orders arrived from both the browser and the server. After deduplication we count 1,200 unique purchases, which gives a true ROAS of 6. Nothing got worse, the old number was inflated, and optimisation will now learn from correct data." }
    ]
  });

  e4.lessons.push({
    id: "lab24", lab: true, title: "Lab 24: Build an Anomaly Alert", emoji: "🚨", img: "delivery_logic.png", time: 30,
    intro: "Decide whether today's CTR deserves an alert, and what the alert should say.",
    scenario: ["The last 14 days of CTR (%) were: 0.20, 0.22, 0.19, 0.21, 0.20, 0.23, 0.18, 0.21, 0.22, 0.20, 0.19, 0.21, 0.22, 0.20.", "For this lab, use a mean of 0.206 and a standard deviation of 0.014.", "Today's CTR is 0.17%."],
    sections: [], jargon: [], check: [],
    steps: [
      { type: "num", q: "Z-score for today's CTR (1 decimal)?", a: -2.6, tol: 0.05, why: "(0.17 − 0.206) ÷ 0.014 = −2.57, about −2.6." },
      { type: "num", q: "Lower alert limit with k = 3 (CTR %, 3 decimals)?", a: 0.164, tol: 0.0005, why: "0.206 − 3 × 0.014 = 0.164." },
      { type: "mcq", q: "With a k = 3 rule, does today's CTR trigger an alert?", o: ["Yes", "No, 0.17 is above the lower limit of 0.164", "Only on weekends", "It cannot be decided"], a: 1, why: "0.17 is above 0.164, so a three-deviation rule stays quiet." },
      { type: "num", q: "Lower alert limit with k = 2 (CTR %, 3 decimals)?", a: 0.178, tol: 0.0005, why: "0.206 − 2 × 0.014 = 0.178." },
      { type: "mcq", q: "With k = 2, does today trigger an alert?", o: ["Yes, 0.17 is below 0.178", "No", "Only for video", "Never"], a: 0, why: "0.17 is below 0.178, so a stricter rule would alert." },
      { type: "open", q: "Which k would you choose for this campaign and why? Write the alert message too.", model: "I would use k = 2.5 as a starting point and review precision monthly. A good alert reads: CTR is 0.17% against a normal 0.206% (z = −2.6, about 17% below normal) on campaign X. First check: the click URLs and the creative rotation." }
    ]
  });

  window.DEEP = window.DEEP || {};
  Object.assign(window.DEEP, {
    "e3-1": {
      addTime: 6,
      bridge: { prev: "You can now judge incrementality and curated paths. The next question is whether your data even arrives.", next: "Next we look at identity: who the events belong to, and how partners match them." },
      walk: { h: "Trace one purchase through a server container", intro: "A customer buys a ₹1,500 item. The browser and the server both report it.", steps: ["The page sends the purchase to your server container URL with event_id = ORD-1001 and event_name = Purchase.", "A client in the container claims the request and builds an event.", "Triggers fire the analytics tag and the Meta tag. Consent state is checked first, and tags are blocked if consent is denied.", "The order system also sends the same purchase from the back end, with the same event_id and event_name.", "Meta sees two events with a matching ID and name within 48 hours and keeps one.", "Reconcile at the end of the day: unique events against orders in the shop's system."] },
      faq: [
        { q: "Does server-side tagging bypass ad blockers?", a: "It can recover some events, but it does not remove the need for consent, and you should not design it to evade user choices." },
        { q: "Which cloud runs a server container?", a: "Google recommends Cloud Run for production, and other hosts are possible. Check the current guide." },
        { q: "Why use a first-party domain?", a: "Google recommends serving the container from your own domain in production, for reliability and cookie handling." },
        { q: "Is the browser pixel still needed?", a: "Meta recommends using the pixel and the Conversions API together, with deduplication." }
      ]
    },
    "e3-2": {
      addTime: 6,
      bridge: { prev: "You can now send events from a server you control.", next: "Next we cover the rules that decide what you may collect and send." },
      walk: { h: "Read a clean-room result", intro: "An advertiser uploads 100,000 hashed customer emails. The publisher has a logged-in audience.", steps: ["Both sides load data into the clean room. Neither sees the other's raw rows.", "62,000 of 100,000 uploaded emails match, so match rate = 62%.", "Of the advertiser's 50,000 recent buyers, 12,000 appear in the publisher's audience, so overlap = 24%.", "The room suppresses any group that is too small to report safely.", "The decision: a 24% overlap with buyers justifies a direct test deal, so run one with a holdout.", "Log who queried what, for audit."] },
      faq: [
        { q: "Are third-party cookies gone in Chrome?", a: "No. In October 2025 Google said Chrome would keep giving users a choice. Safari and Firefox still block them by default." },
        { q: "Is UID2 a cookie replacement?", a: "It is one identity option, built from hashed and salted email or phone data. It needs logged-in users and partner adoption." },
        { q: "Is hashed email anonymous?", a: "No. It can still be matched to a person, so treat it as personal data." },
        { q: "Which APIs did Google retire?", a: "Among others, Topics, Protected Audience and Attribution Reporting. CHIPS, FedCM and Private State Tokens were kept." }
      ]
    },
    "e3-3": {
      addTime: 6,
      bridge: { prev: "You know the identity landscape. Now the permission layer that sits above it.", next: "Next we move to the analytics skills that turn all this data into answers." },
      walk: { h: "What happens when a visitor rejects", intro: "A site uses Google consent mode in advanced mode.", steps: ["The page loads with ad_storage, analytics_storage, ad_user_data and ad_personalization set to denied by default.", "Tags load, but send only cookieless pings while consent is denied.", "The visitor accepts analytics only. The banner updates analytics_storage to granted.", "ad_storage stays denied, so advertising cookies are not set.", "Reports now include modelled data for the non-consenting share, which is an estimate.", "Compare analytics with the order system, and review the consent rate monthly."] },
      faq: [
        { q: "What is the difference between basic and advanced mode?", a: "Basic blocks Google tags until the user acts. Advanced loads them with consent denied and sends cookieless pings." },
        { q: "When did TCF 2.3 become mandatory?", a: "28 February 2026, with the disclosed vendors segment required. A newer version may exist, so check IAB Europe." },
        { q: "When do India's DPDP obligations apply?", a: "The Rules were notified on 13 November 2025. The Board took effect immediately, consent manager rules after about 12 months and the rest after about 18 months. Confirm with legal." },
        { q: "Am I giving legal advice here?", a: "No. This is ad ops knowledge to help you ask better questions of your legal team." }
      ]
    },
    "e4-1": {
      addTime: 6,
      bridge: { prev: "Data is flowing in with permission. Now you query it.", next: "Next we make the routine queries run themselves." },
      walk: { h: "Build the CPA query step by step", intro: "A table ads.daily has one row per campaign per day, with spend and conversions.", steps: ["Start with FROM ads.daily and choose a date range in WHERE.", "GROUP BY campaign to get one row per campaign.", "SUM(spend) and SUM(conversions) give the totals.", "SAFE_DIVIDE(SUM(spend), SUM(conversions)) gives CPA without an error when conversions are zero.", "Result: A ₹60,000 / 120 = ₹500, B ₹45,000 / 60 = ₹750, C ₹30,000 / 0 = empty.", "Compare one campaign with the platform screen to confirm."] },
      faq: [
        { q: "Which SQL should I learn first?", a: "SELECT, WHERE, GROUP BY, JOIN, then window functions. BigQuery SQL is a good fit for GA4 exports." },
        { q: "How big is the GA4 BigQuery export?", a: "Standard properties can export up to 1 million events a day on the daily export. Check the current limits." },
        { q: "Where is today's data?", a: "In the events_intraday table when streaming is on. Daily tables are named events_YYYYMMDD." },
        { q: "Which BI tool?", a: "Any that reads your warehouse. Learn the concepts first, since tools change." }
      ]
    },
    "e4-2": {
      addTime: 6,
      bridge: { prev: "You can now query data on demand.", next: "Next we connect to platforms directly through their APIs." },
      walk: { h: "A pacing alert in six steps", intro: "A campaign has a goal of 1,200,000 impressions over 30 days.", steps: ["Expected per day = 1,200,000 ÷ 30 = 40,000.", "Day 10: expected = 400,000, delivered = 340,000, pacing = 85%.", "The rule alerts below 85%, so no alert on day 10.", "Day 11: expected = 440,000, delivered = 360,000, pacing = 81.8%. Alert.", "The email names the campaign, the numbers and the first check: budget, targeting, floors.", "The script logs the run and writes the result to a sheet."] },
      faq: [
        { q: "What limits does Apps Script have?", a: "Executions run up to 6 minutes. UrlFetch is 20,000 calls a day for consumer accounts and 100,000 for Workspace. Check the current quotas page." },
        { q: "Apps Script or Python?", a: "Apps Script for sheet and email tasks. Python for heavier data work and anything outside Google Workspace." },
        { q: "Is it safe to let a script edit campaigns?", a: "Start read-only. Add changes later with limits and logs." },
        { q: "Where do passwords go?", a: "In protected settings, never in the code." }
      ]
    },
    "e4-3": {
      addTime: 6,
      bridge: { prev: "You can automate checks inside sheets.", next: "Last, we make sure the numbers stay trustworthy with automated alerts." },
      walk: { h: "Pull 25,000 rows politely", intro: "A reporting endpoint returns up to 1,000 rows a page.", steps: ["Requests needed = 25,000 ÷ 1,000 = 25.", "Send request 1 with the date range and fields you need.", "Read the next-page marker in the response and request again.", "If the platform replies with a rate-limit error, wait 1 s, then 2 s, then 4 s, and retry.", "After page 25, stop. Save the raw responses.", "Transform, load, and compare one day with the platform's own screen."] },
      faq: [
        { q: "What is OAuth?", a: "A standard way to give a program limited access to an account without sharing the password." },
        { q: "Why do numbers differ from the UI?", a: "Time zone, attribution window, filters and metric definitions are the usual causes." },
        { q: "Why re-pull recent days?", a: "Platforms often revise recent data." },
        { q: "How do I handle API changes?", a: "Track version notices, test early and read each platform's current documentation." }
      ]
    },
    "e4-4": {
      addTime: 6,
      bridge: { prev: "You can pull and process data automatically.", next: "That completes the Expert chapters. Professional level covers leadership, strategy and large-scale operations." },
      walk: { h: "Score today's CTR", intro: "Over 14 days CTR averages about 0.206% with a standard deviation of about 0.014.", steps: ["Today's CTR is 0.14%.", "Difference from the mean = 0.14 − 0.206 = −0.066.", "Z-score = −0.066 ÷ 0.014 ≈ −4.7.", "A rule at three deviations flags anything below 0.206 − 3 × 0.014 = 0.164.", "0.14 is far below it, so an alert goes out.", "The message gives the value, the normal range, the z-score and the first check, such as a broken click URL."] },
      faq: [
        { q: "Is three standard deviations the right limit?", a: "It is a common start. Tune it on past data by counting real and false alerts." },
        { q: "Do I need machine learning?", a: "Rarely at first. Z-scores and same-weekday comparisons catch most problems." },
        { q: "How do I catch a metric stuck at zero?", a: "Add a zero-volume check, because a flat line has no spread to flag." },
        { q: "How do I reduce alert noise?", a: "Use minimum volumes, same-weekday baselines and grouped alerts." }
      ]
    }
  });
})();
