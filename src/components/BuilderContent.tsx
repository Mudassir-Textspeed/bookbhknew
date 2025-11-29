import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function BuilderContent() {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      const { data, error } = await supabase
        .from('builders')
        .select('description_content')
        .limit(1)
        .maybeSingle();

      if (error) throw error;

      if (data && data.description_content) {
        setContent(data.description_content);
      }
    } catch (error) {
      console.error('Error loading builder content:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatContent = (text: string) => {
    return text
      .split('\n\n')
      .map((paragraph, index) => {
        if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
          const headingText = paragraph.replace(/\*\*/g, '');
          return (
            <h3 key={index} className="text-2xl font-bold text-gray-900 mb-4 mt-8">
              {headingText}
            </h3>
          );
        }

        const formattedText = paragraph.split('**').map((part, i) =>
          i % 2 === 1 ? <strong key={i} className="font-semibold text-gray-900">{part}</strong> : part
        );

        return (
          <p key={index} className="text-gray-700 leading-relaxed mb-4">
            {formattedText}
          </p>
        );
      });
  };

  if (loading || !content.trim()) {
    return null;
  }

  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-lg max-w-none">
          {formatContent(content)}
        </div>
      </div>
    </section>
  );
}
