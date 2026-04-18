import { supabase } from '../lib/supabaseClient';

export const favoritesService = {
  // Add destination to favorites
  addToFavorites: async (userId, destinationId) => {
    const { data, error } = await supabase
      .from('favorites')
      .insert([{
        user_id: userId,
        destination_id: destinationId,
        created_at: new Date().toISOString(),
      }])
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Remove destination from favorites
  removeFromFavorites: async (userId, destinationId) => {
    const { data, error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', userId)
      .eq('destination_id', destinationId)
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Get all favorites for a user
  getUserFavorites: async (userId) => {
    const { data, error } = await supabase
      .from('favorites')
      .select(`
        *,
        destinations (*)
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Check if a destination is in user's favorites
  isFavorite: async (userId, destinationId) => {
    const { data, error } = await supabase
      .from('favorites')
      .select('*')
      .eq('user_id', userId)
      .eq('destination_id', destinationId)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 = no rows returned
      throw new Error(error.message);
    }

    return !!data;
  },

  // Toggle favorite status (add if not exists, remove if exists)
  toggleFavorite: async (userId, destinationId) => {
    const isFav = await favoritesService.isFavorite(userId, destinationId);
    
    if (isFav) {
      await favoritesService.removeFromFavorites(userId, destinationId);
      return { added: false };
    } else {
      await favoritesService.addToFavorites(userId, destinationId);
      return { added: true };
    }
  }
};

export default favoritesService;
