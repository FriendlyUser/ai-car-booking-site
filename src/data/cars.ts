export interface Car {
  id: string;
  make: string;
  model: string;
  type: 'Sedan' | 'SUV' | 'Hatchback' | 'Truck';
  fuelType: 'Gasoline' | 'Hybrid' | 'Electric';
  features: string[];
  lat: number;
  lng: number;
  pricePerHour: number;
  pricePerDay: number;
  plateNumber: string;
  fuelLevel: number; // 0 to 100
  imageUrl: string;
  available: boolean;
}

export const DUMMY_CARS: Car[] = [
  {
    "id": "car-1",
    "make": "Toyota",
    "model": "Prius",
    "type": "Hatchback",
    "fuelType": "Hybrid",
    "features": [
      "pet-friendly",
      "bluetooth"
    ],
    "lat": 40.7128,
    "lng": -74.006,
    "pricePerHour": 12,
    "pricePerDay": 75,
    "plateNumber": "ABC-1234",
    "fuelLevel": 85,
    "imageUrl": "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-2",
    "make": "Tesla",
    "model": "Model 3",
    "type": "Sedan",
    "fuelType": "Electric",
    "features": [
      "bluetooth",
      "autopilot"
    ],
    "lat": 40.7148,
    "lng": -74.008,
    "pricePerHour": 18,
    "pricePerDay": 110,
    "plateNumber": "EV-9999",
    "fuelLevel": 92,
    "imageUrl": "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-3",
    "make": "Ford",
    "model": "Explorer",
    "type": "SUV",
    "fuelType": "Gasoline",
    "features": [
      "roof-rack",
      "pet-friendly",
      "bluetooth"
    ],
    "lat": 40.7108,
    "lng": -74.002,
    "pricePerHour": 15,
    "pricePerDay": 90,
    "plateNumber": "XYZ-5678",
    "fuelLevel": 45,
    "imageUrl": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800",
    "available": false
  },
  {
    "id": "car-4",
    "make": "Honda",
    "model": "CR-V",
    "type": "SUV",
    "fuelType": "Hybrid",
    "features": [
      "bluetooth"
    ],
    "lat": 40.7168,
    "lng": -74.004,
    "pricePerHour": 14,
    "pricePerDay": 85,
    "plateNumber": "DEF-4321",
    "fuelLevel": 100,
    "imageUrl": "https://images.unsplash.com/photo-1568844293986-8d0400ba4792?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-5",
    "make": "Subaru",
    "model": "Outback",
    "type": "SUV",
    "fuelType": "Gasoline",
    "features": [
      "roof-rack",
      "pet-friendly",
      "awd"
    ],
    "lat": 40.7118,
    "lng": -74.009,
    "pricePerHour": 16,
    "pricePerDay": 95,
    "plateNumber": "SUB-0001",
    "fuelLevel": 60,
    "imageUrl": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-6",
    "make": "Chevrolet",
    "model": "Bolt",
    "type": "Hatchback",
    "fuelType": "Electric",
    "features": [
      "bluetooth"
    ],
    "lat": 40.7158,
    "lng": -74.001,
    "pricePerHour": 13,
    "pricePerDay": 80,
    "plateNumber": "CHV-2222",
    "fuelLevel": 20,
    "imageUrl": "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-7",
    "make": "Tesla",
    "model": "Model Y",
    "type": "SUV",
    "fuelType": "Electric",
    "features": [
      "roof-rack"
    ],
    "lat": 33.49695761604129,
    "lng": -112.03059350337264,
    "pricePerHour": 23,
    "pricePerDay": 138,
    "plateNumber": "PHX-7952",
    "fuelLevel": 78,
    "imageUrl": "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-8",
    "make": "Honda",
    "model": "Accord",
    "type": "Sedan",
    "fuelType": "Hybrid",
    "features": [
      "roof-rack",
      "pet-friendly",
      "autopilot"
    ],
    "lat": 32.7355251067038,
    "lng": -96.79722696810512,
    "pricePerHour": 14,
    "pricePerDay": 84,
    "plateNumber": "DAL-8390",
    "fuelLevel": 38,
    "imageUrl": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800",
    "available": false
  },
  {
    "id": "car-9",
    "make": "Chevrolet",
    "model": "Bolt",
    "type": "Hatchback",
    "fuelType": "Electric",
    "features": [
      "awd",
      "autopilot"
    ],
    "lat": 37.814529665655755,
    "lng": -122.40158916287078,
    "pricePerHour": 17,
    "pricePerDay": 102,
    "plateNumber": "SF-7295",
    "fuelLevel": 85,
    "imageUrl": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-10",
    "make": "Chevrolet",
    "model": "Bolt",
    "type": "Hatchback",
    "fuelType": "Electric",
    "features": [
      "awd"
    ],
    "lat": 47.6380183679638,
    "lng": -122.2888375364269,
    "pricePerHour": 15,
    "pricePerDay": 90,
    "plateNumber": "SEA-6780",
    "fuelLevel": 22,
    "imageUrl": "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-11",
    "make": "Toyota",
    "model": "Camry",
    "type": "Sedan",
    "fuelType": "Gasoline",
    "features": [
      "pet-friendly"
    ],
    "lat": 29.425765029071066,
    "lng": -98.4554630022483,
    "pricePerHour": 18,
    "pricePerDay": 108,
    "plateNumber": "SA-1646",
    "fuelLevel": 31,
    "imageUrl": "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-12",
    "make": "Tesla",
    "model": "Model 3",
    "type": "Sedan",
    "fuelType": "Electric",
    "features": [
      "roof-rack"
    ],
    "lat": 47.639287778077474,
    "lng": -122.32413594529154,
    "pricePerHour": 21,
    "pricePerDay": 126,
    "plateNumber": "SEA-8177",
    "fuelLevel": 87,
    "imageUrl": "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-13",
    "make": "Ford",
    "model": "Mustang Mach-E",
    "type": "SUV",
    "fuelType": "Electric",
    "features": [
      "roof-rack",
      "autopilot"
    ],
    "lat": 25.76817241011778,
    "lng": -80.17025953724074,
    "pricePerHour": 22,
    "pricePerDay": 132,
    "plateNumber": "MIA-1083",
    "fuelLevel": 27,
    "imageUrl": "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-14",
    "make": "Ford",
    "model": "F-150",
    "type": "Truck",
    "fuelType": "Gasoline",
    "features": [
      "pet-friendly",
      "bluetooth"
    ],
    "lat": 42.402102512744314,
    "lng": -71.09672764113009,
    "pricePerHour": 19,
    "pricePerDay": 114,
    "plateNumber": "BOS-8990",
    "fuelLevel": 64,
    "imageUrl": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-15",
    "make": "Subaru",
    "model": "Crosstrek",
    "type": "SUV",
    "fuelType": "Gasoline",
    "features": [
      "pet-friendly",
      "bluetooth",
      "roof-rack"
    ],
    "lat": 41.91273604117465,
    "lng": -87.6238866387329,
    "pricePerHour": 15,
    "pricePerDay": 90,
    "plateNumber": "CHI-2313",
    "fuelLevel": 69,
    "imageUrl": "https://images.unsplash.com/photo-1503376712341-0048236c930a?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-16",
    "make": "Kia",
    "model": "Sportage",
    "type": "SUV",
    "fuelType": "Gasoline",
    "features": [
      "pet-friendly"
    ],
    "lat": 47.582537140488796,
    "lng": -122.29597377598729,
    "pricePerHour": 20,
    "pricePerDay": 120,
    "plateNumber": "SEA-9654",
    "fuelLevel": 94,
    "imageUrl": "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
    "available": false
  },
  {
    "id": "car-17",
    "make": "Hyundai",
    "model": "Tucson",
    "type": "SUV",
    "fuelType": "Hybrid",
    "features": [
      "bluetooth",
      "pet-friendly"
    ],
    "lat": 40.684639573885526,
    "lng": -74.02224559529562,
    "pricePerHour": 13,
    "pricePerDay": 78,
    "plateNumber": "NY-7442",
    "fuelLevel": 87,
    "imageUrl": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-18",
    "make": "Toyota",
    "model": "Camry",
    "type": "Sedan",
    "fuelType": "Gasoline",
    "features": [
      "roof-rack"
    ],
    "lat": 32.74660914708896,
    "lng": -96.75181755096534,
    "pricePerHour": 16,
    "pricePerDay": 96,
    "plateNumber": "DAL-6247",
    "fuelLevel": 60,
    "imageUrl": "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-19",
    "make": "Kia",
    "model": "EV6",
    "type": "SUV",
    "fuelType": "Electric",
    "features": [
      "autopilot"
    ],
    "lat": 34.04456921731508,
    "lng": -118.23240921214801,
    "pricePerHour": 14,
    "pricePerDay": 84,
    "plateNumber": "LA-2822",
    "fuelLevel": 51,
    "imageUrl": "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800",
    "available": false
  },
  {
    "id": "car-20",
    "make": "Hyundai",
    "model": "Ioniq 5",
    "type": "SUV",
    "fuelType": "Electric",
    "features": [
      "roof-rack",
      "autopilot"
    ],
    "lat": 47.58281320838968,
    "lng": -122.37778595432756,
    "pricePerHour": 23,
    "pricePerDay": 138,
    "plateNumber": "SEA-3168",
    "fuelLevel": 80,
    "imageUrl": "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-21",
    "make": "Toyota",
    "model": "Tacoma",
    "type": "Truck",
    "fuelType": "Gasoline",
    "features": [
      "bluetooth",
      "roof-rack"
    ],
    "lat": 34.006588414155146,
    "lng": -118.23928453189586,
    "pricePerHour": 15,
    "pricePerDay": 90,
    "plateNumber": "LA-1906",
    "fuelLevel": 46,
    "imageUrl": "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
    "available": false
  },
  {
    "id": "car-22",
    "make": "Hyundai",
    "model": "Elantra",
    "type": "Sedan",
    "fuelType": "Gasoline",
    "features": [
      "autopilot",
      "pet-friendly",
      "awd"
    ],
    "lat": 39.934567698040645,
    "lng": -75.16673146671769,
    "pricePerHour": 24,
    "pricePerDay": 144,
    "plateNumber": "PHI-5356",
    "fuelLevel": 65,
    "imageUrl": "https://images.unsplash.com/photo-1503376712341-0048236c930a?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-23",
    "make": "Ford",
    "model": "F-150",
    "type": "Truck",
    "fuelType": "Gasoline",
    "features": [
      "awd",
      "autopilot",
      "roof-rack"
    ],
    "lat": 37.77681878928069,
    "lng": -122.39834221125999,
    "pricePerHour": 12,
    "pricePerDay": 72,
    "plateNumber": "SF-5892",
    "fuelLevel": 60,
    "imageUrl": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-24",
    "make": "Tesla",
    "model": "Model Y",
    "type": "SUV",
    "fuelType": "Electric",
    "features": [
      "awd"
    ],
    "lat": 40.00005851965235,
    "lng": -75.20789851426746,
    "pricePerHour": 23,
    "pricePerDay": 138,
    "plateNumber": "PHI-3171",
    "fuelLevel": 80,
    "imageUrl": "https://images.unsplash.com/photo-1503376712341-0048236c930a?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-25",
    "make": "Tesla",
    "model": "Model 3",
    "type": "Sedan",
    "fuelType": "Electric",
    "features": [
      "awd"
    ],
    "lat": 39.725264898123285,
    "lng": -104.94948240733414,
    "pricePerHour": 10,
    "pricePerDay": 60,
    "plateNumber": "DEN-9840",
    "fuelLevel": 31,
    "imageUrl": "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-26",
    "make": "Subaru",
    "model": "Crosstrek",
    "type": "SUV",
    "fuelType": "Gasoline",
    "features": [
      "pet-friendly"
    ],
    "lat": 32.702988705449556,
    "lng": -117.19037749166367,
    "pricePerHour": 13,
    "pricePerDay": 78,
    "plateNumber": "SD-3357",
    "fuelLevel": 31,
    "imageUrl": "https://images.unsplash.com/photo-1503376712341-0048236c930a?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-27",
    "make": "Ford",
    "model": "Explorer",
    "type": "SUV",
    "fuelType": "Gasoline",
    "features": [
      "bluetooth"
    ],
    "lat": 29.809937391179766,
    "lng": -95.37696106092402,
    "pricePerHour": 20,
    "pricePerDay": 120,
    "plateNumber": "HOU-2952",
    "fuelLevel": 73,
    "imageUrl": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-28",
    "make": "Hyundai",
    "model": "Tucson",
    "type": "SUV",
    "fuelType": "Hybrid",
    "features": [
      "awd",
      "roof-rack",
      "bluetooth"
    ],
    "lat": 33.74555756071341,
    "lng": -84.43116031319641,
    "pricePerHour": 17,
    "pricePerDay": 102,
    "plateNumber": "ATL-5398",
    "fuelLevel": 39,
    "imageUrl": "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-29",
    "make": "Chevrolet",
    "model": "Silverado",
    "type": "Truck",
    "fuelType": "Gasoline",
    "features": [
      "awd",
      "roof-rack",
      "autopilot"
    ],
    "lat": 29.810385751941496,
    "lng": -95.39881053045819,
    "pricePerHour": 23,
    "pricePerDay": 138,
    "plateNumber": "HOU-8293",
    "fuelLevel": 76,
    "imageUrl": "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-30",
    "make": "Honda",
    "model": "Civic",
    "type": "Sedan",
    "fuelType": "Gasoline",
    "features": [
      "bluetooth",
      "pet-friendly"
    ],
    "lat": 37.308836250445125,
    "lng": -121.86601217650147,
    "pricePerHour": 17,
    "pricePerDay": 102,
    "plateNumber": "SJ-4568",
    "fuelLevel": 26,
    "imageUrl": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-31",
    "make": "Hyundai",
    "model": "Elantra",
    "type": "Sedan",
    "fuelType": "Gasoline",
    "features": [
      "roof-rack",
      "autopilot",
      "bluetooth"
    ],
    "lat": 42.32179769366787,
    "lng": -71.04294737914694,
    "pricePerHour": 20,
    "pricePerDay": 120,
    "plateNumber": "BOS-6130",
    "fuelLevel": 60,
    "imageUrl": "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-32",
    "make": "Toyota",
    "model": "Tacoma",
    "type": "Truck",
    "fuelType": "Gasoline",
    "features": [
      "autopilot",
      "bluetooth"
    ],
    "lat": 39.71974589772291,
    "lng": -104.94113642655228,
    "pricePerHour": 18,
    "pricePerDay": 108,
    "plateNumber": "DEN-6337",
    "fuelLevel": 74,
    "imageUrl": "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-33",
    "make": "Tesla",
    "model": "Model 3",
    "type": "Sedan",
    "fuelType": "Electric",
    "features": [
      "autopilot",
      "roof-rack",
      "bluetooth"
    ],
    "lat": 32.68207304108094,
    "lng": -117.15309611482449,
    "pricePerHour": 15,
    "pricePerDay": 90,
    "plateNumber": "SD-5955",
    "fuelLevel": 56,
    "imageUrl": "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-34",
    "make": "Ford",
    "model": "Mustang Mach-E",
    "type": "SUV",
    "fuelType": "Electric",
    "features": [
      "bluetooth",
      "pet-friendly"
    ],
    "lat": 37.30625411085899,
    "lng": -121.8754780821448,
    "pricePerHour": 16,
    "pricePerDay": 96,
    "plateNumber": "SJ-5435",
    "fuelLevel": 63,
    "imageUrl": "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-35",
    "make": "Chevrolet",
    "model": "Bolt",
    "type": "Hatchback",
    "fuelType": "Electric",
    "features": [
      "pet-friendly"
    ],
    "lat": 33.720781738001804,
    "lng": -84.37048494212532,
    "pricePerHour": 14,
    "pricePerDay": 84,
    "plateNumber": "ATL-6526",
    "fuelLevel": 22,
    "imageUrl": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-36",
    "make": "Ford",
    "model": "Explorer",
    "type": "SUV",
    "fuelType": "Gasoline",
    "features": [
      "pet-friendly",
      "bluetooth"
    ],
    "lat": 42.37424071235014,
    "lng": -71.07923685533994,
    "pricePerHour": 18,
    "pricePerDay": 108,
    "plateNumber": "BOS-5792",
    "fuelLevel": 56,
    "imageUrl": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800",
    "available": false
  },
  {
    "id": "car-37",
    "make": "Hyundai",
    "model": "Elantra",
    "type": "Sedan",
    "fuelType": "Gasoline",
    "features": [
      "bluetooth",
      "roof-rack"
    ],
    "lat": 39.77356303765614,
    "lng": -104.98535849053607,
    "pricePerHour": 24,
    "pricePerDay": 144,
    "plateNumber": "DEN-1679",
    "fuelLevel": 36,
    "imageUrl": "https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-38",
    "make": "Tesla",
    "model": "Model Y",
    "type": "SUV",
    "fuelType": "Electric",
    "features": [
      "pet-friendly"
    ],
    "lat": 33.79039826435677,
    "lng": -84.4269310214066,
    "pricePerHour": 12,
    "pricePerDay": 72,
    "plateNumber": "ATL-7733",
    "fuelLevel": 50,
    "imageUrl": "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-39",
    "make": "Subaru",
    "model": "Crosstrek",
    "type": "SUV",
    "fuelType": "Gasoline",
    "features": [
      "pet-friendly"
    ],
    "lat": 33.41645692922467,
    "lng": -112.0553998439397,
    "pricePerHour": 16,
    "pricePerDay": 96,
    "plateNumber": "PHX-6054",
    "fuelLevel": 49,
    "imageUrl": "https://images.unsplash.com/photo-1503376712341-0048236c930a?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-40",
    "make": "Chevrolet",
    "model": "Equinox",
    "type": "SUV",
    "fuelType": "Gasoline",
    "features": [
      "autopilot",
      "bluetooth"
    ],
    "lat": 47.567601765070464,
    "lng": -122.35801623108887,
    "pricePerHour": 20,
    "pricePerDay": 120,
    "plateNumber": "SEA-7557",
    "fuelLevel": 38,
    "imageUrl": "https://images.unsplash.com/photo-1568844293986-8d0400ba4792?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-41",
    "make": "Toyota",
    "model": "RAV4",
    "type": "SUV",
    "fuelType": "Gasoline",
    "features": [
      "awd"
    ],
    "lat": 29.424795443362257,
    "lng": -98.529219173927,
    "pricePerHour": 14,
    "pricePerDay": 84,
    "plateNumber": "SA-2893",
    "fuelLevel": 31,
    "imageUrl": "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-42",
    "make": "Honda",
    "model": "Civic",
    "type": "Sedan",
    "fuelType": "Gasoline",
    "features": [
      "bluetooth",
      "autopilot",
      "pet-friendly"
    ],
    "lat": 39.75966247350231,
    "lng": -105.00445588225287,
    "pricePerHour": 19,
    "pricePerDay": 114,
    "plateNumber": "DEN-8332",
    "fuelLevel": 29,
    "imageUrl": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-43",
    "make": "Honda",
    "model": "CR-V",
    "type": "SUV",
    "fuelType": "Hybrid",
    "features": [
      "roof-rack",
      "pet-friendly"
    ],
    "lat": 47.57215645401276,
    "lng": -122.28454529339453,
    "pricePerHour": 18,
    "pricePerDay": 108,
    "plateNumber": "SEA-1285",
    "fuelLevel": 62,
    "imageUrl": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800",
    "available": false
  },
  {
    "id": "car-44",
    "make": "Chevrolet",
    "model": "Bolt",
    "type": "Hatchback",
    "fuelType": "Electric",
    "features": [
      "pet-friendly",
      "bluetooth"
    ],
    "lat": 39.7324644912065,
    "lng": -104.99458743020355,
    "pricePerHour": 15,
    "pricePerDay": 90,
    "plateNumber": "DEN-3825",
    "fuelLevel": 30,
    "imageUrl": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-45",
    "make": "Ford",
    "model": "F-150",
    "type": "Truck",
    "fuelType": "Gasoline",
    "features": [
      "awd",
      "pet-friendly",
      "bluetooth"
    ],
    "lat": 34.0393074988241,
    "lng": -118.29182536452151,
    "pricePerHour": 18,
    "pricePerDay": 108,
    "plateNumber": "LA-9942",
    "fuelLevel": 82,
    "imageUrl": "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-46",
    "make": "Hyundai",
    "model": "Elantra",
    "type": "Sedan",
    "fuelType": "Gasoline",
    "features": [
      "pet-friendly"
    ],
    "lat": 32.733808931580796,
    "lng": -96.83043122480447,
    "pricePerHour": 12,
    "pricePerDay": 72,
    "plateNumber": "DAL-5931",
    "fuelLevel": 32,
    "imageUrl": "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-47",
    "make": "Honda",
    "model": "Accord",
    "type": "Sedan",
    "fuelType": "Hybrid",
    "features": [
      "pet-friendly"
    ],
    "lat": 32.74517159277037,
    "lng": -96.83956044706663,
    "pricePerHour": 21,
    "pricePerDay": 126,
    "plateNumber": "DAL-3825",
    "fuelLevel": 72,
    "imageUrl": "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
    "available": false
  },
  {
    "id": "car-48",
    "make": "Ford",
    "model": "F-150",
    "type": "Truck",
    "fuelType": "Gasoline",
    "features": [
      "roof-rack",
      "bluetooth"
    ],
    "lat": 29.441317580710876,
    "lng": -98.54111573755141,
    "pricePerHour": 20,
    "pricePerDay": 120,
    "plateNumber": "SA-7111",
    "fuelLevel": 98,
    "imageUrl": "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=800",
    "available": false
  },
  {
    "id": "car-49",
    "make": "Toyota",
    "model": "Prius",
    "type": "Hatchback",
    "fuelType": "Hybrid",
    "features": [
      "pet-friendly",
      "awd"
    ],
    "lat": 33.45394203586533,
    "lng": -112.05316799715195,
    "pricePerHour": 10,
    "pricePerDay": 60,
    "plateNumber": "PHX-6374",
    "fuelLevel": 33,
    "imageUrl": "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800",
    "available": true
  },
  {
    "id": "car-50",
    "make": "Kia",
    "model": "EV6",
    "type": "SUV",
    "fuelType": "Electric",
    "features": [
      "pet-friendly"
    ],
    "lat": 41.88342489224645,
    "lng": -87.62275335835488,
    "pricePerHour": 20,
    "pricePerDay": 120,
    "plateNumber": "CHI-9658",
    "fuelLevel": 27,
    "imageUrl": "https://images.unsplash.com/photo-1503376712341-0048236c930a?auto=format&fit=crop&q=80&w=800",
    "available": false
  }
];
