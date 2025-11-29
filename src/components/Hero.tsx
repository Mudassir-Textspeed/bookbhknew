import { Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface City {
  id: string;
  name: string;
  is_active: boolean;
  display_order: number;
}

export default function Hero() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [cities, setCities] = useState<City[]>([]);
  const [selectedCity, setSelectedCity] = useState('');

  const backgroundImages = [
    {
      url: '/istockphoto-488120139-1024x1024.jpg',
      label: 'Apartment'
    },
    {
      url: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1920',
      label: 'Villa'
    },
    {
      url: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920',
      label: 'Flat'
    },
    {
      url: 'https://images.pexels.com/photos/2360673/pexels-photo-2360673.jpeg?auto=compress&cs=tinysrgb&w=1920',
      label: 'Plot'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        (prevIndex + 1) % backgroundImages.length
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [backgroundImages.length]);

  useEffect(() => {
    loadCities();
  }, []);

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {backgroundImages.map((image, index) => (
        <div
          key={index}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === currentImageIndex ? 'opacity-100' : 'opacity-0'
          }`}
          style={{
            backgroundImage: `url('${image.url}')`,
          }}
        >
          <div className="absolute inset-0 bg-slate-900/50"></div>
        </div>
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight leading-tight">
          Find Your Perfect {backgroundImages[currentImageIndex].label}.
          <br />
          <span className="text-emerald-400">Start Booking.</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-200 mb-12 font-light">
          Over 5000+ Verified Properties in 10+ Major Cities
          <br />
          <span className="text-emerald-300">Ready to Move & Under Construction</span>
        </p>

        <div className="relative">
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row gap-3 bg-white rounded-2xl shadow-2xl p-3 transition-all hover:shadow-emerald-500/20">
            <div className="w-full md:w-auto md:min-w-[200px] relative">
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-4 py-4 pr-10 text-lg text-gray-800 focus:outline-none rounded-xl bg-white border-0 cursor-pointer font-medium"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                  backgroundPosition: 'right 0.5rem center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: '1.5em 1.5em',
                  appearance: 'none',
                }}
              >
                <option value="">Select City</option>
                {cities.map((city) => (
                  <option key={city.id} value={city.name}>
                    {city.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by Location, Project, Builder, or Landmark"
                className="w-full pl-12 pr-4 py-4 text-lg text-gray-800 placeholder-gray-400 focus:outline-none rounded-xl"
              />
            </div>
            <button
              type="submit"
              className="px-10 py-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-lg rounded-xl transition-all duration-200 shadow-lg hover:shadow-amber-500/50 hover:scale-105 active:scale-95"
            >
              Search
            </button>
            </div>
          </form>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}
