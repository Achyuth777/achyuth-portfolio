export function runway(stock: number, daily: number, delay: number) {
  return {
    days: stock / daily,
    shortfall: Math.max(0, Math.ceil(daily * delay - stock)),
  };
}
export function health(
  collateral: number,
  debt: number,
  shock: number,
  repayment = 0,
) {
  const remaining = debt - repayment;
  return remaining <= 0
    ? Infinity
    : (collateral * (1 - shock / 100) * 0.8) / remaining;
}
export function approvals(amount: number) {
  return amount > 5000 ? 2 : 1;
}
export function canSettle(amount: number, approved: number) {
  return amount > 0 && amount <= 25000 && approved >= approvals(amount);
}
// Lower-case words with single spaces around them, so only whole words match.
const words = (text: string) =>
  ` ${text
    .normalize("NFKC")
    .toLowerCase()
    .replace(/['’‘]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim()} `;
export function checkQuote(answer: string, quote: string) {
  const said = words(quote);
  if (said.trim().split(" ").length < 3) return "too short";
  return words(answer).includes(said) ? "kept" : "never said";
}
export function claims(guests: number, spots: number, guarded: boolean) {
  const accepted = guarded ? Math.min(guests, spots) : guests;
  return {
    accepted,
    refused: guests - accepted,
    extra: Math.max(0, accepted - spots),
  };
}
