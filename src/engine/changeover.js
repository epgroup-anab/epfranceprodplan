/**
 * How long a changeover takes, from the factory's job changing matrix
 * (CHANGE OVER TIMES.xlsx), based on what differs between the two products:
 *
 *   reprint only (new plates)              1.5 h for 1 colour … 4 h for 4
 *   cutting length (cylinder + plates)     2 h for 1 colour … 4 h for 4
 *   gusset only (plus colour, plates)      4 h
 *   size or roll width (plus colour, plates) 8 h
 *
 * Sizes come from the product specification sheet. When a size is missing the
 * bigger change is assumed, so the plan errs on the side of more time.
 */
export const CHANGEOVER_HOURS = {
  reprint: [1.5, 4],
  cutting: [2, 4],
  gusset: 4,
  size: 8,
};

const differs = (a, b, tolerance = 0.25) => a == null || b == null || Math.abs(a - b) > tolerance;
const byColours = ([one, four], colours) => {
  const c = Math.min(Math.max(Number(colours) || 1, 1), 4);
  return Math.round((one + ((four - one) * (c - 1)) / 3) * 4) / 4;
};

export function changeoverFor(prev, next) {
  if (!prev || !next || String(prev.sap_code) === String(next.sap_code)) return { hours: 0, kind: null };
  const widthChange = differs(prev.roll_width_mm, next.roll_width_mm, 1);
  if (widthChange || differs(prev.bag_width_cm, next.bag_width_cm) || (prev.handle_type || 'FLAT') !== (next.handle_type || 'FLAT')) {
    return { hours: CHANGEOVER_HOURS.size, kind: 'size', widthChange,
      label: widthChange ? `Width ${prev.roll_width_mm ?? '?'} → ${next.roll_width_mm ?? '?'}mm` : 'Size change' };
  }
  if (differs(prev.bag_gusset_cm, next.bag_gusset_cm)) return { hours: CHANGEOVER_HOURS.gusset, kind: 'gusset', label: 'Gusset change' };
  if (differs(prev.cutting_length_cm, next.cutting_length_cm)) {
    return { hours: byColours(CHANGEOVER_HOURS.cutting, next.print_colors), kind: 'cutting', label: 'Cutting length change' };
  }
  return { hours: byColours(CHANGEOVER_HOURS.reprint, next.print_colors), kind: 'reprint', label: 'Reprint' };
}
