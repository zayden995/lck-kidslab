/** 24×24 line icons. Add a path here to make a new icon name available to programme files. */
export const icons = {
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.7 10.7c.5.4.7 1 .7 1.6h6c0-.6.2-1.2.7-1.6A6 6 0 0 0 12 3Z',
  pencil: 'M4 20l1-4L16 5a2.1 2.1 0 0 1 3 3L8 19l-4 1ZM14 7l3 3',
  target: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9ZM12 12h.01',
  gift: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7S10.500 3 8.500 3a2 2 0 0 0 0 4H12ZM12 7s1.500-4 3.500-4a2 2 0 0 1 0 4H12Z',
  hand: 'M8 12V5.500a1.500 1.500 0 0 1 3 0V11M11 10.500V4a1.500 1.500 0 0 1 3 0v7M14 11V5.500a1.500 1.500 0 0 1 3 0V14a7 7 0 0 1-7 7c-2.500 0-4-1.200-5.200-3.200L3 14.500a1.500 1.500 0 0 1 2.600-1.500L8 15.500V12',
  circuit: 'M3 12h5M16 12h5M8 8v8M12 5v14M16 8v8',
  wrench: 'M14.500 6.500a4 4 0 0 1 5-3.500l-2.500 2.500 1.500 1.500L21 4.500a4 4 0 0 1-5.500 5L7 18a2.100 2.100 0 0 1-3-3l8.500-8.500Z',
  people: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM2.500 20a6.500 6.500 0 0 1 13 0M16 4.300a3.500 3.500 0 0 1 0 6.400M18 14.500a6.500 6.500 0 0 1 3.500 5.500',
  leaf: 'M5 19C4 10 10 4 20 4c0 10-6 16-15 15ZM5 19 14 10',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM12 7v5l3 2',
  cake: 'M4 20v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7M3 20h18M4 15.500c2.700 2 5.300-2 8 0s5.300-2 8 0M12 11V7.500M12 4.500V4',
  school: 'M3 9.500 12 5l9 4.500L12 14 3 9.500ZM7 12v4.500c3 2 7 2 10 0V12M21 9.500V15',
  building: 'M5 21V4h9v17M14 10h5v11M3 21h18M8.500 8h2M8.500 12h2M8.500 16h2',
  home: 'M4 11 12 4l8 7v9H4v-9ZM10 20v-5h4v5',
  check: 'M5 12.500 10 17.500 19 7',
  chevron: 'M6 9l6 6 6-6',
  chat: 'M4 20l1.300-4A8 8 0 1 1 8.500 19L4 20ZM9 10.500h6M9 13.500h4',
} as const;

export type IconName = keyof typeof icons;
export const iconNames = Object.keys(icons) as [IconName, ...IconName[]];
