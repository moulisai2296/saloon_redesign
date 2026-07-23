// Central business facts — from CLAUDE.md. Nothing here is hardcoded in components.

export const business = {
  name: "Fusion Unisex Style Salon",
  shortName: "Fusion Salon",
  tagline: "Unisex hair, skin & makeup studio on OMR, Chennai",
  valueProp:
    "Precision cuts, colour, keratin, facials & bridal makeup — for him and her, under one roof.",

  phoneDisplay: "+91 76048 69136",
  phoneHref: "tel:+917604869136",

  // wa.me deep link with a pre-filled enquiry (from CLAUDE.md)
  whatsapp:
    "https://wa.me/917604869136?text=Hi!%20I%27d%20like%20to%20book%20an%20appointment%20at%20Fusion%20Salon",

  address: {
    line1: "No. 2/99, 1st Floor, MGR Street OMR",
    line2: "East Coast Rd, opposite Sathyabama University",
    city: "Chennai",
    state: "Tamil Nadu",
    postalCode: "600119",
    full: "No. 2/99, 1st Floor, MGR Street OMR, East Coast Rd, opposite Sathyabama University, Chennai, Tamil Nadu 600119",
  },

  geo: { lat: 12.8726, lng: 80.2216 }, // approx Semmancheri / Sathyabama, OMR
  mapsPlaceId: "ChIJi7-i0opbUjoRDgas2WFzuMk",
  mapsDirections:
    "https://www.google.com/maps/search/?api=1&query=Fusion%20Unisex%20Style%20Salon%20OMR%20Sathyabama&query_place_id=ChIJi7-i0opbUjoRDgas2WFzuMk",
  mapsReviews:
    "https://search.google.com/local/reviews?placeid=ChIJi7-i0opbUjoRDgas2WFzuMk",
  mapsEmbed:
    "https://www.google.com/maps/embed/v1/place?key=YOUR_MAPS_EMBED_KEY&q=place_id:ChIJi7-i0opbUjoRDgas2WFzuMk",
  // Keyless embed fallback used at build time (works without an API key).
  mapsEmbedFallback:
    "https://www.google.com/maps?q=Fusion+Unisex+Style+Salon+OMR+Sathyabama+Chennai&output=embed",

  rating: { value: 4.8, count: 632 },

  hours: [
    { days: "Monday – Friday", time: "9:30 AM – 10:00 PM" },
    { days: "Saturday – Sunday", time: "9:00 AM – 10:00 PM" },
  ],
  // Machine-readable opening hours for JSON-LD (24h, ISO day codes)
  openingHoursSpec: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:30", closes: "22:00" },
    { days: ["Saturday", "Sunday"], opens: "09:00", closes: "22:00" },
  ],

  socials: {
    google: "https://search.google.com/local/reviews?placeid=ChIJi7-i0opbUjoRDgas2WFzuMk",
  },
} as const;

export const siteUrl = "https://fusionsalon.example.com"; // TODO: set real domain before launch
export const gaMeasurementId = "G-XXXXXXXXXX"; // TODO: replace with real GA4 id
