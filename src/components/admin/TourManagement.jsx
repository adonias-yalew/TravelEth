import { useState, useEffect } from 'react';
import { 
  Plus, Search, Filter, MoreHorizontal, Edit2, Trash2, 
  Eye, CheckCircle2, XCircle, ChevronDown, Calendar,
  DollarSign, Clock, BarChart3, Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import TourFormModal from './TourFormModal';
import { tourService } from '@/services/tourService';

const StatusBadge = ({ status }) => {
  const styles = {
    active: 'bg-green-100 text-green-700 border-green-200',
    draft: 'bg-stone-100 text-stone-600 border-stone-200',
    archived: 'bg-red-100 text-red-700 border-red-200',
  };
  
  const icons = {
    active: CheckCircle2,
    draft: XCircle,
    archived: XCircle,
  };
  
  const Icon = icons[status] || CheckCircle2;
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${styles[status] || styles.draft}`}>
      <Icon className="w-3.5 h-3.5" />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

const DifficultyBadge = ({ level }) => {
  const colors = {
    Easy: 'bg-green-100 text-green-700',
    Moderate: 'bg-yellow-100 text-yellow-700',
    Challenging: 'bg-red-100 text-red-700',
  };
  
  return (
    <span className={`inline-block px-2.5 py-1 rounded-md text-xs font-medium ${colors[level] || colors.Easy}`}>
      {level}
    </span>
  );
};

const TourManagement = () => {
  const [tours, setTours] = useState([]);
  const [filteredTours, setFilteredTours] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTour, setEditingTour] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load tours from database
  useEffect(() => {
    loadTours();
  }, []);

  const loadTours = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await tourService.getAllTours();
      // Transform database data to match component structure
      const transformedData = data.map(t => ({
        ...t,
        createdAt: t.created_at?.split('T')[0] || new Date().toISOString().split('T')[0],
      }));
      setTours(transformedData);
      setFilteredTours(transformedData);
    } catch (err) {
      setError(err.message || 'Failed to load tours');
      console.error('Error loading tours:', err);
    } finally {
      setLoading(false);
    }
  };

  // Filter tours
  useEffect(() => {
    let result = tours;
    
    if (searchQuery) {
      result = result.filter(tour => 
        tour.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tour.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tour.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    if (statusFilter !== 'all') {
      result = result.filter(tour => tour.status === statusFilter);
    }
    
    if (categoryFilter !== 'all') {
      result = result.filter(tour => tour.category === categoryFilter);
    }
    
    setFilteredTours(result);
  }, [searchQuery, statusFilter, categoryFilter, tours]);

  const handleCreate = async (tourData) => {
    setIsSubmitting(true);
    try {
      const newTourData = {
        ...tourData,
        image: tourData.image || '/placeholder.jpg',
        bookings: 0,
        reviews: 0,
        rating: tourData.rating || 4.5,
      };
      await tourService.createTour(newTourData);
      await loadTours();
      setIsModalOpen(false);
    } catch (err) {
      setError(err.message || 'Failed to create tour');
      console.error('Error creating tour:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdate = async (tourData) => {
    setIsSubmitting(true);
    try {
      await tourService.updateTour(editingTour.id, tourData);
      await loadTours();
      setIsModalOpen(false);
      setEditingTour(null);
    } catch (err) {
      setError(err.message || 'Failed to update tour');
      console.error('Error updating tour:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this tour?')) {
      try {
        await tourService.deleteTour(id);
        await loadTours();
      } catch (err) {
        setError(err.message || 'Failed to delete tour');
        console.error('Error deleting tour:', err);
      }
    }
  };

  const openCreateModal = () => {
    setEditingTour(null);
    setIsModalOpen(true);
  };

  const openEditModal = (tour) => {
    setEditingTour(tour);
    setIsModalOpen(true);
  };

  const stats = {
    total: tours.length,
    active: tours.filter(t => t.status === 'active').length,
    draft: tours.filter(t => t.status === 'draft').length,
    totalBookings: tours.reduce((sum, t) => sum + t.bookings, 0),
  };

  const categories = [...new Set(tours.map(t => t.category))];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900">Tour Management</h1>
          <p className="text-stone-500 mt-1">Manage your tour packages and offerings</p>
        </div>
        <Button 
          onClick={openCreateModal}
          className="bg-green-700 hover:bg-green-800"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add New Tour
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-stone-200">
          <p className="text-sm text-stone-500 mb-1">Total Tours</p>
          <p className="text-2xl font-bold text-stone-900">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-200">
          <p className="text-sm text-stone-500 mb-1">Active</p>
          <p className="text-2xl font-bold text-green-700">{stats.active}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-200">
          <p className="text-sm text-stone-500 mb-1">Drafts</p>
          <p className="text-2xl font-bold text-stone-600">{stats.draft}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-stone-200">
          <p className="text-sm text-stone-500 mb-1">Total Bookings</p>
          <p className="text-2xl font-bold text-blue-600">{stats.totalBookings}</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 border border-stone-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <Input
              placeholder="Search tours..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-stone-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 border border-stone-300 rounded-lg text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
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
          <p className="text-stone-600 font-medium">Loading tours...</p>
        </div>
      ) : (
      <>
      {/* Tours Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTours.map((tour) => (
          <div 
            key={tour.id} 
            className="bg-white rounded-2xl border border-stone-200 overflow-hidden hover:shadow-lg transition-all duration-300 group"
          >
            {/* Image */}
            <div className="relative h-48 overflow-hidden">
              <img 
                src={tour.image} 
                alt={tour.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => { e.target.src = '/placeholder.jpg'; }}
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <StatusBadge status={tour.status} />
                <DifficultyBadge level={tour.difficulty} />
              </div>
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="flex gap-2">
                  <button 
                    onClick={() => openEditModal(tour)}
                    className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-md hover:bg-stone-100"
                  >
                    <Edit2 className="w-4 h-4 text-stone-600" />
                  </button>
                  <button 
                    onClick={() => handleDelete(tour.id)}
                    className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-md hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div className="p-5">
              <div className="flex items-start justify-between mb-3">
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                  {tour.category}
                </span>
                <span className="text-xs text-stone-400">
                  {tour.createdAt}
                </span>
              </div>
              
              <h3 className="font-bold text-lg text-stone-900 mb-2 line-clamp-1">{tour.title}</h3>
              <p className="text-sm text-stone-500 mb-4 line-clamp-2">{tour.description}</p>
              
              <div className="flex items-center gap-4 text-sm text-stone-600 mb-4">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {tour.duration}
                </span>
                <span className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  {tour.price}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {tour.bookings} bookings
                </span>
              </div>
              
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => openEditModal(tour)}
                >
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  className="text-red-600 hover:bg-red-50"
                  onClick={() => handleDelete(tour.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {!loading && filteredTours.length === 0 && (
        <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
          <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-stone-400" />
          </div>
          <h3 className="text-lg font-semibold text-stone-900 mb-2">No tours found</h3>
          <p className="text-stone-500 mb-4">Try adjusting your filters or create a new tour</p>
          <Button onClick={openCreateModal} className="bg-green-700 hover:bg-green-800">
            <Plus className="w-4 h-4 mr-2" />
            Add New Tour
          </Button>
        </div>
      )}
      </>
      )}

      <TourFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTour(null);
        }}
        onSubmit={editingTour ? handleUpdate : handleCreate}
        initialData={editingTour}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};

export default TourManagement;
