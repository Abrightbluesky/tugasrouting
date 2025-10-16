import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CreateTodo from './pages/CreateTodo';
import EditTodo from './pages/EditTodo';
import DetailTodo from './pages/DetailTodo';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<CreateTodo />} />
        <Route path="/edit/:id" element={<EditTodo />} />
        <Route path="/detail/:id" element={<DetailTodo />} />
      </Routes>
    </Router>
  );
}

export default App;
