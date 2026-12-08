// Client facts used on the page (veon/client.json, ids in comments). Nothing here is invented.
export const phones = [
  { label: "+38 050 772 58 77", short: "050 772 58 77", href: "tel:+380507725877" }, // C-003
  { label: "+38 068 772 58 77", short: "068 772 58 77", href: "tel:+380687725877" }, // C-003
] as const;
export const messengers = {
  telegram: "https://t.me/annetedental", // C-005
  viber: "viber://chat?number=+380507725877", // company.contacts.messengers
  whatsapp: "https://wa.me/380507725877", // company.contacts.messengers
} as const;
export const socials = {
  instagram: "https://www.instagram.com/annete_dental_clinic/",
  facebook: "https://www.facebook.com/people/Annete-dental-clinic/100076417515895/",
} as const;
export const address = { street: "вул. Семена Височана, 18", city: "Івано-Франківськ" }; // C-002
export const mapUrl = "https://maps.app.goo.gl/3hyJRuGNeeCvmPr7A"; // C-024
// C-004: Mon–Fri 9–18, Sat 9–14, Sun closed. Index 0 = Monday.
export const week = [
  { d: "Пн", open: "9:00", close: "18:00" },
  { d: "Вт", open: "9:00", close: "18:00" },
  { d: "Ср", open: "9:00", close: "18:00" },
  { d: "Чт", open: "9:00", close: "18:00" },
  { d: "Пт", open: "9:00", close: "18:00" },
  { d: "Сб", open: "9:00", close: "14:00" },
  { d: "Нд", open: null, close: null },
] as const;
export const soon = "Розділ у розробці";
