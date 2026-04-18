import { useState, useEffect } from 'react';
import { Heart, Loader2 } from 'lucide-react';
import { authService } from '../services/authService';
import favoritesService from '../services/favoritesService';

const FavoriteButton = ({ destinationId, size = 'md', className = '' }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState(null);

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  useEffect(() => {
    const checkFavoriteStatus = async () => {
      try {
        const currentUser = await authService.getCurrentUser();
        setUser(currentUser);
        
        if (currentUser) {
          const fav = await favoritesService.isFavorite(currentUser.id, destinationId);
          setIsFavorite(fav);
        }
      } catch (err) {
        console.error('Error checking favorite status:', err);
      }
    };

    checkFavoriteStatus();
  }, [destinationId]);

  const handleToggle = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      // Redirect to login if not authenticated
      window.location.href = '/login';
      return;
    }

    setIsLoading(true);
    try {
      const result = await favoritesService.toggleFavorite(user.id, destinationId);
      setIsFavorite(result.added);
    } catch (err) {
      console.error('Error toggling favorite:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={isLoading}
      className={`
        ${sizeClasses[size]}
        rounded-full
        flex items-center justify-center
        transition-all duration-200
        ${isFavorite 
          ? 'bg-red-500 text-white hover:bg-red-600' 
          : 'bg-white/90 text-stone-400 hover:text-red-500 hover:bg-white'
        }
        shadow-sm hover:shadow-md
        ${className}
      `}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      {isLoading ? (
        <Loader2 className={`${iconSizes[size]} animate-spin`} />
      ) : (
        <Heart 
          className={`${iconSizes[size]} ${isFavorite ? 'fill-current' : ''}`} 
        />
      )}
    </button>
  );
};

export default FavoriteButton;
