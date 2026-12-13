import { getCollection, type CollectionEntry } from 'astro:content';
import { INK, readable } from './contrast';

export type Programme = CollectionEntry<'programmes'>;

export async function getProgrammes(): Promise<Programme[]> {
  const all = await getCollection('programmes');
  return all.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

const span = ({ min, max }: { min: number; max: number }) => (min === max ? `${min}` : `${min}–${max}`);

export const programmeUrl = (p: Programme) => `/programmes/${p.id}`;
export const fullName = (p: Programme) => `${p.data.name}: ${p.data.subtitle}`;
export const ageLabel = (p: Programme) => `Ages ${span(p.data.ages)}`;
export const durationLabel = (p: Programme) =>
  `${span(p.data.durationHours)} ${p.data.durationHours.max === 1 ? 'hour' : 'hours'}`;
export const groupLabel = (p: Programme) => `Min. ${p.data.minGroup} pax`;

/** Scopes a programme's colours to everything inside the element it is set on. */
export function accentStyle({ data: { accent } }: Programme) {
  const onAccent = readable(accent.main, '#ffffff') ? '#ffffff' : INK;
  return `--accent:${accent.main};--on-accent:${onAccent};--accent-strong:${accent.text ?? accent.main};--highlight:${accent.highlight}`;
}
