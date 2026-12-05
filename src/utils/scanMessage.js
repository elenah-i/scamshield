// Feature 4: scans a pasted message for scam red flags using the rules in redFlags.json.
// Works without internet, because the rules are inside the app.
import redFlags from "../data/redFlags.json";

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Finds things that look like links: https://..., www..., or something.com
const LINK_REGEX = /(https?:\/\/\S+|www\.\S+|\b[a-z0-9-]+\.(com|net|org|pk|info|xyz|top|online|site|shop|link|ly|me|co)\b(\/\S*)?)/gi;

// Builds the regex once when the app starts, not on every scan.
// The phrase must be a whole word, so "fees" does not match inside "coffees".
const RULES = redFlags.flags.map((flag) => ({
  ...flag,
  regexes: flag.phrases.map((phrase) => ({
    phrase,
    regex: new RegExp(`(^|[^a-z0-9])${escapeRegex(phrase)}(?=$|[^a-z0-9])`, "i"),
  })),
}));

export function scanMessage(text) {
  const flags = [];

  for (const rule of RULES) {
    const matches = new Set();
    for (const { phrase, regex } of rule.regexes) {
      if (regex.test(text)) matches.add(phrase);
    }
    if (rule.id === "link") {
      const links = text.match(LINK_REGEX);
      if (links) links.forEach((l) => matches.add(l));
    }
    if (matches.size > 0) {
      flags.push({ id: rule.id, title: rule.title, explanation: rule.explanation, matches: [...matches] });
    }
  }

  let level = "none";
  if (flags.length === 1) level = "careful";
  if (flags.length >= 2) level = "high";

  return { flags, level };
}
