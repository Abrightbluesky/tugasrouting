import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <h1>Halaman Home</h1>
      <ul>
        <li><Link to="/create">Buat Todo</Link></li>
        <li><Link to="/edit/1">Ubah Todo (contoh id 1)</Link></li>
        <li><Link to="/detail/1">Lihat Detail Todo</Link></li>
      </ul>
    </div>
  );
}

export default Home;
