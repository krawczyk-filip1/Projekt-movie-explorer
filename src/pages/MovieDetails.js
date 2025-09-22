import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useLocalStorage } from '../hooks/useLocalStorage';

const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
const BASE = 'https://api.themoviedb.org/3';
const IMG = 'https://image.tmdb.org/t/p/w300';

export default function MovieDetails(){
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [favorites, setFavorites] = useLocalStorage('fav-movies', []);

  useEffect(()=>{
    const fetch = async () => {
      try {
        const res = await axios.get(`${BASE}/movie/${id}`, { params: { api_key: API_KEY, append_to_response: 'credits' }});
        setMovie(res.data);
      } catch (e) {
        console.error(e);
      }
    };
    fetch();
  }, [id]);

  if (!movie) return <p>Ładuję szczegóły...</p>;

  const isFav = favorites.some(m => m.id === movie.id);
  const toggleFav = () => {
    if (isFav) setFavorites(favorites.filter(m => m.id !== movie.id));
    else setFavorites([ { id: movie.id, title: movie.title, poster_path: movie.poster_path }, ...favorites]);
  };

  return (
    <div>
      <Link to="/">← Powrót</Link>
      <h2>{movie.title} ({movie.release_date ? movie.release_date.slice(0,4) : ''})</h2>
      <div style={{display:'flex', gap:20, alignItems:'flex-start'}}>
        {movie.poster_path ? <img src={`${IMG}${movie.poster_path}`} alt={movie.title} style={{borderRadius:6}} /> : null}
        <div>
          <p>{movie.overview}</p>
          <p>Ocena: {movie.vote_average} / {movie.vote_count} głosów</p>
          <button onClick={toggleFav}>{isFav ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}</button>
          <h3>Obsada (pierwsi 6)</h3>
          <ul>
            {movie.credits && movie.credits.cast.slice(0,6).map(c => <li key={c.cast_id}>{c.name} jako {c.character}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
