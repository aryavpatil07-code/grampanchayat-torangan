// Marathi / Devanagari number helpers
const DEVA = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

export function toDeva(n: number | string): string {
  return String(n).replace(/[0-9]/g, (d) => DEVA[Number(d)]);
}

export function inr(n: number): string {
  // Indian grouping, e.g. 1905000 -> 19,05,000
  const s = Math.round(n).toString();
  const neg = s.startsWith("-");
  const digits = neg ? s.slice(1) : s;
  let out = "";
  if (digits.length <= 3) out = digits;
  else {
    const last3 = digits.slice(-3);
    let rest = digits.slice(0, -3);
    const parts: string[] = [];
    while (rest.length > 2) {
      parts.unshift(rest.slice(-2));
      rest = rest.slice(0, -2);
    }
    if (rest.length) parts.unshift(rest);
    out = parts.join(",") + "," + last3;
  }
  return (neg ? "-" : "") + out;
}

export function rupeesDeva(n: number): string {
  return "₹" + toDeva(inr(n));
}
