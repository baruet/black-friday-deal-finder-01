// How honest the "really a deal" verdict is, and how prices are shown.
// The verdict comes from the evidence the deal source gave, never from a
// guess: new-low only when a source says it is the lowest price tracked,
// strong for a deep cut or a big cash saving, routine for a modest cut.

export const SIGNAL_LABEL = {
  "new-low": "New low",
  strong: "Strong price",
  routine: "Routine sale",
};

export const SIGNAL_RANK = { "new-low": 0, strong: 1, routine: 2 };

export function percentOff(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saved(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function usd(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return (
    d.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", hour12: false, timeZone: "Asia/Jakarta" }) + " WIB"
  );
}
