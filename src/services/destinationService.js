import { supabase } from '../lib/supabaseClient';

export const destinationService = {
  // Get all destinations
  getAllDestinations: async () => {
    const { data, error } = await supabase
      .from('destinations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Get a single destination by ID
  getDestinationById: async (id) => {
    const { data, error } = await supabase
      .from('destinations')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Get destinations by region
  getDestinationsByRegion: async (region) => {
    const { data, error } = await supabase
      .from('destinations')
      .select('*')
      .eq('region', region)
      .order('name', { ascending: true });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Get destinations by category
  getDestinationsByCategory: async (category) => {
    const { data, error } = await supabase
      .from('destinations')
      .select('*')
      .eq('category', category)
      .order('name', { ascending: true });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Create a new destination (admin only)
  createDestination: async (destinationData) => {
    const { data, error } = await supabase
      .from('destinations')
      .insert([{
        ...destinationData,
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

  // Update a destination (admin only)
  updateDestination: async (id, destinationData) => {
    const { data, error } = await supabase
      .from('destinations')
      .update({
        ...destinationData,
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

  // Delete a destination (admin only)
  deleteDestination: async (id) => {
    const { data, error } = await supabase
      .from('destinations')
      .delete()
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Search destinations
  searchDestinations: async (query) => {
    const { data, error } = await supabase
      .from('destinations')
      .select('*')
      .or(`name.ilike.%${query}%,description.ilike.%${query}%,location.ilike.%${query}%`)
      .order('name', { ascending: true });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }
};

export default destinationService;
