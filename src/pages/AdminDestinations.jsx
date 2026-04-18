import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2, Edit, ArrowLeft, Loader2, CheckCircle, AlertCircle, Image, MapPin, Tag, DollarSign, Clock, Star, Calendar } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { fontHeading, formInput, alertError, alertSuccess } from '../styles/theme';
import destinationService from '../services/destinationService';

const TAG_COLORS = [
  { value: 'bg-green-600', label: 'Green' },
  { value: 'bg-blue-600', label: 'Blue' },
  { value: 'bg-red-600', label: 'Red' },
  { value: 'bg-teal-600', label: 'Teal' },
  { value: 'bg-amber-600', label: 'Amber' },
  { value: 'bg-purple-600', label: 'Purple' },
  { value: 'bg-orange-600', label: 'Orange' },
  { value: 'bg-rose-600', label: 'Rose' },
  { value: 'bg-emerald-600', label: 'Emerald' },
  { value: 'bg-sky-600', label: 'Sky' },
];

const REGIONS = ['Northern', 'Southern', 'Eastern', 'Central', 'Western'];
const CATEGORIES = ['Heritage', 'Nature', 'Culture', 'City', 'Adventure', 'Wildlife'];

const INITIAL_FORM_STATE = {
  name: '',
  location: '',
  region: 'Northern',
  category: 'Heritage',
  description: '',
  fullDescription: '',
  highlights: '',
  duration: '',
  price: '',
  rating: '4.5',
  reviews: '0',
  image: '',
  tag: '',
  tagColor: 'bg-green-600',
};

