import { supabase } from '../lib/supabaseClient';

export const bookingService = {
  // Create a new tour booking
  createBooking: async (bookingData) => {
    const { data, error } = await supabase
      .from('tour_bookings')
      .insert([{
        ...bookingData,
        created_at: new Date().toISOString(),
        status: 'pending'
      }])
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Get all bookings for a user
  getUserBookings: async (userId) => {
    const { data, error } = await supabase
      .from('tour_bookings')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Get a single booking by ID
  getBookingById: async (bookingId) => {
    const { data, error } = await supabase
      .from('tour_bookings')
      .select('*')
      .eq('id', bookingId)
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Update booking status
  updateBookingStatus: async (bookingId, status) => {
    const { data, error } = await supabase
      .from('tour_bookings')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', bookingId)
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  },

  // Cancel a booking
  cancelBooking: async (bookingId) => {
    const { data, error } = await supabase
      .from('tour_bookings')
      .update({ 
        status: 'cancelled', 
        updated_at: new Date().toISOString() 
      })
      .eq('id', bookingId)
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }
};

export default bookingService;
