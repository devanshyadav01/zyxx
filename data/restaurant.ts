export const restaurant = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "name": "ZYXX Kitchen & Bar",
  "telephone": [
    "+919289967701",
    "+919289967702"
  ],
  "email": "zyxxgurgaon@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "M3M Urbana Premium, Sector 67",
    "addressLocality": "Gurugram",
    "addressRegion": "Haryana",
    "postalCode": "122102",
    "addressCountry": "IN"
  },
  "sameAs": "https://www.instagram.com/zyxxgurgaon/",
  "image": "/photos/DSC04011-2160.webp",
  "foundingDate": "2025",
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "opens": "12:00",
    "closes": "00:00"
  }
} as const;

export const reservationUrl = "https://wa.me/" + restaurant.telephone[0].slice(1) + "?text=" + encodeURIComponent("Hello ZYXX Kitchen & Bar, I would like to reserve a table. Please confirm availability.\nDate: \nTime: \nGuests: \nName: ");
