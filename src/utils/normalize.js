// Cleans up numbers and links so the same scammer is always saved the same way.
// "0300-1234567", "0300 1234567" and "+92 300 1234567" all become "+923001234567".

const DEFAULT_COUNTRY_CODE = "+92";

// For link shorteners the part after "/" matters, because bit.ly/abc and bit.ly/xyz
// lead to different sites. For every other link we keep only the domain.
const SHORTENERS = ["bit.ly", "tinyurl.com", "t.ly", "cutt.ly", "is.gd", "rb.gy", "shorturl.at", "t.co", "goo.gl", "ow.ly"];

export function normalizePhone(input) {
  let v = input.trim().replace(/[^\d+]/g, ""); // keep digits and +
  if (v.startsWith("00")) v = "+" + v.slice(2);
  else if (v.startsWith("0")) v = DEFAULT_COUNTRY_CODE + v.slice(1);
  else if (!v.startsWith("+") && v.length === 10) v = DEFAULT_COUNTRY_CODE + v; // 3001234567
  else if (!v.startsWith("+")) v = "+" + v;
  return v;
}

export function isValidPhone(normalized) {
  return /^\+\d{10,15}$/.test(normalized);
}

export function normalizeLink(input) {
  let v = input.trim().replace(/^[a-z]+:\/\//i, ""); // remove https://
  v = v.split(/[?#]/)[0].replace(/\/+$/, "");        // remove ?query, #part and last /
  const [rawHost, ...rest] = v.split("/");
  const host = rawHost.toLowerCase().replace(/^www\./, "");
  if (SHORTENERS.includes(host) && rest.length > 0) {
    return host + "/" + rest.join("/"); // shortener paths are case-sensitive, so keep them as typed
  }
  return host;
}

export function isValidLink(normalized) {
  return /^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/.test(normalized);
}

// One function the screens can call. Returns { value, error }.
export function cleanInput(type, input) {
  if (!input || !input.trim()) {
    return { value: "", error: type === "phone" ? "Enter a phone number." : "Enter a link." };
  }
  if (type === "phone") {
    const value = normalizePhone(input);
    return isValidPhone(value)
      ? { value, error: null }
      : { value, error: "This does not look like a phone number. Check the digits and try again." };
  }
  const value = normalizeLink(input);
  return isValidLink(value)
    ? { value, error: null }
    : { value, error: "This does not look like a link. It should look like example.com" };
}
