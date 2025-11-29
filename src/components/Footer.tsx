import { Building2, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', href: '#' },
    { name: 'Contact Us', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms & Conditions', href: '#' },
    { name: 'Sitemap', href: '#' },
    { name: 'Careers', href: '#' },
  ];

  const popularLocalities = [
    'Oragadam', 'Sriperumbudur', 'Poonamallee', 'Urapakkam',
    'Guduvanchery', 'Tambaram', 'Vandalur', 'Chengalpattu',
    'Maraimalai Nagar', 'Mahindra World City', 'Avadi', 'Porur',
    'Anna Nagar', 'Velachery', 'OMR', 'ECR',
  ];

  const searchKeywords = [
    'Plots for Sale in Chennai',
    'Villa Plots in Oragadam',
    'DTCP Approved Plots',
    'Residential Plots in Sriperumbudur',
    'Apartments in Chennai',
    'Villas for Sale in Chennai',
    '2 BHK Apartments',
    '3 BHK Villas',
    'Affordable Plots Chennai',
    'Premium Villas Chennai',
    'Gated Community Plots',
    'Investment Properties Chennai',
    'Ready to Move Apartments',
    'Under Construction Villas',
    'Plot Near Highway',
    'Plots Near IT Parks',
  ];

  const builders = [
    'Godrej Properties', 'Prestige Group', 'Mahindra Lifespaces',
    'Brigade Group', 'Sobha Limited', 'DLF Limited',
    'Casagrand Builder', 'Shriram Properties', 'TVS Housing',
    'Appaswamy Real Estate', 'VGN Developers', 'Radiance Realty',
  ];

  const propertyTypes = [
    'Residential Plots',
    'Villa Plots',
    'Commercial Plots',
    'Agricultural Land',
    '1 BHK Apartments',
    '2 BHK Apartments',
    '3 BHK Apartments',
    '4 BHK Villas',
    'Duplex Villas',
    'Independent Houses',
    'Gated Communities',
    'Luxury Apartments',
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Building2 className="w-8 h-8 text-amber-500" />
              <span className="text-2xl font-bold text-white">BookBHK</span>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Your trusted partner for finding verified properties in Chennai.
              We help you discover your dream home with complete transparency and expert guidance.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-500 flex-shrink-0 mt-1" />
                <span className="text-sm">
                  No. 123, Anna Salai, Mount Road,<br />
                  Chennai - 600002, Tamil Nadu
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span className="text-sm">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-500 flex-shrink-0" />
                <span className="text-sm">info@bookbhk.com</span>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-amber-600 rounded-full flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-amber-600 rounded-full flex items-center justify-center transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-amber-600 rounded-full flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-amber-600 rounded-full flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 hover:bg-amber-600 rounded-full flex items-center justify-center transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-amber-500 transition-colors text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h3 className="text-white font-bold text-lg mb-4">Property Types</h3>
              <ul className="space-y-2">
                {propertyTypes.slice(0, 6).map((type, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-amber-500 transition-colors text-sm"
                    >
                      {type}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Popular Localities</h3>
            <ul className="space-y-2">
              {popularLocalities.slice(0, 12).map((locality, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-amber-500 transition-colors text-sm"
                  >
                    Properties in {locality}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Top Builders</h3>
            <ul className="space-y-2">
              {builders.map((builder, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-amber-500 transition-colors text-sm"
                  >
                    {builder}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mb-8">
          <h3 className="text-white font-bold text-xl mb-6 text-center">Most Searched Keywords</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {searchKeywords.map((keyword, index) => (
              <a
                key={index}
                href="#"
                className="text-sm text-gray-400 hover:text-amber-500 transition-colors py-2 px-3 bg-gray-800 rounded-lg hover:bg-gray-700 text-center"
              >
                {keyword}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <h4 className="text-white font-semibold mb-3">About BookBHK</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                BookBHK is Chennai's leading real estate portal, connecting property seekers with verified
                DTCP approved plots, villas, and apartments from trusted builders. With over 15 years of
                experience and 10,000+ satisfied customers, we provide end-to-end property buying solutions
                with complete transparency and professional guidance.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Our Services</h4>
              <ul className="grid grid-cols-2 gap-2 text-sm text-gray-400">
                <li>• Property Consultation</li>
                <li>• Site Visits</li>
                <li>• Legal Verification</li>
                <li>• Home Loan Assistance</li>
                <li>• Documentation Support</li>
                <li>• Investment Advisory</li>
                <li>• Property Management</li>
                <li>• Resale Services</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-400 text-center md:text-left">
                © {currentYear} BookBHK. All Rights Reserved.
                <span className="mx-2">|</span>
                Designed with care for your dream home.
              </p>
              <div className="flex gap-4 text-sm">
                <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                  Privacy Policy
                </a>
                <span className="text-gray-600">|</span>
                <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                  Terms of Service
                </a>
                <span className="text-gray-600">|</span>
                <a href="#" className="text-gray-400 hover:text-amber-500 transition-colors">
                  Cookie Policy
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-950 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-gray-500 text-center leading-relaxed">
            Disclaimer: All property information and images displayed on this website are for informational purposes only.
            BookBHK is an intermediary platform and does not own any properties listed. Buyers are advised to verify
            all details directly with the respective builders/developers. Prices and availability are subject to change
            without prior notice. All dimensions and specifications are approximate.
          </p>
        </div>
      </div>
    </footer>
  );
}
