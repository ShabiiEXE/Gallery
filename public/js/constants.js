export const CARD_KINDS = [
  "Altered Artist Proof",
  "Artist Proof",
  "Signed + Altered",
  "Alter",
  "Custom Proxy",
  "Illustration",
  "Signed",
];

export const LANGUAGES = [
  { value: "en", label: "English", flag: "us" },
  { value: "es", label: "Spanish", flag: "es" },
  { value: "jp", label: "Japanese", flag: "jp" },
  { value: "fr", label: "French", flag: "fr" },
  { value: "de", label: "German", flag: "de" },
  { value: "it", label: "Italian", flag: "it" },
];

export const MODULES = [
  { id: "latest", label: "Last additions" },
  { id: "gallery", label: "Gallery" },
];

export const CARD_LANGUAGES = [...LANGUAGES, { value: "none", label: "None", flag: "" }];

export const CUSTOM_SETS = [
  { code: "toni", aliases: ["xtit", "toni infante tokens"], name: "Toni Infante", icon: "toniinfante.png" },
];
