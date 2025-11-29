import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

interface Builder {
  id: string;
  name: string;
  logo_url: string;
  is_active: boolean;
  display_order: number;
}

export default function BuildersScroll() {
  const [builders, setBuilders] = useState<Builder[]>([]);

  useEffect(() => {
    loadBuilders();
  }, []);

  const loadBuilders = async () => {
    try {
      const { data, error } = await supabase
        .from('builders')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (error) throw error;
      setBuilders(data || []);
    } catch (error) {
      console.error('Error loading builders:', error);
    }
  };

  if (builders.length === 0) return null;

  return (
    <div className="bg-white py-8 border-t border-b border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-6">
          Builders We Work With
        </h2>
        <div className="relative">
          <div className="flex animate-scroll gap-12 items-center">
            {[...builders, ...builders].map((builder, index) => (
              <div
                key={`${builder.id}-${index}`}
                className="flex-shrink-0 w-32 h-24 flex items-center justify-center bg-white rounded-lg p-4 hover:shadow-lg transition-shadow"
              >
                <img
                  src={builder.logo_url}
                  alt={builder.name}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
          width: fit-content;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
