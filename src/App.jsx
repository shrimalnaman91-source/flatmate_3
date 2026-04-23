import React, { useMemo, useState } from 'react';
import listingsData from './data/listings.json';
import MapView from './components/MapView';
import FilterBar from './components/FilterBar';
import { fmtRent } from './utils/format';

export default function App() {
  const [bhkFilter, setBhkFilter] = useState('all');

  const filtered = useMemo(() => {
    if (bhkFilter === 'all') return listingsData;
    if (bhkFilter === '4BHK') {
      return listingsData.filter(
        (l) => l.bhk === '4BHK' || l.bhk === '4+BHK'
      );
    }
    return listingsData.filter((l) => l.bhk === bhkFilter);
  }, [bhkFilter]);

  const medianRent = useMemo(() => {
    const rents = filtered.map((l) => l.rent).filter(Boolean).sort((a, b) => a - b);
    if (!rents.length) return 0;
    return rents[Math.floor(rents.length / 2)];
  }, [filtered]);

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Bangalore Flatmate Map</h1>
          <div className="sub">Click clusters to zoom · Click markers for details</div>
        </div>
        <FilterBar value={bhkFilter} onChange={setBhkFilter} />
        <div className="header-stats">
          <span>Showing: <b>{filtered.length.toLocaleString()}</b></span>
          <span>Median: <b>{fmtRent(medianRent)}</b></span>
        </div>
      </header>
      <MapView listings={filtered} />
    </div>
  );
}
