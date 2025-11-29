import PropertiesDisplay from './PropertiesDisplay';

interface AllProjectsProps {
  onClose: () => void;
}

export default function AllProjects({ onClose }: AllProjectsProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-white shadow-md sticky top-0 z-50 px-4 py-4 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">All Projects</h1>
        <button
          onClick={onClose}
          className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-lg transition-colors"
        >
          Back to Home
        </button>
      </div>
      <PropertiesDisplay />
    </div>
  );
}
