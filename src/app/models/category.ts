/** All categories a survey can belong to (taken from the Figma dropdown). */
export const CATEGORIES = [
  'Team Activities',
  'Health & Wellness',
  'Gaming & Entertainment',
  'Education & Learning',
  'Lifestyle & Preferences',
  'Technology & Innovation',
] as const;

/** One of the values from CATEGORIES, e.g. 'Team Activities'. */
export type Category = (typeof CATEGORIES)[number];

/** Filter value for the category dropdown: a category or "all". */
export type CategoryFilter = Category | 'All';
