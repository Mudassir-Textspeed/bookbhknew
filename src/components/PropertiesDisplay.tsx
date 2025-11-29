import { useEffect, useState } from 'react';
import { MapPin, Home, Bed, Bath, Square, Car } from 'lucide-react';
import { supabase, Property } from '../lib/supabase';
import ProjectDetailPage from './ProjectDetailPage';

interface City {
  id: string;
  name: string;
  is_active: boolean;
}

interface PropertiesDisplayProps {
  limit?: number;
  onViewMore?: () => void;
}

export default function PropertiesDisplay({ limit, onViewMore }: PropertiesDisplayProps) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCity, setSelectedCity] = useState('Chennai');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  useEffect(() => {
    loadCities();
  }, []);

  useEffect(() => {
    loadProperties();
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

  const loadProperties = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('approval_status', 'approved')
        .ilike('city', selectedCity)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProperties(data || []);
    } catch (error) {
      console.error('Error loading properties:', error);
    } finally {
      setLoading(false);
    }
  };

  if (selectedProjectId) {
    return (
      <ProjectDetailPage
        projectId={selectedProjectId}
        onClose={() => setSelectedProjectId(null)}
      />
    );
  }

  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <h2 className="text-4xl font-bold text-gray-900">
              Projects in
            </h2>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="text-4xl font-bold text-orange-500 bg-transparent border-2 border-orange-200 rounded-lg px-4 py-2 focus:outline-none focus:border-orange-400 cursor-pointer hover:border-orange-300 transition-colors"
            >
              {cities.map((city) => (
                <option key={city.id} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
          </div>
          {onViewMore && (
            <button
              onClick={onViewMore}
              className="text-orange-500 font-semibold flex items-center gap-2 hover:text-orange-600 transition-colors"
            >
              More Projects →
            </button>
          )}
        </div>


        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading properties...</p>
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <Home className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-600 mb-2">No properties found</p>
            <p className="text-gray-500">Try selecting a different filter</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(limit ? properties.slice(0, limit) : properties).map((property) => (
              <div
                key={property.id}
                onClick={() => setSelectedProjectId(property.id)}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 cursor-pointer"
              >
                <div className="relative h-64 bg-gradient-to-br from-slate-700 to-slate-900">
                  <div className="absolute top-4 left-4 bg-amber-400 px-3 py-1 rounded-md flex items-center gap-1">
                    <Home className="w-4 h-4" />
                    <span className="text-sm font-semibold text-gray-900">
                      {property.variants_available}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 bg-gray-900 px-4 py-1.5 rounded-md">
                    <span className="text-sm font-medium text-white">
                      {property.status}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <p className="text-white text-3xl font-bold drop-shadow-lg">
                      ₹ {(parseInt(property.price) / 10000000).toFixed(2)} L{parseInt(property.price) > 10000000 && '+'}
                      {property.budget_range === 'Nearing Completion' && ` - ${(parseInt(property.price) * 1.4 / 10000000).toFixed(2)} L+`}
                    </p>
                  </div>
                </div>

                <div className="p-5">
                  <div className="mb-2">
                    <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-xs font-semibold rounded">
                      {property.property_type}s
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-1">
                    {property.project_name}
                  </h3>

                  <div className="flex items-start text-amber-600 mb-3">
                    <MapPin className="w-4 h-4 mr-1 mt-1 flex-shrink-0" />
                    <span className="text-sm font-medium">
                      {property.locality}, {property.city}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
