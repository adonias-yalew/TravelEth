import { supabase } from '../lib/supabaseClient';

export const tourService = {
  // Get all tours
  getAllTours: async () => {
    const { data, error } = await supabase
      .from('tours')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Get a single tour by ID
  getTourById: async (id) => {
    const { data, error } = await supabase
      .from('tours')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Get tours by destination
  getToursByDestination: async (destinationId) => {
    const { data, error } = await supabase
      .from('tours')
      .select('*')
      .eq('destination_id', destinationId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Get tours by category
  getToursByCategory: async (category) => {
    const { data, error } = await supabase
      .from('tours')
      .select('*')
      .eq('category', category)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Create a new tour (admin only)
  createTour: async (tourData) => {
    const { data, error } = await supabase
      .from('tours')
      .insert([{
        ...tourData,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }])
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Update a tour (admin only)
  updateTour: async (id, tourData) => {
    const { data, error } = await supabase
      .from('tours')
      .update({
        ...tourData,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Delete a tour (admin only)
  deleteTour: async (id) => {
    const { data, error } = await supabase
      .from('tours')
      .delete()
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Search tours
  searchTours: async (query) => {
    const { data, error } = await supabase
      .from('tours')
      .select('*')
      .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }
};

export default tourService;
