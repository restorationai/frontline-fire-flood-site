// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "frontline-fire-flood",
  displayName: "Frontline Fire & Flood",
  shortName: "Frontline Fire & Flood",
  legalName: "TOPP WORKS LLC",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "Frontline Fire & Flood - 24/7 Emergency Plumbing, Water and Fire Damage Restoration",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "Frontline Fire & Flood Restoration and Emergency Plumbing",
  // Brand name as text beside the header logo (Santino 2026-11-21): set
  // ONLY by the rename flow (header_name_rollout.py) from the Citations
  // Building stage on. false = logo only.
  headerName: true,
  domain: "frontlinefireflood.com",
  canonicalUrl: "https://frontlinefireflood.com",
  phone: "(253) 200-0503",
  phoneRaw: "+12532000503",
  hideMobileHeaderCall: true,
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(877) 820-8234",
  trackingPhoneRaw: "+18778208234",
  email: "service@frontlinefireflood.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "2014",
  primaryCity: "Lakewood",
  primaryState: "WA",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Lakewood, WA & Pierce County",
  serviceRegionDetail: "Tacoma, Puyallup, Spanaway, Parkland, University Place, DuPont, Steilacoom, Fife",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Tacoma",
  addressState: "WA",
  streetAddress: "10735 A St South, Unit A",
  postalCode: "98444",
  lat: "47.15919",
  lng: "-122.427492",
  placeId: "ChIJK-c9495UkFQRpJu9uz3VE20",
  googleCid: "",
  imagesBase: "https://images.frontlinefireflood.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-1DZ17923H1",
  clarityProjectId: "zluaw03y63",
  logoUrl: "/images/logo.png",
  licenseNumbers: ["CCFRONTFF761CB"] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "https://secure.lni.wa.gov/verify/",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: ["IICRC Certified Firm", "IICRC AMRT (Mold)", "IICRC WRT (Water)", "IICRC FSRT (Fire & Smoke)", "IICRC ASD (Structural Drying)", "EPA Lead-Safe Certified", "OSHA Trained"] as string[],
  trustBadges: ["IICRC Certified Firm", "Licensed & Insured", "24/7 Emergency Service", "Locally Owned & Operated"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/b6bdb73b7189ca68cdca.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/d0ece5826d0bf899068b.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/2022023df5a8e468bd52.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/fc8ad916954290abfe58.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/750a318fa19fcef241a6.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/dd84dba323ad913812c5.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/c4ba0d15cdf2ffa16251.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/f107fc6b852bc14cbff7.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/d9bbdd4f7effdafbd4ea.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/b62cdf5d135fc77703cb.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/703910f196440ab99912.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/c30f966ad167a07eba5d.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/0a65193ddc63f92d054e.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/f1ff16078f6c69c167c2.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/1222a99bced5be128cac.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/70020fd8cb4a4403fe0d.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/a4023228a3e398a864b9.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/44d0c4f8b1c387611ff1.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/2c6bc96957ee4468496b.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/eab6105e43507bf35bd8.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/9012e1aef0c3754300fe.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/f5dc11e744696ed6ce1e.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/12f831216fc768901ab5.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/site-gallery/e99edaa5db202601945f.jpg"] as string[],
  sameAsUrls: ["https://www.facebook.com/FrontlineFireFlood/", "https://www.instagram.com/frontline_fire_and_flood/", "https://frontlinefireflood.com/meet-the-team/", "https://frontlinefireflood.com/service-areas/midland-wa/commercial-restoration/", "https://www.chamberofcommerce.com/business-directory/washington/tacoma/fire-damage-restoration-service/2026065654-frontline-fire-flood", "https://maps.google.com/maps?cid=7859860235811134372", "https://www.yelp.com/biz/frontline-fire-and-flood-tacoma", "https://www.yellowpages.com/tacoma-wa/bpp/frontline-fire-flood-575371458"] as string[],
  credentials: [{"name": "Contractor License", "kind": "license", "number": "CCFRONTFF761CB", "state": "WA", "url": "https://secure.lni.wa.gov/verify/", "holder": "company"}, {"name": "IICRC Certified Firm", "kind": "certification", "authority": "IICRC", "holder": "company"}, {"name": "IICRC AMRT (Mold)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "AMRT"}, {"name": "IICRC WRT (Water)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "WRT"}, {"name": "IICRC FSRT (Fire & Smoke)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "FSRT"}, {"name": "IICRC ASD (Structural Drying)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "ASD"}, {"name": "EPA Lead-Safe Certified", "kind": "certification", "authority": "U.S. EPA", "holder": "company"}, {"name": "OSHA Trained", "kind": "certification", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in WA (#CCFRONTFF761CB)"}, {"text": "IICRC-certified technicians (AMRT, WRT, FSRT, ASD)"}, {"text": "IICRC Certified Firm"}, {"text": "EPA Lead-Safe Certified"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "4.9",
  gbpReviewCount: "137",
  gbpReviews: [
    { author: "Larry", rating: 5, text: "They did a very good job at repairing the flood damage in my bathroom and hallway floor. In just a little over a week that whole area looked brand new, including The paint job.", when: "October 2026" },
    { author: "Sarah", rating: 5, text: "I cannot say enough good things about Frontline Fire & Flood! I’m a Realtor and was originally referred to them by a plumber when one of my clients had a break in her waterline and needed water damage restoration. From the very first call, they were SO responsive, calm, personable, and helpful…", when: "September 2026" },
    { author: "Reason", rating: 5, text: "Best restoration company in the area! Great prices. Amazing ppl that truly want to help the customer in times of dire need.", when: "September 2026" },
    { author: "Becky", rating: 5, text: "We had a great experience with this company. From the beginning of our sewer problem then cleanup then the remodel. I would recommend them. Very happy with the results.", when: "September 2026" },
    { author: "Samuel", rating: 5, text: "Darius was very helpful and informative through the entire process. Very easy to work with. Highly recommended!", when: "September 2026" },
    { author: "Alivia", rating: 5, text: "Frontline went above and beyond when I had a major flood at one of my properties! Their team responded incredibly fast and took care of the problem before the damage could get any worse. Jamal was absolutely amazing: kind, courteous, and extremely professional. He worked quickly to get all the water…", when: "August 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in Lakewood, WA.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "Frontline Fire & Flood serves Lakewood and the surrounding WA area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
