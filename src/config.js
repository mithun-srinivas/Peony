// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE to make the site your own.
// ─────────────────────────────────────────────────────────────

// The WhatsApp number that booking requests are sent to.
// FULL international format, digits only — country code + number, no "+"/spaces.
export const WHATSAPP_NUMBER = "919110880158"; // +91 91108 80158

export const STAY = {
  name: "Peony",
  brandLine: "by Dhiya",
  tagline: "Your private villa escape amidst nature, on the outskirts of Bengaluru",
  location: "Hoskote", // shown in the hero
  locationFull: "Hoskote, near Bengaluru",
  instagram: "https://www.instagram.com/peony_farmstay/",
  mapUrl: "https://maps.app.goo.gl/LbSZL6EKPHcQs1Qi6",
  phoneDisplay: "+91 91108 80158", // booking / call contact
  email: "hello@peonyfarmstay.in",
};

// Property features shown in the "The Villa" section.
export const FEATURES = [
  "3 Spacious Bedrooms",
  "1 Dormitory",
  "12 Comfortable Beds",
  "Extra Beds (up to 8 guests)",
  "4 Washrooms",
  "2 Premium Bathrooms with Skylights & Bathtubs",
  "Large Living Room",
  "Dining Hall",
  "Beautiful Gazebo",
  "Expansive Lawn",
  "Covered Event Space with Stage",
  "Private Swimming Pool",
];

// "Perfect for" occasions.
export const OCCASIONS = [
  "Family Getaways",
  "Birthday Celebrations",
  "Bachelor & Bachelorette Parties",
  "Anniversary Celebrations",
  "Corporate Outings",
  "Team Outings",
  "Pre-Wedding Functions",
  "Intimate Weddings",
];

// ── Stay packages & pricing ──────────────────────────────────
const STAY_INCLUDES = ["Private villa stay", "Swimming pool access", "Pickleball & shuttle court", "Board games", "Bonfire with music"];
const SILVER_FOOD = ["Welcome refreshment", "Evening snacks", "Dinner", "Breakfast", "Veg & non-veg 10-course meal"];
const GOLD_FOOD = ["Welcome refreshment", "Lunch", "Evening snacks", "Barbecue", "Dinner", "Breakfast", "Veg & non-veg 10-course meal"];

export const PACKAGES = [
  {
    key: "weekday",
    label: "Weekdays",
    sub: "Mon–Thu · min. 6 adults",
    tiers: [
      { name: "Bronze", tag: "Stay Only", price12: 999, priceExtra: 599, includes: STAY_INCLUDES },
      { name: "Silver", tag: "Stay + Food", price12: 1499, priceExtra: 999, includes: SILVER_FOOD, popular: true },
      { name: "Gold", tag: "Premium Stay + Food", price12: 2499, priceExtra: 1999, includes: GOLD_FOOD },
    ],
  },
  {
    key: "weekend",
    label: "Weekends & Holidays",
    sub: "Fri–Sun & public holidays · min. 8 adults",
    tiers: [
      { name: "Bronze", tag: "Stay Only", price12: 1499, priceExtra: 999, includes: STAY_INCLUDES },
      { name: "Silver", tag: "Stay + Food", price12: 2499, priceExtra: 1999, includes: SILVER_FOOD, popular: true },
      { name: "Gold", tag: "Premium Stay + Food", price12: 3499, priceExtra: 2499, includes: GOLD_FOOD },
    ],
  },
];

// Per-person pricing applies to up to 12 guests; extra guests need an extra bed (up to 8 more).
export const EVENT_PACKAGES = [
  { dur: "24 Hours", price: 60000 },
  { dur: "12 Hours", price: 45000 },
];
export const EVENT_CLEANING = 3000;

export const CHILDREN = [
  ["Below 5 years", "Complimentary"],
  ["5–10 years", "₹999 per child"],
  ["Above 10 years", "Charged as an adult"],
];

// ── Good to know ─────────────────────────────────────────────
export const ASSISTANCE = [
  "A dedicated caretaker is stationed ~100 m from the villa — close for help, far enough for your privacy.",
  "A walkie-talkie is provided for quick, convenient contact with the caretaker throughout your stay.",
];

export const SERVICES = [
  "You can either cook at the property, or order from our crafted menu right at the location.",
  "Food delivery via Swiggy, Zomato and other platforms.",
];

export const HOUSE_RULES = [
  "Children must always be supervised by their parents or guardians.",
  "Advance payments are strictly non-refundable.",
  "No refunds for cancellations, late arrivals, early departures or no-shows.",
  "Please maintain cleanliness by using the designated waste bins.",
  "Smoking is permitted only in designated smoking areas.",
  "Quiet hours are from 11:00 PM to 6:00 AM.",
  "Any damage, breakage or loss of property will be charged before check-out.",
  "Management is not responsible for injuries, accidents, theft, loss of belongings, fire, natural calamities or unforeseen incidents.",
  "Storage of hazardous or flammable materials is strictly prohibited.",
  "Guests with food allergies must inform management before meals are served.",
  "Guests may bring their own liquor and cigarettes. Narcotics and illegal substances are strictly prohibited.",
];

export const LOCATION_POINTS = [
  ["Hoskote STRR", "5 km"],
  ["Hoskote Town", "7 km"],
  ["Whitefield", "14 km"],
  ["Benniganahalli Metro", "14 km"],
  ["Vidhana Soudha", "~35 km"],
];
