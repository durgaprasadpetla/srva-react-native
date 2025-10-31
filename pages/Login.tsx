import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await login(email);
      // The redirection will be handled by the App component
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg flex items-center justify-center font-sans">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-xl">
        <div className="text-center">
            <h1 className="text-4xl font-bold text-center text-brand-primary">SRVA partner</h1>
            <p className="mt-2 text-gray-600">Login to access your dashboard.</p>
            <div className="mt-4 text-sm text-gray-500 bg-gray-50 p-3 rounded-lg text-left">
                <p className="font-semibold text-center mb-2">Use a mock email from the list:</p>
                <p><code className="text-xs bg-gray-200 p-1 rounded">srinivas.k@srvapartner.com</code> <span className="font-medium">(Super Admin)</span></p>
                <p><code className="text-xs bg-gray-200 p-1 rounded">lakshmi.p@srvapartner.com</code> <span className="font-medium">(Admin)</span></p>
                <p><code className="text-xs bg-gray-200 p-1 rounded">arjun.r@srvapartner.com</code> <span className="font-medium">(Employee)</span></p>
                <p><code className="text-xs bg-gray-200 p-1 rounded">anusha.c@srvapartner.com</code> <span className="font-medium">(Partner)</span></p>
            </div>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="sr-only">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-brand-accent focus:border-brand-accent focus:z-10 sm:text-sm"
                placeholder="Email address"
              />
            </div>
             <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                disabled
                className="appearance-none rounded-lg relative block w-full px-3 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 bg-gray-100 cursor-not-allowed sm:text-sm"
                placeholder="Password (disabled for demo)"
              />
            </div>
          </div>
          
          {error && <p className="text-sm text-red-600 text-center">{error}</p>}

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-brand-primary hover:bg-brand-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-colors duration-200"
            >
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;