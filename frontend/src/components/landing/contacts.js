export const CONTACTS = [
  {
    label: "Secretariat",
    name: "Primary Contact",
    phone: "+91 91795 83102",
    wa: "919179583102",
    active: true,
  },
  {
    label: "Contact 2",
    name: "To be announced",
    phone: "",
    wa: "",
    active: false,
  },
  {
    label: "Contact 3",
    name: "To be announced",
    phone: "",
    wa: "",
    active: false,
  },
];

export const waLink = (wa, text) =>
  `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;

export const DEFAULT_WA_TEXT =
  "Hello! I am interested in registering for Kaanger Valley MUN 2027.";
