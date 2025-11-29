import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Locality {
  id: string;
  name: string;
  city: string;
  min_price: string;
  max_price: string;
  description: string;
  image_url: string | null;
  property_count: number;
  is_active: boolean;
  display_order: number;
}

interface City {
  id: string;
  name: string;
  is_active: boolean;
}

interface AllLocalitiesProps {
  onClose: () => void;
  initialCity?: string;
}

export default function AllLocalities({ onClose, initialCity = 'Chennai' }: AllLocalitiesProps) {
  const [localities, setLocalities] = useState<Locality[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCities();
  }, []);

  useEffect(() => {
    loadLocalities();
  }, [selectedCity]);

  const loadCities = async () => {
    try {
      const { data, error } = await supabase
        .from('cities')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (error) throw error;
      setCities(data || []);
    } catch (error) {
      console.error('Error loading cities:', error);
    }
  };

  const loadLocalities = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('localities')
        .select('*')
        .eq('is_active', true)
        .ilike('city', selectedCity)
        .order('display_order', { ascending: true });

      if (error) throw error;
      setLocalities(data || []);
    } catch (error) {
      console.error('Error loading localities:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-white shadow-md sticky top-0 z-50 px-4 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl font-bold text-gray-900">All Localities in</h1>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="text-2xl font-bold text-orange-500 bg-transparent border-2 border-orange-200 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-400 cursor-pointer hover:border-orange-300 transition-colors"
            >
              {cities.map((city) => (
                <option key={city.id} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading localities...</p>
          </div>
        ) : localities.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-xl text-gray-600 mb-2">No localities found</p>
            <p className="text-gray-500">Try selecting a different city</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {localities.map((locality) => (
              <div
                key={locality.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-200"
              >
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {locality.name}
                  </h3>
                  <p className="text-orange-600 font-bold text-lg mb-4">
                    ₹ {locality.min_price} - {locality.max_price}
                  </p>
                  <p className="text-gray-600 text-sm mb-4">
                    {locality.description}
                  </p>
                  <p className="text-gray-500 text-sm mb-6">
                    {locality.property_count} Properties Available
                  </p>

                  <div className="flex items-center justify-center mb-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-400 to-amber-500 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center">
                        <svg className="w-12 h-12 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <button className="w-full bg-amber-50 text-orange-600 px-4 py-3 rounded-lg font-semibold hover:bg-amber-100 transition-colors flex items-center justify-center gap-2">
                    View Properties <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
