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
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipOcuqmMZoWvJA_2VUFQ4dQUsGG2JfjfYPYJgm0o.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipO9E8E50h3xgnkjxYlny1Ls3p_vF0SMOqbKWkTN.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipP7ANBju-hJW2TkOHBMbjoigiTRiui7PmEODDhL.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipPRMozdiD34yPa0QyKk885RMawjMjq4oM3kbnAQ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipMQNCRFvM9UXQBbVpOjMoRtmv4RdP4v8UyGCe__.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipOXMvtgP-vDDuAoLK0mXNadGlLXaffb00RAIo1G.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipNkgVOGQ3wZWvja29pqukXNu0D_rIzqn3oqAYKV.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipOifyjPoBT5YHUWg4p91qeMHTIdOkxKAv39WHQZ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipN45os89icFp1f8x9atnAcxhYI9Tj0qR4bB9_RQ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipP53ZkDYpoMOPvAJUOIEiBiQNA7oPOuFDue8stF.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipM127XuHtOfp1i2v_S4-QJkcygQftikJn9pE9xQ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipNfoh9H8oPXqLJoJDskCNhY8rJ7NZGhS4d4IvXD.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipMZo8Cj0N4E9qPf1-n_76X-plcjmghbvaq6mOQO.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/gbp-AF1QipOjs0ZKXVYplTQOOH73v9VCKY53qgBwMjvvLcdu.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/r1796228288_gbp-AF1QipMZPYZEmL88cNDfIVZ4hKhymVrf1dsIKEvHosDA.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/r1795042692_gbp-AF1QipNJz5jndA_kuZejUxtnVyM5bxKvULhdGnVqWmQV.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/r1794259847_gbp-AF1QipM10M0qzLPKSQK6xc55f9BU9V_K77XwspLc02ay.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/1789510898559-6067e949.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/r1791832334_1789510894150-745ee2db.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/r1793051307_1789510892444-686f4588.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/r1795456075_1789510888693-23e58975.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/r1796059676_1789510886040-b7ee7f6f.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/1789510582978-46c31e77.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1788302143673/job-photos/posted/1789509019953-de90342b.jpg"] as string[],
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
