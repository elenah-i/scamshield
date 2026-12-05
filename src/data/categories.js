// The scam categories a user can pick when reporting (feature 3).
export const CATEGORIES = [
  { id: "prize", label: "Fake prize" },
  { id: "bank", label: "Bank or company impersonation" },
  { id: "shop", label: "Fake online shop" },
  { id: "job", label: "Fake job offer" },
  { id: "investment", label: "Investment" },
  { id: "other", label: "Other" },
];

export function categoryLabel(id) {
  const found = CATEGORIES.find((c) => c.id === id);
  return found ? found.label : "Other";
}
