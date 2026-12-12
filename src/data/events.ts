export type WeddingEvent = {
  id: "tilak" | "engagement-sangeet" | "haldi" | "wedding";
  dateLabel: string;
  title: string;
  time: string;
  secondaryTime?: string;
  location: string;
  eyebrow: string;
  particle: "leaf" | "marigold" | "rose";
};

const venue = "UDMAN HOTELS & RESORTS";

export const events: WeddingEvent[] = [
  {
    id: "tilak",
    dateLabel: "Sunday · 17 January 2027",
    title: "Tilak",
    time: "1:00 PM",
    location: venue,
    eyebrow: "A day of blessings & traditions",
    particle: "rose",
  },
  {
    id: "engagement-sangeet",
    dateLabel: "Sunday · 17 January 2027",
    title: "Engagement & Sangeet",
    time: "5:00 PM",
    location: venue,
    eyebrow: "An evening of music & celebration",
    particle: "rose",
  },
  {
    id: "haldi",
    dateLabel: "Monday · 18 January 2027",
    title: "Haldi",
    time: "10:00 AM",
    location: venue,
    eyebrow: "Sunshine, smiles & blessings",
    particle: "marigold",
  },
  {
    id: "wedding",
    dateLabel: "Monday · 18 January 2027",
    title: "Wedding",
    time: "Reception of Baraat · 4:00 PM",
    secondaryTime: "Wedding Ceremony · 6:00 PM",
    location: venue,
    eyebrow: "The beginning of forever",
    particle: "rose",
  },
];

export const venueDetails = {
  name: venue,
  address: "Plot No. R-1, Builders Area, Near P3 Circle, Greater Noida – 201310",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=UDMAN+HOTELS+%26+RESORTS%2C+Plot+No.+R-1%2C+Builders+Area%2C+Near+P3+Circle%2C+Greater+Noida+201310",
};

export const rsvpContacts = [
  { name: "Shivangi Mishra", phone: "9899568180" },
  { name: "Kavish Mishra", phone: "9711354653" },
];
