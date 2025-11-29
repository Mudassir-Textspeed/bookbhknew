import { Menu, X, ChevronDown, Phone } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onListPropertyClick: () => void;
  onViewProjectsClick?: () => void;
  onViewPlotsClick?: () => void;
  onViewLocalitiesClick?: () => void;
}

export default function Navbar({ onListPropertyClick, onViewProjectsClick, onViewPlotsClick, onViewLocalitiesClick }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (menu: string) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold text-emerald-600">BookBHK</span>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-1">
            <div className="relative group">
              <button
                className="px-4 py-2 text-gray-700 hover:text-emerald-600 font-medium flex items-center gap-1 transition-colors"
                onMouseEnter={() => setOpenDropdown('about')}
              >
                About Us
                <ChevronDown className="w-4 h-4" />
              </button>
              {openDropdown === 'about' && (
                <div
                  className="absolute top-full left-0 mt-0 w-56 bg-white shadow-lg rounded-md py-2"
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    Our Story
                  </a>
                  <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    Team
                  </a>
                  <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-amber-50 hover:text-amber-600 transition-colors">
                    Contact
                  </a>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                if (onViewProjectsClick) {
                  onViewProjectsClick();
                } else {
                  document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="px-4 py-2 text-gray-700 hover:text-emerald-600 font-medium transition-colors"
            >
              New Projects
            </button>

            <button
              onClick={() => {
                if (onViewPlotsClick) {
                  onViewPlotsClick();
                } else {
                  document.getElementById('plots-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              className="px-4 py-2 text-gray-700 hover:text-emerald-600 font-medium transition-colors"
            >
              Plots
            </button>

            <button
              onClick={() => {
                document.getElementById('builders-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="px-4 py-2 text-gray-700 hover:text-emerald-600 font-medium transition-colors"
            >
              Builders
            </button>

            <a
              href="#tools-advice"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('tools-advice')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 py-2 text-gray-700 hover:text-emerald-600 font-medium transition-colors"
            >
              Guides
            </a>

            <button
              onClick={onListPropertyClick}
              className="ml-4 px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
            >
              List Property
            </button>
            <a
              href="tel:+918807304168"
              className="ml-2 px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              +91 8807304168
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-emerald-600 p-2"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-2 space-y-2">
            <div>
              <button
                onClick={() => toggleDropdown('about-mobile')}
                className="w-full flex items-center justify-between px-4 py-2 text-gray-700 hover:bg-amber-50 rounded-lg"
              >
                <span className="font-medium">About Us</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'about-mobile' ? 'rotate-180' : ''}`} />
              </button>
              {openDropdown === 'about-mobile' && (
                <div className="pl-4 py-2 space-y-1">
                  <a href="#" className="block px-4 py-2 text-gray-600 hover:bg-amber-50 rounded-lg">
                    Our Story
                  </a>
                  <a href="#" className="block px-4 py-2 text-gray-600 hover:bg-amber-50 rounded-lg">
                    Team
                  </a>
                  <a href="#" className="block px-4 py-2 text-gray-600 hover:bg-amber-50 rounded-lg">
                    Contact
                  </a>
                </div>
              )}
            </div>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onViewProjectsClick) {
                  onViewProjectsClick();
                } else {
                  setTimeout(() => {
                    document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 100);
                }
              }}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-amber-50 rounded-lg font-medium"
            >
              New Projects
            </button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                if (onViewPlotsClick) {
                  onViewPlotsClick();
                } else {
                  setTimeout(() => {
                    document.getElementById('plots-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 100);
                }
              }}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-amber-50 rounded-lg font-medium"
            >
              Plots
            </button>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setTimeout(() => {
                  document.getElementById('builders-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
              }}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-amber-50 rounded-lg font-medium"
            >
              Builders
            </button>

            <a
              href="#tools-advice"
              onClick={(e) => {
                e.preventDefault();
                setIsMobileMenuOpen(false);
                document.getElementById('tools-advice')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="block px-4 py-2 text-gray-700 hover:bg-amber-50 rounded-lg font-medium"
            >
              Guides
            </a>

            <button
              onClick={onListPropertyClick}
              className="mx-4 mt-2 w-[calc(100%-2rem)] px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-md"
            >
              List Property
            </button>
            <a
              href="tel:+918807304168"
              className="mx-4 mt-2 w-[calc(100%-2rem)] px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-md flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              +91 8807304168
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
