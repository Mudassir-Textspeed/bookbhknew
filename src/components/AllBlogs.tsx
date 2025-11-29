import { useEffect, useState } from 'react';
import { X, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string | null;
  published_date: string;
  is_published: boolean;
}

interface AllBlogsProps {
  onClose: () => void;
}

export default function AllBlogs({ onClose }: AllBlogsProps) {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .eq('is_published', true)
        .order('published_date', { ascending: false });

      if (error) throw error;
      setBlogs(data || []);
    } catch (error) {
      console.error('Error loading blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-white shadow-md sticky top-0 z-50 px-4 py-4 flex justify-between items-center border-b border-gray-200">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Our Blogs</h1>
          <p className="text-gray-600 mt-1">Insights and updates from our team</p>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading blogs...</p>
          </div>
        ) : blogs.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No blogs published yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid gap-8">
            {blogs.map((blog) => (
              <div
                key={blog.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100"
              >
                <div className="grid md:grid-cols-3 gap-6">
                  {blog.featured_image && (
                    <div className="md:col-span-1">
                      <img
                        src={blog.featured_image}
                        alt={blog.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className={`p-8 ${blog.featured_image ? 'md:col-span-2' : 'md:col-span-3'}`}>
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(blog.published_date)}</span>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-3 hover:text-amber-600 transition-colors">
                      {blog.title}
                    </h2>

                    <p className="text-gray-700 mb-4 leading-relaxed">
                      {blog.excerpt}
                    </p>

                    <div className="prose prose-sm max-w-none text-gray-600">
                      {blog.content.split('\n').map((paragraph, idx) => (
                        paragraph.trim() && <p key={idx} className="mb-3">{paragraph}</p>
                      ))}
                    </div>

                    <button className="mt-6 inline-flex items-center px-6 py-3 bg-amber-500 hover:bg-amber-600 text-white font-semibold rounded-lg transition-colors">
                      Read More
                      <span className="ml-2">→</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
