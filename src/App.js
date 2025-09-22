import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Favorites from './pages/Favorites';

export default function App() {
  return (
    <div>
      <header style={{padding: '12px 20px', borderBottom: '1px solid #eee', background: '#fff', position: 'sticky', top: 0}}>
        <nav style={{display: 'flex', gap: 12, alignItems: 'center'}}>
          <Link to="/" style={{fontWeight: 700}}>Movie Explorer</Link>
          <Link to="/favorites">Ulubione</Link>
        </nav>
      </header>

      <main style={{padding: 20, maxWidth: 1100, margin: '0 auto'}}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>
    </div>
  );
}
