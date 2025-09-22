import React from 'react';
import MovieCard from './MovieCard';

export default function MovieList({ movies = [], favorites = [], onToggleFav }) {
  if (!movies || !movies.length) return <p>Brak wyników.</p>;
  return (
    <div style={{display:'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16}}>
      {movies.map(m => <MovieCard key={m.id} movie={m} isFav={favorites.some(f => f.id === m.id)} onToggleFav={onToggleFav} />)}
    </div>
  );
}
