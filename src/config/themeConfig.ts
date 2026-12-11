export interface Theme {
  label: string;
  className: string;
  hex?: string;
};

export const themeConfig: Theme[] = [
  { label: 'Default', className: 'background', hex: "#D0D5D8" },
  { label: 'Night', className: 'background-nighttime', hex: "#3D3F62" },
  { label: 'Spring', className: 'background-spring', hex: "#7C99D4" },
  { label: 'Summer', className: 'background-summer', hex: "#4A88E1" },
  { label: 'Autumn', className: 'background-autumn', hex: "#7AA8DA" },
  { label: 'Winter', className: 'background-winter', hex: "#80B0E2" },
];

export const preload_images = [
  '/background.webp',
  '/backgroundNighttime.webp',
  '/spring.webp',
  '/summer.webp',
  '/autumn.webp',
  '/winter.webp',
];