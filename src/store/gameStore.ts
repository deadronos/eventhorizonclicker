import { create } from 'zustand';
import Decimal from 'break_infinity.js';
import { HARVESTERS, UPGRADES } from '../game/constants';

interface GameState {
  mass: Decimal;
  totalMassEarned: Decimal;
  clickPower: Decimal;
  
  harvesterCounts: Record<string, number>;
  purchasedUpgrades: Record<string, boolean>;
  
  lastSaveTime: number;
  
  // Actions
  clickSingularity: () => void;
  buyHarvester: (id: string) => void;
  buyUpgrade: (id: string) => void;
  tick: (deltaSeconds: number) => void;
  
  saveGame: () => void;
  loadGame: () => void;
  getHarvesterCost: (id: string) => Decimal;
}

export const useGameStore = create<GameState>((set, get) => ({
  mass: new Decimal(0),
  totalMassEarned: new Decimal(0),
  clickPower: new Decimal(1),
  
  harvesterCounts: {},
  purchasedUpgrades: {},
  
  lastSaveTime: Date.now(),

  getHarvesterCost: (id: string) => {
    const harvester = HARVESTERS.find(h => h.id === id);
    if (!harvester) return new Decimal(0);
    const count = get().harvesterCounts[id] || 0;
    return harvester.baseCost.times(Decimal.pow(harvester.costMultiplier, count));
  },

  clickSingularity: () => {
    set((state) => {
      let yieldAmount = new Decimal(state.clickPower);
      
      // Upgrade: Hawking Radiation
      if (state.purchasedUpgrades['hawking_radiation']) {
        yieldAmount = yieldAmount.plus(1);
      }
      
      // Upgrade: Dark Matter Infusion
      if (state.purchasedUpgrades['dark_matter_infusion']) {
        if (Math.random() < 0.1) {
          yieldAmount = yieldAmount.times(10);
        }
      }

      return {
        mass: state.mass.plus(yieldAmount),
        totalMassEarned: state.totalMassEarned.plus(yieldAmount),
      };
    });
  },

  buyHarvester: (id: string) => {
    set((state) => {
      const cost = get().getHarvesterCost(id);
      if (state.mass.gte(cost)) {
        return {
          mass: state.mass.minus(cost),
          harvesterCounts: {
            ...state.harvesterCounts,
            [id]: (state.harvesterCounts[id] || 0) + 1
          }
        };
      }
      return state;
    });
  },

  buyUpgrade: (id: string) => {
    set((state) => {
      if (state.purchasedUpgrades[id]) return state; // already bought
      const upgrade = UPGRADES.find(u => u.id === id);
      if (upgrade && state.mass.gte(upgrade.cost)) {
        return {
          mass: state.mass.minus(upgrade.cost),
          purchasedUpgrades: {
            ...state.purchasedUpgrades,
            [id]: true
          }
        };
      }
      return state;
    });
  },

  tick: (deltaSeconds: number) => {
    set((state) => {
      let productionPerSecond = new Decimal(0);
      
      // Calculate production from harvesters
      HARVESTERS.forEach(harvester => {
        const count = state.harvesterCounts[harvester.id] || 0;
        productionPerSecond = productionPerSecond.plus(harvester.baseProduction.times(count));
      });

      // Upgrade: Gravitational Constant
      if (state.purchasedUpgrades['gravitational_constant']) {
        productionPerSecond = productionPerSecond.times(2);
      }

      // Upgrade: Wormhole Routing
      if (state.purchasedUpgrades['wormhole_routing']) {
        productionPerSecond = productionPerSecond.times(1.5);
      }

      const generatedMass = productionPerSecond.times(deltaSeconds);

      return {
        mass: state.mass.plus(generatedMass),
        totalMassEarned: state.totalMassEarned.plus(generatedMass)
      };
    });
  },

  saveGame: () => {
    const state = get();
    // Serialize state
    const serializedState = {
      mass: state.mass.toString(),
      totalMassEarned: state.totalMassEarned.toString(),
      clickPower: state.clickPower.toString(),
      harvesterCounts: state.harvesterCounts,
      purchasedUpgrades: state.purchasedUpgrades,
      lastSaveTime: Date.now()
    };
    localStorage.setItem('eventHorizonSave', JSON.stringify(serializedState));
  },

  loadGame: () => {
    const saved = localStorage.getItem('eventHorizonSave');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        set({
          mass: new Decimal(parsed.mass || 0),
          totalMassEarned: new Decimal(parsed.totalMassEarned || 0),
          clickPower: new Decimal(parsed.clickPower || 1),
          harvesterCounts: parsed.harvesterCounts || {},
          purchasedUpgrades: parsed.purchasedUpgrades || {},
          lastSaveTime: parsed.lastSaveTime || Date.now()
        });
      } catch (e) {
        console.error('Failed to load save file', e);
      }
    }
  }
}));
