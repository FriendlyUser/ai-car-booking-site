import { Car } from '../data/cars';
import { X, MapPin, Calendar, Clock, CheckCircle2, ShieldCheck, Fuel, Battery, Settings, Info } from 'lucide-react';
import { cn } from '../lib/utils';
import { useState } from 'react';

interface CarDetailsProps {
  car: Car;
  onClose: () => void;
}

export function CarDetails({ car, onClose }: CarDetailsProps) {
  const [bookingStep, setBookingStep] = useState<1 | 2 | 3>(1);

  return (
    <div className="bg-white rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] md:rounded-none md:shadow-none md:border-l md:border-gray-200 flex flex-col h-full max-h-[90vh] md:max-h-full transition-transform duration-300 ease-in-out">
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900">
          {bookingStep === 1 ? 'Vehicle Details' : bookingStep === 2 ? 'Confirm Booking' : 'Booking Confirmed'}
        </h2>
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <X className="w-5 h-5 text-gray-500" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {bookingStep === 1 && (
          <div className="p-4 space-y-6">
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-gray-100 relative">
              <img src={car.imageUrl} alt={`${car.make} ${car.model}`} className="w-full h-full object-cover" />
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                ${car.pricePerHour}/hr
              </div>
            </div>

            <div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{car.make} {car.model}</h1>
                  <p className="text-gray-500">{car.plateNumber} • {car.type}</p>
                </div>
                <div className={cn(
                  "px-3 py-1 rounded-full text-sm font-medium",
                  car.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                )}>
                  {car.available ? 'Available Now' : 'Currently Booked'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-gray-50 rounded-xl p-3 flex flex-col items-center justify-center text-center">
                {car.fuelType === 'Electric' ? <Battery className="w-5 h-5 text-gray-600 mb-1" /> : <Fuel className="w-5 h-5 text-gray-600 mb-1" />}
                <span className="text-sm font-medium text-gray-900">{car.fuelLevel}%</span>
                <span className="text-xs text-gray-500">{car.fuelType}</span>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 flex flex-col items-center justify-center text-center">
                <Settings className="w-5 h-5 text-gray-600 mb-1" />
                <span className="text-sm font-medium text-gray-900">Auto</span>
                <span className="text-xs text-gray-500">Transmission</span>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 flex flex-col items-center justify-center text-center">
                <MapPin className="w-5 h-5 text-gray-600 mb-1" />
                <span className="text-sm font-medium text-gray-900">0.2 mi</span>
                <span className="text-xs text-gray-500">Distance</span>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Features</h3>
              <div className="flex flex-wrap gap-2">
                {car.features.map(feature => (
                  <span key={feature} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm capitalize">
                    {feature.replace('-', ' ')}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 flex gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-medium text-blue-900 mb-1">Included in your trip</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Insurance & roadside assistance</li>
                  <li>• 200 miles per day</li>
                  <li>• Fuel/charging costs</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {bookingStep === 2 && (
          <div className="p-4 space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <img src={car.imageUrl} alt="" className="w-16 h-16 rounded-xl object-cover" />
              <div>
                <h3 className="font-semibold text-gray-900">{car.make} {car.model}</h3>
                <p className="text-sm text-gray-500">{car.plateNumber}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-start gap-3 mb-4">
                  <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Today, 2:00 PM</p>
                    <p className="text-xs text-gray-500">Pick up</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Today, 4:00 PM</p>
                    <p className="text-xs text-gray-500">Return (2 hours)</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">123 Main St, New York, NY</p>
                    <p className="text-xs text-gray-500">Pick up & Return location</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Trip price (2 hrs x ${car.pricePerHour})</span>
                  <span className="font-medium text-gray-900">${car.pricePerHour * 2}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Taxes & Fees</span>
                  <span className="font-medium text-gray-900">$4.50</span>
                </div>
                <div className="flex justify-between text-base font-bold pt-2 border-t border-gray-100">
                  <span className="text-gray-900">Total</span>
                  <span className="text-gray-900">${(car.pricePerHour * 2) + 4.5}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {bookingStep === 3 && (
          <div className="p-8 flex flex-col items-center justify-center text-center h-full space-y-4">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-2">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Booking Confirmed!</h2>
            <p className="text-gray-500">
              Your {car.make} {car.model} is reserved. You can unlock it using the app when you arrive.
            </p>
            <div className="bg-gray-50 rounded-xl p-4 w-full mt-4 text-left">
              <p className="text-sm text-gray-500 mb-1">Reservation ID</p>
              <p className="font-mono font-medium text-gray-900">#RES-{Math.random().toString(36).substr(2, 8).toUpperCase()}</p>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-100 bg-white">
        {bookingStep === 1 && (
          <button 
            onClick={() => setBookingStep(2)}
            disabled={!car.available}
            className={cn(
              "w-full py-3.5 rounded-xl font-semibold text-white transition-colors",
              car.available ? "bg-black hover:bg-gray-900" : "bg-gray-300 cursor-not-allowed"
            )}
          >
            {car.available ? 'Continue to Book' : 'Not Available'}
          </button>
        )}
        {bookingStep === 2 && (
          <div className="flex gap-3">
            <button 
              onClick={() => setBookingStep(1)}
              className="px-6 py-3.5 rounded-xl font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              Back
            </button>
            <button 
              onClick={() => setBookingStep(3)}
              className="flex-1 py-3.5 rounded-xl font-semibold text-white bg-black hover:bg-gray-900 transition-colors flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-5 h-5" />
              Confirm & Pay
            </button>
          </div>
        )}
        {bookingStep === 3 && (
          <button 
            onClick={onClose}
            className="w-full py-3.5 rounded-xl font-semibold text-white bg-black hover:bg-gray-900 transition-colors"
          >
            Done
          </button>
        )}
      </div>
    </div>
  );
}
