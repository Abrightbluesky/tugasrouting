import React from 'react';
import { useParams } from 'react-router-dom';

function DetailTodo() {
  const { id } = useParams();
  return (
    <div>
      <h1>Halaman Detail Todo</h1>
      <p>Menampilkan detail todo dengan ID: {id}</p>
    </div>
  );
}

export default DetailTodo;
