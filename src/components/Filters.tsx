import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X, Filter, ChevronDown, Check } from 'lucide-react';
import { cn } from '../lib/utils';

interface FiltersProps {
  onClose: () => void;
}

const VEHICLE_TYPES = ['Sedan', 'SUV', 'Hatchback', 'Truck'];
const FUEL_TYPES = ['Gasoline', 'Hybrid', 'Electric'];
const FEATURES = ['pet-friendly', 'bluetooth', 'roof-rack', 'autopilot', 'awd'];

export function Filters({ onClose }: FiltersProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const selectedTypes = searchParams.getAll('type');
  const selectedFuel = searchParams.getAll('fuel');
  const selectedFeatures = searchParams.getAll('feature');

  const toggleParam = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    const existing = newParams.getAll(key);
    
    if (existing.includes(value)) {
      newParams.delete(key);
      existing.filter(v => v !== value).forEach(v => newParams.append(key, v));
    } else {
      newParams.append(key, value);
    }
    
    setSearchParams(newParams);
  };

  return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col md:relative md:w-80 md:h-full md:border-r md:border-gray-200">
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Filter className="w-5 h-5" />
          Filters
        </h2>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full md:hidden">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Vehicle Type */}
        <section>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Vehicle Type</h3>
          <div className="space-y-2">
            {VEHICLE_TYPES.map(type => (
              <label key={type} className="flex items-center gap-3 cursor-pointer">
                <div className={cn(
                  "w-5 h-5 rounded border flex items-center justify-center",
                  selectedTypes.includes(type) ? "bg-black border-black text-white" : "border-gray-300"
                )}>
                  {selectedTypes.includes(type) && <Check className="w-3 h-3" />}
                </div>
                <span className="text-sm text-gray-700">{type}</span>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={selectedTypes.includes(type)}
                  onChange={() => toggleParam('type', type)}
                />
              </label>
            ))}
          </div>
        </section>

        {/* Fuel Type */}
        <section>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Fuel Type</h3>
          <div className="space-y-2">
            {FUEL_TYPES.map(fuel => (
              <label key={fuel} className="flex items-center gap-3 cursor-pointer">
                <div className={cn(
                  "w-5 h-5 rounded border flex items-center justify-center",
                  selectedFuel.includes(fuel) ? "bg-black border-black text-white" : "border-gray-300"
                )}>
                  {selectedFuel.includes(fuel) && <Check className="w-3 h-3" />}
                </div>
                <span className="text-sm text-gray-700">{fuel}</span>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={selectedFuel.includes(fuel)}
                  onChange={() => toggleParam('fuel', fuel)}
                />
              </label>
            ))}
          </div>
        </section>

        {/* Features */}
        <section>
          <h3 className="text-sm font-medium text-gray-900 mb-3">Features</h3>
          <div className="space-y-2">
            {FEATURES.map(feature => (
              <label key={feature} className="flex items-center gap-3 cursor-pointer">
                <div className={cn(
                  "w-5 h-5 rounded border flex items-center justify-center",
                  selectedFeatures.includes(feature) ? "bg-black border-black text-white" : "border-gray-300"
                )}>
                  {selectedFeatures.includes(feature) && <Check className="w-3 h-3" />}
                </div>
                <span className="text-sm text-gray-700 capitalize">{feature.replace('-', ' ')}</span>
                <input 
                  type="checkbox" 
                  className="hidden" 
                  checked={selectedFeatures.includes(feature)}
                  onChange={() => toggleParam('feature', feature)}
                />
              </label>
            ))}
          </div>
        </section>
      </div>

      <div className="p-4 border-t border-gray-200 bg-gray-50 flex gap-3">
        <button 
          onClick={() => {
            const newParams = new URLSearchParams(searchParams);
            newParams.delete('type');
            newParams.delete('fuel');
            newParams.delete('feature');
            setSearchParams(newParams);
          }}
          className="flex-1 py-2.5 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          Clear all
        </button>
        <button 
          onClick={onClose}
          className="flex-1 py-2.5 px-4 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-900 md:hidden"
        >
          Show results
        </button>
      </div>
    </div>
  );
}
