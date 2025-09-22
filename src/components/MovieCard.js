import React from 'react';
import { Link } from 'react-router-dom';
const IMG = 'https://image.tmdb.org/t/p/w200';

export default function MovieCard({ movie, isFav, onToggleFav }) {
  return (
    <div style={{border: '1px solid #eee', padding: 8, borderRadius:6, background:'#fff'}}>
      <Link to={`/movie/${movie.id}`}>
        {movie.poster_path ? <img src={`${IMG}${movie.poster_path}`} alt={movie.title} style={{width: '100%', borderRadius:4}} /> : <div style={{height:240, background:'#f0f0f0'}} />}
        <h4 style={{fontSize: 14, margin: '8px 0 4px'}}>{movie.title}</h4>
      </Link>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <small>{movie.release_date ? movie.release_date.slice(0,4) : ''}</small>
        <button onClick={() => onToggleFav(movie)} style={{border:'none', background: 'transparent', cursor:'pointer', fontSize:18}}>
          {isFav ? '♥' : '♡'}
        </button>
      </div>
    </div>
  );
}
