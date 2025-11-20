import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Card } from '../components/ui/Shared';
import { api } from '../services/api';
import { Video } from 'lucide-react';

export const AuthPage = ({ type, onLogin }: { type: 'login' | 'register', onLogin: (user: any) => void }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Simulate auth
      const { user } = await api.auth.login(email, password);
      onLogin(user);
      navigate('/');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-slate-900 py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="h-12 w-12 rounded-xl bg-teal-500 flex items-center justify-center">
            <Video className="h-7 w-7 text-white" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-white">
          {type === 'login' ? 'Sign in to VideoFlow' : 'Start your free trial'}
        </h2>
        <p className="mt-2 text-center text-sm text-slate-400">
          {type === 'login' ? "Don't have an account? " : "Already have an account? "}
          <span 
            className="font-medium text-teal-400 hover:text-teal-300 cursor-pointer"
            onClick={() => navigate(type === 'login' ? '/register' : '/login')}
          >
            {type === 'login' ? 'Sign up free' : 'Sign in'}
          </span>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md px-4 sm:px-0">
        <Card className="py-8 px-4 sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {type === 'register' && (
              <Input label="Full Name" placeholder="John Doe" />
            )}
            <Input 
              label="Email address" 
              type="email" 
              required 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
            />
            <Input 
              label="Password" 
              type="password" 
              required 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
            />

            <Button type="submit" className="w-full" isLoading={loading}>
              {type === 'login' ? 'Sign in' : 'Create Account'}
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};