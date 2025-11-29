import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import BuildersScroll from '../components/BuildersScroll';
import CTASection from '../components/CTASection';
import PropertiesDisplay from '../components/PropertiesDisplay';
import PropertyListingForm from '../components/PropertyListingForm';
import LeadPopupForm from '../components/LeadPopupForm';
import AllProjects from '../components/AllProjects';
import LocalitiesExplore from '../components/LocalitiesExplore';
import AllLocalities from '../components/AllLocalities';
import CTASectionWithImage from '../components/CTASectionWithImage';
import ToolsAndAdvice from '../components/ToolsAndAdvice';
import EMICalculator from '../components/EMICalculator';
import AreaConverter from '../components/AreaConverter';
import AllBlogs from '../components/AllBlogs';
import FeaturedPlots from '../components/FeaturedPlots';
import AllPlots from '../components/AllPlots';
import AboutBookBHK from '../components/AboutBookBHK';
import Footer from '../components/Footer';
import BuilderContent from '../components/BuilderContent';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [showListingForm, setShowListingForm] = useState(false);
  const [showLeadPopup, setShowLeadPopup] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllLocalities, setShowAllLocalities] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Chennai');
  const [showEMICalculator, setShowEMICalculator] = useState(false);
  const [showAreaConverter, setShowAreaConverter] = useState(false);
  const [showAllBlogs, setShowAllBlogs] = useState(false);
  const [showAllPlots, setShowAllPlots] = useState(false);

  useEffect(() => {
    const hasSeenPopup = sessionStorage.getItem('leadPopupShown');

    if (!hasSeenPopup) {
      const timer = setTimeout(() => {
        setShowLeadPopup(true);
        sessionStorage.setItem('leadPopupShown', 'true');
      }, 30000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleListPropertyClick = () => {
    setShowListingForm(true);
  };

  if (showAllPlots) {
    return <AllPlots onClose={() => setShowAllPlots(false)} />;
  }

  if (showAllBlogs) {
    return <AllBlogs onClose={() => setShowAllBlogs(false)} />;
  }

  if (showAllLocalities) {
    return <AllLocalities onClose={() => setShowAllLocalities(false)} initialCity={selectedCity} />;
  }

  if (showAllProjects) {
    return <AllProjects onClose={() => setShowAllProjects(false)} />;
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar
        onListPropertyClick={handleListPropertyClick}
        onViewProjectsClick={() => setShowAllProjects(true)}
        onViewPlotsClick={() => setShowAllPlots(true)}
        onViewLocalitiesClick={() => setShowAllLocalities(true)}
      />

      {profile?.is_admin && (
        <div className="bg-amber-600 text-white py-2 text-center">
          <button
            onClick={() => navigate('/admin')}
            className="hover:underline font-medium"
          >
            Access Admin CMS
          </button>
        </div>
      )}

      <Hero />
      <div id="builders-section">
        <BuildersScroll />
        <BuilderContent />
      </div>
      <CTASection onGetStartedClick={() => setShowLeadPopup(true)} />
      <div id="projects-section">
        <PropertiesDisplay
          limit={6}
          onViewMore={() => setShowAllProjects(true)}
        />
      </div>
      <LocalitiesExplore
        selectedCity={selectedCity}
        onViewAll={() => setShowAllLocalities(true)}
        limit={3}
      />
      <div id="plots-section">
        <FeaturedPlots onViewAllClick={() => setShowAllPlots(true)} />
      </div>
      <AboutBookBHK />
      <ToolsAndAdvice
        onEMICalculatorClick={() => setShowEMICalculator(true)}
        onAreaConverterClick={() => setShowAreaConverter(true)}
        onPostRequirementClick={handleListPropertyClick}
        onBlogClick={() => setShowAllBlogs(true)}
      />
      <CTASectionWithImage onContactClick={() => setShowLeadPopup(true)} />

      <PropertyListingForm
        isOpen={showListingForm}
        onClose={() => setShowListingForm(false)}
      />

      <LeadPopupForm
        isOpen={showLeadPopup}
        onClose={() => setShowLeadPopup(false)}
      />

      {showEMICalculator && (
        <EMICalculator onClose={() => setShowEMICalculator(false)} />
      )}

      {showAreaConverter && (
        <AreaConverter onClose={() => setShowAreaConverter(false)} />
      )}

      <Footer />
    </div>
  );
}
