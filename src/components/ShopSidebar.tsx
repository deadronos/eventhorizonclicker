import React from 'react';
import { useGameStore } from '../store/gameStore';
import { HARVESTERS, UPGRADES } from '../game/constants';
import './ShopSidebar.css';
import Decimal from 'break_infinity.js';

export const ShopSidebar: React.FC = () => {
  const { 
    mass, 
    harvesterCounts, 
    purchasedUpgrades, 
    buyHarvester, 
    buyUpgrade, 
    getHarvesterCost 
  } = useGameStore();

  const formatCost = (val: Decimal) => {
    if (val.gte(1000000)) return val.toExponential(2);
    return val.toFixed(0);
  };

  return (
    <div className="shop-sidebar">
      <div className="shop-section">
        <h2 className="orbitron">Upgrades</h2>
        <div className="upgrade-list">
          {UPGRADES.map(u => {
            const purchased = purchasedUpgrades[u.id];
            const canAfford = mass.gte(u.cost) && !purchased;
            return (
              <button 
                key={u.id}
                className={`shop-item upgrade-item ${purchased ? 'purchased' : ''}`}
                disabled={!canAfford || purchased}
                onClick={() => buyUpgrade(u.id)}
              >
                <div className="item-header">
                  <span className="item-name">{u.name}</span>
                  <span className="item-cost">{purchased ? 'OWNED' : `${formatCost(u.cost)} kg`}</span>
                </div>
                <div className="item-desc">{u.description}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="shop-section">
        <h2 className="orbitron">Harvesters</h2>
        <div className="harvester-list">
          {HARVESTERS.map(h => {
            const cost = getHarvesterCost(h.id);
            const count = harvesterCounts[h.id] || 0;
            const canAfford = mass.gte(cost);
            return (
              <button 
                key={h.id}
                className="shop-item harvester-item"
                disabled={!canAfford}
                onClick={() => buyHarvester(h.id)}
              >
                <div className="item-header">
                  <span className="item-name">{h.name} <span className="item-count">({count})</span></span>
                  <span className="item-cost">{formatCost(cost)} kg</span>
                </div>
                <div className="item-desc">
                  Yield: {formatCost(h.baseProduction)} kg/s
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
