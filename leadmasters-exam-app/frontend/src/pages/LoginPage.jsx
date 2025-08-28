import React from 'react';
import AuthForm from '../components/AuthForm.jsx';
import api from '../api/axiosConfig';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

export default function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();

  const handleLogin = async (form) => {
    const { data } = await api.post('/auth/login', form);
    login(data);
    nav('/exam');
  };

  return (
    <div>
      <h2>Login</h2>
      <AuthForm
        onSubmit={handleLogin}
        submitText="Login"
        fields={[
          { name: 'email', placeholder: 'Email', type: 'email' },
          { name: 'password', placeholder: 'Password', type: 'password' },
        ]}
      />
    </div>
  );
}
