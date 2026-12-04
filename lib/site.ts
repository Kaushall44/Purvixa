// Single source of truth for contact details. Replace the placeholder
// values below with the real business details before launch.
export const SITE = {
  name: "Purvixa",
  tagline: "Websites that get local businesses found",
  phoneDisplay: "+91 98765 43210",
  phoneIntl: "919876543210", // digits only, used for wa.me and tel: links
  email: "hello@purvixa.in",
  address: {
    line1: "Office 4, Lane 7, Kothrud",
    line2: "Pune, Maharashtra 411038",
    mapsQuery: "Lane 7, Kothrud, Pune, Maharashtra 411038",
  },
  hours: "Mon to Sat, 10:00 to 19:00 IST",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Lane 7, Kothrud, Pune, Maharashtra 411038"),
  whatsappUrl: "https://wa.me/919876543210",
} as const;
