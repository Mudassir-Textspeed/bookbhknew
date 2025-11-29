import { X } from 'lucide-react';
import { useState } from 'react';
import { supabase } from '../lib/supabase';
import FileUpload from './FileUpload';

interface PropertyListingFormProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  projectName: string;
  builderName: string;
  exactLocation: string;
  fullAddress: string;
  projectWebsite: string;
  locality: string;
  city: string;
  propertyType: string;
  listingType: string;
  status: string;
  bedrooms: string;
  bathrooms: string;
  preferredTenant: string;
  furnishingStatus: string;
  furnishingDetails: string;
  totalArea: string;
  parkingFacility: string;
  price: string;
  title: string;
  description: string;
  nearbyLandmarks: string;
  locationAdvantages: string;
  variantsAvailable: string;
  variantSpecifications: string;
  pricePerSqft: string;
  variantTicketSize: string;
  budgetRange: string;
  marketPrice: string;
  pricingAdvantage: string;
  governmentApprovals: string;
  whyChooseProject: string;
  builderAdvantage: string;
  facilitiesAmenities: string;
  launchDate: string;
  handoverDate: string;
  specialPricing: string;
  apiIntegration: string;
  targetAudience: string;
  extendedDescription: string;
}

export default function PropertyListingForm({ isOpen, onClose }: PropertyListingFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [profileImage, setProfileImage] = useState<string[]>([]);
  const [propertyImages, setPropertyImages] = useState<string[]>([]);
  const [pdfBrochure, setPdfBrochure] = useState<string[]>([]);

  const [formData, setFormData] = useState<FormData>({
    projectName: '',
    builderName: '',
    exactLocation: '',
    fullAddress: '',
    projectWebsite: '',
    locality: '',
    city: '',
    propertyType: '',
    listingType: '',
    status: '',
    bedrooms: '',
    bathrooms: '',
    preferredTenant: '',
    furnishingStatus: '',
    furnishingDetails: '',
    totalArea: '',
    parkingFacility: '',
    price: '',
    title: '',
    description: '',
    nearbyLandmarks: '',
    locationAdvantages: '',
    variantsAvailable: '',
    variantSpecifications: '',
    pricePerSqft: '',
    variantTicketSize: '',
    budgetRange: '',
    marketPrice: '',
    pricingAdvantage: '',
    governmentApprovals: '',
    whyChooseProject: '',
    builderAdvantage: '',
    facilitiesAmenities: '',
    launchDate: '',
    handoverDate: '',
    specialPricing: '',
    apiIntegration: '',
    targetAudience: '',
    extendedDescription: '',
  });

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = () => {
    if (currentStep < 7) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError('');

    try {
      const { error: submitError } = await supabase
        .from('properties')
        .insert({
          user_id: null,
          project_name: formData.projectName,
          builder_name: formData.builderName,
          exact_location: formData.exactLocation,
          full_address: formData.fullAddress,
          project_website: formData.projectWebsite,
          profile_image: profileImage[0] || null,
          property_images: propertyImages.length > 0 ? propertyImages : null,
          pdf_brochure: pdfBrochure[0] || null,
          title: formData.title || formData.projectName,
          description: formData.description,
          extended_description: formData.extendedDescription,
          property_type: formData.propertyType,
          listing_type: formData.listingType,
          status: formData.status,
          locality: formData.locality,
          city: formData.city,
          bedrooms: formData.bedrooms ? parseInt(formData.bedrooms) : null,
          bathrooms: formData.bathrooms ? parseInt(formData.bathrooms) : null,
          total_area: parseFloat(formData.totalArea),
          parking_facility: formData.parkingFacility,
          preferred_tenant: formData.preferredTenant,
          furnishing_status: formData.furnishingStatus,
          furnishing_details: formData.furnishingDetails,
          price: parseFloat(formData.price),
          nearby_landmarks: formData.nearbyLandmarks,
          location_advantages: formData.locationAdvantages,
          variants_available: formData.variantsAvailable,
          variant_specifications: formData.variantSpecifications,
          price_per_sqft: formData.pricePerSqft ? parseFloat(formData.pricePerSqft) : null,
          variant_ticket_size: formData.variantTicketSize,
          budget_range: formData.budgetRange,
          market_price: formData.marketPrice ? parseFloat(formData.marketPrice) : null,
          pricing_advantage: formData.pricingAdvantage,
          government_approvals: formData.governmentApprovals,
          why_choose_project: formData.whyChooseProject,
          builder_advantage: formData.builderAdvantage,
          facilities_amenities: formData.facilitiesAmenities,
          launch_date: formData.launchDate || null,
          handover_date: formData.handoverDate || null,
          special_pricing: formData.specialPricing,
          api_integration: formData.apiIntegration,
          target_audience: formData.targetAudience,
          approval_status: 'pending',
        });

      if (submitError) throw submitError;

      alert('Property submitted successfully!');
      onClose();
      resetForm();
    } catch (err: any) {
      setError(err.message || 'Failed to submit property');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      projectName: '',
      builderName: '',
      exactLocation: '',
      fullAddress: '',
      projectWebsite: '',
      locality: '',
      city: '',
      propertyType: '',
      listingType: '',
      status: '',
      bedrooms: '',
      bathrooms: '',
      preferredTenant: '',
      furnishingStatus: '',
      furnishingDetails: '',
      totalArea: '',
      parkingFacility: '',
      price: '',
      title: '',
      description: '',
      nearbyLandmarks: '',
      locationAdvantages: '',
      variantsAvailable: '',
      variantSpecifications: '',
      pricePerSqft: '',
      variantTicketSize: '',
      budgetRange: '',
      marketPrice: '',
      pricingAdvantage: '',
      governmentApprovals: '',
      whyChooseProject: '',
      builderAdvantage: '',
      facilitiesAmenities: '',
      launchDate: '',
      handoverDate: '',
      specialPricing: '',
      apiIntegration: '',
      targetAudience: '',
      extendedDescription: '',
    });
    setProfileImage([]);
    setPropertyImages([]);
    setPdfBrochure([]);
    setCurrentStep(1);
  };

  const progress = (currentStep / 7) * 100;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full p-8 my-8 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Real Estate Project Details
        </h2>
        <p className="text-gray-600 mb-6">
          Complete all sections for comprehensive project listing
        </p>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">{progress.toFixed(0)}% complete</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-amber-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[1, 2, 3, 4, 5, 6, 7].map((step) => (
            <button
              key={step}
              onClick={() => setCurrentStep(step)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg font-medium transition-colors text-sm ${
                currentStep === step
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {step}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="max-h-[60vh] overflow-y-auto px-2">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <h3 className="font-bold text-gray-900 text-lg mb-2">1. Basic Information</h3>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="projectName"
                  value={formData.projectName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Builder Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="builderName"
                  value={formData.builderName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Exact Location / City <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="exactLocation"
                  value={formData.exactLocation}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Address with Landmark <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="fullAddress"
                  value={formData.fullAddress}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Official Project Website Link
                </label>
                <input
                  type="url"
                  name="projectWebsite"
                  value={formData.projectWebsite}
                  onChange={handleChange}
                  placeholder="https://"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <h3 className="font-bold text-gray-900 text-lg mb-2">2. Location Insights</h3>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nearby Landmarks / Project Identification / Connectivity
                </label>
                <textarea
                  name="nearbyLandmarks"
                  value={formData.nearbyLandmarks}
                  onChange={handleChange}
                  rows={4}
                  placeholder="List nearby metro stations, schools, hospitals, malls, etc."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location Advantages
                </label>
                <textarea
                  name="locationAdvantages"
                  value={formData.locationAdvantages}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Describe the benefits of this location..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Locality
                </label>
                <input
                  type="text"
                  name="locality"
                  value={formData.locality}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <h3 className="font-bold text-gray-900 text-lg mb-2">3. Project Specifications</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    required
                  >
                    <option value="">Select type</option>
                    <option value="Plot">Plot</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Villa">Villa</option>
                    <option value="Flat">Flat</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Listing Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="listingType"
                    value={formData.listingType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    required
                  >
                    <option value="">Select type</option>
                    <option value="Sale">For Sale</option>
                    <option value="Rent">For Rent</option>
                    <option value="Lease">For Lease</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Variants Available (e.g., 2BHK, 3BHK, Villas, Plots)
                </label>
                <input
                  type="text"
                  name="variantsAvailable"
                  value={formData.variantsAvailable}
                  onChange={handleChange}
                  placeholder="2BHK, 3BHK, 4BHK, Villas"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Specifications of Each Variant
                </label>
                <textarea
                  name="variantSpecifications"
                  value={formData.variantSpecifications}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Detailed specifications for each variant..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bedrooms
                  </label>
                  <select
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="">Select</option>
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num} BHK</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bathrooms
                  </label>
                  <select
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="">Select</option>
                    {[1, 2, 3, 4, 5, 6].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Area (sqft) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="totalArea"
                    value={formData.totalArea}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Per Sq. Ft. Pricing
                  </label>
                  <input
                    type="number"
                    name="pricePerSqft"
                    value={formData.pricePerSqft}
                    onChange={handleChange}
                    placeholder="₹ per sqft"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Variant-Wise Ticket Size / Cost
                </label>
                <textarea
                  name="variantTicketSize"
                  value={formData.variantTicketSize}
                  onChange={handleChange}
                  rows={3}
                  placeholder="2BHK: ₹50L-60L, 3BHK: ₹80L-90L..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Budget Range
                  </label>
                  <input
                    type="text"
                    name="budgetRange"
                    value={formData.budgetRange}
                    onChange={handleChange}
                    placeholder="₹50L - ₹1Cr"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Market Price
                  </label>
                  <input
                    type="number"
                    name="marketPrice"
                    value={formData.marketPrice}
                    onChange={handleChange}
                    placeholder="₹"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pricing Advantage Over Competition
                </label>
                <textarea
                  name="pricingAdvantage"
                  value={formData.pricingAdvantage}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Status <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                    required
                  >
                    <option value="">Select status</option>
                    <option value="Under Construction">Under Construction</option>
                    <option value="Ready to Move">Ready to Move</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Parking Facility
                  </label>
                  <select
                    name="parkingFacility"
                    value={formData.parkingFacility}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="">Select</option>
                    <option value="Available">Available</option>
                    <option value="Not Available">Not Available</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Tenant
                  </label>
                  <select
                    name="preferredTenant"
                    value={formData.preferredTenant}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="">Select</option>
                    <option value="Family">Family</option>
                    <option value="Bachelor">Bachelor</option>
                    <option value="Any">Any</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Furnishing Status
                  </label>
                  <select
                    name="furnishingStatus"
                    value={formData.furnishingStatus}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  >
                    <option value="">Select</option>
                    <option value="Furnished">Furnished</option>
                    <option value="Semi-Furnished">Semi-Furnished</option>
                    <option value="Unfurnished">Unfurnished</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Furnishing Details
                </label>
                <input
                  type="text"
                  name="furnishingDetails"
                  value={formData.furnishingDetails}
                  onChange={handleChange}
                  placeholder="Fridge, sofa, washing machine..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Base Price <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="₹"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <h3 className="font-bold text-gray-900 text-lg mb-2">4. Compliance & Approvals</h3>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Government Approvals / RERA Status
                </label>
                <textarea
                  name="governmentApprovals"
                  value={formData.governmentApprovals}
                  onChange={handleChange}
                  rows={4}
                  placeholder="List all government approvals, RERA registration number, etc."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div className="space-y-6">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <h3 className="font-bold text-gray-900 text-lg mb-2">5. Unique Selling Proposition (USP)</h3>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Why Should a Customer Choose This Project?
                </label>
                <textarea
                  name="whyChooseProject"
                  value={formData.whyChooseProject}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Unique features and benefits..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Builder Advantage
                </label>
                <textarea
                  name="builderAdvantage"
                  value={formData.builderAdvantage}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Builder reputation, past projects, quality standards..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Facilities & Amenities Offered
                </label>
                <textarea
                  name="facilitiesAmenities"
                  value={formData.facilitiesAmenities}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Swimming pool, gym, clubhouse, children's play area, etc."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          )}

          {currentStep === 6 && (
            <div className="space-y-6">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <h3 className="font-bold text-gray-900 text-lg mb-2">6. Financials & Timelines</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Launch Date
                  </label>
                  <input
                    type="date"
                    name="launchDate"
                    value={formData.launchDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Handover Date
                  </label>
                  <input
                    type="date"
                    name="handoverDate"
                    value={formData.handoverDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Special Pricing / Offers (if any)
                </label>
                <textarea
                  name="specialPricing"
                  value={formData.specialPricing}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Limited time offers, discounts, schemes..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                <h3 className="font-bold text-gray-900 text-lg mb-2">7. Additional Features</h3>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  API Integration / Digital Tools (if applicable)
                </label>
                <textarea
                  name="apiIntegration"
                  value={formData.apiIntegration}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Virtual tours, 3D walkthroughs, mobile app, etc."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Audience / Ideal Buyer Locations
                </label>
                <textarea
                  name="targetAudience"
                  value={formData.targetAudience}
                  onChange={handleChange}
                  rows={3}
                  placeholder="First-time buyers, investors, families, working professionals..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Brief catchy title for the property"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Short Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Brief overview of the property..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Extended Description (Up to 5000 words)
                </label>
                <textarea
                  name="extendedDescription"
                  value={formData.extendedDescription}
                  onChange={handleChange}
                  rows={12}
                  maxLength={5000}
                  placeholder="Comprehensive project details, history, vision, lifestyle, neighborhood information, investment potential, etc..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.extendedDescription.length} / 5000 characters
                </p>
              </div>
            </div>
          )}

          {currentStep === 7 && (
            <div className="space-y-6">
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
                <h3 className="font-bold text-gray-900 text-lg mb-2">Upload Files</h3>
                <p className="text-sm text-gray-600">Add images and documents for your property</p>
              </div>

              <FileUpload
                label="Profile Image (Logo/Company)"
                accept="image/*"
                multiple={false}
                maxFiles={1}
                value={profileImage}
                onChange={setProfileImage}
                helperText="Upload your company logo or profile image"
              />

              <FileUpload
                label="Property Images"
                accept="image/*"
                multiple={true}
                maxFiles={10}
                value={propertyImages}
                onChange={setPropertyImages}
                helperText="Upload up to 10 property images"
              />

              <FileUpload
                label="PDF Brochure"
                accept="application/pdf"
                multiple={false}
                maxFiles={1}
                value={pdfBrochure}
                onChange={setPdfBrochure}
                helperText="Upload project brochure (PDF format)"
              />
            </div>
          )}

          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm mt-4">
              {error}
            </div>
          )}

          <div className="flex gap-4 mt-8 pt-4 border-t sticky bottom-0 bg-white">
            {currentStep > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
            )}

            {currentStep < 7 ? (
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-colors"
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-colors disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit for Approval'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
