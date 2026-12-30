import type { Product } from '../types';

type ProductRow = [string, string, string, string, number, boolean, string, string];
const rows: ProductRow[] = [
  ['Digital Thermometer', 'Medical Devices', 'CareSense', '1 unit', 249, true, 'thermometer', 'mint'],
  ['Cotton Crepe Bandage', 'First Aid', 'Everyday Care', '1 roll · 7.5 cm', 85, true, 'bandage', 'peach'],
  ['Adhesive Bandages', 'First Aid', 'Everyday Care', '10 strips', 55, true, 'bandage', 'lavender'],
  ['Compact First Aid Kit', 'First Aid', 'CareSense', '1 kit', 399, true, 'kit', 'blue'],
  ['Soft Bristle Toothbrush', 'Oral Care', 'DailySmile', '1 unit', 69, true, 'toothbrush', 'yellow'],
  ['Gentle Baby Wipes', 'Baby Care', 'LittleNest', '72 wipes', 149, true, 'baby', 'pink'],
  ['Daily Moisturizing Lotion', 'Skin Care', 'PureKind', '200 ml', 225, true, 'lotion', 'rose'],
  ['Gentle Hand Wash', 'Hygiene Products', 'PureKind', '250 ml', 115, true, 'wash', 'aqua'],
  ['Hot Water Bag', 'Medical Devices', 'CareSense', '1 unit', 299, true, 'hotwater', 'coral'],
  ['Digital Blood Pressure Monitor', 'Medical Devices', 'CareSense', '1 unit', 1499, false, 'monitor', 'blue'],
  ['Blood Glucose Meter', 'Medical Devices', 'CareSense', '1 unit', 899, true, 'meter', 'mint'],
  ['3-Ply Face Masks', 'Hygiene Products', 'Everyday Care', '10 masks', 99, true, 'mask', 'lavender'],
  ['Alcohol-Free Hand Sanitizer', 'Hygiene Products', 'PureKind', '100 ml', 75, true, 'sanitizer', 'aqua'],
  ['Cotton Balls', 'Healthcare Essentials', 'Everyday Care', '50 g', 48, true, 'cotton', 'white'],
  ['Reusable Ice Bag', 'First Aid', 'CareSense', '1 unit', 185, true, 'ice', 'blue'],
  ['Gentle Baby Shampoo', 'Baby Care', 'LittleNest', '200 ml', 189, true, 'baby', 'yellow'],
  ['Baby Care Soft Cream', 'Baby Care', 'LittleNest', '100 g', 159, true, 'lotion', 'pink'],
  ['Aloe Skin Gel', 'Skin Care', 'PureKind', '100 g', 125, true, 'gel', 'mint'],
  ['Daily Sunscreen Lotion', 'Skin Care', 'PureKind', '50 ml', 275, true, 'lotion', 'yellow'],
  ['Nourishing Lip Balm', 'Personal Care', 'PureKind', '10 g', 65, true, 'balm', 'rose'],
  ['Soft Dental Floss', 'Oral Care', 'DailySmile', '1 pack', 120, true, 'toothbrush', 'aqua'],
  ['Mouth Rinse', 'Oral Care', 'DailySmile', '250 ml', 165, false, 'wash', 'blue'],
  ['Electrolyte Bottle', 'Wellness & Nutrition', 'Everyday Care', '500 ml', 45, true, 'bottle', 'coral'],
  ['Insulated Water Bottle', 'Wellness & Nutrition', 'CareSense', '750 ml', 349, true, 'bottle', 'mint'],
  ['Elastic Knee Support', 'Healthcare Essentials', 'CareSense', '1 unit', 325, true, 'support', 'lavender'],
  ['Walking Stick', 'Senior Citizen Care', 'CareSense', '1 unit', 599, false, 'support', 'blue'],
  ['Hot & Cold Gel Pack', 'First Aid', 'CareSense', '1 pack', 199, true, 'ice', 'aqua'],
  ['Sanitary Pads', 'Women’s Wellness', 'Everyday Care', '8 pads', 89, true, 'care', 'rose'],
  ['Cotton Ear Buds', 'Personal Care', 'Everyday Care', '100 buds', 55, true, 'cotton', 'white'],
  ['Adult Care Underpads', 'Senior Citizen Care', 'Everyday Care', '10 sheets', 299, true, 'care', 'lavender'],
  ['Body Wash', 'Personal Care', 'PureKind', '200 ml', 199, true, 'wash', 'aqua'],
  ['Non-Woven Dressing Pads', 'First Aid', 'CareSense', '10 pads', 95, true, 'bandage', 'white'],
  ['Pill Organiser', 'Senior Citizen Care', 'CareSense', '1 unit', 149, true, 'kit', 'yellow'],
  ['Handheld Mirror', 'Personal Care', 'Everyday Care', '1 unit', 110, true, 'care', 'rose'],
  ['Reusable Cloth Mask', 'Hygiene Products', 'Everyday Care', '2 masks', 125, true, 'mask', 'mint'],
  ['Gentle Face Cleanser', 'Skin Care', 'PureKind', '100 ml', 185, true, 'gel', 'blue'],
];

export const products: Product[] = rows.map(([name, category, brand, pack, price, available, icon, tone], index) => {
  const slug = String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  return {
    id: `demo-${index + 1}`,
    slug,
    name: String(name),
    category: String(category),
    brand: String(brand),
    pack: String(pack),
    price: Number(price),
    available: Boolean(available),
    icon: String(icon),
    tone: String(tone),
    description: 'A demonstration catalogue entry for everyday healthcare and personal care shopping. Refer to the product packaging for complete details.',
    labelNote: 'Illustrative product information. Verify the original label, manufacturer details, warnings and storage directions before use.',
  };
});

export const categories = [
  ['Healthcare Essentials', '✚', 'mint'], ['Personal Care', '✦', 'peach'], ['Baby Care', '♡', 'pink'],
  ['Skin Care', '◌', 'rose'], ['First Aid', '＋', 'coral'], ['Oral Care', '⌁', 'aqua'],
  ['Wellness & Nutrition', '◉', 'yellow'], ['Medical Devices', '⌁', 'blue'], ['Senior Citizen Care', '❋', 'lavender'],
  ['Women’s Wellness', '♡', 'pink'], ['Hygiene Products', '✧', 'mint'], ['Daily Care', '☼', 'peach'],
] as const;
