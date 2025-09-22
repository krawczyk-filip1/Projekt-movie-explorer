import React from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import MovieList from '../components/MovieList';

export default function Favorites(){
  const [favorites, setFavorites] = useLocalStorage('fav-movies', []);
  const toggleFav = (movie) => {
    setFavorites(favorites.filter(m => m.id !== movie.id));
  };
  return (
    <div>
      <h2>Ulubione</h2>
      <MovieList movies={favorites} favorites={favorites} onToggleFav={toggleFav} />
    </div>
  );
}
