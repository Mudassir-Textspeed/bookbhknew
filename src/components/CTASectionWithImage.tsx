interface CTASectionWithImageProps {
  onContactClick: () => void;
}

export default function CTASectionWithImage({ onContactClick }: CTASectionWithImageProps) {
  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-r from-amber-300 via-amber-200 to-amber-300 rounded-2xl overflow-hidden shadow-2xl">
          <div className="grid md:grid-cols-2 gap-8 items-center p-8 md:p-12">
            <div className="relative flex justify-start items-center">
              <div className="relative w-full max-w-md">
                <img
                  src="/beautiful-curly-girl-pointing-finger_176420-168(1).jpg"
                  alt="Contact us for property assistance"
                  className="w-full h-auto object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Find Your Dream Property!
              </h2>
              <p className="text-xl text-gray-800 font-medium">
                We are Offering The Best Real Estate Property For All
              </p>
              <button
                onClick={onContactClick}
                className="inline-block px-8 py-4 bg-gray-900 text-white font-bold rounded-lg hover:bg-gray-800 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Contact Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
