import React from 'react';
import AuthForm from '../components/AuthForm.jsx';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function RegisterPage() {
  const { login } = useAuth();
  const nav = useNavigate();

  const handleRegister = async (form) => {
    const { data } = await api.post('/auth/register', form);
    login(data);
    nav('/exam');
  };

  return (
    <div>
      <h2>Register</h2>
      <AuthForm
        onSubmit={handleRegister}
        submitText="Create Account"
        fields={[
          { name: 'username', placeholder: 'Username' },
          { name: 'email', placeholder: 'Email', type: 'email' },
          { name: 'password', placeholder: 'Password', type: 'password' },
        ]}
      />
    </div>
  );
}
