export const CONTACTS = [
  {
    label: "Primary Contact",
    name: "Vaishnavi Mishra",
    phone: "+91 91795 83102",
    wa: "919179583102",
    active: true,
  },
  {
    label: "Anushka Dahake",
    name: "Number to be announced",
    phone: "",
    wa: "",
    active: false,
  },
  {
    label: "Diksha Sehrawat",
    name: "Number to be announced",
    phone: "",
    wa: "",
    active: false,
  },
];

export const waLink = (wa, text) =>
  `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;

export const DEFAULT_WA_TEXT =
  "Hello! I am interested in registering for Kaanger Valley MUN 2027.";
