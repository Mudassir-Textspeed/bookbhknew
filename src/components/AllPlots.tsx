import { useEffect, useState } from 'react';
import { X, MapPin, Maximize2, Search } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Plot {
  id: string;
  title: string;
  plot_type: string;
  location: string;
  locality: string;
  city: string;
  min_size_sqft: number;
  max_size_sqft: number;
  min_price_lakhs: number;
  max_price_lakhs: number;
  price_type: string;
  image_url: string | null;
  description: string | null;
  dtcp_approved: boolean;
}

interface AllPlotsProps {
  onClose: () => void;
}

export default function AllPlots({ onClose }: AllPlotsProps) {
  const [plots, setPlots] = useState<Plot[]>([]);
  const [filteredPlots, setFilteredPlots] = useState<Plot[]>([]);
  const [loading, setLoading] = useState(true);
  const [cities, setCities] = useState<string[]>([]);
  const [localities, setLocalities] = useState<string[]>([]);

  const [filters, setFilters] = useState({
    plotType: '',
    minPrice: '',
    maxPrice: '',
    city: '',
    locality: '',
  });

  useEffect(() => {
    loadPlots();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, plots]);

  useEffect(() => {
    if (filters.city) {
      const cityLocalities = plots
        .filter((p) => p.city === filters.city)
        .map((p) => p.locality)
        .filter((value, index, self) => self.indexOf(value) === index)
        .sort();
      setLocalities(cityLocalities);
    } else {
      setLocalities([]);
    }
  }, [filters.city, plots]);

  const loadPlots = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('plots')
        .select('*')
        .eq('is_published', true)
        .order('display_order', { ascending: true });

      if (error) throw error;
      setPlots(data || []);
      setFilteredPlots(data || []);

      const uniqueCities = [...new Set((data || []).map((p) => p.city))].sort();
      setCities(uniqueCities);
    } catch (error) {
      console.error('Error loading plots:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...plots];

    if (filters.plotType) {
      filtered = filtered.filter((p) => p.plot_type === filters.plotType);
    }

    if (filters.minPrice) {
      const minPrice = parseFloat(filters.minPrice);
      filtered = filtered.filter((p) => p.max_price_lakhs >= minPrice);
    }

    if (filters.maxPrice) {
      const maxPrice = parseFloat(filters.maxPrice);
      filtered = filtered.filter((p) => p.min_price_lakhs <= maxPrice);
    }

    if (filters.city) {
      filtered = filtered.filter((p) => p.city === filters.city);
    }

    if (filters.locality) {
      filtered = filtered.filter((p) => p.locality === filters.locality);
    }

    setFilteredPlots(filtered);
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      ...(key === 'city' ? { locality: '' } : {}),
    }));
  };

  const clearFilters = () => {
    setFilters({
      plotType: '',
      minPrice: '',
      maxPrice: '',
      city: '',
      locality: '',
    });
  };

  const formatPrice = (min: number, max: number, type: string) => {
    if (type === 'Onwards') {
      return `₹ ${min} L* Onwards`;
    }
    return `₹ ${min} L* - ${max} L* ${type}`;
  };

  const formatSize = (min: number, max: number) => {
    return `${min} Sq.Ft - ${max} Sq.Ft`;
  };

  const plotTypes = [...new Set(plots.map((p) => p.plot_type))].sort();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">DTCP Approved Plots For Sale</h1>
            <p className="text-gray-600 mt-1">Find your dream plot with verified approvals</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="border-t border-gray-200 bg-amber-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              <select
                value={filters.plotType}
                onChange={(e) => handleFilterChange('plotType', e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white"
              >
                <option value="">All Plot Types</option>
                {plotTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Min. Price (Lakhs)"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />

              <input
                type="number"
                placeholder="Max. Price (Lakhs)"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />

              <select
                value={filters.city}
                onChange={(e) => handleFilterChange('city', e.target.value)}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white"
              >
                <option value="">Select City</option>
                {cities.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>

              <select
                value={filters.locality}
                onChange={(e) => handleFilterChange('locality', e.target.value)}
                disabled={!filters.city}
                className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white disabled:bg-gray-100"
              >
                <option value="">Select Locality</option>
                {localities.map((locality) => (
                  <option key={locality} value={locality}>
                    {locality}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-between items-center mt-3">
              <p className="text-sm text-gray-600">
                Showing {filteredPlots.length} of {plots.length} plots
              </p>
              <button
                onClick={clearFilters}
                className="text-sm text-amber-600 hover:text-amber-700 font-medium"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading plots...</p>
          </div>
        ) : filteredPlots.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No plots found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPlots.map((plot) => (
              <div
                key={plot.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-amber-200"
              >
                <div className="grid md:grid-cols-5 gap-0">
                  <div className="md:col-span-2 relative h-64 md:h-auto">
                    {plot.image_url ? (
                      <img
                        src={plot.image_url}
                        alt={plot.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                        <Maximize2 className="w-16 h-16 text-amber-600 opacity-50" />
                      </div>
                    )}
                    {plot.dtcp_approved && (
                      <div className="absolute top-3 left-3 bg-green-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                        DTCP Approved
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-3 p-6">
                    <div className="mb-2">
                      <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded">
                        {plot.plot_type}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {plot.title}
                    </h3>

                    <div className="flex items-start gap-2 mb-3">
                      <MapPin className="w-4 h-4 text-amber-600 mt-1 flex-shrink-0" />
                      <p className="text-sm text-gray-600">
                        {plot.locality}, {plot.city}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 mb-4 text-gray-700">
                      <Maximize2 className="w-4 h-4 text-gray-400" />
                      <p className="text-sm font-medium">{formatSize(plot.min_size_sqft, plot.max_size_sqft)}</p>
                    </div>

                    {plot.description && (
                      <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                        {plot.description}
                      </p>
                    )}

                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-xl font-bold text-amber-600">
                        {formatPrice(plot.min_price_lakhs, plot.max_price_lakhs, plot.price_type)}
                      </p>
                    </div>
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
