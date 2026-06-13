import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { mockNearbyStructures } from '../data/mockData';
import { ShieldCheck, ShieldAlert, Navigation } from 'lucide-react';

// Setup leaflet marker icon configurations to resolve Vite asset loading issues
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl,
  shadowUrl,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom red icon for nearby high-risk buildings
const redIcon = L.icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Custom gold/yellow icon for moderate risk
const goldIcon = L.icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-gold.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Custom green icon for safe buildings
const greenIcon = L.icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Component to handle map clicks and move marker
const MapEvents = ({ onMapClick }) => {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

const MapSelector = ({ lat, lng, address, onLocationChange, readOnly = false }) => {
  const [mapCenter, setMapCenter] = useState([lat || 40.7128, lng || -74.0060]);

  useEffect(() => {
    if (lat && lng) {
      setMapCenter([lat, lng]);
    }
  }, [lat, lng]);

  const handleMapClick = (clickLat, clickLng) => {
    if (readOnly) return;
    
    // Create mock reverse geocoding address
    const mockAddresses = [
      '38 Park Row, New York, NY 10038',
      '233 Broadway, New York, NY 10279',
      '1 Center St, New York, NY 10007',
      '140 West St, New York, NY 10007',
      '80 Pine St, New York, NY 10005'
    ];
    
    const randomAddress = mockAddresses[Math.floor((clickLat + clickLng) * 10000) % mockAddresses.length];
    const computedAddress = `Site ${clickLat.toFixed(4)}, ${clickLng.toFixed(4)} - ${randomAddress}`;
    
    onLocationChange(clickLat, clickLng, computedAddress);
  };

  const getNearbyIcon = (risk) => {
    if (risk === 'Critical' || risk === 'High-Risk') return redIcon;
    if (risk === 'Moderate-Risk') return goldIcon;
    return greenIcon;
  };

  return (
    <div className="w-full flex flex-col space-y-4">
      {/* Location Bar Coordinates & Address Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 font-sans">
            Latitude
          </label>
          <input
            type="number"
            step="0.0001"
            readOnly={readOnly}
            value={lat ? lat.toFixed(6) : ''}
            onChange={(e) => handleMapClick(parseFloat(e.target.value), lng)}
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Click map to select"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 font-sans">
            Longitude
          </label>
          <input
            type="number"
            step="0.0001"
            readOnly={readOnly}
            value={lng ? lng.toFixed(6) : ''}
            onChange={(e) => handleMapClick(lat, parseFloat(e.target.value))}
            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-850/50 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-800 dark:text-slate-100 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Click map to select"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 font-sans">
            Auto-filled Address
          </label>
          <input
            type="text"
            readOnly
            value={address || ''}
            className="w-full px-4 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-750 rounded-lg text-slate-700 dark:text-slate-300 font-sans text-sm outline-none cursor-not-allowed"
            placeholder="Tag location on map to geocode"
          />
        </div>
      </div>

      {/* Map Display & Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Map Container */}
        <div className="lg:col-span-3 h-[380px] rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-inner relative">
          <MapContainer 
            center={mapCenter} 
            zoom={16} 
            scrollWheelZoom={true}
            className="w-full h-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {lat && lng && (
              <Marker position={[lat, lng]}>
                <Popup>
                  <div className="p-1 font-sans">
                    <p className="font-bold text-xs text-blue-600">Inspection Site</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">{address}</p>
                  </div>
                </Popup>
              </Marker>
            )}

            {/* Render nearby structural coordinates */}
            {mockNearbyStructures.map((struct) => (
              <Marker 
                key={struct.id} 
                position={[struct.lat, struct.lng]}
                icon={getNearbyIcon(struct.risk)}
              >
                <Popup>
                  <div className="p-2 font-sans min-w-[150px]">
                    <p className="font-bold text-xs text-slate-800">{struct.name}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-[10px] text-slate-500">Structural Health:</span>
                      <span className="text-[10px] font-bold" style={{ color: struct.healthScore > 80 ? '#16a34a' : struct.healthScore > 60 ? '#d97706' : '#dc2626' }}>
                        {struct.healthScore}%
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-[10px] text-slate-500">Risk Assessment:</span>
                      <span className={`text-[10px] font-semibold px-1 py-0.5 rounded ${
                        struct.risk === 'Safe' 
                          ? 'bg-green-100 text-green-800' 
                          : struct.risk === 'Moderate-Risk' 
                          ? 'bg-amber-100 text-amber-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {struct.risk}
                      </span>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}

            <MapEvents onMapClick={handleMapClick} />
          </MapContainer>

          {/* Quick Guidance Info banner overlay */}
          {!readOnly && (
            <div className="absolute bottom-4 left-4 z-[500] bg-slate-900/90 text-white text-[11px] px-3 py-1.5 rounded-lg backdrop-blur shadow flex items-center space-x-2 border border-slate-700/50">
              <Navigation className="h-3 w-3 text-blue-400 animate-pulse" />
              <span>Click anywhere on the map to re-locate building marker.</span>
            </div>
          )}
        </div>

        {/* Nearby Structures List Sidebar */}
        <div className="bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-col h-[380px] overflow-hidden">
          <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">
            Nearby Infrastructure (100m)
          </h3>
          <div className="flex-1 overflow-y-auto space-y-3 pr-1">
            {mockNearbyStructures.map((struct) => (
              <div 
                key={struct.id} 
                className="bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-750 p-2.5 rounded-lg shadow-sm"
              >
                <div className="flex justify-between items-start">
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 leading-tight">
                    {struct.name}
                  </h4>
                  {struct.risk === 'Safe' ? (
                    <ShieldCheck className="h-4 w-4 text-green-500 flex-shrink-0" />
                  ) : (
                    <ShieldAlert className={`h-4 w-4 flex-shrink-0 ${struct.risk === 'Moderate-Risk' ? 'text-amber-500' : 'text-red-500'}`} />
                  )}
                </div>
                <div className="flex items-center justify-between mt-2 text-[10px] text-slate-500 dark:text-slate-400">
                  <span>Structural Safety:</span>
                  <span className={`font-semibold ${
                    struct.risk === 'Safe' 
                      ? 'text-green-600' 
                      : struct.risk === 'Moderate-Risk' 
                      ? 'text-amber-600' 
                      : 'text-red-600'
                  }`}>
                    {struct.risk} ({struct.healthScore}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 text-center">
            <span className="text-[10px] text-slate-400">Geospatial buffer radius: 150m</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapSelector;
