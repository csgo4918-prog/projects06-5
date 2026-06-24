import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import UserList from './UserList';
import UserDetail from './UserDetail';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<UserList />} />
      <Route path="/users/:id" element={<UserDetail />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;