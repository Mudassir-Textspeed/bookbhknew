import { useEffect, useState } from 'react';
import { X, Check, XCircle, Edit2, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase, Property } from '../lib/supabase';

interface City {
  id: string;
  name: string;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

interface Builder {
  id: string;
  name: string;
  logo_url: string;
  description_content: string;
  is_active: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image: string | null;
  published_date: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

interface Plot {
  id: string;
  title: string;
  plot_type: string;
  location: string;
  locality: string;
  city: string;
  min_size_sqft: number;
  max_size_sqft: number;
  min_price_lakhs: number;
  max_price_lakhs: number;
  price_type: string;
  image_url: string | null;
  description: string | null;
  amenities: string[];
  dtcp_approved: boolean;
  is_featured: boolean;
  is_published: boolean;
  display_order: number;
}

export default function AdminCMS() {
  const { profile } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [cities, setCities] = useState<City[]>([]);
  const [builders, setBuilders] = useState<Builder[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [plots, setPlots] = useState<Plot[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');
  const [activeTab, setActiveTab] = useState<'properties' | 'cities' | 'builders' | 'blogs' | 'plots'>('properties');
  const [newCityName, setNewCityName] = useState('');
  const [editingCity, setEditingCity] = useState<City | null>(null);
  const [newBuilderName, setNewBuilderName] = useState('');
  const [newBuilderLogo, setNewBuilderLogo] = useState('');
  const [builderDescriptionContent, setBuilderDescriptionContent] = useState('');
  const [editingBuilderDescription, setEditingBuilderDescription] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Blog | null>(null);
  const [blogForm, setBlogForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    featured_image: '',
    published_date: new Date().toISOString().split('T')[0],
    is_published: false,
  });
  const [editingPlot, setEditingPlot] = useState<Plot | null>(null);
  const [plotForm, setPlotForm] = useState({
    title: '',
    plot_type: 'Residential Plot',
    location: '',
    locality: '',
    city: '',
    min_size_sqft: '',
    max_size_sqft: '',
    min_price_lakhs: '',
    max_price_lakhs: '',
    price_type: 'Onwards',
    image_url: '',
    description: '',
    amenities: '',
    dtcp_approved: true,
    is_featured: false,
    is_published: true,
    display_order: 0,
  });

  useEffect(() => {
    if (profile?.is_admin) {
      loadProperties();
      loadCities();
      loadBuilders();
      loadBlogs();
      loadPlots();
    }
  }, [profile, filter]);

  const loadProperties = async () => {
    setLoading(true);
    try {
      let query = supabase.from('properties').select('*').order('created_at', { ascending: false });

      if (filter !== 'all') {
        query = query.eq('approval_status', filter);
      }

      const { data, error } = await query;

      if (error) throw error;
      setProperties(data || []);
    } catch (error) {
      console.error('Error loading properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (propertyId: string) => {
    try {
      const { error } = await supabase
        .from('properties')
        .update({
          approval_status: 'approved',
          admin_notes: adminNotes || null,
        })
        .eq('id', propertyId);

      if (error) throw error;

      alert('Property approved successfully!');
      setSelectedProperty(null);
      setAdminNotes('');
      loadProperties();
    } catch (error: any) {
      alert('Error approving property: ' + error.message);
    }
  };

  const handleReject = async (propertyId: string) => {
    if (!adminNotes.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }

    try {
      const { error } = await supabase
        .from('properties')
        .update({
          approval_status: 'rejected',
          admin_notes: adminNotes,
        })
        .eq('id', propertyId);

      if (error) throw error;

      alert('Property rejected');
      setSelectedProperty(null);
      setAdminNotes('');
      loadProperties();
    } catch (error: any) {
      alert('Error rejecting property: ' + error.message);
    }
  };

  const handleUpdate = async (propertyId: string, updates: Partial<Property>) => {
    try {
      const { error } = await supabase
        .from('properties')
        .update(updates)
        .eq('id', propertyId);

      if (error) throw error;

      alert('Property updated successfully!');
      loadProperties();
    } catch (error: any) {
      alert('Error updating property: ' + error.message);
    }
  };

  const loadCities = async () => {
    try {
      const { data, error } = await supabase
        .from('cities')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setCities(data || []);
    } catch (error) {
      console.error('Error loading cities:', error);
    }
  };

  const handleAddCity = async () => {
    if (!newCityName.trim()) {
      alert('Please enter a city name');
      return;
    }

    try {
      const maxOrder = cities.reduce((max, city) => Math.max(max, city.display_order), 0);

      const { error } = await supabase
        .from('cities')
        .insert({
          name: newCityName.trim(),
          display_order: maxOrder + 1,
          is_active: true,
        });

      if (error) throw error;

      alert('City added successfully!');
      setNewCityName('');
      loadCities();
    } catch (error: any) {
      alert('Error adding city: ' + error.message);
    }
  };

  const handleToggleCityStatus = async (cityId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('cities')
        .update({ is_active: !currentStatus })
        .eq('id', cityId);

      if (error) throw error;
      loadCities();
    } catch (error: any) {
      alert('Error updating city: ' + error.message);
    }
  };

  const handleDeleteCity = async (cityId: string) => {
    if (!confirm('Are you sure you want to delete this city?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('cities')
        .delete()
        .eq('id', cityId);

      if (error) throw error;

      alert('City deleted successfully!');
      loadCities();
    } catch (error: any) {
      alert('Error deleting city: ' + error.message);
    }
  };

  const loadBuilders = async () => {
    try {
      const { data, error } = await supabase
        .from('builders')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setBuilders(data || []);

      if (data && data.length > 0) {
        setBuilderDescriptionContent(data[0].description_content || '');
      }
    } catch (error) {
      console.error('Error loading builders:', error);
    }
  };

  const handleAddBuilder = async () => {
    if (!newBuilderName.trim() || !newBuilderLogo.trim()) {
      alert('Please enter both builder name and logo URL');
      return;
    }

    try {
      const maxOrder = builders.reduce((max, builder) => Math.max(max, builder.display_order), 0);

      const { error } = await supabase
        .from('builders')
        .insert({
          name: newBuilderName.trim(),
          logo_url: newBuilderLogo.trim(),
          display_order: maxOrder + 1,
          is_active: true,
        });

      if (error) throw error;

      alert('Builder added successfully!');
      setNewBuilderName('');
      setNewBuilderLogo('');
      loadBuilders();
    } catch (error: any) {
      alert('Error adding builder: ' + error.message);
    }
  };

  const handleToggleBuilderStatus = async (builderId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('builders')
        .update({ is_active: !currentStatus })
        .eq('id', builderId);

      if (error) throw error;
      loadBuilders();
    } catch (error: any) {
      alert('Error updating builder: ' + error.message);
    }
  };

  const handleDeleteBuilder = async (builderId: string) => {
    if (!confirm('Are you sure you want to delete this builder?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('builders')
        .delete()
        .eq('id', builderId);

      if (error) throw error;

      alert('Builder deleted successfully!');
      loadBuilders();
    } catch (error: any) {
      alert('Error deleting builder: ' + error.message);
    }
  };

  const loadBlogs = async () => {
    try {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .order('published_date', { ascending: false });

      if (error) throw error;
      setBlogs(data || []);
    } catch (error) {
      console.error('Error loading blogs:', error);
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  const handleBlogFormChange = (field: string, value: any) => {
    setBlogForm((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === 'title') {
        updated.slug = generateSlug(value);
      }
      return updated;
    });
  };

  const handleSaveBlog = async () => {
    if (!blogForm.title.trim() || !blogForm.excerpt.trim() || !blogForm.content.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      if (editingBlog) {
        const { error } = await supabase
          .from('blogs')
          .update(blogForm)
          .eq('id', editingBlog.id);

        if (error) throw error;
        alert('Blog updated successfully!');
      } else {
        const { error } = await supabase
          .from('blogs')
          .insert(blogForm);

        if (error) throw error;
        alert('Blog created successfully!');
      }

      setBlogForm({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        featured_image: '',
        published_date: new Date().toISOString().split('T')[0],
        is_published: false,
      });
      setEditingBlog(null);
      loadBlogs();
    } catch (error: any) {
      alert('Error saving blog: ' + error.message);
    }
  };

  const handleEditBlog = (blog: Blog) => {
    setEditingBlog(blog);
    setBlogForm({
      title: blog.title,
      slug: blog.slug,
      excerpt: blog.excerpt,
      content: blog.content,
      featured_image: blog.featured_image || '',
      published_date: blog.published_date,
      is_published: blog.is_published,
    });
  };

  const handleDeleteBlog = async (blogId: string) => {
    if (!confirm('Are you sure you want to delete this blog?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('blogs')
        .delete()
        .eq('id', blogId);

      if (error) throw error;

      alert('Blog deleted successfully!');
      loadBlogs();
    } catch (error: any) {
      alert('Error deleting blog: ' + error.message);
    }
  };

  const handleToggleBlogStatus = async (blogId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('blogs')
        .update({ is_published: !currentStatus })
        .eq('id', blogId);

      if (error) throw error;
      loadBlogs();
    } catch (error: any) {
      alert('Error updating blog: ' + error.message);
    }
  };

  const loadPlots = async () => {
    try {
      const { data, error } = await supabase
        .from('plots')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      setPlots(data || []);
    } catch (error) {
      console.error('Error loading plots:', error);
    }
  };

  const handlePlotFormChange = (field: string, value: any) => {
    setPlotForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSavePlot = async () => {
    if (!plotForm.title.trim() || !plotForm.locality.trim() || !plotForm.city.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    const plotData = {
      ...plotForm,
      min_size_sqft: parseInt(plotForm.min_size_sqft),
      max_size_sqft: parseInt(plotForm.max_size_sqft),
      min_price_lakhs: parseFloat(plotForm.min_price_lakhs),
      max_price_lakhs: parseFloat(plotForm.max_price_lakhs),
      amenities: plotForm.amenities ? plotForm.amenities.split(',').map(a => a.trim()) : [],
    };

    try {
      if (editingPlot) {
        const { error } = await supabase
          .from('plots')
          .update(plotData)
          .eq('id', editingPlot.id);

        if (error) throw error;
        alert('Plot updated successfully!');
      } else {
        const { error } = await supabase
          .from('plots')
          .insert(plotData);

        if (error) throw error;
        alert('Plot created successfully!');
      }

      setPlotForm({
        title: '',
        plot_type: 'Residential Plot',
        location: '',
        locality: '',
        city: '',
        min_size_sqft: '',
        max_size_sqft: '',
        min_price_lakhs: '',
        max_price_lakhs: '',
        price_type: 'Onwards',
        image_url: '',
        description: '',
        amenities: '',
        dtcp_approved: true,
        is_featured: false,
        is_published: true,
        display_order: 0,
      });
      setEditingPlot(null);
      loadPlots();
    } catch (error: any) {
      alert('Error saving plot: ' + error.message);
    }
  };

  const handleEditPlot = (plot: Plot) => {
    setEditingPlot(plot);
    setPlotForm({
      title: plot.title,
      plot_type: plot.plot_type,
      location: plot.location,
      locality: plot.locality,
      city: plot.city,
      min_size_sqft: plot.min_size_sqft.toString(),
      max_size_sqft: plot.max_size_sqft.toString(),
      min_price_lakhs: plot.min_price_lakhs.toString(),
      max_price_lakhs: plot.max_price_lakhs.toString(),
      price_type: plot.price_type,
      image_url: plot.image_url || '',
      description: plot.description || '',
      amenities: plot.amenities.join(', '),
      dtcp_approved: plot.dtcp_approved,
      is_featured: plot.is_featured,
      is_published: plot.is_published,
      display_order: plot.display_order,
    });
  };

  const handleDeletePlot = async (plotId: string) => {
    if (!confirm('Are you sure you want to delete this plot?')) {
      return;
    }

    try {
      const { error } = await supabase
        .from('plots')
        .delete()
        .eq('id', plotId);

      if (error) throw error;

      alert('Plot deleted successfully!');
      loadPlots();
    } catch (error: any) {
      alert('Error deleting plot: ' + error.message);
    }
  };

  const handleTogglePlotStatus = async (plotId: string, field: 'is_featured' | 'is_published', currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('plots')
        .update({ [field]: !currentStatus })
        .eq('id', plotId);

      if (error) throw error;
      loadPlots();
    } catch (error: any) {
      alert('Error updating plot: ' + error.message);
    }
  };

  if (!profile?.is_admin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600">You do not have admin privileges</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin CMS</h1>
          <p className="text-gray-600">Manage properties, cities, builders, and listings</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setActiveTab('properties')}
              className={`px-6 py-3 rounded-lg font-semibold ${
                activeTab === 'properties'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Properties
            </button>
            <button
              onClick={() => setActiveTab('cities')}
              className={`px-6 py-3 rounded-lg font-semibold ${
                activeTab === 'cities'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Cities
            </button>
            <button
              onClick={() => setActiveTab('builders')}
              className={`px-6 py-3 rounded-lg font-semibold ${
                activeTab === 'builders'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Builders
            </button>
            <button
              onClick={() => setActiveTab('blogs')}
              className={`px-6 py-3 rounded-lg font-semibold ${
                activeTab === 'blogs'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Blogs
            </button>
            <button
              onClick={() => setActiveTab('plots')}
              className={`px-6 py-3 rounded-lg font-semibold ${
                activeTab === 'plots'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Plots
            </button>
          </div>

          {activeTab === 'properties' && (
            <div className="flex gap-4">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium ${
                filter === 'all'
                  ? 'bg-amber-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg font-medium ${
                filter === 'pending'
                  ? 'bg-yellow-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setFilter('approved')}
              className={`px-4 py-2 rounded-lg font-medium ${
                filter === 'approved'
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Approved
            </button>
            <button
              onClick={() => setFilter('rejected')}
              className={`px-4 py-2 rounded-lg font-medium ${
                filter === 'rejected'
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Rejected
            </button>
            </div>
          )}
        </div>

        {activeTab === 'cities' && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Manage Cities</h2>

            <div className="mb-6 flex gap-3">
              <input
                type="text"
                value={newCityName}
                onChange={(e) => setNewCityName(e.target.value)}
                placeholder="Enter city name"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                onKeyPress={(e) => e.key === 'Enter' && handleAddCity()}
              />
              <button
                onClick={handleAddCity}
                className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add City
              </button>
            </div>

            <div className="space-y-3">
              {cities.map((city) => (
                <div key={city.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <span className="text-gray-500 font-mono text-sm">#{city.display_order}</span>
                    <span className="font-medium text-gray-900">{city.name}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        city.is_active
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {city.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleCityStatus(city.id, city.is_active)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        city.is_active
                          ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      {city.is_active ? 'Deactivate' : 'Activate'}
                    </button>
                    <button
                      onClick={() => handleDeleteCity(city.id)}
                      className="px-4 py-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {cities.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No cities added yet. Add your first city above.
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'blogs' && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {editingBlog ? 'Edit Blog' : 'Create New Blog'}
            </h2>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                <input
                  type="text"
                  value={blogForm.title}
                  onChange={(e) => handleBlogFormChange('title', e.target.value)}
                  placeholder="Enter blog title"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Slug</label>
                <input
                  type="text"
                  value={blogForm.slug}
                  onChange={(e) => handleBlogFormChange('slug', e.target.value)}
                  placeholder="auto-generated-from-title"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
                  readOnly
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Excerpt *</label>
                <textarea
                  value={blogForm.excerpt}
                  onChange={(e) => handleBlogFormChange('excerpt', e.target.value)}
                  placeholder="Short description for preview"
                  rows={2}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Content *</label>
                <textarea
                  value={blogForm.content}
                  onChange={(e) => handleBlogFormChange('content', e.target.value)}
                  placeholder="Full blog content"
                  rows={8}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Featured Image URL</label>
                <input
                  type="text"
                  value={blogForm.featured_image}
                  onChange={(e) => handleBlogFormChange('featured_image', e.target.value)}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Published Date</label>
                  <input
                    type="date"
                    value={blogForm.published_date}
                    onChange={(e) => handleBlogFormChange('published_date', e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={blogForm.is_published}
                      onChange={(e) => handleBlogFormChange('is_published', e.target.checked)}
                      className="w-5 h-5 text-amber-600 rounded focus:ring-2 focus:ring-emerald-500"
                    />
                    <span className="text-sm font-medium text-gray-700">Publish immediately</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleSaveBlog}
                  className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors"
                >
                  {editingBlog ? 'Update Blog' : 'Create Blog'}
                </button>
                {editingBlog && (
                  <button
                    onClick={() => {
                      setEditingBlog(null);
                      setBlogForm({
                        title: '',
                        slug: '',
                        excerpt: '',
                        content: '',
                        featured_image: '',
                        published_date: new Date().toISOString().split('T')[0],
                        is_published: false,
                      });
                    }}
                    className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>

            <hr className="my-8" />

            <h3 className="text-lg font-bold text-gray-900 mb-4">All Blogs</h3>

            <div className="space-y-3">
              {blogs.map((blog) => (
                <div key={blog.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900">{blog.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{blog.excerpt}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        Published: {new Date(blog.published_date).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        blog.is_published
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {blog.is_published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  {blog.featured_image && (
                    <img
                      src={blog.featured_image}
                      alt={blog.title}
                      className="w-full h-32 object-cover rounded mt-2"
                    />
                  )}
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => handleEditBlog(blog)}
                      className="px-4 py-2 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleToggleBlogStatus(blog.id, blog.is_published)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        blog.is_published
                          ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      {blog.is_published ? 'Unpublish' : 'Publish'}
                    </button>
                    <button
                      onClick={() => handleDeleteBlog(blog.id)}
                      className="px-4 py-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {blogs.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No blogs created yet. Create your first blog above.
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'plots' && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {editingPlot ? 'Edit Plot' : 'Create New Plot'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
                <input
                  type="text"
                  value={plotForm.title}
                  onChange={(e) => handlePlotFormChange('title', e.target.value)}
                  placeholder="e.g., Godrej Sunrise Estate"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Plot Type</label>
                <select
                  value={plotForm.plot_type}
                  onChange={(e) => handlePlotFormChange('plot_type', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Villa Plot">Villa Plot</option>
                  <option value="Residential Plot">Residential Plot</option>
                  <option value="Commercial Plot">Commercial Plot</option>
                  <option value="Agricultural Plot">Agricultural Plot</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                <input
                  type="text"
                  value={plotForm.city}
                  onChange={(e) => handlePlotFormChange('city', e.target.value)}
                  placeholder="e.g., Chennai"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Locality *</label>
                <input
                  type="text"
                  value={plotForm.locality}
                  onChange={(e) => handlePlotFormChange('locality', e.target.value)}
                  placeholder="e.g., Oragadam"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Location</label>
                <input
                  type="text"
                  value={plotForm.location}
                  onChange={(e) => handlePlotFormChange('location', e.target.value)}
                  placeholder="Full address"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Min Size (Sq.Ft) *</label>
                <input
                  type="number"
                  value={plotForm.min_size_sqft}
                  onChange={(e) => handlePlotFormChange('min_size_sqft', e.target.value)}
                  placeholder="600"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Max Size (Sq.Ft) *</label>
                <input
                  type="number"
                  value={plotForm.max_size_sqft}
                  onChange={(e) => handlePlotFormChange('max_size_sqft', e.target.value)}
                  placeholder="2400"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Min Price (Lakhs) *</label>
                <input
                  type="number"
                  step="0.01"
                  value={plotForm.min_price_lakhs}
                  onChange={(e) => handlePlotFormChange('min_price_lakhs', e.target.value)}
                  placeholder="16.20"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Max Price (Lakhs) *</label>
                <input
                  type="number"
                  step="0.01"
                  value={plotForm.max_price_lakhs}
                  onChange={(e) => handlePlotFormChange('max_price_lakhs', e.target.value)}
                  placeholder="64.80"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Type</label>
                <select
                  value={plotForm.price_type}
                  onChange={(e) => handlePlotFormChange('price_type', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Onwards">Onwards</option>
                  <option value="Range">Range</option>
                  <option value="Cr.">Cr.</option>
                  <option value="Cr Cr.">Cr Cr.</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Display Order</label>
                <input
                  type="number"
                  value={plotForm.display_order}
                  onChange={(e) => handlePlotFormChange('display_order', e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                <input
                  type="text"
                  value={plotForm.image_url}
                  onChange={(e) => handlePlotFormChange('image_url', e.target.value)}
                  placeholder="https://example.com/plot-image.jpg"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={plotForm.description}
                  onChange={(e) => handlePlotFormChange('description', e.target.value)}
                  placeholder="Plot description"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Amenities (comma-separated)</label>
                <input
                  type="text"
                  value={plotForm.amenities}
                  onChange={(e) => handlePlotFormChange('amenities', e.target.value)}
                  placeholder="24/7 Security, Water Supply, Electricity"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={plotForm.dtcp_approved}
                    onChange={(e) => handlePlotFormChange('dtcp_approved', e.target.checked)}
                    className="w-5 h-5 text-amber-600 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">DTCP Approved</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={plotForm.is_featured}
                    onChange={(e) => handlePlotFormChange('is_featured', e.target.checked)}
                    className="w-5 h-5 text-amber-600 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">Featured</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={plotForm.is_published}
                    onChange={(e) => handlePlotFormChange('is_published', e.target.checked)}
                    className="w-5 h-5 text-amber-600 rounded"
                  />
                  <span className="text-sm font-medium text-gray-700">Published</span>
                </label>
              </div>

              <div className="md:col-span-2 flex gap-3">
                <button
                  onClick={handleSavePlot}
                  className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors"
                >
                  {editingPlot ? 'Update Plot' : 'Create Plot'}
                </button>
                {editingPlot && (
                  <button
                    onClick={() => {
                      setEditingPlot(null);
                      setPlotForm({
                        title: '',
                        plot_type: 'Residential Plot',
                        location: '',
                        locality: '',
                        city: '',
                        min_size_sqft: '',
                        max_size_sqft: '',
                        min_price_lakhs: '',
                        max_price_lakhs: '',
                        price_type: 'Onwards',
                        image_url: '',
                        description: '',
                        amenities: '',
                        dtcp_approved: true,
                        is_featured: false,
                        is_published: true,
                        display_order: 0,
                      });
                    }}
                    className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>

            <hr className="my-8" />

            <h3 className="text-lg font-bold text-gray-900 mb-4">All Plots</h3>

            <div className="space-y-3">
              {plots.map((plot) => (
                <div key={plot.id} className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-bold text-gray-900">{plot.title}</h4>
                        <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded">
                          {plot.plot_type}
                        </span>
                        {plot.is_featured && (
                          <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-1 rounded">
                            Featured #{plot.display_order}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600">{plot.locality}, {plot.city}</p>
                      <p className="text-sm text-gray-500 mt-1">
                        {plot.min_size_sqft} - {plot.max_size_sqft} Sq.Ft |
                        ₹{plot.min_price_lakhs}L - ₹{plot.max_price_lakhs}L {plot.price_type}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        plot.is_published
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {plot.is_published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  {plot.image_url && (
                    <img
                      src={plot.image_url}
                      alt={plot.title}
                      className="w-full h-32 object-cover rounded mt-2"
                    />
                  )}
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => handleEditPlot(plot)}
                      className="px-4 py-2 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleTogglePlotStatus(plot.id, 'is_featured', plot.is_featured)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        plot.is_featured
                          ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                          : 'bg-amber-100 text-amber-700 hover:bg-amber-200'
                      }`}
                    >
                      {plot.is_featured ? 'Unfeature' : 'Feature'}
                    </button>
                    <button
                      onClick={() => handleTogglePlotStatus(plot.id, 'is_published', plot.is_published)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        plot.is_published
                          ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      {plot.is_published ? 'Unpublish' : 'Publish'}
                    </button>
                    <button
                      onClick={() => handleDeletePlot(plot.id)}
                      className="px-4 py-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {plots.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No plots created yet. Create your first plot above.
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'builders' && (
          <div>
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Builder Section Content (2000 words)</h2>
              <p className="text-sm text-gray-600 mb-4">This content will appear below the builders scroll section on the main page.</p>

              <textarea
                value={builderDescriptionContent}
                onChange={(e) => setBuilderDescriptionContent(e.target.value)}
                placeholder="Write about your builders (supports up to 2000 words). You can use markdown formatting like **bold** for bold text."
                rows={12}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent font-mono text-sm"
              />

              <div className="mt-4 flex items-center justify-between">
                <p className="text-xs text-gray-500">
                  Word count: {builderDescriptionContent.trim().split(/\s+/).filter(w => w.length > 0).length} / 2000
                </p>
                <button
                  onClick={async () => {
                    try {
                      const { error } = await supabase
                        .from('builders')
                        .update({ description_content: builderDescriptionContent })
                        .eq('id', builders[0]?.id);

                      if (error) throw error;
                      alert('Builder description updated successfully!');
                      setEditingBuilderDescription(false);
                      fetchBuilders();
                    } catch (error) {
                      console.error('Error updating builder description:', error);
                      alert('Failed to update description');
                    }
                  }}
                  className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors"
                >
                  Save Content
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Manage Builders</h2>

            <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={newBuilderName}
                onChange={(e) => setNewBuilderName(e.target.value)}
                placeholder="Enter builder name"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <input
                type="text"
                value={newBuilderLogo}
                onChange={(e) => setNewBuilderLogo(e.target.value)}
                placeholder="Enter logo URL"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
              <button
                onClick={handleAddBuilder}
                className="md:col-span-2 px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add Builder
              </button>
            </div>

            <div className="space-y-3">
              {builders.map((builder) => (
                <div key={builder.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <span className="text-gray-500 font-mono text-sm">#{builder.display_order}</span>
                    <img
                      src={builder.logo_url}
                      alt={builder.name}
                      className="w-24 h-12 object-contain bg-gray-100 rounded"
                    />
                    <span className="font-medium text-gray-900">{builder.name}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        builder.is_active
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {builder.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleToggleBuilderStatus(builder.id, builder.is_active)}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        builder.is_active
                          ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      {builder.is_active ? 'Deactivate' : 'Activate'}
                    </button>
                    <button
                      onClick={() => handleDeleteBuilder(builder.id)}
                      className="px-4 py-2 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg font-medium transition-colors flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
              {builders.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No builders added yet. Add your first builder above.
                </div>
              )}
            </div>
          </div>
          </div>
        )}

        {activeTab === 'properties' && loading ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Loading properties...</p>
          </div>
        ) : activeTab === 'properties' && properties.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-600">No properties found</p>
          </div>
        ) : activeTab === 'properties' ? (
          <div className="grid gap-6">
            {properties.map((property) => (
              <div key={property.id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{property.title}</h3>
                    <p className="text-gray-600 mt-1">
                      {property.property_type} • {property.listing_type} • {property.status}
                    </p>
                    <p className="text-gray-600">
                      {property.locality}, {property.city}
                    </p>
                  </div>
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-medium ${
                      property.approval_status === 'approved'
                        ? 'bg-green-100 text-green-800'
                        : property.approval_status === 'rejected'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {property.approval_status.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-gray-500">Bedrooms</p>
                    <p className="font-medium">{property.bedrooms || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Bathrooms</p>
                    <p className="font-medium">{property.bathrooms || 'N/A'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Total Area</p>
                    <p className="font-medium">{property.total_area} sqft</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Price</p>
                    <p className="font-medium">₹{property.price.toLocaleString()}</p>
                  </div>
                </div>

                {property.description && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-500 mb-1">Description</p>
                    <p className="text-gray-700">{property.description}</p>
                  </div>
                )}

                {property.admin_notes && (
                  <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500 mb-1">Admin Notes</p>
                    <p className="text-gray-700">{property.admin_notes}</p>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedProperty(property)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                    Review
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : null}

        {selectedProperty && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full p-8 relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => {
                  setSelectedProperty(null);
                  setAdminNotes('');
                }}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>

              <h2 className="text-2xl font-bold text-gray-900 mb-6">Review Property</h2>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm text-gray-500">Title</p>
                  <p className="font-medium">{selectedProperty.title}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="font-medium">
                    {selectedProperty.locality}, {selectedProperty.city}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Property Type</p>
                    <p className="font-medium">{selectedProperty.property_type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Listing Type</p>
                    <p className="font-medium">{selectedProperty.listing_type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Status</p>
                    <p className="font-medium">{selectedProperty.status}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Price</p>
                    <p className="font-medium">₹{selectedProperty.price.toLocaleString()}</p>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Admin Notes
                  </label>
                  <textarea
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    rows={4}
                    placeholder="Add notes for approval or rejection reason..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => handleApprove(selectedProperty.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors"
                >
                  <Check className="w-5 h-5" />
                  Approve
                </button>
                <button
                  onClick={() => handleReject(selectedProperty.id)}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
                >
                  <XCircle className="w-5 h-5" />
                  Reject
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
