import { Car } from '../data/cars';
import { Battery, Fuel, Settings, MapPin, ChevronRight, CheckCircle2, XCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface CarListProps {
  cars: Car[];
  selectedCarId: string | null;
  onSelectCar: (carId: string) => void;
}

export function CarList({ cars, selectedCarId, onSelectCar }: CarListProps) {
  if (cars.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-gray-500">
        <MapPin className="w-12 h-12 text-gray-300 mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-1">No cars found</h3>
        <p className="text-sm">Try adjusting your filters or moving the map to a different area.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
      {cars.map((car) => (
        <div 
          key={car.id}
          onClick={() => onSelectCar(car.id)}
          className={cn(
            "bg-white rounded-xl shadow-sm border p-4 cursor-pointer transition-all hover:shadow-md",
            selectedCarId === car.id ? "border-black ring-1 ring-black" : "border-gray-200"
          )}
        >
          <div className="flex gap-4">
            <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100 relative">
              <img src={car.imageUrl} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
              <div className="absolute top-1 right-1">
                {car.available ? (
                  <div className="bg-green-500 text-white rounded-full p-0.5 shadow-sm">
                    <CheckCircle2 className="w-3 h-3" />
                  </div>
                ) : (
                  <div className="bg-gray-500 text-white rounded-full p-0.5 shadow-sm">
                    <XCircle className="w-3 h-3" />
                  </div>
                )}
              </div>
            </div>
            
            <div className="flex-1 min-w-0 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-base font-semibold text-gray-900 truncate">
                    {car.make} {car.model}
                  </h3>
                  <div className="text-right">
                    <span className="text-sm font-bold text-gray-900">${car.pricePerHour}</span>
                    <span className="text-xs text-gray-500">/hr</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                  <span className="bg-gray-100 px-2 py-0.5 rounded-full">{car.type}</span>
                  <span className="bg-gray-100 px-2 py-0.5 rounded-full">{car.fuelType}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-xs text-gray-600">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">
                    {car.fuelType === 'Electric' ? <Battery className="w-3.5 h-3.5" /> : <Fuel className="w-3.5 h-3.5" />}
                    <span>{car.fuelLevel}%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Settings className="w-3.5 h-3.5" />
                    <span>Auto</span>
                  </div>
                </div>
                
                <div className="flex items-center text-blue-600 font-medium">
                  {car.available ? 'Available' : 'Booked'}
                  <ChevronRight className="w-4 h-4 ml-0.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
