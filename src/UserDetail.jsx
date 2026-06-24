import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="preloader"></div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="user-card">
        <h2>Детали пользователя</h2>
        <p><strong>Имя:</strong> {user.name}</p>
        <p><strong>Юзернейм:</strong> {user.username}</p>
        <p><strong>Эмейл:</strong> {user.email}</p>
        <p><strong>Телефон:</strong> {user.phone}</p>
        <p><strong>Вебсайт:</strong> {user.website}</p>
        <button onClick={() => navigate('/')} className="go-home-btn">
          Go Home
        </button>
      </div>
    </div>
  );
};

export default UserDetail;