export default function AdminDestinations() {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [message, setMessage] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [showForm, setShowForm] = useState(false);

  // Fetch all destinations on load
  useEffect(() => {
    const fetchDestinations = async () => {
      try {
        setFetching(true);
        const data = await destinationService.getAllDestinations();
        setDestinations(data);
      } catch (err) {
        console.warn('Failed to fetch destinations:', err);
        setMessage({ type: 'error', text: 'Failed to load destinations. Check database connection.' });
      } finally {
        setFetching(false);
      }
    };

    fetchDestinations();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM_STATE);
    setIsEditing(false);
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      // Convert highlights string to array
      const highlightsArray = formData.highlights
        .split(',')
        .map(h => h.trim())
        .filter(h => h.length > 0);

      const destinationData = {
        ...formData,
        highlights: highlightsArray,
        rating: parseFloat(formData.rating),
        reviews: parseInt(formData.reviews, 10),
      };

      if (isEditing && editId) {
        await destinationService.updateDestination(editId, destinationData);
        setMessage({ type: 'success', text: 'Destination updated successfully!' });
      } else {
        await destinationService.createDestination(destinationData);
        setMessage({ type: 'success', text: 'Destination created successfully!' });
      }

      // Refresh the list
      const updatedData = await destinationService.getAllDestinations();
      setDestinations(updatedData);

      // Reset form
      resetForm();
      setShowForm(false);
    } catch (err) {
      console.error('Failed to save destination:', err);
      setMessage({ type: 'error', text: err.message || 'Failed to save destination. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (destination) => {
    setFormData({
      ...destination,
      highlights: (destination.highlights || []).join(', '),
      rating: destination.rating.toString(),
      reviews: destination.reviews.toString(),
    });
    setIsEditing(true);
    setEditId(destination.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this destination?')) return;

    setLoading(true);
    setMessage(null);

    try {
      await destinationService.deleteDestination(id);
      setDestinations(prev => prev.filter(d => d.id !== id));
      setMessage({ type: 'success', text: 'Destination deleted successfully!' });
    } catch (err) {
      console.error('Failed to delete destination:', err);
      setMessage({ type: 'error', text: err.message || 'Failed to delete destination.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar forceScrolled />

      <div className="pt-28 pb-16 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className={`text-3xl md:text-4xl font-bold text-stone-900 ${fontHeading}`}>
              Manage Destinations
            </h1>
            <p className="text-stone-500 mt-1">
              Add, edit, or remove destinations from the database
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => navigate('/admin/tours')}
              variant="outline"
              className="flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Manage Tours
            </Button>
            <Button
              onClick={() => navigate('/destinations')}
              variant="outline"
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Destinations
            </Button>
            <Button
              onClick={() => {
                resetForm();
                setShowForm(!showForm);
              }}
              className="flex items-center gap-2 bg-green-700 hover:bg-green-800"
            >
              <Plus className="w-4 h-4" />
              {showForm ? 'Cancel' : 'Add New'}
            </Button>
          </div>
        </div>

        {/* Message Alerts */}
        {message && (
          <div className={`mb-6 ${message.type === 'success' ? alertSuccess : alertError}`}>
            {message.type === 'success' ? (
              <CheckCircle className="w-5 h-5" />
            ) : (
              <AlertCircle className="w-5 h-5" />
            )}
            <span>{message.text}</span>
          </div>
        )}

        {/* Form Section */}
        {showForm && (
          <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-stone-200 mb-8">
            <h2 className={`text-xl font-bold text-stone-900 mb-6 ${fontHeading}`}>
              {isEditing ? 'Edit Destination' : 'Add New Destination'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Destination Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className={formInput}
                    placeholder="e.g., Lalibela"
                  />
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    <MapPin className="w-4 h-4 inline mr-1" />
                    Location *
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                    className={formInput}
                    placeholder="e.g., Amhara Region"
                  />
                </div>

                {/* Region */}
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Region *
                  </label>
                  <select
                    name="region"
                    value={formData.region}
                    onChange={handleInputChange}
                    required
                    className={formInput}
                  >
                    {REGIONS.map(r => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className={formInput}
                  >
                    {CATEGORIES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    <Clock className="w-4 h-4 inline mr-1" />
                    Duration *
                  </label>
                  <input
                    type="text"
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    required
                    className={formInput}
                    placeholder="e.g., 2-3 days"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    <DollarSign className="w-4 h-4 inline mr-1" />
                    Price *
                  </label>
                  <input
                    type="text"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    className={formInput}
                    placeholder="e.g., $299"
                  />
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    <Star className="w-4 h-4 inline mr-1" />
                    Rating (0-5)
                  </label>
                  <input
                    type="number"
                    name="rating"
                    value={formData.rating}
                    onChange={handleInputChange}
                    min="0"
                    max="5"
                    step="0.1"
                    className={formInput}
                  />
                </div>

                {/* Reviews */}
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Number of Reviews
                  </label>
                  <input
                    type="number"
                    name="reviews"
                    value={formData.reviews}
                    onChange={handleInputChange}
                    min="0"
                    className={formInput}
                    placeholder="e.g., 2841"
                  />
                </div>

                {/* Tag */}
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    <Tag className="w-4 h-4 inline mr-1" />
                    Tag Label
                  </label>
                  <input
                    type="text"
                    name="tag"
                    value={formData.tag}
                    onChange={handleInputChange}
                    className={formInput}
                    placeholder="e.g., Most Visited"
                  />
                </div>

                {/* Tag Color */}
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-2">
                    Tag Color
                  </label>
                  <select
                    name="tagColor"
                    value={formData.tagColor}
                    onChange={handleInputChange}
                    className={formInput}
                  >
                    {TAG_COLORS.map(({ value, label }) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  <Image className="w-4 h-4 inline mr-1" />
                  Image URL *
                </label>
                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleInputChange}
                  required
                  className={formInput}
                  placeholder="https://example.com/image.jpg"
                />
                <p className="text-xs text-stone-400 mt-1">
                  Enter a URL for the destination image. You can use Unsplash, Wikimedia, or your own hosted images.
                </p>
              </div>

              {/* Short Description */}
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  Short Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows="2"
                  className={formInput}
                  placeholder="Brief description for the destination card..."
                />
              </div>

              {/* Full Description */}
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  Full Description
                </label>
                <textarea
                  name="fullDescription"
                  value={formData.fullDescription}
                  onChange={handleInputChange}
                  rows="4"
                  className={formInput}
                  placeholder="Detailed description for the destination detail page..."
                />
              </div>

              {/* Highlights */}
              <div>
                <label className="block text-sm font-semibold text-stone-700 mb-2">
                  Highlights (comma-separated)
                </label>
                <input
                  type="text"
                  name="highlights"
                  value={formData.highlights}
                  onChange={handleInputChange}
                  className={formInput}
                  placeholder="e.g., Rock-Hewn Churches, Bete Giyorgis, Pilgrimage Site"
                />
              </div>

              {/* Form Actions */}
              <div className="flex items-center gap-4 pt-4">
                <Button
                  type="submit"
                  disabled={loading}
                  className={`flex items-center gap-2 bg-green-700 hover:bg-green-800 text-white px-8 ${fontHeading}`}
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {isEditing ? 'Update Destination' : 'Create Destination'}
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setShowForm(false);
                  }}
                  variant="outline"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Destinations List */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
          <div className="p-6 border-b border-stone-200">
            <h2 className={`text-xl font-bold text-stone-900 ${fontHeading}`}>
              All Destinations ({destinations.length})
            </h2>
          </div>

          {fetching ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 animate-spin text-green-600" />
              <span className="ml-3 text-stone-500">Loading destinations...</span>
            </div>
          ) : destinations.length === 0 ? (
            <div className="text-center py-16 text-stone-400">
              <MapPin className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg">No destinations found in database</p>
              <Button
                onClick={() => setShowForm(true)}
                className="mt-4 bg-green-700 hover:bg-green-800"
              >
                Add Your First Destination
              </Button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-stone-50">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Destination</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Region</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Category</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Price</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-stone-700">Rating</th>
                    <th className="text-right px-6 py-4 text-sm font-semibold text-stone-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200">
                  {destinations.map(destination => (
                    <tr key={destination.id} className="hover:bg-stone-50">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={destination.image}
                            alt={destination.name}
                            className="w-12 h-12 rounded-lg object-cover"
                            onError={(e) => { e.target.src = '/placeholder.jpg'; }}
                          />
                          <div>
                            <p className="font-semibold text-stone-900">{destination.name}</p>
                            <p className="text-sm text-stone-500">{destination.location}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-stone-600">{destination.region}</td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 bg-stone-100 text-stone-700 rounded-full text-sm">
                          {destination.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-stone-600 font-semibold">{destination.price}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-stone-700">{destination.rating}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            onClick={() => handleEdit(destination)}
                            variant="outline"
                            size="sm"
                            className="flex items-center gap-1"
                          >
                            <Edit className="w-4 h-4" />
                            Edit
                          </Button>
                          <Button
                            onClick={() => handleDelete(destination.id)}
                            variant="outline"
                            size="sm"
                            className="flex items-center gap-1 text-red-600 hover:bg-red-50 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
