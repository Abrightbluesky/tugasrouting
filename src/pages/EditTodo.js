import React from 'react';
import { useParams } from 'react-router-dom';

function EditTodo() {
  const { id } = useParams();
  return (
    <div>
      <h1>Halaman Ubah Todo</h1>
      <p>Mengedit todo dengan ID: {id}</p>
    </div>
  );
}

export default EditTodo;
