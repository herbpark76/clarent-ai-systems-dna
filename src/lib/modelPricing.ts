/**
 * Model Tracker pricing rules.
 *
 * The price columns hold one thing only: US dollars per million tokens.
 * `price_input` / `price_output` are free text in the database, so anything
 * that isn't a plain per-million-token price (for example "$1.41 average per
 * coding task" or "half of GPT-5.6 API price") is treated as a note instead.
 */

// "$3", "3.00", "$3/M", "$3 / 1M tokens", "$3 per million input tokens", "$15/MTok", "USD 3"
const PER_MILLION = /^(?:us)?\$?\s*(\d{1,6}(?:,\d{3})*(?:\.\d+)?)\s*(?:usd)?\s*(?:(?:\/|per)\s*(?:1\s*)?(?:m|mm|mtok|million)\s*(?:input|output)?\s*(?:tokens?|tok)?)?$/i;
// "$0.003 / 1K tokens": a real token price, just in a different unit.
const PER_THOUSAND = /^(?:us)?\$?\s*(\d+(?:\.\d+)?)\s*(?:usd)?\s*(?:\/|per)\s*(?:1\s*)?(?:k|thousand)\s*(?:input|output)?\s*(?:tokens?|tok)?$/i;

/** Dollars per million tokens, or null if the text is not a plain per-million-token price. */
export function parsePerMillionPrice(raw: string | null | undefined): number | null {
  if (!raw) return null;
  const text = raw.trim().replace(/\s+/g, ' ').replace(/^usd\s*/i, '$');
  const perMillion = text.match(PER_MILLION);
  if (perMillion) return parseFloat(perMillion[1].replace(/,/g, ''));
  const perThousand = text.match(PER_THOUSAND);
  if (perThousand) return Math.round(parseFloat(perThousand[1]) * 1000 * 1e6) / 1e6;
  return null;
}

/** "$3.00", "$0.075" */
export function formatPerMillionPrice(price: number): string {
  if (price === 0) return '$0';
  const decimals = price < 0.1 ? 3 : 2;
  return `$${price.toFixed(decimals)}`;
}

interface PricedEntry {
  price_input: string | null;
  price_output: string | null;
  price_notes?: string | null;
}

/**
 * Free-text pricing remarks for an entry: an explicit `price_notes` value if
 * the row has one, plus any price_input / price_output text that is not a
 * per-million-token price.
 */
export function getPricingNotes(entry: PricedEntry): string[] {
  const notes: string[] = [];
  const add = (value: string | null | undefined) => {
    const text = value?.trim();
    if (text && !notes.some((n) => n.toLowerCase() === text.toLowerCase())) notes.push(text);
  };
  add(entry.price_notes);
  if (parsePerMillionPrice(entry.price_input) == null) add(entry.price_input);
  if (parsePerMillionPrice(entry.price_output) == null) add(entry.price_output);
  return notes;
}

/** Benchmarks are compared by name, ignoring case and spacing differences. */
export function benchmarkKey(name: string | null | undefined): string {
  return (name ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
}
