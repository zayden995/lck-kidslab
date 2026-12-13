import { config } from '../config';

const digits = config.whatsappNumber.replace(/[\s+()-]/g, '');

/** Null until a real number is set in src/config.ts. */
export const whatsappNumber = /^\d{8,15}$/.test(digits) ? digits : null;

export const whatsappMessage = (programme?: string) =>
  programme
    ? `Hi LCK Tech Kids Lab, I'd like to enquire about ${programme} for my group.`
    : `Hi LCK Tech Kids Lab, I'd like to enquire about a workshop for my group.`;

export const whatsappUrl = (number: string, programme?: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(whatsappMessage(programme))}`;
