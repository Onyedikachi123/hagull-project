// components/CountrySelect.tsx
import { useState, useEffect } from 'react';
import { ChevronDownIcon } from 'lucide-react';

interface Country {
  name: string;
  code: string;
  flag: string;
}

interface CountrySelectProps {
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
}

// Static country list (ISO 3166-1 alpha-2) - This is public domain data
const countries: Country[] = [
  { name: 'Nigeria', code: 'NG', flag: '🇳🇬' },
  { name: 'United States', code: 'US', flag: '🇺🇸' },
  { name: 'United Kingdom', code: 'GB', flag: '🇬🇧' },
  { name: 'Canada', code: 'CA', flag: '🇨🇦' },
  { name: 'Australia', code: 'AU', flag: '🇦🇺' },
  { name: 'Germany', code: 'DE', flag: '🇩🇪' },
  { name: 'France', code: 'FR', flag: '🇫🇷' },
  { name: 'Japan', code: 'JP', flag: '🇯🇵' },
  { name: 'China', code: 'CN', flag: '🇨🇳' },
  { name: 'India', code: 'IN', flag: '🇮🇳' },
  { name: 'Brazil', code: 'BR', flag: '🇧🇷' },
  { name: 'South Africa', code: 'ZA', flag: '🇿🇦' },
  { name: 'Kenya', code: 'KE', flag: '🇰🇪' },
  { name: 'Ghana', code: 'GH', flag: '🇬🇭' },
  { name: 'Egypt', code: 'EG', flag: '🇪🇬' },
  { name: 'Morocco', code: 'MA', flag: '🇲🇦' },
  { name: 'UAE', code: 'AE', flag: '🇦🇪' },
  { name: 'Saudi Arabia', code: 'SA', flag: '🇸🇦' },
  { name: 'Turkey', code: 'TR', flag: '🇹🇷' },
  { name: 'Russia', code: 'RU', flag: '🇷🇺' },
];

const CountrySelect: React.FC<CountrySelectProps> = ({ value, onChange, error }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const selectedCountry = countries.find(country => country.code === value);
  
  const filteredCountries = countries.filter(country =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (countryCode: string) => {
    onChange(countryCode);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full px-3 py-2.5 border rounded-md text-left focus:ring-2 focus:ring-[#0197B2] focus:border-transparent transition-all flex items-center justify-between ${
          error 
            ? "border-red-500 bg-red-50" 
            : "border-gray-300 hover:border-gray-400"
        }`}
      >
        <span className={selectedCountry ? "text-gray-900" : "text-gray-400"}>
          {selectedCountry ? (
            <span className="flex items-center">
              <span className="mr-2">{selectedCountry.flag}</span>
              {selectedCountry.name}
            </span>
          ) : (
            "Select country"
          )}
        </span>
        <ChevronDownIcon 
          className={`w-5 h-5 text-gray-400 transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
          <div className="p-2">
            <input
              type="text"
              placeholder="Search countries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#0197B2] focus:border-transparent"
            />
          </div>
          <div className="max-h-48 overflow-y-auto">
            {filteredCountries.map((country) => (
              <button
                key={country.code}
                type="button"
                onClick={() => handleSelect(country.code)}
                className="w-full px-3 py-2 text-left hover:bg-gray-100 flex items-center"
              >
                <span className="mr-2">{country.flag}</span>
                {country.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CountrySelect;