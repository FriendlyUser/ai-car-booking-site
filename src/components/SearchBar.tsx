import { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Clock } from 'lucide-react';
import { format, startOfToday } from 'date-fns';
import { DayPicker } from 'react-day-picker';
import 'react-day-picker/style.css';
import { cn } from '../lib/utils';
import { useSearchParams } from 'react-router-dom';

interface LocationResult {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

export function SearchBar({ onLocationSelect }: { onLocationSelect: (lat: number, lng: number) => void }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<LocationResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showDateDropdown, setShowDateDropdown] = useState(false);
  
  const [date, setDate] = useState<Date>(startOfToday());
  const [startTime, setStartTime] = useState('14:00');
  const [endTime, setEndTime] = useState('16:00');

  const locationRef = useRef<HTMLDivElement>(null);
  const dateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (locationRef.current && !locationRef.current.contains(event.target as Node)) {
        setShowLocationDropdown(false);
      }
      if (dateRef.current && !dateRef.current.contains(event.target as Node)) {
        setShowDateDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!query || query.length < 3) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsSearching(true);
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`);
        const data = await res.json();
        setResults(data);
      } catch (error) {
        console.error('Error fetching locations:', error);
      } finally {
        setIsSearching(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const handleLocationSelect = (result: LocationResult) => {
    setQuery(result.display_name.split(',')[0]);
    setShowLocationDropdown(false);
    onLocationSelect(parseFloat(result.lat), parseFloat(result.lon));
  };

  return (
    <div className="relative flex items-center w-full h-12 rounded-full bg-gray-100 border border-transparent focus-within:border-black focus-within:bg-white transition-colors px-4 shadow-inner">
      {/* Location Search */}
      <div className="flex-1 relative flex items-center h-full" ref={locationRef}>
        <Search className="w-5 h-5 text-gray-500 flex-shrink-0" />
        <input 
          type="text" 
          placeholder="Search location, zip, or address" 
          className="w-full h-full bg-transparent border-none outline-none px-3 text-sm font-medium text-gray-900 placeholder-gray-500"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowLocationDropdown(true);
          }}
          onFocus={() => setShowLocationDropdown(true)}
        />
        
        {showLocationDropdown && (query.length >= 3 || results.length > 0) && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden z-50">
            {isSearching ? (
              <div className="p-4 text-sm text-gray-500 text-center">Searching...</div>
            ) : results.length > 0 ? (
              <ul className="max-h-60 overflow-y-auto">
                {results.map((result) => (
                  <li 
                    key={result.place_id}
                    className="px-4 py-3 hover:bg-gray-50 cursor-pointer flex items-start gap-3 border-b border-gray-100 last:border-0"
                    onClick={() => handleLocationSelect(result)}
                  >
                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-gray-900 line-clamp-1">{result.display_name.split(',')[0]}</span>
                      <span className="text-xs text-gray-500 line-clamp-1">{result.display_name.split(',').slice(1).join(',')}</span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="p-4 text-sm text-gray-500 text-center">No results found</div>
            )}
          </div>
        )}
      </div>

      <div className="h-6 w-px bg-gray-300 mx-2 hidden sm:block"></div>

      {/* Date & Time Picker */}
      <div className="flex items-center h-full relative" ref={dateRef}>
        <button 
          className="flex items-center gap-2 text-sm text-gray-600 whitespace-nowrap px-2 h-full hover:text-black transition-colors"
          onClick={() => setShowDateDropdown(!showDateDropdown)}
        >
          <span className="font-medium text-gray-900">{format(date, 'MMM d')}</span>
          <span>{startTime} - {endTime}</span>
        </button>

        {showDateDropdown && (
          <>
            {/* Mobile Overlay */}
            <div className="fixed inset-0 bg-black/20 z-[9999] sm:hidden" onClick={() => setShowDateDropdown(false)} />
            
            {/* Dropdown / Modal */}
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 sm:absolute sm:top-full sm:right-0 sm:left-auto sm:translate-x-0 sm:translate-y-0 sm:mt-2 bg-white rounded-2xl shadow-xl border border-gray-200 p-4 z-[10000] flex flex-col gap-4 w-[320px] max-w-[90vw]">
              <DayPicker
                mode="single"
                selected={date}
                onSelect={(d) => d && setDate(d)}
                className="mx-auto"
              />
              
              <div className="border-t border-gray-100 pt-4 flex gap-4">
                <div className="flex-1 flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Start Time
                  </label>
                  <input 
                    type="time" 
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5 outline-none focus:border-black"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <label className="text-xs font-medium text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> End Time
                  </label>
                  <input 
                    type="time" 
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-2 py-1.5 outline-none focus:border-black"
                  />
                </div>
              </div>
              
              <button 
                className="w-full bg-black text-white rounded-lg py-2 text-sm font-medium hover:bg-gray-800 transition-colors"
                onClick={() => setShowDateDropdown(false)}
              >
                Apply
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
