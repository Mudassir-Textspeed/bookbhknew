import { Calculator, ArrowLeftRight, Home, MessageSquare } from 'lucide-react';

interface ToolsAndAdviceProps {
  onEMICalculatorClick: () => void;
  onAreaConverterClick: () => void;
  onPostRequirementClick: () => void;
  onBlogClick: () => void;
}

export default function ToolsAndAdvice({ onEMICalculatorClick, onAreaConverterClick, onPostRequirementClick, onBlogClick }: ToolsAndAdviceProps) {
  const tools = [
    {
      icon: Calculator,
      title: 'EMI Calculator',
      description: "Know how much you'll have to pay every month on your loan.",
      linkText: 'View now',
      link: '#'
    },
    {
      icon: ArrowLeftRight,
      title: 'Area Converter',
      description: 'Use this area converter to convert instantly area units.',
      linkText: 'View now',
      link: '#'
    },
    {
      icon: Home,
      title: 'Post Requirement',
      description: 'Tell us what are you looking for. We are here to assist you.',
      linkText: 'Click to Post',
      link: '#'
    },
    {
      icon: MessageSquare,
      title: 'Blog',
      description: 'A one stop solution provider within your budget.',
      linkText: 'View now',
      link: '#'
    }
  ];

  return (
    <div id="tools-advice" className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900">
            Tools & Advice
          </h2>
          <div className="h-1 w-16 bg-amber-400 mt-3"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tools.map((tool, index) => {
            const Icon = tool.icon;
            const isEMICalculator = tool.title === 'EMI Calculator';
            const isAreaConverter = tool.title === 'Area Converter';
            const isPostRequirement = tool.title === 'Post Requirement';
            const isBlog = tool.title === 'Blog';

            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 group"
              >
                <div className="mb-4">
                  <Icon className="w-12 h-12 text-amber-500" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {tool.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {tool.description}
                </p>
                {isEMICalculator ? (
                  <button
                    onClick={onEMICalculatorClick}
                    className="inline-flex items-center text-amber-600 font-semibold hover:text-amber-700 transition-colors group-hover:gap-2 gap-1"
                  >
                    {tool.linkText}
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </button>
                ) : isAreaConverter ? (
                  <button
                    onClick={onAreaConverterClick}
                    className="inline-flex items-center text-amber-600 font-semibold hover:text-amber-700 transition-colors group-hover:gap-2 gap-1"
                  >
                    {tool.linkText}
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </button>
                ) : isPostRequirement ? (
                  <button
                    onClick={onPostRequirementClick}
                    className="inline-flex items-center text-amber-600 font-semibold hover:text-amber-700 transition-colors group-hover:gap-2 gap-1"
                  >
                    {tool.linkText}
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </button>
                ) : isBlog ? (
                  <button
                    onClick={onBlogClick}
                    className="inline-flex items-center text-amber-600 font-semibold hover:text-amber-700 transition-colors group-hover:gap-2 gap-1"
                  >
                    {tool.linkText}
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </button>
                ) : (
                  <a
                    href={tool.link}
                    className="inline-flex items-center text-amber-600 font-semibold hover:text-amber-700 transition-colors group-hover:gap-2 gap-1"
                  >
                    {tool.linkText}
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
