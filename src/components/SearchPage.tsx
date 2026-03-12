import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Map } from './Map';
import { Filters } from './Filters';
import { CarList } from './CarList';
import { CarDetails } from './CarDetails';
import { SearchBar } from './SearchBar';
import { DUMMY_CARS } from '../data/cars';
import { SlidersHorizontal, Map as MapIcon, List as ListIcon } from 'lucide-react';
import { cn } from '../lib/utils';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  
  const selectedCarId = searchParams.get('selectedCar');

  // Map state
  const [center, setCenter] = useState<[number, number]>([40.7128, -74.0060]);
  const [zoom, setZoom] = useState(13);

  const setSelectedCarId = (id: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (id) {
      newParams.set('selectedCar', id);
      const car = DUMMY_CARS.find(c => c.id === id);
      if (car) {
        // Zoom in slightly when a car is selected
        const newZoom = Math.max(zoom, 15);
        newParams.set('lat', car.lat.toFixed(4));
        newParams.set('lng', car.lng.toFixed(4));
        newParams.set('zoom', newZoom.toString());
        setCenter([car.lat, car.lng]);
        setZoom(newZoom);
      }
    } else {
      if (id === selectedCarId) return; // Avoid redundant updates when deselecting
      newParams.delete('selectedCar');
    }
    setSearchParams(newParams);
  };

  // Sync URL state
  useEffect(() => {
    const lat = searchParams.get('lat');
    const lng = searchParams.get('lng');
    const z = searchParams.get('zoom');
    const selectedCarIdParam = searchParams.get('selectedCar');
    
    if (lat && lng) {
      const parsedLat = parseFloat(lat);
      const parsedLng = parseFloat(lng);
      if (parsedLat.toFixed(4) !== center[0].toFixed(4) || parsedLng.toFixed(4) !== center[1].toFixed(4)) {
        setCenter([parsedLat, parsedLng]);
      }
    } else if (selectedCarIdParam) {
      // If no lat/lng in URL but a car is selected (e.g. direct link), center on the car
      const car = DUMMY_CARS.find(c => c.id === selectedCarIdParam);
      if (car) {
        if (car.lat.toFixed(4) !== center[0].toFixed(4) || car.lng.toFixed(4) !== center[1].toFixed(4)) {
          setCenter([car.lat, car.lng]);
          setZoom(15);
        }
      }
    }
    
    if (z) {
      const parsedZ = parseFloat(z);
      if (parsedZ !== zoom) {
        setZoom(parsedZ);
      }
    }
  }, [searchParams, center, zoom]);

  const handleBoundsChange = (newCenter: [number, number], newZoom: number) => {
    const roundedZoom = Math.round(newZoom * 100) / 100;
    setCenter(newCenter);
    setZoom(roundedZoom);
    
    const newParams = new URLSearchParams(searchParams);
    newParams.set('lat', newCenter[0].toFixed(4));
    newParams.set('lng', newCenter[1].toFixed(4));
    newParams.set('zoom', roundedZoom.toString());
    setSearchParams(newParams, { replace: true });
  };

  const filteredCars = useMemo(() => {
    const types = searchParams.getAll('type');
    const fuels = searchParams.getAll('fuel');
    const features = searchParams.getAll('feature');

    return DUMMY_CARS.filter(car => {
      if (types.length > 0 && !types.includes(car.type)) return false;
      if (fuels.length > 0 && !fuels.includes(car.fuelType)) return false;
      if (features.length > 0 && !features.every(f => car.features.includes(f))) return false;
      return true;
    });
  }, [searchParams]);

  const selectedCar = useMemo(() => 
    selectedCarId ? DUMMY_CARS.find(c => c.id === selectedCarId) : null
  , [selectedCarId]);

  return (
    <div className="h-screen w-full flex flex-col bg-white overflow-hidden">
      {/* Top Navigation Bar */}
      <header className="relative flex-shrink-0 border-b border-gray-200 bg-white z-[9999] px-4 py-3 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex-1 max-w-2xl">
            <SearchBar 
              onLocationSelect={(lat, lng) => {
                setCenter([lat, lng]);
                setZoom(13);
                
                const newParams = new URLSearchParams(searchParams);
                newParams.set('lat', lat.toFixed(4));
                newParams.set('lng', lng.toFixed(4));
                newParams.set('zoom', '13');
                setSearchParams(newParams);
              }} 
            />
          </div>
          
          <button 
            onClick={() => setShowFilters(true)}
            className="flex items-center justify-center w-12 h-12 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex-shrink-0 relative"
          >
            <SlidersHorizontal className="w-5 h-5 text-gray-700" />
            {(searchParams.getAll('type').length > 0 || searchParams.getAll('fuel').length > 0 || searchParams.getAll('feature').length > 0) && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-black rounded-full border-2 border-white"></span>
            )}
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Mobile View Toggle */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 md:hidden flex bg-white rounded-full shadow-md border border-gray-200 p-1">
          <button 
            onClick={() => setViewMode('map')}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2 transition-colors",
              viewMode === 'map' ? "bg-black text-white" : "text-gray-600 hover:bg-gray-100"
            )}
          >
            <MapIcon className="w-4 h-4" /> Map
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium flex items-center gap-2 transition-colors",
              viewMode === 'list' ? "bg-black text-white" : "text-gray-600 hover:bg-gray-100"
            )}
          >
            <ListIcon className="w-4 h-4" /> List
          </button>
        </div>

        {/* Filters Sidebar (Desktop) / Modal (Mobile) */}
        {showFilters && (
          <div className="absolute inset-0 z-50 flex md:relative md:z-10 md:w-80 md:flex-shrink-0">
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm md:hidden" onClick={() => setShowFilters(false)} />
            <Filters onClose={() => setShowFilters(false)} />
          </div>
        )}

        {/* List View (Desktop always visible unless CarDetails is shown, Mobile toggleable) */}
        {!selectedCar && (
          <div className={cn(
            "w-full md:w-[400px] flex-shrink-0 flex flex-col bg-white border-r border-gray-200 z-10",
            viewMode === 'list' ? "block" : "hidden md:flex"
          )}>
            <div className="p-4 border-b border-gray-100 bg-white sticky top-0 z-10">
              <h2 className="text-lg font-bold text-gray-900">{filteredCars.length} cars available</h2>
              <p className="text-sm text-gray-500">Near your location</p>
            </div>
            <CarList 
              cars={filteredCars} 
              selectedCarId={selectedCarId} 
              onSelectCar={(id) => {
                setSelectedCarId(id);
                if (window.innerWidth < 768) {
                  setViewMode('map'); // Switch to map on mobile when selecting a car to see details
                }
              }} 
            />
          </div>
        )}

        {/* Car Details Overlay */}
        {selectedCar && (
          <>
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden" onClick={() => setSelectedCarId(null)} />
            <div className="fixed inset-x-0 bottom-0 z-50 md:relative md:inset-auto md:z-10 md:w-[400px] md:flex-shrink-0 md:h-full">
              <CarDetails car={selectedCar} onClose={() => setSelectedCarId(null)} />
            </div>
          </>
        )}

        {/* Map View */}
        <div className={cn(
          "flex-1 relative bg-gray-100",
          viewMode === 'map' ? "block" : "hidden md:block"
        )}>
          <Map 
            cars={filteredCars} 
            selectedCarId={selectedCarId} 
            onSelectCar={setSelectedCarId}
            center={center}
            zoom={zoom}
            onBoundsChange={handleBoundsChange}
          />
        </div>
      </div>
    </div>
  );
}
