import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const RequireAuth = ({ children }) => {
  const location = useLocation();
  const storedUser = localStorage.getItem('user');
  const isAuthenticated = !!storedUser;

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname, message: 'Please log in to access the chatbot.' }}
      />
    );
  }

  return children;
};

export default RequireAuth;


