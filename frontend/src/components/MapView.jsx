import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { PriorityBadge } from './PriorityBadge';
import { StatusBadge } from './StatusBadge';
import { Eye } from 'lucide-react';
import { Link } from 'react-router-dom';

const createCustomIcon = (priority) => {
  let color = '#0284c7'; // default blue
  if (priority === 'HIGH') color = '#e11d48'; // red
  if (priority === 'MEDIUM') color = '#d97706'; // orange
  if (priority === 'LOW') color = '#059669'; // green

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${color}" width="36" height="36" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3" fill="#ffffff"></circle>
  </svg>`;

  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: svg,
    iconSize: [36, 36],
    iconAnchor: [18, 36],
    popupAnchor: [0, -32]
  });
};

export const MapView = ({ issues = [], center = [17.4486, 78.3742], zoom = 13, height = "500px" }) => {
  return (
    <div style={{ height }} className="w-full rounded-xl overflow-hidden shadow-sm border border-slate-200">
      <MapContainer center={center} zoom={zoom} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {issues.map((issue) => (
          <Marker
            key={issue.id}
            position={[issue.latitude, issue.longitude]}
            icon={createCustomIcon(issue.priority)}
          >
            <Popup className="civic-popup">
              <div className="w-64 p-1 space-y-2">
                <img src={issue.imageUrl} alt={issue.title} className="w-full h-32 object-cover rounded-md" />
                <div className="flex items-center justify-between gap-1 mt-1">
                  <StatusBadge status={issue.status} />
                  <PriorityBadge priority={issue.priority} />
                </div>
                <h4 className="font-bold text-sm text-slate-900 line-clamp-1">{issue.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{issue.description}</p>
                <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-100">
                  <span className="font-semibold text-slate-700">Score: {issue.impactScore}/100</span>
                  <Link
                    to={`/citizen/issues/${issue.id}`}
                    className="inline-flex items-center text-sky-600 font-semibold hover:underline text-xs"
                  >
                    Details <Eye className="w-3 h-3 ml-1" />
                  </Link>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
