// components/StateSelect.tsx
import { useState, useEffect } from 'react';
import { ChevronDownIcon } from 'lucide-react';

interface State {
  name: string;
  code: string;
}

interface StateSelectProps {
  countryCode: string;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
}

// Static states data for popular countries (public domain data)
const statesByCountry: Record<string, State[]> = {
  NG: [ // Nigeria
    { name: 'Abia', code: 'AB' },
    { name: 'Adamawa', code: 'AD' },
    { name: 'Akwa Ibom', code: 'AK' },
    { name: 'Anambra', code: 'AN' },
    { name: 'Bauchi', code: 'BA' },
    { name: 'Bayelsa', code: 'BY' },
    { name: 'Benue', code: 'BE' },
    { name: 'Borno', code: 'BO' },
    { name: 'Cross River', code: 'CR' },
    { name: 'Delta', code: 'DE' },
    { name: 'Ebonyi', code: 'EB' },
    { name: 'Edo', code: 'ED' },
    { name: 'Ekiti', code: 'EK' },
    { name: 'Enugu', code: 'EN' },
    { name: 'FCT - Abuja', code: 'FC' },
    { name: 'Gombe', code: 'GO' },
    { name: 'Imo', code: 'IM' },
    { name: 'Jigawa', code: 'JI' },
    { name: 'Kaduna', code: 'KD' },
    { name: 'Kano', code: 'KN' },
    { name: 'Katsina', code: 'KT' },
    { name: 'Kebbi', code: 'KE' },
    { name: 'Kogi', code: 'KO' },
    { name: 'Kwara', code: 'KW' },
    { name: 'Lagos', code: 'LA' },
    { name: 'Nasarawa', code: 'NA' },
    { name: 'Niger', code: 'NI' },
    { name: 'Ogun', code: 'OG' },
    { name: 'Ondo', code: 'ON' },
    { name: 'Osun', code: 'OS' },
    { name: 'Oyo', code: 'OY' },
    { name: 'Plateau', code: 'PL' },
    { name: 'Rivers', code: 'RI' },
    { name: 'Sokoto', code: 'SO' },
    { name: 'Taraba', code: 'TA' },
    { name: 'Yobe', code: 'YO' },
    { name: 'Zamfara', code: 'ZA' },
  ],
  US: [ // United States
    { name: 'Alabama', code: 'AL' },
    { name: 'Alaska', code: 'AK' },
    { name: 'Arizona', code: 'AZ' },
    { name: 'Arkansas', code: 'AR' },
    { name: 'California', code: 'CA' },
    { name: 'Colorado', code: 'CO' },
    { name: 'Connecticut', code: 'CT' },
    { name: 'Delaware', code: 'DE' },
    { name: 'Florida', code: 'FL' },
    { name: 'Georgia', code: 'GA' },
    { name: 'Hawaii', code: 'HI' },
    { name: 'Idaho', code: 'ID' },
    { name: 'Illinois', code: 'IL' },
    { name: 'Indiana', code: 'IN' },
    { name: 'Iowa', code: 'IA' },
    { name: 'Kansas', code: 'KS' },
    { name: 'Kentucky', code: 'KY' },
    { name: 'Louisiana', code: 'LA' },
    { name: 'Maine', code: 'ME' },
    { name: 'Maryland', code: 'MD' },
    { name: 'Massachusetts', code: 'MA' },
    { name: 'Michigan', code: 'MI' },
    { name: 'Minnesota', code: 'MN' },
    { name: 'Mississippi', code: 'MS' },
    { name: 'Missouri', code: 'MO' },
    { name: 'Montana', code: 'MT' },
    { name: 'Nebraska', code: 'NE' },
    { name: 'Nevada', code: 'NV' },
    { name: 'New Hampshire', code: 'NH' },
    { name: 'New Jersey', code: 'NJ' },
    { name: 'New Mexico', code: 'NM' },
    { name: 'New York', code: 'NY' },
    { name: 'North Carolina', code: 'NC' },
    { name: 'North Dakota', code: 'ND' },
    { name: 'Ohio', code: 'OH' },
    { name: 'Oklahoma', code: 'OK' },
    { name: 'Oregon', code: 'OR' },
    { name: 'Pennsylvania', code: 'PA' },
    { name: 'Rhode Island', code: 'RI' },
    { name: 'South Carolina', code: 'SC' },
    { name: 'South Dakota', code: 'SD' },
    { name: 'Tennessee', code: 'TN' },
    { name: 'Texas', code: 'TX' },
    { name: 'Utah', code: 'UT' },
    { name: 'Vermont', code: 'VT' },
    { name: 'Virginia', code: 'VA' },
    { name: 'Washington', code: 'WA' },
    { name: 'West Virginia', code: 'WV' },
    { name: 'Wisconsin', code: 'WI' },
    { name: 'Wyoming', code: 'WY' },
  ],
  GB: [ // United Kingdom
    { name: 'England', code: 'ENG' },
    { name: 'Scotland', code: 'SCT' },
    { name: 'Wales', code: 'WLS' },
    { name: 'Northern Ireland', code: 'NIR' },
  ],
  CA: [ // Canada
    { name: 'Alberta', code: 'AB' },
    { name: 'British Columbia', code: 'BC' },
    { name: 'Manitoba', code: 'MB' },
    { name: 'New Brunswick', code: 'NB' },
    { name: 'Newfoundland and Labrador', code: 'NL' },
    { name: 'Northwest Territories', code: 'NT' },
    { name: 'Nova Scotia', code: 'NS' },
    { name: 'Nunavut', code: 'NU' },
    { name: 'Ontario', code: 'ON' },
    { name: 'Prince Edward Island', code: 'PE' },
    { name: 'Quebec', code: 'QC' },
    { name: 'Saskatchewan', code: 'SK' },
    { name: 'Yukon', code: 'YT' },
  ],
};

const StateSelect: React.FC<StateSelectProps> = ({ countryCode, value, onChange, error }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const states = statesByCountry[countryCode] || [];
  const selectedState = states.find(state => state.code === value);
  
  const filteredStates = states.filter(state =>
    state.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (stateCode: string) => {
    onChange(stateCode);
    setIsOpen(false);
    setSearchTerm('');
  };

  // Reset state when country changes
  useEffect(() => {
    if (value && !states.find(state => state.code === value)) {
      onChange('');
    }
  }, [countryCode, value, onChange, states]);

  const isDisabled = !countryCode || states.length === 0;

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
        <span className={selectedState ? "text-gray-900" : "text-gray-400"}>
          {selectedState ? selectedState.name : isDisabled ? "Select country first" : "State"}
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
              placeholder="Search states..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#0197B2] focus:border-transparent"
            />
          </div>
          <div className="max-h-48 overflow-y-auto">
            {filteredStates.map((state) => (
              <button
                key={state.code}
                type="button"
                onClick={() => handleSelect(state.code)}
                className="w-full px-3 py-2 text-left hover:bg-gray-100"
              >
                {state.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StateSelect;