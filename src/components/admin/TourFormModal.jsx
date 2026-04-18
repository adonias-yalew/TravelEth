import { useState, useEffect } from 'react';
import { X, Upload, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

const CATEGORIES = ['Heritage', 'Nature', 'Culture', 'City', 'Adventure', 'Wildlife'];
const DIFFICULTIES = ['Easy', 'Moderate', 'Challenging'];
const STATUSES = ['active', 'draft', 'archived'];

const TourFormModal = ({ isOpen, onClose, onSubmit, initialData, isSubmitting = false }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    duration: '',
    difficulty: 'Easy',
    status: 'draft',
    category: 'Heritage',
    image: '',
    highlights: '',
    maxGroupSize: '',
  });
  
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        description: initialData.description || '',
        price: initialData.price || '',
        duration: initialData.duration || '',
        difficulty: initialData.difficulty || 'Easy',
        status: initialData.status || 'draft',
        category: initialData.category || 'Heritage',
        image: initialData.image || '',
        highlights: initialData.highlights || '',
        maxGroupSize: initialData.maxGroupSize || '',
      });
    } else {
      setFormData({
        title: '',
        description: '',
        price: '',
        duration: '',
        difficulty: 'Easy',
        status: 'draft',
        category: 'Heritage',
        image: '',
        highlights: '',
        maxGroupSize: '',
      });
    }
    setErrors({});
  }, [initialData, isOpen]);

  const validate = () => {
    const newErrors = {};
    
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length < 20) {
      newErrors.description = 'Description must be at least 20 characters';
    }
    
    if (!formData.price) {
      newErrors.price = 'Price is required';
    } else if (isNaN(formData.price) || formData.price <= 0) {
      newErrors.price = 'Price must be a positive number';
    }
    
    if (!formData.duration.trim()) {
      newErrors.duration = 'Duration is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;
    
    await onSubmit({
      ...formData,
      price: Number(formData.price),
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-stone-200">
          <h2 className="text-xl font-bold text-stone-900">
            {initialData ? 'Edit Tour' : 'Create New Tour'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-stone-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-stone-500" />
          </button>
        </div>
        
        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="space-y-6">
            {/* Title */}
            <div>
              <Label htmlFor="title" className="text-stone-700">
                Tour Title <span className="text-red-500">*</span>
              </Label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={`w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                  errors.title ? 'border-red-300 bg-red-50' : 'border-stone-300'
                }`}
                placeholder="e.g., Historic Northern Circuit"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">{errors.title}</p>
              )}
            </div>
            
            {/* Description */}
            <div>
              <Label htmlFor="description" className="text-stone-700">
                Description <span className="text-red-500">*</span>
              </Label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={4}
                className={`w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none ${
                  errors.description ? 'border-red-300 bg-red-50' : 'border-stone-300'
                }`}
                placeholder="Describe the tour experience, highlights, and what travelers can expect..."
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">{errors.description}</p>
              )}
              <p className="mt-1 text-xs text-stone-400">
                {formData.description.length}/500 characters
              </p>
            </div>
            
            {/* Two Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Price */}
              <div>
                <Label htmlFor="price" className="text-stone-700">
                  Price (USD) <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400">$</span>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    className={`w-full mt-1 pl-8 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                      errors.price ? 'border-red-300 bg-red-50' : 'border-stone-300'
                    }`}
                    placeholder="1299"
                  />
                </div>
                {errors.price && (
                  <p className="mt-1 text-sm text-red-600">{errors.price}</p>
                )}
              </div>
              
              {/* Duration */}
              <div>
                <Label htmlFor="duration" className="text-stone-700">
                  Duration <span className="text-red-500">*</span>
                </Label>
                <input
                  type="text"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className={`w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all ${
                    errors.duration ? 'border-red-300 bg-red-50' : 'border-stone-300'
                  }`}
                  placeholder="e.g., 7 Days"
                />
                {errors.duration && (
                  <p className="mt-1 text-sm text-red-600">{errors.duration}</p>
                )}
              </div>
              
              {/* Difficulty */}
              <div>
                <Label htmlFor="difficulty" className="text-stone-700">Difficulty</Label>
                <select
                  id="difficulty"
                  name="difficulty"
                  value={formData.difficulty}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {DIFFICULTIES.map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              
              {/* Category */}
              <div>
                <Label htmlFor="category" className="text-stone-700">Category</Label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {CATEGORIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              
              {/* Status */}
              <div>
                <Label htmlFor="status" className="text-stone-700">Status</Label>
                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  {STATUSES.map(s => (
                    <option key={s} value={s}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* Max Group Size */}
              <div>
                <Label htmlFor="maxGroupSize" className="text-stone-700">Max Group Size</Label>
                <input
                  type="number"
                  id="maxGroupSize"
                  name="maxGroupSize"
                  value={formData.maxGroupSize}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="12"
                />
              </div>
            </div>
            
            {/* Highlights */}
            <div>
              <Label htmlFor="highlights" className="text-stone-700">
                Tour Highlights
              </Label>
              <textarea
                id="highlights"
                name="highlights"
                value={formData.highlights}
                onChange={handleChange}
                rows={3}
                className="w-full mt-1 px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                placeholder="Key highlights separated by commas (e.g., Lalibela churches, Coffee ceremony, Mountain trekking)"
              />
            </div>
            
            {/* Image URL */}
            <div>
              <Label htmlFor="image" className="text-stone-700">Featured Image URL</Label>
              <div className="relative">
                <input
                  type="text"
                  id="image"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border border-stone-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="https://example.com/image.jpg"
                />
                <div className="mt-2 flex items-center gap-2 text-sm text-stone-500">
                  <Upload className="w-4 h-4" />
                  <span>Paste an image URL or use placeholder</span>
                </div>
              </div>
              {formData.image && (
                <div className="mt-3 w-full h-32 rounded-lg overflow-hidden bg-stone-100">
                  <img 
                    src={formData.image} 
                    alt="Preview" 
                    className="w-full h-full object-cover"
                    onError={(e) => { 
                      e.target.src = '/placeholder.jpg';
                      e.target.className = 'w-full h-full object-contain p-4 opacity-50';
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </form>
        
        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-stone-200 bg-stone-50">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="bg-green-700 hover:bg-green-800"
          >
            {isSubmitting ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                Saving...
              </>
            ) : (
              <>
                <Check className="w-4 h-4 mr-2" />
                {initialData ? 'Update Tour' : 'Create Tour'}
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TourFormModal;
