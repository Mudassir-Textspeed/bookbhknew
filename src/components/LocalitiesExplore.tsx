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

interface LocalitiesExploreProps {
  selectedCity: string;
  onViewAll: () => void;
  limit?: number;
}

export default function LocalitiesExplore({ selectedCity, onViewAll, limit = 3 }: LocalitiesExploreProps) {
  const [localities, setLocalities] = useState<Locality[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLocalities();
  }, [selectedCity]);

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

  const displayedLocalities = limit ? localities.slice(0, limit) : localities;

  if (loading) {
    return (
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-gray-600">Loading localities...</p>
        </div>
      </div>
    );
  }

  if (localities.length === 0) {
    return null;
  }

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-4xl font-bold text-gray-900">Explore by Localities</h2>
            <div className="w-20 h-1 bg-orange-500 mt-2"></div>
          </div>
          {limit && localities.length > limit && (
            <button
              onClick={onViewAll}
              className="text-orange-500 font-semibold flex items-center gap-2 hover:text-orange-600 transition-colors"
            >
              More Localities <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-8 flex flex-col justify-between border-t-4 border-orange-500">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Explore Popular Localities in {selectedCity}
              </h3>
              <div className="w-16 h-1 bg-gray-900 mb-6"></div>
            </div>
            <button
              onClick={onViewAll}
              className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors w-fit"
            >
              View All
            </button>
          </div>

          {displayedLocalities.map((locality) => (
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
                <p className="text-gray-600 text-sm mb-6">
                  {locality.description}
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
      </div>
    </div>
  );
}
