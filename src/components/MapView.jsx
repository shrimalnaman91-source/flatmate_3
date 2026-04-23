import React, { useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { fmtRent, bhkBand } from '../utils/format';
import ListingPopup from './ListingPopup';

const BANGALORE_CENTER = [12.9716, 77.5946];

/**
 * Build a DivIcon showing the rent as a pill.
 * Cached per (band + label) so we don't create thousands of duplicates.
 */
const iconCache = new Map();
function priceIcon(rent) {
  const band = bhkBand(rent);
  const label = fmtRent(rent);
  const key = band + '|' + label;
  let icon = iconCache.get(key);
  if (!icon) {
    icon = L.divIcon({
      className: '',
      html: `<div class="price-marker ${band}">${label}</div>`,
      iconSize: [50, 22],
      iconAnchor: [25, 11],
    });
    iconCache.set(key, icon);
  }
  return icon;
}

/**
 * Custom cluster icon coloured by count.
 */
function clusterIcon(cluster) {
  const count = cluster.getChildCount();
  const size = count < 10 ? 'small' : count < 50 ? 'medium' : 'large';
  return L.divIcon({
    html: `<div class="cluster-marker ${size}">${count}</div>`,
    className: '',
    iconSize: L.point(40, 40, true),
  });
}

export default function MapView({ listings }) {
  // Remount the cluster group when the listing set changes.
  // The plugin doesn't deeply reconcile children, so this is the
  // cleanest way to apply filters without stale markers.
  const clusterKey = useMemo(
    () => `cluster-${listings.length}-${listings[0]?.id || 'empty'}`,
    [listings]
  );

  return (
    <div className="map-wrapper">
      <MapContainer
        center={BANGALORE_CENTER}
        zoom={11}
        minZoom={9}
        maxZoom={18}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          subdomains="abcd"
        />
        <MarkerClusterGroup
          key={clusterKey}
          chunkedLoading
          maxClusterRadius={50}
          disableClusteringAtZoom={16}
          showCoverageOnHover={false}
          spiderfyOnMaxZoom
          iconCreateFunction={clusterIcon}
        >
          {listings.map((p) => (
            <Marker
              key={p.id}
              position={[p.lat, p.lng]}
              icon={priceIcon(p.rent)}
            >
              <Popup minWidth={240} maxWidth={280}>
                <ListingPopup listing={p} />
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
}
