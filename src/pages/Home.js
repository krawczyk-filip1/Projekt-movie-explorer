import React, { useEffect, useState } from 'react';
import axios from 'axios';
import MovieList from '../components/MovieList';
import SearchBar from '../components/SearchBar';
import { useLocalStorage } from '../hooks/useLocalStorage';

const API_KEY = process.env.REACT_APP_TMDB_API_KEY;
const BASE = 'https://api.themoviedb.org/3';

export default function Home(){
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useLocalStorage('fav-movies', []);

  useEffect(() => {
    fetchPopular();
    // eslint-disable-next-line
  }, []);

  const fetchPopular = async (p = 1) => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE}/movie/popular`, { params: { api_key: API_KEY, page: p }});
      setMovies(res.data.results);
      setPage(p);
    } catch (err) {
      console.error(err);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const search = async (q) => {
    setQuery(q);
    if (!q) { fetchPopular(); return; }
    setLoading(true);
    try {
      const res = await axios.get(`${BASE}/search/movie`, { params: { api_key: API_KEY, query: q, page: 1 }});
      setMovies(res.data.results);
    } catch (err) {
      console.error(err);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (movie) => {
    const exists = favorites.find(m => m.id === movie.id);
    if (exists) setFavorites(favorites.filter(m => m.id !== movie.id));
    else setFavorites([movie, ...favorites]);
  };

  return (
    <div>
      <SearchBar onSearch={search} />
      {loading ? <p>Ładuję...</p> : <MovieList movies={movies} favorites={favorites} onToggleFav={toggleFavorite} />}
    </div>
  );
}
