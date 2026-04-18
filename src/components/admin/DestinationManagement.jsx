import { useState, useEffect } from 'react';
import { 
  Plus, Search, MapPin, Image as ImageIcon, Edit2, Trash2,
  Package, CheckCircle2, XCircle, ChevronDown, Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { destinationService } from '@/services/destinationService';

const StatusBadge = ({ status }) => {
  const styles = {
    active: 'bg-green-100 text-green-700 border-green-200',
    draft: 'bg-stone-100 text-stone-600 border-stone-200',
    archived: 'bg-red-100 text-red-700 border-red-200',
  };
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status] || styles.draft}`}>
      {status === 'active' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

const DestinationFormModal = ({ isOpen, onClose, onSubmit, initialData, isSubmitting }) => {
  const [formData, setFormData] = useState({
    name: '',
    country: 'Ethiopia',
    region: 'Northern',
    description: '',
    category: 'Heritage',
    image: '',
    status: 'draft',
    featured: false,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({
        name: '',
        country: 'Ethiopia',
        region: 'Northern',
        description: '',
        category: 'Heritage',
        image: '',
        status: 'draft',
        featured: false,
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (formData.description.length < 10) newErrors.description = 'Description must be at least 10 characters';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(formData);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: null }));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-stone-200">
          <h2 className="text-xl font-bold text-stone-900">
            {initialData ? 'Edit Destination' : 'Add New Destination'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-lg">
            <XCircle className="w-5 h-5 text-stone-500" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Destination Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 ${errors.name ? 'border-red-300' : 'border-stone-300'}`}
                placeholder="e.g., Lalibela"
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Region</label>
                <select
                  name="region"
                  value={formData.region}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option>Northern</option>
                  <option>Southern</option>
                  <option>Eastern</option>
                  <option>Western</option>
                  <option>Central</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option>Heritage</option>
                  <option>Nature</option>
                  <option>Culture</option>
                  <option>City</option>
                  <option>Adventure</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 resize-none ${errors.description ? 'border-red-300' : 'border-stone-300'}`}
                placeholder="Describe this destination..."
              />
              {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
            </div>
            
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Image URL</label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500"
                placeholder="https://example.com/image.jpg"
              />
              {formData.image && (
                <div className="mt-2 w-full h-32 rounded-lg overflow-hidden bg-stone-100">
                  <img 
                    src={formData.image} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.src = '/placeholder.jpg'; }}
                  />
                </div>
              )}
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="active">Active</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
              <div className="flex items-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                  />
                  <span className="text-sm font-medium text-stone-700">Featured Destination</span>
                </label>
              </div>
            </div>
          </div>
        </form>
        
        <div className="flex items-center justify-end gap-3 p-6 border-t border-stone-200 bg-stone-50">
          <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>Cancel</Button>
          <Button onClick={handleSubmit} className="bg-green-700 hover:bg-green-800" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {initialData ? 'Updating...' : 'Creating...'}
              </>
            ) : (
              <>
                {initialData ? 'Update' : 'Create'} Destination
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

const DestinationManagement = () => {
  const [destinations, setDestinations] = useState([]);
  const [filteredDestinations, setFilteredDestinations] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDestination, setEditingDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load destinations from database
  useEffect(() => {
    loadDestinations();
  }, []);

  const loadDestinations = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await destinationService.getAllDestinations();
      // Transform database data to match component structure
      const transformedData = data.map(d => ({
        ...d,
        country: 'Ethiopia',
        tours: d.tours || 0,
        status: d.status || 'active',
      }));
      setDestinations(transformedData);
      setFilteredDestinations(transformedData);
    } catch (err) {
      setError(err.message || 'Failed to load destinations');
      console.error('Error loading destinations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let result = destinations;
    if (searchQuery) {
      result = result.filter(d => 
        d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.region.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (statusFilter !== 'all') {
      result = result.filter(d => d.status === statusFilter);
    }
    setFilteredDestinations(result);
  }, [searchQuery, statusFilter, destinations]);

  const handleCreate = async (data) => {
    setIsSubmitting(true);
    try {
      const destinationData = {
        ...data,
        location: data.location || `${data.region} Ethiopia`,
        duration: data.duration || '2-3 days',
        price: data.price || 'Contact us',
        rating: data.rating || 4.5,
        reviews: data.reviews || 0,
      };
      await destinationService.createDestination(destinationData);
      await loadDestinations();
      setIsModalOpen(false);
    } catch (err) {
      setError(err.message || 'Failed to create destination');
      console.error('Error creating destination:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdate = async (data) => {
    setIsSubmitting(true);
    try {
      await destinationService.updateDestination(editingDestination.id, data);
      await loadDestinations();
      setIsModalOpen(false);
      setEditingDestination(null);
    } catch (err) {
      setError(err.message || 'Failed to update destination');
      console.error('Error updating destination:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this destination?')) {
      try {
        await destinationService.deleteDestination(id);
        await loadDestinations();
      } catch (err) {
        setError(err.message || 'Failed to delete destination');
        console.error('Error deleting destination:', err);
      }
    }
  };

  const stats = {
    total: destinations.length,
    active: destinations.filter(d => d.status === 'active').length,
    featured: destinations.filter(d => d.featured).length,
    totalTours: destinations.reduce((sum, d) => sum + d.tours, 0),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Destination Management</h1>
          <p className="text-stone-500 mt-1">Manage destinations and their associated tours</p>
        </div>
        <Button 
          onClick={() => { setEditingDestination(null); setIsModalOpen(true); }}
          className="bg-green-700 hover:bg-green-800"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Destination
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-stone-200">
          <p className="text-sm text-stone-500 mb-1">Total Destinations</p>
          <p className="text-2xl font-bold text-stone-900">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-200">
          <p className="text-sm text-stone-500 mb-1">Active</p>
          <p className="text-2xl font-bold text-green-700">{stats.active}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-200">
          <p className="text-sm text-stone-500 mb-1">Featured</p>
          <p className="text-2xl font-bold text-amber-600">{stats.featured}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-200">
          <p className="text-sm text-stone-500 mb-1">Associated Tours</p>
          <p className="text-2xl font-bold text-blue-600">{stats.totalTours}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 border border-stone-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <Input
              placeholder="Search destinations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-stone-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
              <XCircle className="w-4 h-4 text-red-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-red-900">Error</p>
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={() => setError(null)}>Dismiss</Button>
        </div>
      )}

      {/* Loading State */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-16 bg-white rounded-2xl border border-stone-200">
          <Loader2 className="w-12 h-12 text-green-600 animate-spin mb-4" />
          <p className="text-stone-600 font-medium">Loading destinations...</p>
        </div>
      ) : (
      <>
        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredDestinations.map((destination) => (
          <div 
            key={destination.id} 
            className="bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-lg transition-all duration-300 group"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={destination.image} 
                alt={destination.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { e.target.src = '/placeholder.jpg'; }}
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <StatusBadge status={destination.status} />
                {destination.featured && (
                  <span className="px-2 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-medium">
                    Featured
                  </span>
                )}
              </div>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex gap-2">
                  <button 
                    onClick={() => { setEditingDestination(destination); setIsModalOpen(true); }}
                    className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-md hover:bg-stone-100"
                  >
                    <Edit2 className="w-4 h-4 text-stone-600" />
                  </button>
                  <button 
                    onClick={() => handleDelete(destination.id)}
                    className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-md hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                    {destination.category}
                  </span>
                  <span className="text-xs text-stone-400 ml-2">
                    {destination.region}
                  </span>
                </div>
              </div>
              
              <h3 className="font-bold text-lg text-stone-900 mb-2">{destination.name}</h3>
              <p className="text-sm text-stone-500 mb-4 line-clamp-2">{destination.description}</p>
              
              <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                <div className="flex items-center gap-2 text-sm text-stone-600">
                  <Package className="w-4 h-4" />
                  <span>{destination.tours} tours</span>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => { setEditingDestination(destination); setIsModalOpen(true); }}
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      </>
      )}

      {!loading && filteredDestinations.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
          <MapPin className="w-12 h-12 mx-auto mb-4 text-stone-300" />
          <h3 className="text-lg font-semibold text-stone-900 mb-2">No destinations found</h3>
          <p className="text-stone-500 mb-4">Try adjusting your filters or add a new destination</p>
          <Button 
            onClick={() => { setEditingDestination(null); setIsModalOpen(true); }}
            className="bg-green-700 hover:bg-green-800"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Destination
          </Button>
        </div>
      )}

      <DestinationFormModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingDestination(null); }}
        onSubmit={editingDestination ? handleUpdate : handleCreate}
        initialData={editingDestination}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};

export default DestinationManagement;
