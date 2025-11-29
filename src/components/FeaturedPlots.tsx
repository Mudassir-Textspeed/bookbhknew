import { useEffect, useState } from 'react';
import { MapPin, Maximize2, ArrowRight } from 'lucide-react';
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
  is_featured: boolean;
  display_order: number;
}

interface FeaturedPlotsProps {
  onViewAllClick: () => void;
}

export default function FeaturedPlots({ onViewAllClick }: FeaturedPlotsProps) {
  const [plots, setPlots] = useState<Plot[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedPlots();
  }, []);

  const loadFeaturedPlots = async () => {
    try {
      const { data, error } = await supabase
        .from('plots')
        .select('*')
        .eq('is_featured', true)
        .eq('is_published', true)
        .order('display_order', { ascending: true })
        .limit(6);

      if (error) throw error;
      setPlots(data || []);
    } catch (error) {
      console.error('Error loading featured plots:', error);
    } finally {
      setLoading(false);
    }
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

  if (loading) {
    return (
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <p className="text-gray-600">Loading featured plots...</p>
          </div>
        </div>
      </section>
    );
  }

  if (plots.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-900">
              Featured <span className="text-amber-600">Plots</span>
            </h2>
            <div className="h-1 w-24 bg-amber-600 mt-2"></div>
          </div>
          <button
            onClick={onViewAllClick}
            className="flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-all duration-300 hover:gap-3"
          >
            More Plots
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {plots.map((plot) => (
            <div
              key={plot.id}
              className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-gray-100 hover:border-amber-200"
            >
              <div className="relative overflow-hidden h-48">
                {plot.image_url ? (
                  <img
                    src={plot.image_url}
                    alt={plot.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center">
                    <Maximize2 className="w-16 h-16 text-amber-600 opacity-50" />
                  </div>
                )}
                <div className="absolute top-3 left-3 bg-amber-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  {plot.plot_type}
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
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

                <div className="pt-4 border-t border-gray-100">
                  <p className="text-lg font-bold text-amber-600">
                    {formatPrice(plot.min_price_lakhs, plot.max_price_lakhs, plot.price_type)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
