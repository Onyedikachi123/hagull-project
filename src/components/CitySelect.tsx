// components/CitySelect.tsx
import { useState, useEffect } from 'react';
import { ChevronDownIcon } from 'lucide-react';

interface City {
  name: string;
  code: string;
}

interface CitySelectProps {
  countryCode: string;
  stateCode: string;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
}

// Static cities data for major Nigerian states and some international locations
const citiesByState: Record<string, City[]> = {
  // Nigeria - Lagos State
  'NG-LA': [
    { name: 'Lagos', code: 'LOS' },
    { name: 'Ikeja', code: 'IKJ' },
    { name: 'Victoria Island', code: 'VI' },
    { name: 'Ikoyi', code: 'IKY' },
    { name: 'Surulere', code: 'SUR' },
    { name: 'Lekki', code: 'LEK' },
    { name: 'Ajah', code: 'AJH' },
    { name: 'Alaba', code: 'ALB' },
  ],
  // Nigeria - FCT
  'NG-FC': [
    { name: 'Abuja', code: 'ABJ' },
    { name: 'Garki', code: 'GAR' },
    { name: 'Wuse', code: 'WSE' },
    { name: 'Maitama', code: 'MAI' },
    { name: 'Asokoro', code: 'ASO' },
  ],
  // Nigeria - Kano State
  'NG-KN': [
    { name: 'Kano', code: 'KNO' },
    { name: 'Fagge', code: 'FAG' },
    { name: 'Nasarawa', code: 'NAS' },
  ],
  // Nigeria - Rivers State
  'NG-RI': [
    { name: 'Port Harcourt', code: 'PH' },
    { name: 'Obio-Akpor', code: 'OAK' },
  ],
  // Nigeria - Oyo State
  'NG-OY': [
    { name: 'Ibadan', code: 'IBD' },
    { name: 'Ogbomoso', code: 'OGB' },
  ],
  // USA - California
  'US-CA': [
    { name: 'Los Angeles', code: 'LA' },
    { name: 'San Francisco', code: 'SF' },
    { name: 'San Diego', code: 'SD' },
    { name: 'Sacramento', code: 'SAC' },
    { name: 'Oakland', code: 'OAK' },
    { name: 'Fresno', code: 'FRE' },
  ],
  // USA - New York
  'US-NY': [
    { name: 'New York City', code: 'NYC' },
    { name: 'Buffalo', code: 'BUF' },
    { name: 'Albany', code: 'ALB' },
    { name: 'Syracuse', code: 'SYR' },
  ],
  // USA - Texas
  'US-TX': [
    { name: 'Houston', code: 'HOU' },
    { name: 'Dallas', code: 'DAL' },
    { name: 'Austin', code: 'AUS' },
    { name: 'San Antonio', code: 'SA' },
    { name: 'Fort Worth', code: 'FW' },
  ],
  // UK - England
  'GB-ENG': [
    { name: 'London', code: 'LON' },
    { name: 'Manchester', code: 'MAN' },
    { name: 'Birmingham', code: 'BIR' },
    { name: 'Liverpool', code: 'LIV' },
    { name: 'Leeds', code: 'LEE' },
  ],
  // Canada - Ontario
  'CA-ON': [
    { name: 'Toronto', code: 'TOR' },
    { name: 'Ottawa', code: 'OTT' },
    { name: 'Hamilton', code: 'HAM' },
    { name: 'London', code: 'LON' },
  ],
};

const CitySelect: React.FC<CitySelectProps> = ({ 
  countryCode, 
  stateCode, 
  value, 
  onChange, 
  error 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [customCity, setCustomCity] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  
  const stateKey = `${countryCode}-${stateCode}`;
  const cities = citiesByState[stateKey] || [];
  const selectedCity = cities.find(city => city.code === value);
  
  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (cityCode: string) => {
    onChange(cityCode);
    setIsOpen(false);
    setSearchTerm('');
    setShowCustomInput(false);
  };

  const handleCustomCity = () => {
    if (customCity.trim()) {
      onChange(customCity.trim());
      setIsOpen(false);
      setCustomCity('');
      setShowCustomInput(false);
    }
  };

  // Reset city when state changes
  useEffect(() => {
    if (value && !cities.find(city => city.code === value) && !showCustomInput) {
      onChange('');
    }
  }, [stateCode, value, onChange, cities, showCustomInput]);

  const isDisabled = !countryCode || !stateCode;
  const displayValue = selectedCity ? selectedCity.name : value;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => !isDisabled && setIsOpen(!isOpen)}
        disabled={isDisabled}
        className={`w-full px-3 py-2.5 border rounded-md text-left focus:ring-2 focus:ring-[#0197B2] focus:border-transparent transition-all flex items-center justify-between ${
          error 
            ? "border-red-500 bg-red-50" 
            : "border-gray-300 hover:border-gray-400"
        } ${isDisabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : ''}`}
      >
        <span className={displayValue ? "text-gray-900" : "text-gray-400"}>
          {displayValue || (isDisabled ? "Select state first" : "Ikeja")}
        </span>
        <ChevronDownIcon 
          className={`w-5 h-5 text-gray-400 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>

      {isOpen && !isDisabled && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
          <div className="p-2">
            <input
              type="text"
              placeholder="Search cities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#0197B2] focus:border-transparent"
            />
          </div>
          <div className="max-h-40 overflow-y-auto">
            {filteredCities.length > 0 ? (
              filteredCities.map((city) => (
                <button
                  key={city.code}
                  type="button"
                  onClick={() => handleSelect(city.code)}
                  className="w-full px-3 py-2 text-left hover:bg-gray-100"
                >
                  {city.name}
                </button>
              ))
            ) : cities.length > 0 ? (
              <div className="px-3 py-2 text-gray-500 text-sm">
                No cities found matching "{searchTerm}"
              </div>
            ) : (
              <div className="px-3 py-2 text-gray-500 text-sm">
                No cities available for this state
              </div>
            )}
            
            {/* Option to add custom city */}
            <div className="border-t border-gray-200 pt-2">
              {!showCustomInput ? (
                <button
                  type="button"
                  onClick={() => setShowCustomInput(true)}
                  className="w-full px-3 py-2 text-left text-[#0197B2] hover:bg-gray-50 text-sm"
                >
                  + Add custom city
                </button>
              ) : (
                <div className="px-3 py-2 space-y-2">
                  <input
                    type="text"
                    placeholder="Enter city name"
                    value={customCity}
                    onChange={(e) => setCustomCity(e.target.value)}
                    className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-[#0197B2] focus:border-transparent"
                    onKeyPress={(e) => e.key === 'Enter' && handleCustomCity()}
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleCustomCity}
                      className="px-2 py-1 bg-[#0197B2] text-white rounded text-xs hover:bg-[#0197B2]/90"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowCustomInput(false);
                        setCustomCity('');
                      }}
                      className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs hover:bg-gray-300"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CitySelect;