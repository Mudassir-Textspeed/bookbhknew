import { Phone, Home } from 'lucide-react';

interface CTASectionProps {
  onGetStartedClick: () => void;
}

export default function CTASection({ onGetStartedClick }: CTASectionProps) {
  return (
    <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-6">
            <Home className="w-8 h-8 text-white" />
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Find Your Dream Home Today
          </h2>

          <p className="text-xl text-emerald-50 mb-8 max-w-2xl mx-auto">
            Let our expert team help you discover the perfect property that matches your needs and budget
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onGetStartedClick}
              className="px-8 py-4 bg-white text-amber-600 font-semibold rounded-lg hover:bg-amber-50 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Get Started Now
            </button>

            <a
              href="tel:+918807304168"
              className="px-8 py-4 bg-amber-800 text-white font-semibold rounded-lg hover:bg-amber-900 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Call Us: +91 8807304168
            </a>
          </div>

          <p className="text-emerald-100 text-sm mt-6">
            Available 24/7 to assist you with your property needs
          </p>
        </div>
      </div>
    </div>
  );
}
