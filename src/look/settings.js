// The kinds of setting there are. Each becomes a CSS variable of the same name:
// `hero-size` is var(--hero-size).
//
//   value    default, in `unit`
//   phone    default on narrow screens. Without it a phone follows the main value
//   min/max  values outside are pulled back in, so a typo can't break the page
export const colour = (id, label, value) => ({ id, label, type: 'colour', value });
export const number = (id, label, unit, [min, max, step], value, phone) => ({ id, label, type: 'number', unit, min, max, step, value, phone });
