
import { Brand, City } from './types';

export const PHONE_NUMBER = "(316) 204-4111";
export const EMAIL = "jacktheteststripguy@gmail.com";
export const WEBSITE = "cash4diabeticstrips-wichita.com";
export const FB_RECOMMENDATION = "92% recommend on Facebook";

export const CITIES: City[] = [
  { name: "Wichita" },
  { name: "Andover" },
  { name: "Derby" },
  { name: "Newton" },
  { name: "Arkansas City" },
  { name: "Park City" },
  { name: "Wellington" },
  { name: "Goddard" },
  { name: "Augusta" },
  { name: "Mulvane" }
];

export const BRANDS: Brand[] = [
  { name: "Accu-Chek", category: 'test-strip', image: "https://picsum.photos/seed/accu/200/200" },
  { name: "FreeStyle", category: 'test-strip', image: "https://picsum.photos/seed/free/200/200" },
  { name: "OneTouch", category: 'test-strip', image: "https://picsum.photos/seed/one/200/200" },
  { name: "Contour Next", category: 'test-strip', image: "https://picsum.photos/seed/contour/200/200" },
  { name: "Dexcom G6/G7", category: 'sensor', image: "https://picsum.photos/seed/dexcom/200/200" },
  { name: "Omnipod", category: 'sensor', image: "https://picsum.photos/seed/omnipod/200/200" },
  { name: "Guardian", category: 'sensor', image: "https://picsum.photos/seed/guardian/200/200" }
];
