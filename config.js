// Krimson Cheer corporate sponsorship checkout config. Nothing here is secret:
// the client ID is a public Wix Headless identifier (visitor-level only).
export const WIX_CLIENT_ID = "c4ead082-7114-4012-b2d6-dabc15572426"; // OAuth app "KB Nupes Sponsor Page"
export const EVENT_ID = "44fc21f1-f392-4cda-8f37-b3a94ee80082";
export const EVENT_SLUG = "krimson-cheer-sponsorships"; // Wix event "Krimson Cheer Sponsorships"
export const EVENT_PAGE = "https://www.kbnupes.com/event-details/krimson-cheer-sponsorships";
export const SITE_URL = "https://donation.kbnupes.com/";

// Corporate tiers only. Each tile maps to its own Wix event ticket on kbnupes.com.
export const TIERS = [
  {
    id: "community-supporter",
    name: "Community Supporter",
    price: 500,
    ticketId: "2891f742-8320-4c99-8ee5-916ee1e176aa",
    benefits: ["2 event tickets", "Logo on Step and Repeat banner"],
  },
  {
    id: "holiday-sponsor",
    name: "Holiday Sponsor",
    price: 1000,
    benefitsNote: "10 available",
    ticketId: "fc0b3fd7-75bb-4cd2-be52-8eabb2cdf1d4",
    benefits: ["4 event tickets", "Logo on Step and Repeat banner and social media promos"],
  },
  {
    id: "krimson-sponsor",
    name: "Krimson Sponsor",
    price: 2500,
    benefitsNote: "4 available",
    ticketId: "0d9a3376-371b-4f1f-ac80-c43cdc39cbf3",
    benefits: [
      "Reserved Sponsor booth for 8",
      "Logo on event screens",
      "Logo on Step and Repeat banner",
      "Social media post",
      "Live acknowledgment",
    ],
  },
  {
    id: "presenting-sponsor",
    name: "Presenting Sponsor",
    price: 5000,
    benefitsNote: "1 available",
    ticketId: "ea850a27-0a3e-413c-a4cd-f4c3794b3938",
    benefits: [
      "Exclusive reserved VIP section for Presenting Sponsor and guests",
      "20 event tickets",
      "Top logo placement on Step and Repeat banner and event screens",
      "Dedicated social media post",
      "Live recognition throughout event",
    ],
  },
];

export const CHECK_URL = "https://www.kbnupes.com/pay-by-check";
export const NOTE = "VIP seating and recognition are confirmed with the organizer.";
