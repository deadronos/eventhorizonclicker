import Decimal from 'break_infinity.js';

export interface Harvester {
  id: string;
  name: string;
  baseCost: Decimal;
  baseProduction: Decimal; // Mass per second
  costMultiplier: number;
}

export const HARVESTERS: Harvester[] = [
  { id: 'asteroid_belt', name: 'Asteroid Belt', baseCost: new Decimal(10), baseProduction: new Decimal(1), costMultiplier: 1.15 },
  { id: 'lunar_harvester', name: 'Lunar Harvester', baseCost: new Decimal(100), baseProduction: new Decimal(10), costMultiplier: 1.15 },
  { id: 'planetary_siphon', name: 'Planetary Siphon', baseCost: new Decimal(1100), baseProduction: new Decimal(80), costMultiplier: 1.15 },
  { id: 'star_eater', name: 'Star Eater', baseCost: new Decimal(12000), baseProduction: new Decimal(470), costMultiplier: 1.15 },
  { id: 'galactic_maw', name: 'Galactic Maw', baseCost: new Decimal(130000), baseProduction: new Decimal(2600), costMultiplier: 1.15 },
];

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  cost: Decimal;
}

export const UPGRADES: Upgrade[] = [
  { id: 'hawking_radiation', name: 'Hawking Radiation', description: 'Increases Mass gained per click by +1', cost: new Decimal(50) },
  { id: 'gravitational_constant', name: 'Gravitational Constant', description: 'Multiplies all automated harvester production by 2x', cost: new Decimal(1000) },
  { id: 'dark_matter_infusion', name: 'Dark Matter Infusion', description: '10% chance to Crit on click (10x regular yield)', cost: new Decimal(5000) },
  { id: 'wormhole_routing', name: 'Wormhole Routing', description: 'Increases global production speed by 50%', cost: new Decimal(50000) },
];
