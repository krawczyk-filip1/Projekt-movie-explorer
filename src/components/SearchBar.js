import React, { useState } from 'react';

export default function SearchBar({ onSearch }){
  const [text, setText] = useState('');
  const submit = (e) => {
    e.preventDefault();
    onSearch(text.trim());
  };
  return (
    <form onSubmit={submit} style={{marginBottom: 16, display: 'flex', gap: 8}}>
      <input value={text} onChange={e => setText(e.target.value)} placeholder="Szukaj filmu..." style={{flex:1, padding:8}} />
      <button type="submit">Szukaj</button>
      <button type="button" onClick={() => { setText(''); onSearch(''); }}>Wyczyść</button>
    </form>
  );
}
