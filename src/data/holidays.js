/**
 * Days the whole factory is closed. Every machine is blocked on these dates in
 * every plan. Confirmed by Habeeb on 10 Dec 2026: 25 Dec and 1 Jan are not
 * worked, although the supervisors' roster lists them.
 */
export const PUBLIC_HOLIDAYS = [
  { date: '2026-12-25', name: 'Christmas Day' },
  { date: '2027-01-01', name: "New Year's Day" },
];
