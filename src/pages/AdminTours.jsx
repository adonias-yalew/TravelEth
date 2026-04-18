import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Plus, Edit2, Trash2, MapPin, Calendar, 
  Users, DollarSign, Check, X, Search, Filter, Loader2, AlertCircle
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { fontHeading } from '../styles/theme';

// Sample tours data - replace with actual API calls
const SAMPLE_TOURS = [
  {
    id: 1,
    name: 'Historic Northern Circuit',
    duration: '7 Days / 6 Nights',
    days: 7,
    price: 1299,
    difficulty: 'Easy',
    groupSize: '2–12',
    category: 'Heritage',
    image: '/lalibela.jpg',
    description: 'The classic Ethiopian journey tracing the ancient kingdoms of the north.',
    status: 'active'
  },
  {
    id: 2,
    name: 'Simien Mountains Trek',
    duration: '5 Days / 4 Nights',
    days: 5,
    price: 899,
    difficulty: 'Moderate',
    groupSize: '2–8',
    category: 'Adventure',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg',
    description: 'Trek across the dramatic rooftop of Africa.',
    status: 'active'
  },
  {
    id: 3,
    name: 'Danakil Extreme Expedition',
    duration: '4 Days / 3 Nights',
    days: 4,
    price: 1499,
    difficulty: 'Challenging',
    groupSize: '4–10',
    category: 'Adventure',
    image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?w=700&q=80',
    description: "Descend into the hottest place on Earth.",
    status: 'active'
  },
];

const AdminTours = () => {
  const navigate = useNavigate();
  const [tours, setTours] = useState(SAMPLE_TOURS);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingTour, setEditingTour] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    duration: '',
    days: '',
    price: '',
    difficulty: 'Easy',
    groupSize: '',
    category: 'Heritage',
    description: '',
    status: 'active'
  });

  const filteredTours = tours.filter(tour => 
    tour.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tour.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTour) {
      setTours(prev => prev.map(t => 
        t.id === editingTour.id ? { ...formData, id: t.id } : t
      ));
    } else {
      setTours(prev => [...prev, { ...formData, id: Date.now() }]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      duration: '',
      days: '',
      price: '',
      difficulty: 'Easy',
      groupSize: '',
      category: 'Heritage',
      description: '',
      status: 'active'
    });
    setShowForm(false);
    setEditingTour(null);
  };

  const handleEdit = (tour) => {
    setFormData(tour);
    setEditingTour(tour);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this tour?')) {
      setTours(prev => prev.filter(t => t.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">
      <Navbar forceScrolled />
      
      <div className="pt-28 pb-16 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate('/admin/destinations')}
              variant="outline"
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Admin
            </Button>
            <h1 className={`text-3xl font-bold text-stone-900 ${fontHeading}`}>
              Manage Tours
            </h1>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-green-700 hover:bg-green-800"
          >
            {showForm ? <X className="w-4 h-4 mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
            {showForm ? 'Cancel' : 'Add New Tour'}
          </Button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <Input
              type="text"
              placeholder="Search tours..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12"
            />
          </div>
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 mb-8">
            <h2 className={`text-xl font-bold text-stone-900 mb-4 ${fontHeading}`}>
              {editingTour ? 'Edit Tour' : 'Add New Tour'}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Tour Name</Label>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Historic Northern Circuit"
                />
              </div>
              <div>
                <Label>Duration</Label>
                <Input
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., 7 Days / 6 Nights"
                />
              </div>
              <div>
                <Label>Days</Label>
                <Input
                  name="days"
                  type="number"
                  value={formData.days}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <Label>Price ($)</Label>
                <Input
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <Label>Difficulty</Label>
                <select
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option>Easy</option>
                  <option>Moderate</option>
                  <option>Challenging</option>
                </select>
              </div>
              <div>
                <Label>Group Size</Label>
                <Input
                  name="groupSize"
                  value={formData.groupSize}
                  onChange={handleInputChange}
                  placeholder="e.g., 2-12"
                />
              </div>
              <div>
                <Label>Category</Label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option>Heritage</option>
                  <option>Adventure</option>
                  <option>Culture</option>
                  <option>Nature</option>
                  <option>Wildlife</option>
                </select>
              </div>
              <div>
                <Label>Status</Label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <Label>Description</Label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Tour description..."
                />
              </div>
              <div className="md:col-span-2 flex gap-3">
                <Button type="submit" className="bg-green-700 hover:bg-green-800">
                  <Check className="w-4 h-4 mr-2" />
                  {editingTour ? 'Update Tour' : 'Add Tour'}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  Cancel
                </Button>
              </div>
            </form>
          </div>
        )}

        {/* Tours Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-stone-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-stone-100">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Tour</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Category</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Duration</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Price</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-stone-700">Status</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-stone-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredTours.map((tour) => (
                  <tr key={tour.id} className="hover:bg-stone-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={tour.image} 
                          alt={tour.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-semibold text-stone-900">{tour.name}</p>
                          <p className="text-sm text-stone-500">{tour.difficulty}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        {tour.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-stone-600">{tour.duration}</td>
                    <td className="px-6 py-4 font-semibold text-stone-900">${tour.price}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                        tour.status === 'active' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-stone-100 text-stone-600'
                      }`}>
                        {tour.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEdit(tour)}
                        >
                          <Edit2 className="w-4 h-4" />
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
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredTours.length === 0 && (
            <div className="text-center py-12">
              <AlertCircle className="w-12 h-12 mx-auto mb-4 text-stone-300" />
              <p className="text-stone-500">No tours found</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AdminTours;
