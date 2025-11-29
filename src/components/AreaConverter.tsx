import { useState } from 'react';
import { X, ArrowLeftRight } from 'lucide-react';

interface AreaConverterProps {
  onClose: () => void;
}

interface ConversionValues {
  squareFeet: string;
  squareMetres: string;
  squareYards: string;
  acres: string;
  biswaI: string;
  bighaI: string;
  biswaII: string;
  bighaII: string;
  hectares: string;
  kottah: string;
  kanal: string;
  marla: string;
  ground: string;
  cents: string;
  aankadam: string;
  perch: string;
  rood: string;
  guntha: string;
  chataks: string;
  ares: string;
}

export default function AreaConverter({ onClose }: AreaConverterProps) {
  const [inputValue, setInputValue] = useState('');
  const [inputUnit, setInputUnit] = useState<keyof ConversionValues>('acres');
  const [values, setValues] = useState<ConversionValues>({
    squareFeet: '',
    squareMetres: '',
    squareYards: '',
    acres: '',
    biswaI: '',
    bighaI: '',
    biswaII: '',
    bighaII: '',
    hectares: '',
    kottah: '',
    kanal: '',
    marla: '',
    ground: '',
    cents: '',
    aankadam: '',
    perch: '',
    rood: '',
    guntha: '',
    chataks: '',
    ares: '',
  });
  const [showResults, setShowResults] = useState(false);

  const conversionsToSquareFeet: Record<keyof ConversionValues, number> = {
    squareFeet: 1,
    squareMetres: 10.7639,
    squareYards: 9,
    acres: 43560,
    biswaI: 1350,
    bighaI: 27000,
    biswaII: 1361.25,
    bighaII: 27225,
    hectares: 107639,
    kottah: 720,
    kanal: 5445,
    marla: 272.25,
    ground: 2400,
    cents: 435.6,
    aankadam: 72,
    perch: 272.25,
    rood: 10890,
    guntha: 1089,
    chataks: 45,
    ares: 1076.39,
  };

  const handleCalculate = () => {
    if (!inputValue || inputValue === '0') {
      return;
    }

    const numericValue = parseFloat(inputValue);
    if (isNaN(numericValue)) return;

    const squareFeetValue = numericValue * conversionsToSquareFeet[inputUnit];

    const newValues: ConversionValues = {} as ConversionValues;
    Object.keys(conversionsToSquareFeet).forEach((key) => {
      const unitKey = key as keyof ConversionValues;
      const convertedValue = squareFeetValue / conversionsToSquareFeet[unitKey];
      newValues[unitKey] = convertedValue.toFixed(6);
    });

    setValues(newValues);
    setShowResults(true);
  };

  const renderResult = (label: string, unit: keyof ConversionValues, hasAsterisk = false) => (
    <div>
      <label className="block text-sm font-semibold text-gray-900 mb-2">
        {hasAsterisk && <span className="text-red-500">*</span>}
        {label}
      </label>
      <input
        type="text"
        value={values[unit]}
        readOnly
        className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50"
        placeholder="0"
      />
    </div>
  );

  const unitOptions = [
    { value: 'squareFeet', label: 'Square Feet' },
    { value: 'squareMetres', label: 'Square Metres' },
    { value: 'squareYards', label: 'Square Yards' },
    { value: 'acres', label: 'Acres' },
    { value: 'biswaI', label: 'Biswa I' },
    { value: 'bighaI', label: 'Bigha I' },
    { value: 'biswaII', label: 'Biswa II' },
    { value: 'bighaII', label: 'Bigha II' },
    { value: 'hectares', label: 'Hectares' },
    { value: 'kottah', label: 'Kottah (B)' },
    { value: 'kanal', label: 'Kanal' },
    { value: 'marla', label: 'Marla' },
    { value: 'ground', label: 'Ground' },
    { value: 'cents', label: 'Cents' },
    { value: 'aankadam', label: 'Aankadam' },
    { value: 'perch', label: 'Perch' },
    { value: 'rood', label: 'Rood' },
    { value: 'guntha', label: 'Guntha' },
    { value: 'chataks', label: 'Chataks' },
    { value: 'ares', label: 'Ares' },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-7xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <ArrowLeftRight className="w-6 h-6 text-orange-500" />
              <h2 className="text-2xl font-bold text-gray-900">Area Converter</h2>
            </div>
            <p className="text-gray-600 text-sm">
              Use this area converter to convert instantly area units.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-8">
          <p className="text-gray-700 mb-8">
            Our Top Real Estate Consultant in Chennai are always available to answer any queries that you may have.
          </p>

          <div className="max-w-2xl mx-auto mb-8 bg-gray-50 p-6 rounded-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Enter Value
                </label>
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="e.g., 1"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Select Unit
                </label>
                <select
                  value={inputUnit}
                  onChange={(e) => setInputUnit(e.target.value as keyof ConversionValues)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  {unitOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleCalculate}
              disabled={!inputValue}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-colors"
            >
              Calculate
            </button>
          </div>

          {showResults && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {renderResult('Square Feet', 'squareFeet')}
              {renderResult('Square Metres', 'squareMetres')}
              {renderResult('Square Yards', 'squareYards')}
              {renderResult('Acres', 'acres')}

              {renderResult('Biswa I', 'biswaI')}
              {renderResult('Bigha I', 'bighaI', true)}
              {renderResult('Biswa II', 'biswaII', true)}
              {renderResult('Bigha II', 'bighaII', true)}

              {renderResult('Hectares', 'hectares')}
              {renderResult('Kottah (B)', 'kottah')}
              {renderResult('Kanal', 'kanal')}
              {renderResult('Marla', 'marla')}

              {renderResult('Ground', 'ground')}
              {renderResult('Cents', 'cents')}
              {renderResult('Aankadam', 'aankadam')}
              {renderResult('Perch', 'perch')}

              {renderResult('Rood', 'rood')}
              {renderResult('Guntha', 'guntha')}
              {renderResult('Chataks', 'chataks')}
              {renderResult('Ares', 'ares')}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
