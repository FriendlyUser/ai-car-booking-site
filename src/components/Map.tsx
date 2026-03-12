import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, ZoomControl } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
import L from 'leaflet';
import { Car } from '../data/cars';
import { useNavigate, useSearchParams } from 'react-router-dom';

// Fix Leaflet's default icon path issues with Webpack/Vite
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const createClusterCustomIcon = function (cluster: any) {
  return L.divIcon({
    html: `<div class="flex items-center justify-center w-10 h-10 rounded-full bg-black text-white font-bold text-sm shadow-md border-2 border-white"><span>${cluster.getChildCount()}</span></div>`,
    className: 'custom-marker-cluster',
    iconSize: L.point(40, 40, true),
  });
};

const createCustomIcon = (car: Car, isSelected: boolean) => {
  const bgColor = isSelected ? 'bg-black' : (car.available ? 'bg-green-600' : 'bg-gray-400');
  const textColor = 'text-white';
  const scale = isSelected ? 'scale-110 z-50' : 'scale-100';
  
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div class="flex items-center justify-center px-2 py-1 rounded-full shadow-md font-bold text-sm transition-transform ${bgColor} ${textColor} ${scale}" style="white-space: nowrap;">
        $${car.pricePerHour}
      </div>
    `,
    iconSize: [40, 28],
    iconAnchor: [20, 14],
  });
};

interface MapProps {
  cars: Car[];
  selectedCarId: string | null;
  onSelectCar: (carId: string) => void;
  center: [number, number];
  zoom: number;
  onBoundsChange: (center: [number, number], zoom: number) => void;
}

function MapUpdater({ center, zoom, onBoundsChange }: { center: [number, number], zoom: number, onBoundsChange: (center: [number, number], zoom: number) => void }) {
  const map = useMap();
  const targetCenter = useRef(center);
  const targetZoom = useRef(zoom);
  
  useEffect(() => {
    // Only trigger flyTo if the props actually changed to new values
    if (center[0] === targetCenter.current[0] && 
        center[1] === targetCenter.current[1] && 
        zoom === targetZoom.current) {
      return;
    }
    
    targetCenter.current = center;
    targetZoom.current = zoom;

    const currentCenter = map.getCenter();
    const currentZoom = map.getZoom();
    
    const latDiff = Math.abs(currentCenter.lat - center[0]);
    const lngDiff = Math.abs(currentCenter.lng - center[1]);
    const zoomDiff = Math.abs(currentZoom - zoom);
    
    if (latDiff > 0.0001 || lngDiff > 0.0001 || zoomDiff > 0.05) {
      const isZoomingOut = currentZoom > zoom;
      map.flyTo(center, zoom, { 
        animate: true, 
        duration: isZoomingOut ? 0.4 : 0.8,
        easeLinearity: 0.25
      });
    }
  }, [center, zoom, map]);

  useEffect(() => {
    const handleMoveEnd = () => {
      const newCenter = map.getCenter();
      const newZoom = map.getZoom();
      onBoundsChange([newCenter.lat, newCenter.lng], newZoom);
    };
    
    map.on('moveend', handleMoveEnd);
    return () => {
      map.off('moveend', handleMoveEnd);
    };
  }, [map, onBoundsChange]);

  // Handle resize / visibility changes
  useEffect(() => {
    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    
    const container = map.getContainer();
    resizeObserver.observe(container);
    
    return () => {
      resizeObserver.disconnect();
    };
  }, [map]);

  return null;
}

export function Map({ cars, selectedCarId, onSelectCar, center, zoom, onBoundsChange }: MapProps) {
  return (
    <div className="w-full h-full z-0">
      <MapContainer 
        center={center} 
        zoom={zoom} 
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        <ZoomControl position="bottomright" />
        <MapUpdater center={center} zoom={zoom} onBoundsChange={onBoundsChange} />
        
        <MarkerClusterGroup
          chunkedLoading
          iconCreateFunction={createClusterCustomIcon}
          maxClusterRadius={50}
          spiderfyOnMaxZoom={true}
          showCoverageOnHover={false}
          zoomToBoundsOnClick={false}
          onClick={(e: any) => {
            const cluster = e.layer;
            const map = cluster._group ? cluster._group._map : cluster._map;
            if (map && cluster.getBounds) {
              map.flyToBounds(cluster.getBounds(), {
                animate: true,
                duration: 1.5,
                easeLinearity: 0.25
              });
            } else if (cluster && cluster.zoomToBounds) {
              cluster.zoomToBounds({ padding: [20, 20] });
            }
          }}
        >
          {cars.map(car => (
            <Marker 
              key={car.id} 
              position={[car.lat, car.lng]}
              icon={createCustomIcon(car, selectedCarId === car.id)}
              eventHandlers={{
                click: () => onSelectCar(car.id)
              }}
            >
              {/* We don't use Popup here because we want to show details in a bottom sheet / side panel */}
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
}
