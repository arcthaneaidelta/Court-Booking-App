import React, { useState } from 'react';
import { useDemoState } from '../store/DemoState';
import type { User } from '../store/DemoState';
import { Mail, Lock, User as UserIcon } from 'lucide-react';
import './Auth.css';

interface AuthProps {
  onNavigate: (page: string) => void;
}

export const Auth: React.FC<AuthProps> = ({ onNavigate }) => {
  const { login } = useDemoState();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock login/register
    const userRole = email.includes('admin') ? 'ADMIN' : 'USER';
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: isLogin ? (email.split('@')[0] || 'User') : name,
      email,
      role: userRole as 'ADMIN' | 'USER'
    };

    login(mockUser);
    
    if (userRole === 'ADMIN') {
      onNavigate('admin');
    } else {
      onNavigate('dashboard');
    }
  };

  return (
    <div className="auth-page">
      <div className="container auth-container">
        <div className="auth-card glass-panel animate-slide-up">
          <div className="auth-header">
            <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
            <p className="text-secondary">
              {isLogin 
                ? 'Sign in to book your next match' 
                : 'Join CourtBook and start playing'}
            </p>
          </div>

          <form className="auth-form" onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="form-group">
                <label>Full Name</label>
                <div className="input-wrapper">
                  <UserIcon className="input-icon" size={18} />
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required 
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label>Email Address</label>
              <div className="input-wrapper">
                <Mail className="input-icon" size={18} />
                <input 
                  type="email" 
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>
              <div className="input-wrapper">
                <Lock className="input-icon" size={18} />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
              {isLogin && <a href="#" className="forgot-password">Forgot password?</a>}
            </div>

            <button type="submit" className="btn btn-primary btn-full mt-4">
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                className="btn-text" 
                onClick={() => setIsLogin(!isLogin)}
                type="button"
              >
                {isLogin ? 'Sign up' : 'Log in'}
              </button>
            </p>
            <div className="demo-hint mt-4">
              <small className="text-secondary">
                <strong>Demo Hint:</strong> Use any email to login. Include "admin" in email to test Admin view.
              </small>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
