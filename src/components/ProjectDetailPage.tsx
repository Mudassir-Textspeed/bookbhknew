import { useEffect, useState } from 'react';
import { X, MapPin, Home, Building2, Square, IndianRupee, Calendar, CheckCircle, FileText, Award, Star, ArrowLeft, Share2, Phone, Mail } from 'lucide-react';
import { supabase, Property } from '../lib/supabase';

interface ProjectDetailPageProps {
  projectId: string;
  onClose: () => void;
}

type TabType = 'overview' | 'amenities' | 'features' | 'floor-plans' | 'downloads' | 'location';

const scrollToSection = (sectionId: string) => {
  const element = document.getElementById(sectionId);
  if (element) {
    const headerHeight = 140;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - headerHeight;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }
};

export default function ProjectDetailPage({ projectId, onClose }: ProjectDetailPageProps) {
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  useEffect(() => {
    loadPropertyDetails();
  }, [projectId]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['overview', 'amenities', 'features', 'floor-plans', 'downloads', 'location'];
      const headerHeight = 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i]);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= headerHeight) {
            setActiveTab(sections[i] as TabType);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const loadPropertyDetails = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('id', projectId)
        .maybeSingle();

      if (error) throw error;
      setProperty(data);
    } catch (error) {
      console.error('Error loading property details:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
        <p className="text-gray-600">Loading project details...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Project not found</p>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const tabs: { key: TabType; label: string }[] = [
    { key: 'overview', label: 'OVERVIEW' },
    { key: 'amenities', label: 'AMENITIES' },
    { key: 'features', label: 'FEATURES' },
    { key: 'floor-plans', label: 'FLOOR PLANS' },
    { key: 'downloads', label: 'DOWNLOADS' },
    { key: 'location', label: 'LOCATION' },
  ];

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="sticky top-0 bg-slate-900 text-white z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={onClose}
              className="flex items-center gap-2 text-white hover:text-amber-400 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Projects</span>
            </button>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
              <button
                onClick={onClose}
                className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8 border-t border-slate-700 pt-4">
            <h1 className="text-2xl font-bold">PROJECT DETAILS</h1>
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => {
                  setActiveTab(tab.key);
                  scrollToSection(tab.key);
                }}
                className={`text-sm font-semibold pb-4 border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? 'border-amber-400 text-amber-400'
                    : 'border-transparent text-gray-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div id="overview" className="scroll-mt-32">
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1">
              <span className="inline-block px-4 py-1 bg-amber-100 text-amber-800 text-sm font-bold rounded mb-2">
                Overview
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Project Overview
              </h2>
            </div>
            <div className="flex gap-2">
              <a
                href="https://www.facebook.com/sharer/sharer.php"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700 transition-colors"
              >
                f
              </a>
              <a
                href="https://www.linkedin.com/sharing/share-offsite/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white hover:bg-blue-800 transition-colors"
              >
                in
              </a>
              <a
                href="https://twitter.com/intent/tweet"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white hover:bg-sky-600 transition-colors"
              >
                𝕏
              </a>
              <a
                href="https://pinterest.com/pin/create/button/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white hover:bg-red-700 transition-colors"
              >
                P
              </a>
              <a
                href="https://wa.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-colors"
              >
                W
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <Building2 className="w-6 h-6 text-amber-600" />
                <span className="text-sm text-gray-600 font-medium">Builder:</span>
              </div>
              <p className="text-lg font-bold text-gray-900">{property.builder_name}</p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <Home className="w-6 h-6 text-amber-600" />
                <span className="text-sm text-gray-600 font-medium">Project Type:</span>
              </div>
              <p className="text-lg font-bold text-gray-900">{property.property_type}</p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <Home className="w-6 h-6 text-amber-600" />
                <span className="text-sm text-gray-600 font-medium">Sub Type:</span>
              </div>
              <p className="text-lg font-bold text-gray-900">{property.listing_type}s</p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <Square className="w-6 h-6 text-amber-600" />
                <span className="text-sm text-gray-600 font-medium">Project Size:</span>
              </div>
              <p className="text-lg font-bold text-gray-900">{property.total_area} Acres</p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <Square className="w-6 h-6 text-amber-600" />
                <span className="text-sm text-gray-600 font-medium">Unit Size:</span>
              </div>
              <p className="text-lg font-bold text-gray-900">{property.variant_specifications}</p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <Home className="w-6 h-6 text-amber-600" />
                <span className="text-sm text-gray-600 font-medium">Project Plan:</span>
              </div>
              <p className="text-lg font-bold text-gray-900">{property.variants_available}</p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="w-6 h-6 text-amber-600" />
                <span className="text-sm text-gray-600 font-medium">Status:</span>
              </div>
              <p className="text-lg font-bold text-gray-900">{property.status}</p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <Building2 className="w-6 h-6 text-amber-600" />
                <span className="text-sm text-gray-600 font-medium">Total Floors:</span>
              </div>
              <p className="text-lg font-bold text-gray-900">{property.bedrooms || 'N/A'}</p>
            </div>

            <div className="bg-white p-6 rounded-lg border border-gray-200">
              <div className="flex items-center gap-3 mb-2">
                <IndianRupee className="w-6 h-6 text-amber-600" />
                <span className="text-sm text-gray-600 font-medium">Price:</span>
              </div>
              <p className="text-lg font-bold text-gray-900">
                ₹ {(parseInt(property.price) / 10000000).toFixed(2)} L* - {(parseInt(property.price) * 1.5 / 10000000).toFixed(2)} L* Onwards
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden mb-8">
            <div className="h-96 bg-slate-200 flex items-center justify-center">
              {property.cover_photo ? (
                <img
                  src={property.cover_photo}
                  alt={property.project_name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <p className="text-gray-500">Project Image</p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
            <div className="flex items-center gap-4 mb-6">
              <span className="inline-block px-4 py-1 bg-amber-100 text-amber-800 text-sm font-bold rounded">
                About
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {property.project_name}, {property.locality}, {property.city} - Price, Floor Plans, Reviews
            </h3>
            <div className="prose max-w-none text-gray-700">
              <p className="mb-4">{property.description}</p>
              {property.extended_description && (
                <p className="mb-4">{property.extended_description}</p>
              )}
              {property.why_choose_project && (
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Why Choose This Project:</h4>
                  <p>{property.why_choose_project}</p>
                </div>
              )}
              {property.location_advantages && (
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Location Advantages:</h4>
                  <p className="whitespace-pre-wrap">{property.location_advantages}</p>
                </div>
              )}
            </div>
          </div>

          {property.builder_advantage && (
            <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Award className="w-6 h-6 text-amber-600" />
                Builder Advantage
              </h3>
              <p className="text-gray-700">{property.builder_advantage}</p>
            </div>
          )}

          {property.pricing_advantage && (
            <div className="bg-amber-50 rounded-lg border border-amber-200 p-8 mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Star className="w-6 h-6 text-amber-600" />
                Pricing Advantage
              </h3>
              <p className="text-gray-700">{property.pricing_advantage}</p>
              {property.special_pricing && (
                <div className="mt-4 pt-4 border-t border-amber-300">
                  <p className="font-semibold text-amber-900">Special Pricing: {property.special_pricing}</p>
                </div>
              )}
            </div>
          )}
        </div>

        <div id="amenities" className="scroll-mt-32 mt-12">
          <div className="mb-8">
            <span className="inline-block px-4 py-1 bg-amber-100 text-amber-800 text-sm font-bold rounded mb-2">
              Amenities
            </span>
            <h2 className="text-3xl font-bold text-gray-900">
              Facilities & Amenities
            </h2>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            {property.facilities_amenities ? (
              <div className="prose max-w-none">
                <p className="text-gray-700 whitespace-pre-wrap">{property.facilities_amenities}</p>
              </div>
            ) : (
              <p className="text-gray-500">No amenities information available</p>
            )}
          </div>
        </div>

        <div id="features" className="scroll-mt-32 mt-12">
          <div className="mb-8">
            <span className="inline-block px-4 py-1 bg-amber-100 text-amber-800 text-sm font-bold rounded mb-2">
              Features
            </span>
            <h2 className="text-3xl font-bold text-gray-900">
              Project Features
            </h2>
          </div>
          <div className="space-y-6">
            {property.government_approvals && (
              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  Government Approvals
                </h3>
                <p className="text-gray-700">{property.government_approvals}</p>
              </div>
            )}

            {property.furnishing_status && (
              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Furnishing Status</h3>
                <p className="text-gray-700 mb-2">{property.furnishing_status}</p>
                {property.furnishing_details && (
                  <p className="text-gray-600">{property.furnishing_details}</p>
                )}
              </div>
            )}

            {property.parking_facility && (
              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Parking</h3>
                <p className="text-gray-700">{property.parking_facility}</p>
              </div>
            )}
          </div>
        </div>

        <div id="floor-plans" className="scroll-mt-32 mt-12">
          <div className="mb-8">
            <span className="inline-block px-4 py-1 bg-amber-100 text-amber-800 text-sm font-bold rounded mb-2">
              Floor Plans
            </span>
            <h2 className="text-3xl font-bold text-gray-900">
              Available Floor Plans
            </h2>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Variants Available:</h3>
                <p className="text-gray-700">{property.variants_available}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Specifications:</h3>
                <p className="text-gray-700">{property.variant_specifications}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Budget Range:</h3>
                <p className="text-gray-700">{property.budget_range}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Price per Sq.Ft:</h3>
                <p className="text-gray-700">₹ {property.price_per_sqft}</p>
              </div>
            </div>
          </div>
        </div>

        <div id="downloads" className="scroll-mt-32 mt-12">
          <div className="mb-8">
            <span className="inline-block px-4 py-1 bg-amber-100 text-amber-800 text-sm font-bold rounded mb-2">
              Downloads
            </span>
            <h2 className="text-3xl font-bold text-gray-900">
              Downloadable Resources
            </h2>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-8">
            {property.pdf_brochure ? (
              <a
                href={property.pdf_brochure}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-amber-50 rounded-lg hover:bg-amber-100 transition-colors"
              >
                <FileText className="w-8 h-8 text-amber-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">Project Brochure</h3>
                  <p className="text-sm text-gray-600">Download PDF</p>
                </div>
              </a>
            ) : (
              <p className="text-gray-500">No downloadable resources available</p>
            )}
          </div>
        </div>

        <div id="location" className="scroll-mt-32 mt-12">
          <div className="mb-8">
            <span className="inline-block px-4 py-1 bg-amber-100 text-amber-800 text-sm font-bold rounded mb-2">
              Location
            </span>
            <h2 className="text-3xl font-bold text-gray-900">
              Project Location
            </h2>
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <div className="flex items-start gap-3 mb-4">
                <MapPin className="w-6 h-6 text-amber-600 mt-1" />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Address</h3>
                  <p className="text-gray-700">{property.full_address}</p>
                  <p className="text-gray-600 mt-2">{property.locality}, {property.city}</p>
                </div>
              </div>
            </div>

            {property.nearby_landmarks && (
              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <h3 className="font-semibold text-gray-900 mb-4">Nearby Landmarks</h3>
                <p className="text-gray-700 whitespace-pre-wrap">{property.nearby_landmarks}</p>
              </div>
            )}

            {property.location_advantages && (
              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <h3 className="font-semibold text-gray-900 mb-4">Location Advantages</h3>
                <p className="text-gray-700 whitespace-pre-wrap">{property.location_advantages}</p>
              </div>
            )}

            {property.exact_location && (
              <div className="bg-white rounded-lg border border-gray-200 p-8">
                <h3 className="font-semibold text-gray-900 mb-4">Exact Location</h3>
                <p className="text-gray-700">{property.exact_location}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl p-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold mb-2">Interested in this project?</h3>
              <p className="text-amber-100">Get in touch with us for more information</p>
            </div>
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-6 py-3 bg-white text-amber-600 rounded-lg hover:bg-amber-50 transition-colors font-semibold">
                <Phone className="w-5 h-5" />
                Call Now
              </button>
              <button className="flex items-center gap-2 px-6 py-3 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition-colors font-semibold">
                <Mail className="w-5 h-5" />
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
