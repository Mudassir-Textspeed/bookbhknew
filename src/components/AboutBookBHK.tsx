import { Building2, Users, Award, TrendingUp, Shield, CheckCircle } from 'lucide-react';

export default function AboutBookBHK() {
  const stats = [
    { icon: Building2, value: '500+', label: 'Properties Listed' },
    { icon: Users, value: '10,000+', label: 'Happy Customers' },
    { icon: Award, value: '50+', label: 'Trusted Builders' },
    { icon: TrendingUp, value: '100+', label: 'Localities Covered' },
  ];

  const features = [
    {
      icon: Shield,
      title: 'Verified Properties',
      description: 'All properties are verified and DTCP approved for your safety',
    },
    {
      icon: Users,
      title: 'Expert Guidance',
      description: 'Our team of experts helps you find the perfect property',
    },
    {
      icon: CheckCircle,
      title: 'End-to-End Support',
      description: 'Complete assistance from property search to documentation',
    },
    {
      icon: Award,
      title: 'Trusted Partners',
      description: 'We work only with reputable builders and developers',
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            About <span className="text-amber-600">BookBHK</span>
          </h2>
          <div className="h-1 w-24 bg-amber-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            BookBHK is your trusted partner in finding the perfect property in Chennai.
            We specialize in residential plots, villa plots, apartments, and premium real estate projects
            from the city's most reputable builders.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-amber-50 to-white p-6 rounded-xl border border-amber-100 hover:shadow-lg transition-all duration-300 text-center"
              >
                <Icon className="w-10 h-10 text-amber-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-10">
            Why Choose <span className="text-amber-600">BookBHK</span>?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl border border-gray-200 hover:border-amber-200 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 bg-amber-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-amber-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-600 to-amber-700 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Our Mission</h3>
              <p className="text-amber-50 leading-relaxed mb-6">
                At BookBHK, we're committed to making property buying simple, transparent, and trustworthy.
                We believe everyone deserves a home they love, and we work tirelessly to connect buyers
                with verified properties from trusted builders.
              </p>
              <p className="text-amber-50 leading-relaxed">
                Our platform provides comprehensive information about plots, villas, and apartments across
                Chennai's most sought-after localities, ensuring you make informed decisions backed by
                expert guidance.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                <div className="text-4xl font-bold mb-2">15+</div>
                <div className="text-amber-100">Years Experience</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                <div className="text-4xl font-bold mb-2">98%</div>
                <div className="text-amber-100">Satisfaction Rate</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-amber-100">Customer Support</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
                <div className="text-4xl font-bold mb-2">100%</div>
                <div className="text-amber-100">Verified Listings</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">What Our Customers Say</h3>
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <div className="flex items-center gap-1 mb-4 justify-center">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-amber-500 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-700 italic mb-4">
                "BookBHK helped us find our dream villa plot in Oragadam. The entire process was smooth and transparent."
              </p>
              <p className="font-semibold text-gray-900">- Rajesh Kumar</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <div className="flex items-center gap-1 mb-4 justify-center">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-amber-500 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-700 italic mb-4">
                "Excellent service and genuine properties. The team was very professional and helpful throughout."
              </p>
              <p className="font-semibold text-gray-900">- Priya Sharma</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <div className="flex items-center gap-1 mb-4 justify-center">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-amber-500 text-xl">★</span>
                ))}
              </div>
              <p className="text-gray-700 italic mb-4">
                "Best real estate platform in Chennai. Found the perfect apartment within our budget!"
              </p>
              <p className="font-semibold text-gray-900">- Arun Venkatesh</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
